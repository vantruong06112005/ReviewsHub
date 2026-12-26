const assert = require("node:assert/strict"),
  fs = require("fs"),
  { spawn } = require("child_process"),
  { DatabaseSync } = require("node:sqlite");
const dir = fs.mkdtempSync(require("os").tmpdir() + "/rh-"),
  origin = "http://127.0.0.1:31978";
let server,
  count = 0;
async function start() {
  server = spawn(process.execPath, ["server.js"], {
    env: { ...process.env, PORT: 31978, RH_DATA: dir, RH_BOT: "" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  await require("events").once(server.stdout, "data");
}
async function post(cookie, op, data = {}, status = 200, src = origin) {
  const r = await fetch(origin + "/api/" + op, {
    method: "POST",
    headers: { cookie, origin: src, "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await r.json();
  assert.equal(r.status, status, op + " " + JSON.stringify(body));
  console.log(++count, op, status);
  return r.headers.get("set-cookie")?.split(";")[0] || body;
}
async function test() {
  await start();
  const reg = (name, role = "worker", status) =>
    post("", "register", { name, role, password: "1234567890" }, status);
  const a = await reg("root"),
    b = await reg("shop", "business"),
    other = await reg("store", "business"),
    w = await reg("alice"),
    v = await reg("bob");
  await reg("evil", "admin", 403);
  await post("", "list", {}, 401);
  await post(a, "list", {}, 403, "http://invalid");
  const j = { title: "Test", qty: 1, pay: 10000, kind: "web" };
  await post(w, "create", j, 403);
  await post(b, "create", j);
  assert.equal((await post(other, "list")).jobs.length, 0);
  const id = { id: 1 };
  const race = await Promise.all(
    [w, v].map((cookie) =>
      fetch(origin + "/api/claim", {
        method: "POST",
        headers: { cookie, origin, "content-type": "application/json" },
        body: JSON.stringify(id),
      }),
    ),
  );
  assert.deepEqual(race.map((r) => r.status).sort(), [200, 409]);
  console.log("PASS race");
  const winner = race[0].ok ? w : v,
    loser = winner === w ? v : w;
  const sub = { ...id, body: "Nice", stars: 5 };
  await post(winner, "submit", { ...sub, stars: 6 }, 400);
  await post(winner, "submit", sub);
  await post(b, "approve", id, 403);
  await post(a, "reject", { ...id, note: "retry" });
  await post(loser, "claim", id);
  await post(loser, "submit", sub, 400);
  await post(loser, "submit", { ...sub, body: "Works" });
  await post(a, "approve", { id: 2 });
  await post(a, "approve", { id: 2 }, 409);
  assert.equal((await post(loser, "list")).balance, 10000);
  await post(loser, "withdraw", { amount: 99999 }, 400);
  await post(loser, "withdraw", { amount: 5000 });
  await post(a, "deny", { id: 2 });
  assert.equal((await post(loser, "list")).balance, 10000);
  const p = { title: "Cafe", url: "https://maps.app.goo.gl/test" };
  await post(b, "place", p);
  await post(b, "place", p, 400);
  await post(a, "plan", { id: 2, plan: "Basic" });
  await post(b, "place", p);
  assert((await post(b, "list")).places[0].qr.startsWith("data:image/png"));
  const snap = (await post(a, "backup")).message;
  await post(b, "remove", id);
  const closed = require("events").once(server, "exit");
  server.kill();
  await closed;
  require("child_process").execFileSync(
    process.execPath,
    ["restore.js", snap],
    { env: { ...process.env, RH_DATA: dir } },
  );
  await start();
  const c = await post("", "login", { name: "shop", password: "1234567890" });
  assert.equal((await post(c, "list")).places.length, 2);
  await post(c, "logout");
  await post(c, "list", {}, 401);
  console.log("PASS restart+restore");
}
test()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.kill());
