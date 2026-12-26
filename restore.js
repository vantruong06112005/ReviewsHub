const fs = require("node:fs"),
  path = require("node:path"),
  { DatabaseSync } = require("node:sqlite");
const dir = path.resolve(process.env.RH_DATA || "data");
const name = process.argv[2];
if (!/^snapshot-\d+\.db$/.test(name)) throw Error("Invalid backup name");
const target = path.join(dir, "hub.db"),
  src = path.join(dir, name),
  stage = path.join(dir, "restore-" + Date.now() + ".db");
fs.copyFileSync(src, stage, fs.constants.COPYFILE_EXCL);
const db = new DatabaseSync(stage);
if (db.prepare("pragma integrity_check").get().integrity_check !== "ok")
  throw Error("Bad database");
for (const t of [
  "users",
  "jobs",
  "answers",
  "ledger",
  "logs",
  "sessions",
  "places",
])
  db.prepare("SELECT count(*) FROM " + t).get();
db.exec("DELETE FROM sessions");
db.close();
if (["-wal", "-shm", "-journal"].some((x) => fs.existsSync(target + x)))
  throw Error("Check database before restoring");
const old = path.join(dir, "before-restore-" + Date.now() + ".db");
if (fs.existsSync(target))
  fs.copyFileSync(target, old, fs.constants.COPYFILE_EXCL);
fs.renameSync(stage, target);
console.log("Restored", name);
