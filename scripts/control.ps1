param([Parameter(Mandatory=$true)][ValidateSet('start','stop','restart','health','backup')][string]$Action)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$node = Join-Path $root 'node.exe'
$port = if ($env:RH_PORT) { [int]$env:RH_PORT } else { 3000 }
$data = if ($env:RH_DATA) { [IO.Path]::GetFullPath($env:RH_DATA) } else { Join-Path $root 'data' }
$marker = Join-Path $data 'reviewhub.pid.json'

function Get-ManagedProcess {
  if (-not (Test-Path -LiteralPath $marker)) { return $null }
  try {
    $saved = Get-Content -LiteralPath $marker -Raw | ConvertFrom-Json
    $p = Get-Process -Id ([int]$saved.pid) -ErrorAction Stop
    $path = $p.Path
    $savedTicks = if ($saved.startedFileTimeUtc) {
      [Int64]$saved.startedFileTimeUtc
    } else {
      [DateTime]::Parse([string]$saved.startedUtc, [Globalization.CultureInfo]::InvariantCulture, [Globalization.DateTimeStyles]::RoundtripKind).ToFileTimeUtc()
    }
    $delta = [Math]::Abs(($p.StartTime.ToUniversalTime().ToFileTimeUtc() - $savedTicks) / 10000000.0)
    if ($path -and [IO.Path]::GetFullPath($path) -ieq [IO.Path]::GetFullPath($node) -and $delta -lt 3) { return $p }
  } catch {}
  return $null
}

function Test-PortFree {
  $listener = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Parse('127.0.0.1'), $port)
  try { $listener.Start(); return $true } catch { return $false } finally { $listener.Stop() }
}

function Test-Http {
  try {
    $req = [Net.HttpWebRequest]::Create("http://127.0.0.1:$port/")
    $req.Method = 'GET'; $req.Timeout = 1500
    $resp = $req.GetResponse()
    $reader = New-Object IO.StreamReader($resp.GetResponseStream())
    $html = $reader.ReadToEnd()
    $reader.Close(); $resp.Close()
    return ([int]$resp.StatusCode -eq 200 -and $html.Contains('<title>ReviewHub'))
  } catch { return $false }
}

function Stop-Managed {
  $p = Get-ManagedProcess
  if (-not $p) {
    if (Test-Path -LiteralPath $marker) { Remove-Item -LiteralPath $marker -Force }
    return $false
  }
  Stop-Process -Id $p.Id -ErrorAction Stop
  for ($i = 0; $i -lt 40; $i++) {
    if (-not (Get-ManagedProcess)) {
      Remove-Item -LiteralPath $marker -Force -ErrorAction SilentlyContinue
      return $true
    }
    Start-Sleep -Milliseconds 250
  }
  throw 'ReviewHub process did not stop; no other process was targeted.'
}

try {
  switch ($Action) {
    'start' {
      if (Get-ManagedProcess) { Write-Output "ReviewHub is already running at http://127.0.0.1:$port"; exit 0 }
      if (-not (Test-Path -LiteralPath $node)) { throw "Bundled Node.js not found: $node" }
      if (-not (Test-PortFree)) {
        if (Test-Http) { Write-Output "ReviewHub already responds at http://127.0.0.1:$port; leaving the unmanaged process alone."; exit 0 }
        throw "Port $port is busy. ReviewHub did not stop or change the other application."
      }
      New-Item -ItemType Directory -Path $data -Force | Out-Null
      $env:RH_DATA = $data; $env:PORT = "$port"
      if (-not $env:RH_OPEN) { $env:RH_OPEN = '1' }
      $p = Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory $root -WindowStyle Hidden -PassThru
      $p.Refresh()
      $record = @{ pid = $p.Id; startedFileTimeUtc = $p.StartTime.ToUniversalTime().ToFileTimeUtc() }
      $record | ConvertTo-Json | Set-Content -LiteralPath $marker -Encoding UTF8
      $ready = $false
      for ($i = 0; $i -lt 30; $i++) {
        if (Test-Http) { $ready = $true; break }
        if (-not (Get-Process -Id $p.Id -ErrorAction SilentlyContinue)) { break }
        Start-Sleep -Milliseconds 250
      }
      if (-not $ready) { Stop-Managed | Out-Null; throw 'Server did not become ready. Check Node.js and port 3000.' }
      Write-Output "ReviewHub is running at http://127.0.0.1:$port"
    }
    'stop' {
      if (Stop-Managed) { Write-Output 'ReviewHub stopped.' } else { Write-Output 'No managed ReviewHub process was running; other applications were left alone.' }
    }
    'restart' {
      Stop-Managed | Out-Null
      if (-not (Test-PortFree)) { throw "Port $port is held by an unmanaged process. Close ReviewHub from its existing console before restarting; no process was stopped." }
      & $PSCommandPath start
      if ($LASTEXITCODE) { exit $LASTEXITCODE }
    }
    'health' {
      if ((Get-ManagedProcess) -and (Test-Http)) { Write-Output "PASS: ReviewHub responds at http://127.0.0.1:$port"; exit 0 }
      if (Test-Http) { Write-Output "PASS: ReviewHub responds at http://127.0.0.1:$port; process is unmanaged, so STOP/RESTART will leave it alone."; exit 0 }
      Write-Output 'FAIL: No healthy managed ReviewHub server found.'; exit 1
    }
    'backup' {
      if (Get-ManagedProcess) { throw 'Stop ReviewHub before creating an offline backup.' }
      if (-not (Test-PortFree)) { throw "Port $port is occupied. Confirm the ReviewHub server is stopped before backing up." }
      $db = Join-Path $data 'hub.db'
      if (-not (Test-Path -LiteralPath $db)) { throw "Database not found: $db" }
      & $node (Join-Path $root 'backup.js')
      if ($LASTEXITCODE) { exit $LASTEXITCODE }
    }
  }
} catch {
  [Console]::Error.WriteLine("ReviewHub: $($_.Exception.Message)")
  exit 1
}
