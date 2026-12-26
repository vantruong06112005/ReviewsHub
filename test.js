const assert = require("node:assert/strict"),
  fs = require("fs"),
  path = require("node:path"),
  { spawn } = require("child_process"),
  { DatabaseSync } = require("node:sqlite");
const dir = fs.mkdtempSync(require("os").tmpdir() + "/rh-"),
  origin = "http://127.0.0.1:31978";
const legacy = new DatabaseSync(path.join(dir, "hub.db"));
legacy.exec(
  "CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT UNIQUE,hash TEXT,role TEXT,plan TEXT DEFAULT 'Free')",
);
legacy.close();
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
  const migrated = new DatabaseSync(path.join(dir, "hub.db"));
  assert(
    migrated
      .prepare("PRAGMA table_info(users)")
      .all()
      .some((column) => column.name === "locked"),
  );
  assert(
    ["sid", "created", "agent"].every((name) =>
      migrated.prepare("PRAGMA table_info(sessions)").all().some((column) => column.name === name),
    ),
  );
  assert(migrated.prepare("PRAGMA table_info(jobs)").all().some((column) => column.name === "status"));
  migrated.close();
  console.log("PASS legacy schema migration");
  const reg = (name, role = "worker", status) =>
    post("", "register", { name, role, password: "1234567890" }, status);
  const a = await reg("root");
  for (let i = 0; i < 5; i++)
    await post("", "login", { name: "root", password: "wrong-password" }, 401);
  await post("", "login", { name: "root", password: "wrong-password" }, 429);
  await post("", "login", { name: "root", password: "1234567890" }, 429);
  const b = await reg("shop", "business"),
    other = await reg("store", "business"),
    w = await reg("alice"),
    v = await reg("bob"),
    charlie = await reg("charlie");
  await post("", "login", { name: "shop", password: "1234567890" });
  await reg("evil", "admin", 403);
  await post("", "list", {}, 401);
  await post(a, "list", {}, 403, "http://invalid");
  const j = { title: "Test", qty: 1, pay: 10000, kind: "web" };
  await post(w, "create", j, 403);
  await post(b, "create", j);
  await post(other, "campaign", { id: 1, action: "paused" }, 404);
  await post(other, "campaign-edit", { id: 1, title: "Other", qty: 2, pay: 2000 }, 404);
  await post(w, "campaign", { id: 1, action: "paused" }, 403);
  await post(w, "campaign-edit", { id: 1, title: "Worker", qty: 2, pay: 2000 }, 403);
  await post(b, "campaign", { id: 1, action: "paused" });
  assert.equal((await post(w, "list")).jobs.length, 0);
  await post(w, "claim", { id: 1 }, 409);
  await post(b, "campaign-edit", { id: 1, title: "Updated test", qty: 2, pay: 12000 });
  const edited = (await post(b, "list")).jobs[0];
  assert.equal(edited.title, "Updated test");
  assert.equal(edited.pay, 12000);
  await post(b, "campaign-edit", { id: 1, title: "Updated test", qty: 1, pay: 12000 });
  await post(b, "campaign", { id: 1, action: "active" });
  assert.equal((await post(other, "list")).jobs.length, 0);
  await post(a, "account", { id: 1, locked: true }, 400);
  await post(b, "account", { id: 3, locked: true }, 403);
  await post(a, "account", { id: 3, locked: true });
  await post(other, "list", {}, 401);
  await post("", "login", { name: "store", password: "1234567890" }, 401);
  const lockedUsers = await post(a, "list");
  assert.equal(lockedUsers.users.find((x) => x.id === 3).locked, 1);
  await post(a, "account", { id: 3, locked: false });
  const restoredOther = await post("", "login", { name: "store", password: "1234567890" });
  assert.equal((await post(restoredOther, "list")).jobs.length, 0);
  const c2 = await post("", "login", { name: "charlie", password: "1234567890" });
  await post(charlie, "password", { currentPassword: "incorrect-password", newPassword: "new-password-123" }, 401);
  await post(charlie, "password", { currentPassword: "1234567890", newPassword: "new-password-123" });
  await post(charlie, "list", {}, 401);
  await post(c2, "list", {}, 401);
  await post("", "login", { name: "charlie", password: "1234567890" }, 401);
  const c3 = await post("", "login", { name: "charlie", password: "new-password-123" });
  await post(c3, "list");
  const c4 = await post("", "login", { name: "charlie", password: "new-password-123" });
  await post(c3, "logout-all");
  await post(c3, "list", {}, 401);
  await post(c4, "list", {}, 401);
  const c5 = await post("", "login", { name: "charlie", password: "new-password-123" });
  await post(c5, "list");
  const c6 = await post("", "login", { name: "charlie", password: "new-password-123" });
  const sessions = (await post(c6, "list")).sessions;
  assert.equal(sessions.length, 2);
  assert.equal(sessions.filter((session) => session.current).length, 1);
  await post(c6, "session", { sessionId: sessions.find((session) => !session.current).id });
  await post(c5, "list", {}, 401);
  await post(c6, "session", { sessionId: sessions.find((session) => session.current).id });
  await post(c6, "list", {}, 401);
  await post(a, "account", { id: 3, locked: true });
  const restarted = require("events").once(server, "exit");
  server.kill();
  await restarted;
  await start();
  await post("", "login", { name: "store", password: "1234567890" }, 401);
  await post(a, "account", { id: 3, locked: false });
  const afterRestart = await post("", "login", { name: "store", password: "1234567890" });
  await post(afterRestart, "list");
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
  assert.equal((await post(winner, "list")).jobs.length, 1);
  assert.equal((await post(loser, "list")).jobs.length, 0);
  await post(loser, "release", id, 409);
  await post(winner, "release", id);
  await post(loser, "claim", id);
  await post(loser, "release", id);
  await post(winner, "claim", id);
  await post(b, "campaign", { id: 1, action: "paused" });
  await post(b, "campaign-edit", { id: 1, title: "Late edit", qty: 2, pay: 100 }, 400);
  await post(b, "campaign", { id: 1, action: "active" });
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
  assert.equal((await post(loser, "list")).balance, 12000);
  await post(loser, "withdraw", { amount: 99999 }, 400);
  await post(loser, "withdraw", { amount: 5000 });
  await post(a, "deny", { id: 2 });
  assert.equal((await post(loser, "list")).balance, 12000);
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
  .finally(async () => {
    if (server && server.exitCode === null) {
      const exited = require("events").once(server, "exit");
      server.kill();
      await exited;
    }
    fs.rmSync(dir, { recursive: true, force: true });
  });
