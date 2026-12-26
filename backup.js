const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const dir = path.resolve(process.env.RH_DATA || 'data');
const source = path.join(dir, 'hub.db');
if (!fs.existsSync(source)) throw Error('Database not found: ' + source);
let target;
do {
  target = path.join(dir, 'snapshot-' + Date.now() + '.db');
} while (fs.existsSync(target));

const db = new DatabaseSync(source);
db.prepare('VACUUM INTO ?').run(target);
db.close();
const check = new DatabaseSync(target, { readOnly: true });
const result = check.prepare('PRAGMA integrity_check').get().integrity_check;
check.close();
if (result !== 'ok') throw Error('Backup integrity check failed: ' + result);
console.log('Backup created and verified: ' + path.basename(target));
