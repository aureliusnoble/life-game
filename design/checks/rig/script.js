// A brain as it is written in design/neural-blocks.md, turned into the rig's form.
// The library of behaviours (design/checks/mech/library.js) is kept in this notation, so that what is tested is what a player would read.
//
//   Moods
//     Fear: lingers a long time, kicks in high, Bond
//     Watchful: Born with 0.2, each its own kick-in point
//   Signals
//     Prey!: a call heard far
//   see bigger creature → move away (strong, sprinting)     not when very hungry
//   hear no "Here" → wander          smell a stranger's "Nest" → move away
//   Female
//     feel fertile → call "Here"
//   All
//     always → wander (weak)
//
// A line with one capitalised word starts a block of instincts for that sex (Female, Male), that stage of life (Young, Adult, Old) or that form (any other word).
// The block is the lines indented under it. Where a text does not indent, it runs to the next such line; "All" ends it.
// The settings of a whole species, the mix of a brood and the body of a form are not written here: they are chosen in the designer, and a library entry gives them beside the text.
const { I } = require('./mind.js'), SENSES = require('./senses.js');
const STR = ['weak', 'strong'], PACE = { creeping: 'creep', sprinting: 'sprint' }, SPEED = ['quickly', 'slowly', 'normally'], DIST = { close: 'close', mid: 'mid', far: 'far', 'far apart': 'far' }, TURN = ['tight', 'wide'], WHICH = ['biggest', 'smallest', 'weakest', 'lone', 'oldest', 'youngest'];
const CAP = { moods: 6, instincts: 24, conditions: 2 };      // the cap that keeps a brain readable (neural-blocks, section 18). Placeholders
let MOODS = new Set();
// "feel" is two things in the documents: a feeling of the animal's own ("feel hungry", "feel Fear") and the sense of movement ("feel movement", "feel upstream").
// It is a feeling when it is one of the listed feelings, a mood, the ground it stands on or its form. Anything else is left to the sense, which says so if it has no rule for it
const isFeeling = (x) => { const t = x.replace(/^(a little |very )/, ''); return SENSES.FEELINGS.includes(t) || MOODS.has(t) || /^[A-Z]/.test(t) || /^(on|form) /.test(t); };
function when(text) { let t = text.trim().replace(/\s+/g, ' '); const f = /^feel (.+)$/.exec(t); if (f && isFeeling(f[1])) t = 'am ' + f[1];
  t = t.replace(/^hear (no )?"([^"]+)"$/, 'hear $1a call $2').replace(/^smell (no )?(mine |my |my kind's |my home's |another home's |a stranger's )?"([^"]+)"$/, (m, no, whose, name) => 'smell ' + (no || '') + (whose === 'mine ' ? 'my ' : whose || "my kind's ") + 'mark ' + name);
  t = t.replace(/^(touch |near |see )?my (\w+) place$/, (m, r, mood) => (r ? r + 'my ' + mood + ' place' : 'see toward my ' + mood + ' place')).replace(/^my (\w+) one$/, 'see my $1 one');
  t = t.replace(/ showing$/, ' showing any').replace(/ showing "([^"]+)"$/, ' showing $1'); for (const k of WHICH) t = t.replace(new RegExp('^(\\w+) ' + k + ' '), '$1 the ' + k + ' '); return t; }
const act = (text) => text.trim().replace(/\s+/g, ' ').replace(/^(call|mark|show) "([^"]+)"$/, '$1 $2').replace(/^build (nest|wall|larder)$/, 'build a $1');
// a condition is a feeling ("hungry", "feel Fear", "not when very cold") or something noticed ("see bigger creature", "feel movement")
const condOf = (c) => { c = c.trim().replace(/\s+/g, ' '); const f = /^feel (.+)$/.exec(c); if (f && isFeeling(f[1])) return f[1]; return /^(see|near|far|touch|hear|smell|feel) /.test(c) ? when(c) : c; };
function instinct(line, extra = []) { const [left, right0] = line.split('→'); if (right0 === undefined) throw new Error('not an instinct: ' + line); let right = right0; const o = { only: extra.slice(), not: [], more: [], less: [] };
  const par = /\(([^)]*)\)/.exec(right); if (par) { right = right.replace(par[0], ' '); for (const p of par[1].split(',').map((x) => x.trim()).filter(Boolean)) { if (STR.includes(p)) o.str = p; else if (PACE[p]) o.pace = PACE[p]; else if (SPEED.includes(p)) o.speed = p; else if (DIST[p]) o.dist = DIST[p]; else if (TURN.includes(p)) o.turn = p; else if (p === 'habit') o.habit = true; else if (p === 'facing' || p === 'the one it is facing') o.aim = 'facing'; else throw new Error('not a setting: ' + p + ' in ' + line); } }      // the settings are read before the conditions, so that two in one pair of brackets are kept apart
  right = right.replace(/\b(only|not|more|less) when ([^,]+?)(?=\s*,|\s{2,}|\s+(?:only|not|more|less) when|$)/g, (m, k, c) => { o[k].push(condOf(c)); return ''; }).replace(/,/g, ' ');
  const ins = I(when(left), act(right), o); ins.block = extra.length; return ins; }
