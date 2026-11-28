// The societies of design/social.md, section 5: "The range: societies and what each is built from". See ../library.js for the form of an entry.
// Each is written whole in the notation, on a body the sheet allows, and run beside the same animals living without the arrangement.
//
// Three things about how these programs are written down:
//   settings   The notation has no place for the settings of a whole species (way of breeding, brood mix, eggs, what breeding costs)
//              or for the bodies of forms. Each program gives them at its head on lines that start with #, which the reader skips:
//                # Species: one breeder with helpers; once and lay for life
//                # Brood mix: male 0.1, worker 0.9          # Brood rule: when see creature: soldier 1
//                # Form queen: brood 1, gut 0.3             # Breeder: queen
//              design() below reads them back, so that the text is the whole design and a plainer version can differ in its settings.
//   brackets   The reader cannot take two settings in one bracket, "(strong, sprinting)": it strips the comma before it reads the bracket.
//              read() below puts that right, and an entry that needs it is given its brain in the rig's form with the gap named.
//   blocks     A block (Female, Male, or a form) runs to the next block or the end, so the lines every form shares come first.
const S = require('../../rig/script.js');
module.exports = ({ entry, species, World, I, spawn, step, run, hunted, mean, TAU, MIND }) => {
const FROM = 'social.md, section 5';
const BRACKET = 'two settings in one bracket, as in "(strong, sprinting)": the reader strips the comma before it reads the bracket';
const SET = { weak: ['str', 'weak'], strong: ['str', 'strong'], creeping: ['pace', 'creep'], sprinting: ['pace', 'sprint'], quickly: ['speed', 'quickly'], slowly: ['speed', 'slowly'], normally: ['speed', 'normally'], close: ['dist', 'close'], mid: ['dist', 'mid'], far: ['dist', 'far'], 'far apart': ['dist', 'far'], tight: ['turn', 'tight'], wide: ['turn', 'wide'], medium: ['turn', 'medium'], habit: ['habit', true], facing: ['aim', 'facing'], 'the one it is facing': ['aim', 'facing'] };
// the reader of the notation, with a bracket of several settings put right: the first is left for the reader and the rest are set on the instinct it makes
function read(text) { const extra = []; let k = 0; const lines = text.split('\n').map((line) => { if (!line.includes('→') || line.trim().startsWith('#')) return line; const i = k++; return line.replace(/\(([^)]*,[^)]*)\)/, (m, inner) => { const ps = inner.split(',').map((x) => x.trim()); extra[i] = ps.slice(1); return '(' + ps[0] + ')'; }); });
  const brain = S.brainOf(lines.join('\n')); extra.forEach((ps, i) => { for (const p of ps) { if (!SET[p]) throw new Error('not a setting: ' + p); brain.instincts[i][SET[p][0]] = SET[p][1]; } }); return brain; }
