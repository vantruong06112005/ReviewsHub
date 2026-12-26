from playwright.sync_api import sync_playwright
import tempfile,os,subprocess
with tempfile.TemporaryDirectory() as d,sync_playwright() as p:
 proc=subprocess.Popen(['node','server.js'],env=dict(os.environ,PORT='31977',RH_DATA=d,RH_BOT=''),stdout=subprocess.PIPE)
 try:
  url=proc.stdout.readline().decode().strip()
  br=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  def account(name,role=None):
   t=br.new_page(viewport={'width':360,'height':800})
   t.set_default_timeout(4000);t.on('pageerror',lambda e:print(e));t.goto(url)
   if role:
    t.get_by_text('Đăng ký tài khoản').click();t.select_option('select',role)
   t.fill('[name=name]',name);t.fill('[name=password]','testpassword')
   t.locator('form button').click();t.wait_for_selector('nav')
   return t
  a=account('root');b=account('company','business')
  b.select_option('select','web');b.fill('[name=title]','Khảo sát giao diện');b.get_by_text('Đăng chiến dịch').click();b.wait_for_selector('h3')
  w=account('alice','worker');w.get_by_text('Nhận việc · 15 phút').click()
  w.fill('[name=stars]','4');w.check('[name=consent]');w.fill('textarea','Trải nghiệm tốt');w.get_by_text('Gửi phản hồi').click();w.wait_for_selector('aside')
  a.get_by_text('Làm mới').click();a.get_by_text('Duyệt phản hồi').click();a.get_by_text('Đã duyệt',exact=True).wait_for()
  w.reload();w.get_by_text('Đã duyệt',exact=True).wait_for()
  b.reload();b.on('dialog',lambda dialog:dialog.accept())
  with b.expect_download() as out:b.get_by_text('Xuất widget HTML').click()
  assert '4 / 5' in out.value.path().read_text()
  print('PASS website rating widget')
  for t in [a,b,w]:
   assert t.evaluate('document.documentElement.scrollWidth<=360')
  print('PASS Chromium 360px admin, business, worker, submit, approve, reload')
 finally:
  proc.terminate();proc.wait()