function mood(props) { const d = {}; for (const p of props.split(',').map((x) => x.trim()).filter(Boolean)) { let m; if ((m = /^lingers (.+)$/.exec(p))) d.lingers = m[1]; else if (/^kicks in/.test(p)) d.kicks = p; else if (p === 'Bond') d.bond = true; else if (p === 'Place') d.place = true; else if ((m = /^Rhythm ?(\d+)?( in step)?$/.exec(p))) d.rhythm = { period: +(m[1] || 120), random: !m[2] }; else if ((m = /^Count (\d+)$/.exec(p))) d.count = +m[1];
    else if ((m = /^Born with ([\d.]+)$/.exec(p))) d.bornWith = Object.assign(d.bornWith || {}, { share: +m[1] }); else if (/^each (with )?its own kick-in point$/i.test(p)) d.bornWith = Object.assign(d.bornWith || { share: 0 }, { ownKick: true }); else if (p === 'Catching') d.catching = true; else if (p === 'Learn') d.learn = true; else if (p === 'Takes over') d.takesOver = true; else if ((m = /^For life ?(\w+)?$/.exec(p))) d.forLife = m[1] ? { form: m[1] } : {}; else throw new Error('not a setting of a mood: ' + p); } return d; }
const STAGE = /^(Female|Male|Young|Adult|Old)$/;
function brainOf(text) { const brain = { instincts: [], moods: {}, signals: {} }; let sect = null, block = null, at = 0, deeper = null; const lines = text.split('\n').map((raw) => raw.replace(/\s+$/, '')).filter((l) => l.trim() && !l.trim().startsWith('#'));
  MOODS = new Set(); let s0 = null; for (const l of lines) { const t = l.trim(); if (/^Moods?$/.test(t)) s0 = 'moods'; else if (/^Signals?$/.test(t) || t.includes('→') || /^[A-Z]\w*$/.test(t)) s0 = null; else if (s0 === 'moods' && t.includes(':')) MOODS.add(t.split(':')[0].trim()); }      // the moods are known before the instincts are read, so that "feel Wary" is a feeling
  for (const line of lines) { const t = line.trim(), ind = line.length - line.trimStart().length;
    if (/^Moods?$/.test(t)) { sect = 'moods'; block = null; continue; } if (/^Signals?$/.test(t)) { sect = 'signals'; block = null; continue; } if (/^[A-Z]\w*$/.test(t)) { sect = null; block = /^(All|Everyone)$/.test(t) ? null : t; at = ind; deeper = null; continue; }
    if (t.includes('→')) { sect = null; if (block) { if (deeper === null) deeper = ind > at; else if (deeper && ind <= at) block = null; } brain.instincts.push(instinct(t, block ? [STAGE.test(block) ? block.toLowerCase() : 'form ' + block.toLowerCase()] : [])); continue; }
    const m = /^([^:]+):\s*(.*)$/.exec(t); if (!m) throw new Error('cannot read: ' + t); if (sect === 'signals') brain.signals[m[1].trim()] = m[2].trim(); else brain.moods[m[1].trim()] = mood(m[2]); }
  return brain; }
// does it fit the cap that keeps a brain readable? The block an instinct is written in is not one of its two conditions
const fits = (brain) => { const over = []; if (Object.keys(brain.moods).length > CAP.moods) over.push(Object.keys(brain.moods).length + ' moods'); if (brain.instincts.length > CAP.instincts) over.push(brain.instincts.length + ' instincts'); const two = (i) => (i.n.what && !SENSES.KINDS.includes(i.n.what) && !/^(species|form|one that) /.test(i.n.what) && SENSES.knownKind(i.n.what) ? 1 : 0), c = Math.max(0, ...brain.instincts.map((i) => i.only.length - (i.block || 0) + i.not.length + i.more.length + i.less.length + two(i))); /* a second kind in one notice, "a young one of my home", is one of the two */ if (c > CAP.conditions) over.push(c + ' conditions on one instinct'); return over; };
module.exports = { brainOf, instinct, when, act, fits, CAP };