// the settings of the species and the bodies of its forms, from the # lines at the head of a program
const OPT = { way: ['alone', 'in pairs', 'one breeder with helpers', 'both sexes in one', 'splitting'], mating: ['each time', 'once and lay for life'], cost: ['nothing', 'the mother dies after laying', 'the father dies after mating'], eggs: ['many small', 'a few large'], where: ['laid', 'kept inside until they hatch'], hatch: ['hatch at once', 'wait for a season'], lay: ['once, with everything', 'repeatedly'], sleep: ['adults sleep through a season', 'no sleep'] };
const val = (v) => (v === 'yes' ? true : v === 'no' ? false : isNaN(+v) ? v : +v), pairsOf = (s) => s.split(',').map((x) => x.trim()).filter(Boolean).map((x) => { const i = x.lastIndexOf(' '); return [x.slice(0, i), val(x.slice(i + 1))]; });
const mixOf = (s) => { const mix = {}; for (const [k, v] of pairsOf(s)) { if (k === 'male') mix.male = v; else (mix.forms || (mix.forms = {}))[k] = v; } return mix; };
function design(text) { const breed = {}, forms = {}; let m;
  for (const raw of text.split('\n')) { const t = raw.trim(); if (!t.startsWith('#')) continue;
    if ((m = /^# Species: (.*)$/.exec(t))) for (const x of m[1].split(';').map((y) => y.trim()).filter(Boolean)) { const key = Object.keys(OPT).find((k) => OPT[k].includes(x)); if (!key) throw new Error('not a setting of a species: ' + x); breed[key] = x; }
    else if ((m = /^# Brood mix: (.*)$/.exec(t))) breed.mix = Object.assign({ male: 0.5 }, mixOf(m[1]));
    else if ((m = /^# Brood rule: when (.*): (.*)$/.exec(t))) (breed.rule || (breed.rule = [])).push({ when: m[1], mix: Object.assign({ male: 0.5 }, mixOf(m[2])) });
    else if ((m = /^# Breeder: (\w+)$/.exec(t))) breed.breeder = m[1];
    else if ((m = /^# Form (\w+): (.*)$/.exec(t))) forms[m[1]] = { sheet: Object.fromEntries(pairsOf(m[2])) }; }
  return { breed, forms }; }
// a species from a program: its instincts through read(), its settings through design()
const make = (kind, text, sheet = {}, more = {}) => species(kind, read(text), sheet, Object.assign(design(text), more));
// an entry. Where the reader stops at a bracket, the brain is given in the rig's form and the gap is named. run() is always handed the text
const soc = (e) => { let brain = null; try { S.brainOf(e.text); } catch (err) { if (/^not a setting: .* {2}/.test(err.message)) brain = () => Object.assign(read(e.text), { text: e.text }); } const own = e.run;
  entry(Object.assign({ from: FROM }, e, brain ? { brain, gap: e.gap ? BRACKET + '; ' + e.gap : BRACKET } : {}, { run: (t, s) => own(typeof t === 'string' ? t : t.text, s) })); };

// ---- pieces many programs share
const FEED = `
    smell plant → approach                            only when a little hungry
    touch plant → bite
    always → wander (weak)`;
const PAIR = `
    see my kind → approach                            only when fertile
    touch my kind → mate
    feel gravid → lay`;
// the same, where a program tells the sexes apart, so that one that is ready goes to one of the other sex. Blocks come last in a program
const SEXES = `
    Female
      see male → approach                             only when fertile
      touch male → mate
    Male
      see female → approach                           only when fertile
      touch female → mate`;
const MATES = `
    feel gravid → lay` + SEXES;
// other kinds that share the world: an animal that eats every egg it finds, and a hunter of whatever is smaller than itself
const EGGER = `
    see egg → approach
    touch egg → bite
    always → wander (weak)`;
const HUNTER = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`;
const egger = (w, at = {}) => spawn(w, make('Egger', EGGER, { size: 0.75 }), at);
const hunter = (w, at = {}, sheet = {}) => spawn(w, make('Hunter', HUNTER, Object.assign({ size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }, sheet)), Object.assign({ energy: 0.9 }, at));
// plenty of food, for where food is not the point: the patch the mechanics tests of breeding use
const plenty = (w, x, y) => w.patch('plant', x, y, 50, { cap: 30, rate: 0.3, wear: 0 });
// counts
const born = (w, kind, founders) => w.creatures.filter((c) => c.kind === kind && !founders.includes(c)).length;
const eggsOf = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;
const ring = (n, cx, cy, r, f) => { for (let i = 0; i < n; i++) f(cx + Math.cos(i / n * TAU) * r, cy + Math.sin(i / n * TAU) * r, i); };

// ---------------- 1. Loner with a territory
const LONER = `
    # Species: in pairs; wait for a season`;
soc({ name: 'Loner with a territory', unit: 'eggs laid in 3000 beats by six loners', atLeast: 12,
  note: 'It does what it says and loses by it: 12 eggs against 36 and 32. On grounds of the ordinary richness it is 32 against 60 and 61. The threat and the marks keep the six apart, but nothing they keep is short on this time scale: a ground that two feed on is worn down by the end and nobody has yet gone hungry, and the loners lose more matings to their own threats than they gain in food. A first writing, in which the owner bit what it chased, killed two to four of the six. social.md section 13 found the same in another stand-in: spacing out did not protect the food.',
  says: 'Each settles on a feeding ground, marks round it and drives its own kind off with a threat; two come together only when both are ready to mate',
  text: `${LONER}
    Mood
      Mine: Place, lingers until calmed
    Signals
      Edge: a mark that lasts
      Off: a display
    touch plant → raise Mine                          not when Mine
    my Mine place → stay near (mid)
    sometimes → mark "Edge"                           only when Mine, not when near my Mine place
    smell another home's mark Edge → move away        not when Mine
    see my kind → approach (sprinting)                only when Mine, not when fertile
    see my kind → show "Off" (strong)                 only when Mine, not when fertile
    see my kind showing "Off" → move away (strong, sprinting)      not when near my Mine place${FEED}${MATES}`,
  plainer: { 'no territory, each for itself': LONER + FEED + MATES, 'a home range with no marks and no chasing': `${LONER}
    Mood
      Mine: Place, lingers until calmed
    touch plant → raise Mine                          not when Mine
    my Mine place → stay near (mid)${FEED}${MATES}` },
  // six small feeding grounds, each of which grows about what one animal eats, and six loners, each hatched at a home of its own. Their eggs wait for spring, so the six are all there is
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = make('Loner', text), cs = []; ring(6, 150, 150, 95, (x, y) => w.patch('plant', x, y, 12, { cap: 3, rate: 0.005 }));
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 120, y: 90 + w.rnd() * 120, energy: 0.6, sex: i % 2 ? 'male' : 'female', home: i + 1 })); run(w, 3000); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 2. Pair for life, both parents tend
const BOND = `
    Mood
      Mate: Bond, lingers until calmed
    just mated → raise Mate (quickly)
    see my kind → approach                            only when fertile, not when Mate
    touch my kind → mate                              not when Mate
    my Mate one → stay near (close)
    touch my Mate one → mate
    feel gravid → lay`;
const CARE = `
    see an egg to carry → stay near (close)           not when a little hungry
    touch an egg to carry → tend
    see a young one → stay near (close)               not when a little hungry
    touch a young one → give                          not when hungry
    see smaller creature → approach (strong, sprinting)      only when near an egg to carry
    touch smaller creature → bite (strong)`;
soc({ name: 'Pair for life, both parents tend', unit: 'young alive after 900 beats, from two pairs', atLeast: 8,
  says: 'Two that have mated stay together. Both sit by the eggs, tend them, go for anything small that comes near, and feed the young',
  text: BOND + CARE + FEED,
  plainer: { 'lay and leave': FEED + MATES, 'the mother alone tends': `${BOND}${FEED}
    Female${CARE}` },
  // two pairs with plenty of food, and two small animals that eat every egg they find
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Pair', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 80 + (i >> 1) * 40 + (i % 2) * 5, y: 100, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); egger(w); egger(w); run(w, 900); return born(w, 'Pair', cs); } });

// ---------------- 3. Harem
const HERD = `
    # Species: in pairs; wait for a season`;
const HAREM_F = `
    feel gravid → lay
    Female
      see male → approach                             only when fertile
      touch male → mate`;
soc({ name: 'Harem', unit: 'eggs laid in 1500 beats by four females', atLeast: 16,
  says: 'One male stays with the females and mates with them. He runs at any other male that comes near and threatens it, and the beaten ones keep away',
  text: `${HERD}
    Moods
      Holder: lingers a long time
      Beaten: lingers a long time
    Signal
      Off: a display${FEED}${HAREM_F}
    Male
      see female → stay near (close)                  not when Beaten
      touch female → raise Holder (slowly)
      touch female → mate
      see male → approach (sprinting)                 only when Holder
      see male → show "Off" (strong)                  only when Holder
      touch male → bite                               only when Holder
      see male showing "Off" → raise Beaten (quickly)      not when Holder
      just bitten → raise Beaten (quickly)
      feel Beaten → calm Holder (quickly)
      see male → move away (strong, sprinting)        only when Beaten`,
  plainer: { 'the males all stay with the females and do not fight': `${HERD}${FEED}${HAREM_F}
    Male
      see female → stay near (close)
      touch female → mate`, 'they meet only to mate': HERD + FEED + MATES },
  // four females and three males on one feeding ground, which is not enough for seven. Their eggs wait for spring, so the seven are all there is
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Herd', text), cs = []; w.patch('plant', 100, 100, 30);
    for (let i = 0; i < 7; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.6, sex: i < 4 ? 'female' : 'male' })); run(w, 1500); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 4. Display ground
const LEK = `
    # Species: in pairs; wait for a season`;
soc({ name: 'Display ground', unit: 'eggs laid in 2000 beats by four females', atLeast: 12,
  says: 'The males come together where one of them calls, and show. A female that is ready goes to the ground, picks the biggest that is showing, mates and leaves',
  text: `${LEK}
    Signals
      Here: a call heard far
      Fine: a display${FEED}
    feel gravid → lay
    Male
      feel fertile → call "Here"
      hear "Here" → approach
      see male → stay near (close)
      see female → show "Fine" (strong)
      touch female → mate
    Female
      hear "Here" → approach                          only when fertile
      see the biggest male showing "Fine" → approach (strong)      only when fertile
      touch male → mate`,
  plainer: { 'they meet by chance': LEK + FEED + MATES, 'each male calls from wherever he is': `${LEK}
    Signal
      Here: a call heard far${FEED}
    feel gravid → lay
    Male
      feel fertile → call "Here"
      touch female → mate
    Female
      hear "Here" → approach                          only when fertile
      touch male → mate` },
  // wide country with four feeding grounds, and four of each sex scattered over it. Their eggs wait for spring
  run: (text, s) => { const w = new World(500, s, { light: 1, torus: true }), kind = make('Lek', text, { voice: 1 }), cs = []; ring(4, 250, 250, 125, (x, y) => w.patch('plant', x, y, 25));
    for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { energy: 0.6, sex: i < 4 ? 'female' : 'male' })); run(w, 2000); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 5. One female, many males
const MALECARE = `
    Male
      see female → approach                           not when Brooding
      touch female → mate                             not when Brooding
      touch an egg to carry → raise Brooding (quickly)
      see an egg to carry → stay near (close)         not when a little hungry
      touch an egg to carry → tend
      see smaller creature → approach (strong, sprinting)      only when Brooding
      touch smaller creature → bite (strong)          only when Brooding
    Female
      touch male → mate
      see stranger → approach (sprinting)
      touch stranger → bite`;
soc({ name: 'One female, many males', unit: 'young alive after 900 beats', atLeast: 6,
  says: 'She mates with a male and leaves him a clutch. He sits on it, tends it and goes for anything small that comes near, and she goes on to the next male. She drives off any other female',
  text: `
    # Brood mix: male 0.75
    Mood
      Brooding: lingers a while${FEED}
    feel gravid → lay${MALECARE}`,
  plainer: { 'the males do not tend': `
    # Brood mix: male 0.75${FEED}${MATES}`, 'as many females as males, in plain pairs': FEED + MATES },
  // four hatched at one home, with plenty of food, three of them males where the brood mix says so, and two small animals that eat every egg they find
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Jacana', text), males = Math.round(4 * ((design(text).breed.mix || {}).male ?? 0.5)), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.8, sex: i < males ? 'male' : 'female', home: 1 })); egger(w); egger(w); run(w, 900); return born(w, 'Jacana', cs); } });

// ---------------- 6. Mass spawning
soc({ name: 'Mass spawning', unit: 'young alive after 1000 beats, from six spawners', atLeast: 10,
  says: 'Each has a slow rhythm of its own and shows when it is up. Seeing another show hurries its own, so that soon all are up together, and they lay only then: every clutch on the same night',
  text: `
    Mood
      Spawn: Rhythm 400
    feel spring → hurry Spawn (slowly)
    always → show "ripe"                              only when Spawn
    see my kind showing "ripe" → hurry Spawn (quickly)      not when Spawn
    feel gravid → lay                                 only when Spawn${FEED}${SEXES}`,
  plainer: { 'each lays when she is ready': FEED + MATES, 'each lays on a rhythm of her own': `
    Mood
      Spawn: Rhythm 400
    feel gravid → lay                                 only when Spawn${FEED}${SEXES}` },
  // six with plenty of food, each ready to lay at a time of her own, and two small animals that eat every egg they find
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Spawner', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 6; i++) { cs.push(spawn(w, kind, { x: 80 + w.rnd() * 40, y: 80 + w.rnd() * 40, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); cs[i].nextLay = Math.floor(w.rnd() * 300); } egger(w); egger(w); run(w, 1000); return born(w, 'Spawner', cs); } });

// ---------------- 7. One brood and die
const BURROW = `
    see my kind → approach                            only when fertile
    touch my kind → mate
    feel gravid → dig                                 not when covered
    feel gravid → lay                                 only when covered${FEED}`;
soc({ name: 'One brood and die', unit: 'young alive 600 beats into spring', atLeast: 6,
  says: 'In autumn she digs in, lays everything she has in one clutch and dies. The eggs lie in the ground through a winter that kills every adult, and hatch in spring',
  text: `
    # Species: in pairs; the mother dies after laying; once, with everything; wait for a season${BURROW}`,
  plainer: { 'she lives and lays again, and the eggs hatch at once': `
    # Species: in pairs${BURROW}`, 'the eggs wait for spring, and she lives to lay again': `
    # Species: in pairs; wait for a season${BURROW}` },
  // two pairs late in autumn, with food. Then a winter of hard frost with nothing to eat, and then spring, when the food comes back
  run: (text, s) => { const w = new World(160, s, { light: 1, t0: 3 * 4800 - 700 }), kind = make('Annual', text), cs = []; let food = w.patch('plant', 80, 80, 40);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 70 + w.rnd() * 20, y: 70 + w.rnd() * 20, energy: 0.8, sex: i % 2 ? 'male' : 'female' }));
    for (let i = 0; i < 700 + 4800 + 600; i++) { if (w.season === 'winter' && !w.freezing) { w.frost(true); w.patches = []; for (const it of w.items.filter((x) => x.kind === 'plant')) w.take(it); } if (w.season === 'spring' && w.freezing) { w.frost(false); w.patch('plant', 80, 80, 40); } step(w); } return born(w, 'Annual', cs); } });

// the helpers, for anyone who wants to run one of these programs by hand
return { read, design, make, egger, hunter, FEED, PAIR, EGGER, HUNTER };
};
