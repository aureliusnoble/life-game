// Writes the tables of design/mechanics.md sections 1, 2b, 2c and 2d again from the results the suites keep, leaving every other line as it is.
// Run with `node design/checks/mech/record.js` after the suites (`mechaudit.js body | acts | moods | species`).
const fs = require('fs'), path = require('path'), SHEET = require('../../sheet/sheet.js');
const file = path.join(__dirname, '../../mechanics.md'), read = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, n + '-results.json'), 'utf8'));
const f = (x) => (x === null || x === undefined ? '?' : Math.abs(x) >= 100 ? String(Math.round(x)) : String(Math.round(x * 10) / 10));
const told = (r) => (r.neighbourName ? r.neighbourName + ': ' + (r.ownWith !== null && r.ownWith !== undefined ? f(r.ownWith) + ' against ' + f(r.neighbour) + ' ' + (r.ownUnit || r.unit) : f(r.neighbour) + ' in the same setting') : '');
const fail = (r) => '**Fails: ' + (!r.changes ? 'changes nothing' : !r.pays ? 'does not pay' : 'not told from ' + r.neighbourName) + '**';
const label = (r) => { const s = SHEET.LABEL[r.id] || r.id; return (s[0].toUpperCase() + s.slice(1)) + (r.option ? ': ' + r.option : ''); };
const bodyRow = (r) => '| ' + label(r) + (r.pass ? '' : ' ' + fail(r)) + ' | ' + r.setting + ' | ' + f(r.with) + ' against ' + f(r.without) + ' ' + r.unit + ' | ' + told(r) + ' | ' + r.seen + ' |';
const wordRow = (r) => '| ' + r.id + ' | ' + (r.pass ? 'Passes' : fail(r)) + ' | ' + r.setting + ' | ' + f(r.with) + ' against ' + f(r.without) + ' ' + r.unit + ' | ' + told(r) + ' | ' + r.seen + ' |';
let md = fs.readFileSync(file, 'utf8');
// in the section that starts at `heading`, put `rows` in place of the rows of the first table whose head begins with `head`, and write the count into its "Result" line
function table(heading, head, rows, result) { const s0 = md.indexOf(heading); if (s0 < 0) throw new Error('no section ' + heading); const h = md.indexOf(head, s0), sep = md.indexOf('\n', md.indexOf('\n', h) + 1) + 1; let end = sep; while (md.startsWith('|', end)) end = md.indexOf('\n', end) + 1;
  md = md.slice(0, sep) + rows.join('\n') + '\n' + md.slice(end); const r0 = md.indexOf('**Result:', s0); if (r0 > 0 && r0 < h) { const r1 = md.indexOf('\n', r0); md = md.slice(0, r0) + result + md.slice(r1); } }
const B = read('body'), A = read('acts'), M = read('moods'), S = read('species'), n = (X) => X.filter((r) => r.pass).length, said = (X, tail) => '**Result: ' + n(X) + ' of ' + X.length + (n(X) === X.length ? ' pass.**' : ' pass.** ' + tail);
table('## 1. Bodies', '| Choice |', B.map(bodyRow), '**Result: ' + n(B) + ' of ' + B.length + ' tests pass, covering all ' + new Set(B.map((r) => r.id)).size + ' choices.** Where a choice has options that do different things, each option has its own test.');
table('### 2b.', '| Word |', A.map(wordRow), said(A, 'The ones that fail are in the table after this one.'));
table('### 2c.', '| Word |', M.map(wordRow), said(M, 'See the findings below.'));
table('### 2d.', '| Word |', S.map(wordRow), said(S, 'See the findings below.'));
fs.writeFileSync(file, md); console.log('bodies ' + n(B) + '/' + B.length + ', acts ' + n(A) + '/' + A.length + ', moods ' + n(M) + '/' + M.length + ', species ' + n(S) + '/' + S.length);
