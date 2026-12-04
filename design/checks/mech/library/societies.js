// The societies of design/social.md, section 5: "The range: societies and what each is built from". See ../library.js for the form of an entry.
// Each is written whole in the notation, on a body the sheet allows, and run beside the same animals living without the arrangement.
//
// Two things about how these programs are written down:
//   settings   The notation has no place for the settings of a whole species (way of breeding, brood mix, eggs, what breeding costs)
//              or for the bodies of forms: those are chosen in the designer. Each program gives them at its head on lines that start with #, which the reader skips:
//                # Species: one breeder with helpers
//                # Brood mix: male 0.1, worker 0.9          # Brood rule: when Alarmed: soldier 0.3
//                # Form queen: brood 1, gut 0.3             # Form dwarf: size 0.7, sex male (a form can be of one sex)
//                # Breeder: queen                           # Queens at the start: 2 (read by the hives' setting)
//              design() below reads them back, so that the text is the whole design and a plainer version can differ in its settings.
//   settings of the test   Step 3.4, second round: most of these societies were first run in worlds too kind for them to have anything to do.
//              A few settings are now shared: a nesting ground that egg-eaters with noses keep coming to; a home a walk from a lean feeding ground
//              where a hunter of small things waits; a winter lived on a store; food too little for all. `settled` and `why` on an entry say how it was settled.
const S = require('../../rig/script.js');
module.exports = ({ entry, species, World, I, spawn, step, run, hunted, mean, TAU, MIND }) => {
const FROM = 'social.md, section 5';
const read = (text) => S.brainOf(text);
// the settings of the species and the bodies of its forms, from the # lines at the head of a program
const OPT = { way: ['alone', 'in pairs', 'one breeder with helpers', 'both sexes in one', 'splitting'], cost: ['nothing', 'the mother dies after laying', 'the father dies after mating'], eggs: ['many small', 'a few large'], where: ['laid', 'kept inside until they hatch'], hatch: ['hatch at once', 'wait for a season'], lay: ['once, with everything', 'repeatedly'], sleep: ['adults sleep through a season', 'no sleep'] };
const val = (v) => (v === 'yes' ? true : v === 'no' ? false : isNaN(+v) ? v : +v), pairsOf = (s) => s.split(',').map((x) => x.trim()).filter(Boolean).map((x) => { const i = x.lastIndexOf(' '); return [x.slice(0, i), val(x.slice(i + 1))]; });
const mixOf = (s) => { const mix = {}; for (const [k, v] of pairsOf(s)) { if (k === 'male') mix.male = v; else (mix.forms || (mix.forms = {}))[k] = v; } return mix; };
function design(text) { const breed = {}, forms = {}; let m;
  for (const raw of text.split('\n')) { const t = raw.trim(); if (!t.startsWith('#')) continue;
    if ((m = /^# Species: (.*)$/.exec(t))) for (const x of m[1].split(';').map((y) => y.trim()).filter(Boolean)) { const key = Object.keys(OPT).find((k) => OPT[k].includes(x)); if (!key) throw new Error('not a setting of a species: ' + x); breed[key] = x; }
    else if ((m = /^# Brood mix: (.*)$/.exec(t))) breed.mix = Object.assign({ male: 0.5 }, mixOf(m[1]));
    else if ((m = /^# Brood rule: when (.*): (.*)$/.exec(t))) (breed.rule || (breed.rule = [])).push({ when: m[1], mix: Object.assign({ male: 0.5 }, mixOf(m[2])) });
    else if ((m = /^# Breeder: (\w+)$/.exec(t))) breed.breeder = m[1];
    else if ((m = /^# Form (\w+): (.*)$/.exec(t))) { const sheet = Object.fromEntries(pairsOf(m[2])), f = { sheet }; if (sheet.sex) { f.sex = sheet.sex; delete sheet.sex; } forms[m[1]] = f; } }
  return { breed, forms }; }
// a species from a program: its instincts through the reader, its settings through design()
const make = (kind, text, sheet = {}, more = {}) => species(kind, read(text), sheet, Object.assign(design(text), more));
const soc = (e) => entry(Object.assign({ from: FROM }, e));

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
const egger = (w, at = {}, size = 0.75) => spawn(w, make('Egger', EGGER, { size }), at);
const hunter = (w, at = {}, sheet = {}) => spawn(w, make('Hunter', HUNTER, Object.assign({ size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }, sheet)), Object.assign({ energy: 0.9 }, at));
// the nesting ground: egg-eaters that find eggs by nose, range wide, keep to where they have once found eggs, and keep coming:
// one walks in from the edge every so many beats, heading for the middle of the map or for the place given
const NOSE = `
    Mood
      Found: Place, lingers until calmed
    touch egg → raise Found (quickly)
    my Found place → stay near (mid)
    smell egg → approach
    see egg → approach
    touch egg → bite
    always → wander (wide)`;
const nosy = (w, at = {}, size = 0.75) => spawn(w, make('Egger', NOSE, { size }), at);
const edge = (w) => (w.rnd() < 0.5 ? { x: w.rnd() < 0.5 ? 3 : w.size - 3, y: w.rnd() * w.size } : { x: w.rnd() * w.size, y: w.rnd() < 0.5 ? 3 : w.size - 3 });
const raids = (every, from = 0, size = 0.75, aim) => (w, i) => { if (i < from || (i - from) % every) return; const at = edge(w), [ax, ay] = aim || [w.size / 2, w.size / 2]; nosy(w, Object.assign(at, { heading: Math.atan2(ay - at.y, ax - at.x) }), size); };
// plenty of food, for where food is not the point: the patch the mechanics tests of breeding use
const plenty = (w, x, y) => w.patch('plant', x, y, 50, { cap: 30, rate: 0.3, wear: 0 });
// wide country: four broad feeding grounds on a map that wraps round, so that nobody is far from food and anybody may be far from a mate
const wide = (s) => { const w = new World(400, s, { light: 1, torus: true }); for (const [x, y] of [[100, 100], [300, 100], [100, 300], [300, 300]]) w.patch('plant', x, y, 50); return w; };
// what a setting gives an animal before the run begins: a place it knows, one it is bound to, a mood it is in
const athome = (c, x, y, mood = 'Home') => { if (mood in c.moods) { c.places[mood] = { x, y }; c.moods[mood] = 1; c.on[mood] = true; } };
const bondTo = (c, mood, o) => { if (mood in c.moods) { c.bonds[mood] = o; c.moods[mood] = 1; c.on[mood] = true; } };
const moodOn = (c, mood) => { if (mood in c.moods) { c.moods[mood] = 1; c.on[mood] = true; } };
// counts
const born = (w, kind, founders) => w.creatures.filter((c) => c.kind === kind && !founders.includes(c)).length;
const eggsOf = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;
const ring = (n, cx, cy, r, f) => { for (let i = 0; i < n; i++) f(cx + Math.cos(i / n * TAU) * r, cy + Math.sin(i / n * TAU) * r, i); };

// ---- the walk: a home a walk from a lean feeding ground, where a hunter of small things waits. It is the setting of the mechanics test of one breeder with helpers
// (../species.js). Grown animals are too big for the hunter; anything young that goes to feed is not. Egg-eaters with noses may come to the home as well
const STALK = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    see plant → stay near (mid)
    always → wander (weak)`;
const HX = 70, HY = 130;
function walk(s, o = {}) { const w = new World(260, s, { light: 1 }); w.patch('plant', 140, 130, 30, { cap: 14, rate: 0.06 }); if (o.far) w.patch('plant', 215, 130, 30, { cap: 14, rate: 0.06 });
  spawn(w, make('Stalker', STALK, { size: 1.2, mouth: 'jaws', muscle: 0.4 }), { x: 140, y: 130, energy: 0.9 }); return w; }
// a kind hatched at the home. `founders(add, design)` makes them; `raid` is the gap between egg-eaters; `kill` is the beat at which one founder of the first one's form dies;
// `flood` is the beat at which everything of the kind within 25 of the home is lost, eggs too. The count is the young alive at the end, with the eggs where `eggs` is set
function walkRun(text, s, o) { const w = walk(s, o), kind = make('Ant', text, {}, { grown: 300, old: o.old }), d = design(text), cs = [];
  const add = (form, sex, more) => { const c = spawn(w, kind, Object.assign({ x: HX + w.rnd() * 8 - 4, y: HY + w.rnd() * 8 - 4, energy: 0.8, sex, form, home: 1 }, more)); athome(c, HX, HY); cs.push(c); return c; };
  o.founders(add, d); const raid = o.raid ? raids(o.raid, o.raid, 0.75, [HX, HY]) : null;
  run(w, o.beats || 1000, (w, i) => { if (raid) raid(w, i); if (i === o.kill) { const v = cs.find((c) => c.alive && c.form === cs[0].form); if (v) MIND.die(w, v, null); }
    if (i === o.flood) { for (const c of w.creatures.slice()) if (c.kind === 'Ant' && Math.hypot(c.x - HX, c.y - HY) < 25) MIND.die(w, c, null); for (const it of w.items.slice()) if (it.kind === 'egg' && Math.hypot(it.x - HX, it.y - HY) < 25) w.take(it); } });
  return born(w, 'Ant', cs) + (o.eggs ? eggsOf(w, 'Ant') : 0); }

// ---------------- 1. Loner with a territory
const LONER = `
    # Species: in pairs; wait for a season`;
soc({ name: 'Loner with a territory', unit: 'eggs laid in 1500 beats by six loners', atLeast: 5,
  settled: 'cut', why: "It does what it says and loses by it. An owner tied to its ground and threatening its own kind meets a mate half as often, and a count over the whole kind cannot show what a holder gains from the others of its kind. Keep it as something a player may choose; do not promise that it pays. social.md section 13 found the same.",
  note: 'The threat and the marks keep the six apart, and nothing they keep is short. A first writing, in which the owner bit what it chased, killed two to four of the six. Not tried: a world where food is too little for all, in which holders might breed where sharers go hungry (Colonies at war is run there).',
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
    smell another home's "Edge" → move away           not when Mine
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
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 120, y: 90 + w.rnd() * 120, energy: 0.6, sex: i % 2 ? 'male' : 'female', home: i + 1 })); run(w, 1500); return cs.reduce((a, c) => a + c.laid, 0); } });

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
soc({ name: 'Pair for life, both parents tend', unit: 'young alive after 800 beats, from two pairs', atLeast: 8,
  settled: 'fair setting', why: "The stock egg-eater found almost no eggs. The nesting ground now has egg-eaters with noses that range wide and keep to where they have found eggs, one more every 60 beats. Tending and guarding is then worth more than twice laying and leaving, and the second parent is worth having because the first has to feed.",
  note: "With an egg-eater only every 150 beats the mother alone does as well as the two (16 young against 17.2): one guard is enough until the raids come faster than she can feed.",
  says: 'Two that have mated stay together. Both sit by the eggs, tend them, go for anything small that comes near, and feed the young',
  text: BOND + CARE + FEED,
  plainer: { 'lay and leave': FEED + MATES, 'the mother alone tends': `${BOND}${FEED}
    Female${CARE}` },
  // two pairs with plenty of food, on the nesting ground
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Pair', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 80 + (i >> 1) * 40 + (i % 2) * 5, y: 100, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); run(w, 800, raids(60)); return born(w, 'Pair', cs); } });

// ---------------- 3. Harem
const HERD = `
    # Species: in pairs; wait for a season`;
const HAREM_F = `
    feel gravid → lay
    Female
      see male → approach                             only when fertile
      touch male → mate`;
soc({ name: 'Harem', unit: 'eggs laid in 1000 beats by four females', atLeast: 10,
  settled: 'cut', why: "A harem is the holder's gain, not his kind's. All grown males of a species are one body, so the females get nothing from the winner that they would not get from any male, and the beaten males still eat. That holds in the game. Keep it as something a player may choose.",
  note: 'It was run on a ground too small for seven and came out level with males that do not fight and with meeting only to mate. A first writing, in which the holder bit, killed two of the three males.',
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
    for (let i = 0; i < 7; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.6, sex: i < 4 ? 'female' : 'male' })); run(w, 1000); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 4. Display ground
const LEK = `
    # Species: in pairs; wait for a season`;
soc({ name: 'Display ground', seeds: 30, unit: 'eggs laid in 2000 beats by four females', atLeast: 12,
  note: "Twenty maps: on ten the gain is inside the noise. Choosing the biggest male buys nothing in the rig, where one male is as good as another; what pays is that a ready female knows where the males are.",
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
  // wide country with four broad feeding grounds, and four of each sex scattered over it. Their eggs wait for spring
  run: (text, s) => { const w = wide(s), kind = make('Lek', text, { voice: 1 }), cs = [];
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
soc({ name: 'One female, many males', unit: 'young alive after 600 beats', atLeast: 3,
  settled: 'cut', why: "Run on the nesting ground beside two pairs in which both parents tend, which leave more young. A clutch hatches before she can lay the next, so one sitter is enough and the other males are idle: a second layer is worth more than a second sitter. That would hold in the game unless a clutch needs more than one sitter. Keep it as something a player may choose.",
  note: "On a run of 800 beats it was ahead of the same four with males that do not tend (8.6 young against 7.2): the care pays, the arrangement does not.",
  says: 'She mates with a male and leaves him a clutch. He sits on it, tends it and goes for anything small that comes near, and she goes on to the next male. She drives off any other female',
  text: `
    # Brood mix: male 0.75
    Mood
      Brooding: lingers a while${FEED}
    feel gravid → lay${MALECARE}`,
  plainer: { 'as many females as males, in plain pairs': FEED + MATES, 'as many females as males, in pairs where both tend': BOND + CARE + FEED },
  // four hatched at one home on the nesting ground, with plenty of food, three of them males where the brood mix says so
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Jacana', text), males = Math.round(4 * ((design(text).breed.mix || {}).male ?? 0.5)), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.8, sex: i < males ? 'male' : 'female', home: 1 })); run(w, 600, raids(150)); return born(w, 'Jacana', cs); } });

// ---------------- 6. Mass spawning
// an egg-eater that takes its time: after each egg it is full for a while. It can clear one clutch, and cannot clear every clutch at once
const SATED = `
    Mood
      Full: lingers a long time
    just ate → raise Full (quickly)
    smell egg → approach                              not when Full
    see egg → approach                                not when Full
    touch egg → bite                                  not when Full
    always → wander`;
soc({ name: 'Mass spawning', unit: 'young alive after 1000 beats, from four females and two males', atLeast: 8,
  settled: 'cut', why: "Level in three settings, the last with egg-eaters that fill up: laying together saves about as many eggs as waiting for the night costs in clutches, because a female that lays when she is ready lays four times to the spawner's three. It would pay where a female can lay only once in a season anyway, which was not run. Keep it as something a player may choose.",
  note: "Hurrying does not bring them into step in the rig: of the clutches laid after the first 400 beats, one in five had another female's within 30 beats, fewer than by chance. A rhythm written \"in step\", as a clock the season sets, is the second plainer version here and does no better. The six egg-eaters in the setting have noses and are full for a while after each egg.",
  says: 'Each has a slow rhythm of its own and shows when it is up. Seeing another show hurries its own, and they lay only when it is up: every clutch on the same night',
  text: `
    Mood
      Spawn: Rhythm 400
    feel spring → hurry Spawn (slowly)
    always → show "ripe"                              only when Spawn
    see my kind showing "ripe" → hurry Spawn (quickly)      not when Spawn
    feel gravid → lay                                 only when Spawn${FEED}${SEXES}`,
  plainer: { 'each lays when she is ready': FEED + MATES, 'one rhythm for all, in step from the start, and no hurrying': `
    Mood
      Spawn: Rhythm 400 in step
    feel gravid → lay                                 only when Spawn${FEED}${SEXES}` },
  // six with plenty of food, each ready to lay at a time of her own, and six egg-eaters that fill up. The young do not grow up inside the run, so the six are the only layers
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Spawner', text, {}, { grown: 3000 }), slow = make('Egger', SATED, { size: 0.75 }), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 6; i++) { cs.push(spawn(w, kind, { x: 80 + w.rnd() * 40, y: 80 + w.rnd() * 40, energy: 0.8, sex: i % 3 === 2 ? 'male' : 'female' })); cs[i].nextLay = Math.floor(w.rnd() * 300); }
    for (let i = 0; i < 6; i++) spawn(w, slow, { x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 }); run(w, 1000); return born(w, 'Spawner', cs); } });

// ---------------- 7. One brood and die
const BURROW = `
    feel gravid → dig                                 not when covered
    feel gravid → lay                                 only when covered${FEED}${SEXES}`;
soc({ name: 'One brood and die', unit: 'young alive 600 beats into spring', atLeast: 6,
  settled: 'fair setting', why: "It was given an autumn with food and time for a second clutch, where living on is better. It is for the end of the year: with 300 beats left and nothing more to eat, the mother that puts everything into one clutch leaves more than one that holds some back for a clutch she cannot lay.",
  note: 'Her body has rotted long before the eggs hatch, so with waiting eggs her death feeds nobody: what pays is laying everything at once, and the death is its price. The pairs are written with the sexes told apart; as first written two of one sex could lock together and lay nothing.',
  says: 'In autumn she digs in, lays everything she has in one clutch and dies. The eggs lie in the ground through a winter that kills every adult, and hatch in spring',
  text: `
    # Species: in pairs; the mother dies after laying; once, with everything; wait for a season${BURROW}`,
  plainer: { 'she lives and lays again, and the eggs hatch at once': `
    # Species: in pairs${BURROW}`, 'the eggs wait for spring, and she lives to lay again': `
    # Species: in pairs; wait for a season${BURROW}` },
  // two pairs at the very end of autumn: 300 beats left, and nothing more to eat. Then a winter of hard frost with nothing to eat, and then spring, when the food comes back
  run: (text, s) => { const w = new World(160, s, { light: 1, t0: 3 * 4800 - 300 }), kind = make('Annual', text), cs = [];
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 70 + w.rnd() * 20, y: 70 + w.rnd() * 20, energy: 0.8, sex: i % 2 ? 'male' : 'female' }));
    for (let i = 0; i < 300 + 4800 + 600; i++) { if (w.season === 'winter' && !w.freezing) { w.frost(true); w.patches = []; for (const it of w.items.filter((x) => x.kind === 'plant')) w.take(it); } if (w.season === 'spring' && w.freezing) { w.frost(false); w.patch('plant', 80, 80, 40); } step(w); } return born(w, 'Annual', cs); } });


// ---- more pieces: running from what is bigger, and two more kinds that share the world
const FLEE = `
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (strong, sprinting)
    feel Fear → wander (wide, sprinting)`;
const FEAR = `
    Mood
      Fear: lingers a long time`;
const BIG = `
    touch smaller creature → bite (strong)
    always → wander (weak)`;
const RIVAL = `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;

// ---------------- 8. Family with helpers
const GATE = '                               not when see my Parent one';
const FAMILY = (gate) => `
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
      Parent: Bond, lingers until calmed
    just hatched → raise Home (quickly)
    see adult → raise Parent (quickly)                only when young
    touch plant → raise Feast (quickly)
    touch plant → bite
    always → wander (weak)
    feel gravid → lay${gate}
    Young
      my Home place → stay near (close, strong)
    Adult
      my Feast place → approach                       only when a little hungry
      smell plant → approach                          only when a little hungry
      my Home place → approach                        not when a little hungry
      touch a young one → give                        not when hungry
    Female
      see male → approach                             only when fertile
      touch male → mate${gate}
    Male
      see female → approach                           only when fertile
      touch female → mate${gate}`;
soc({ name: 'Family with helpers', unit: 'young alive after 800 beats, from a pair and their two grown young', atLeast: 3,
  settled: 'merged', why: "Merged into Hive with one queen. Run in the walk with the young kept at home, helpers that hold off breeding raise no more than grown young that stay, feed the brood and breed as well, and no more than laying and leaving. With one body for all, a helper that also lays loses nothing. Holding off pays only when the breeder's body is the better layer and the helper's the better feeder.",
  note: "Rewritten for the walk: the young keep at home, and the grown come home when they have fed. As first written the brood followed a parent to the feeding ground.",
  says: 'The young keep at home and are fed there. Grown, they stay, bound to a parent: while they can see it they do not mate or lay, and they feed the next brood',
  text: FAMILY(GATE), plainer: { 'the grown young stay and feed the brood, and breed for themselves as well': FAMILY(''), 'no family: lay and leave': FEED + MATES },
  // the walk: a pair and their two grown young at the home
  run: (text, s) => walkRun(text, s, { beats: 800, founders: (add) => { const m = add(null, 'female', { family: 1 }); add(null, 'male', { family: 1 }); bondTo(add(null, 'female', { family: 1 }), 'Parent', m); bondTo(add(null, 'male', { family: 1 }), 'Parent', m); } }) });

// ---------------- 9. Sentinel group
// six hungry animals on rich food round a hill, and a hunter that starts a good way off: the setting of the sentinels and of the school
const grazing = (s, text, n, sheet = {}) => { const w = new World(300, s, { light: 1, torus: true }), kind = make('Grazer', text, Object.assign({ size: 0.85, voice: 1 }, sheet)), cs = []; w.hills.push({ x: 150, y: 150, h: 1, r: 40 }); plenty(w, 150, 150);
  for (let i = 0; i < n; i++) cs.push(spawn(w, kind, { x: 125 + w.rnd() * 50, y: 125 + w.rnd() * 50, energy: 0.4 })); const a = w.rnd() * TAU; hunter(w, { x: 150 + Math.cos(a) * 120, y: 150 + Math.sin(a) * 120 }); return hunted(w, cs, 800); };
soc({ name: 'Sentinel group', seeds: 30, why: 'Not shown to pay on thirty maps: 745 beats against 733 each for itself and 735 where anyone that sees a hunter calls. It is the finding of Sentinels in the atlas: feeders look up between bites anyway, so a watcher adds nothing. Needs a hunter that a head start saves prey from.', settled: 'needs', note: "The watcher pays by not feeding, which this count does not show. Since the first round a body on high ground sees up to half as far again.", unit: 'beats lived of 800, by six grazers', atLeast: 500,
  says: 'One that sees nobody on watch goes on watch: it shows it, climbs, does not feed, and calls when it sees a hunter. The rest feed with their heads down and run at the call',
  text: `
    Moods
      Fear: lingers a long time
      Watch: lingers a while
    Signal
      Alarm: a call heard far
    see no my kind showing "Watch" → raise Watch (quickly)
    see my kind showing "Watch" → calm Watch (quickly)
    always → show "Watch"                             only when Watch
    see high ground → approach                        only when Watch
    see bigger creature → call "Alarm" (strong)       only when Watch
    hear "Alarm" → raise Fear (quickly)
    hear "Alarm" → move away (strong, sprinting)${FLEE}
    smell plant → approach                            only when a little hungry, not when Watch
    touch plant → bite                                not when Watch
    always → wander (weak)`,
  plainer: { 'each for itself': FEAR + FLEE + FEED, 'anyone that sees a hunter calls': `${FEAR}
    Signal
      Alarm: a call heard far
    see bigger creature → call "Alarm" (strong)
    hear "Alarm" → raise Fear (quickly)
    hear "Alarm" → move away (strong, sprinting)${FLEE}${FEED}` },
  run: (text, s) => grazing(s, text, 6) });

// ---------------- 10. Herd led by its elders
const MEMORY = `
    Mood
      Feast: Place, lingers until calmed
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when a little hungry`;
soc({ name: 'Herd led by its elders', note: "The oldest is given its memory of the food by the setting.", unit: 'bites eaten in 900 beats by four that have never been to the food', atLeast: 8,
  says: 'Each keeps by one older than itself and goes the way it goes. The oldest remembers where the food was and walks there when it is hungry, and the rest arrive with it',
  text: `${MEMORY}
    see older than me → stay near (close)
    see older than me → go the same way${FEED}`,
  plainer: { 'each for itself, with its own memory': MEMORY + FEED, 'each follows whichever is nearest': `${MEMORY}
    see my kind → stay near (close)
    see my kind → go the same way${FEED}` },
  // five hungry animals where there is nothing to eat. The food is far off, out of sight and smell, and only the oldest has been there
  run: (text, s) => { const w = new World(500, s, { light: 1 }), kind = make('Elder', text), cs = []; w.patch('plant', 380, 250, 20, { cap: 20, rate: 0.3, wear: 0 });
    for (let i = 0; i < 5; i++) cs.push(spawn(w, kind, { x: 100 + w.rnd() * 20, y: 240 + w.rnd() * 20, energy: 0.4 })); cs.forEach((c, i) => { c.age += i ? i : 4000; }); athome(cs[0], 380, 250, 'Feast'); run(w, 900); return cs.slice(1).reduce((a, c) => a + c.meals, 0); } });

// ---------------- 11. Bachelor band
const STAGS = (band) => `${HERD}
    Moods
      Holder: lingers a long time
      Beaten: lingers a long time
      Fear: lingers a long time
    Signal
      Off: a display${FLEE}${FEED}${HAREM_F}
    Male
      see female → stay near (close)                  not when Beaten
      touch female → raise Holder (slowly)
      touch female → mate
      see male → approach (sprinting)                 only when Holder
      see male → show "Off" (strong)                  only when Holder
      see male showing "Off" → raise Beaten (quickly)      not when Holder
      see male showing "Off" → move away (strong, sprinting)
      feel Beaten → calm Holder (quickly)${band}`;
soc({ name: 'Bachelor band', unit: 'beats lived of 1000, by four beaten males', atLeast: 600,
  settled: 'merged', why: "It is a Harem whose beaten males keep a School. Keeping together with no shared alarm buys nothing against a hunter, and here it costs: the hunter finds four at once. What a band is for is tested in School or flock, and the driving out in Harem.",
  says: 'Males that the holder of the females has beaten keep away from him and keep by each other. When the beating wears off one goes back to try again',
  text: STAGS(`
      see male → stay near (close)                    only when Beaten`),
  plainer: { 'beaten males go off alone': STAGS('') },
  // a holder with two females on a feeding ground, four beaten males a little way off, and a hunter
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = make('Stag', text, { size: 0.85 }), at = (x, y, sex) => spawn(w, kind, { x, y, energy: 0.7, sex }); w.patch('plant', 150, 150, 30);
    moodOn(at(150, 150, 'male'), 'Holder'); at(146, 152, 'female'); at(154, 148, 'female'); const bs = [0, 1, 2, 3].map(() => at(205 + w.rnd() * 16, 142 + w.rnd() * 16, 'male')); bs.forEach((c) => moodOn(c, 'Beaten'));
    const a = w.rnd() * TAU; hunter(w, { x: 150 + Math.cos(a) * 130, y: 150 + Math.sin(a) * 130 }); return hunted(w, bs, 1000); } });

// ---------------- 12. Pack
const PACK = (roles, gate, bond = true) => `${bond ? `
    Mood
      Parent: Bond, lingers until calmed` : ''}${roles ? `
    Signal
      Drive: a display` : ''}${bond ? `
    see adult → raise Parent (quickly)                only when young
    my Parent one → stay near (mid)` : ''}${roles ? `
    see bigger creature → show "Drive" (strong)       only when see no my kind showing "Drive"
    see bigger creature → head off (strong, sprinting)      only when see my kind showing "Drive"` : ''}
    see bigger creature → approach (sprinting)
    touch bigger creature → bite
    smell meat → approach                             only when a little hungry
    touch meat → bite
    touch a young one → give                          not when hungry
    always → wander (weak)
    feel gravid → lay${gate}
    Female
      see male → approach                             only when fertile
      touch male → mate${gate}
    Male
      see female → approach                           only when fertile
      touch female → mate${gate}`;
soc({ name: 'Pack', unit: 'young and eggs after 700 beats, from six hunters', atLeast: 2,
  settled: 'merged', why: "It is two things, and neither pays here. The pair with helpers that do not breed is Family with helpers: three pairs that each breed leave more. Hunting by roles does no better than all going in on sight, and hunters in one place go for the same prey without a rule (see Nomad army).",
  says: 'A pair breeds and their grown young stay by them and do not. The first to see big prey shows that it is driving it and runs at it; the rest, seeing that, run to head it off. They share the meat with the young',
  text: PACK(true, GATE), plainer: { 'the pack with no roles: all go in on sight': PACK(false, GATE), 'three pairs, each breeding for itself': PACK(false, '', false) },
  // six small hunters that eat only meat, and two big animals that bite back
  run: (text, s) => { const w = new World(360, s, { light: 1, torus: true }), kind = make('Wolf', text, { size: 0.9, mouth: 'jaws' }), big = make('Big', BIG, { size: 1.8, mouth: 'jaws', eyes: 'stalk', muscle: 0.5 }), cs = []; spawn(w, big, {}); spawn(w, big, {});
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 170 + w.rnd() * 20, y: 170 + w.rnd() * 20, energy: 0.6, sex: i % 2 ? 'male' : 'female', family: 1 })); for (const c of cs.slice(2)) bondTo(c, 'Parent', cs[0]); run(w, 700); return born(w, 'Wolf', cs) + eggsOf(w, 'Wolf'); } });

// ---------------- 13. Loose bands that split and merge
const GRAZE = `
    see plant → approach                              only when a little hungry
    touch plant → bite
    always → wander`;
soc({ name: 'Loose bands that split and merge', unit: 'bites eaten in 600 beats by eight grazers', atLeast: 18,
  settled: 'merged', why: 'Its two halves are each something plainer. Spreading out on thin food is what animals living for themselves do anyway, and rich food gathers them without a rule. Drawing together when afraid is School or flock, where it is tested. The switch between the two adds nothing a watcher can count.',
  says: 'They draw together when they are afraid and where there is plenty in sight. When they are hungry they keep away from each other and spread out over the ground',
  text: `${FEAR}
    see my group → stay near (close)                  only when Fear
    see my group → stay near (mid)                    only when see a few plant
    see my kind → keep apart (far)                    only when hungry${FLEE}${GRAZE}`,
  plainer: { 'always together': `${FEAR}
    see my group → stay near (close)${FLEE}${GRAZE}`, 'each for itself': FEAR + FLEE + GRAZE },
  // thin food scattered over wide country, eight grazers that find food by eye, and a hunter
  run: (text, s) => { const w = new World(360, s, { light: 1, torus: true }), kind = make('Band', text, { size: 0.85 }), cs = []; w.patch('plant', 180, 180, 170, { cap: 30, rate: 0.05, wear: 0 }); for (let i = 0; i < 20; i++) w.item('plant', w.rnd() * 360, w.rnd() * 360);
    for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { x: 160 + w.rnd() * 40, y: 160 + w.rnd() * 40, energy: 0.4 })); hunter(w, { x: 30, y: 30 }); run(w, 600); return cs.reduce((a, c) => a + c.meals, 0); } });

// ---------------- 14. School or flock
const SCHOOL = (fear) => `
    Mood
      Fear: ${fear}
    see my group → stay near
    see my kind → keep apart (close)
    see my group → go the same way
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (strong, sprinting)
    see my group → go the same way (strong, sprinting)      only when Fear
    feel Fear → wander (wide, sprinting)${FEED}`;
soc({ name: 'School or flock', unit: 'beats lived of 800, by eight', atLeast: 500,
  settled: 'needs', why: "Needs: fear that is caught as quickly as it is seen. A mood caught from a neighbour rises 0.05 a beat, ten beats to kick in; seeing the hunter kicks in in two, and a call reaches all at once. A school whose fear catches outlives one whose fear does not (695 beats against 669; 733 against 708 with eyes at the side) and does not outlive animals living apart (695; 754). Sentinel group is the alarm that pays in this setting.",
  note: "Run in the sentinels' setting, feeding with heads down, first with eyes at the side and then with eyes that face forward, which is kept. As first run, in open water with nothing to do, each saw the hunter for itself.",
  says: 'They keep together, travel one way and feed with their heads down. Fear shows on the one that sees the hunter and is caught by those that see it, and the whole school turns and runs before most have seen anything',
  text: SCHOOL('Catching, lingers a long time'), plainer: { 'each for itself': FEAR + FLEE + FEED, 'a school whose fear does not catch': SCHOOL('lingers a long time') },
  // eight hungry animals on rich food, and a hunter that starts a good way off: the sentinels' setting. Their eyes face forward, so each sees only what is ahead of it
  run: (text, s) => grazing(s, text, 8, { eyes: 'forward' }) });

// ---------------- 15. Nesting colony
const NESTERS = (together, mob) => `
    Mood
      Settled: lingers briefly, kicks in high${together ? `
    Signal
      Nest: a mark that lasts` : ''}
    feel gravid → raise Settled (slowly)${together ? `
    smell "Nest" → approach (strong)                  only when gravid
    just laid → mark "Nest"` : ''}
    feel gravid → lay                                 only when Settled
    see an egg to carry → stay near (close)           not when a little hungry${mob ? `
    see creature → approach (strong, sprinting)       only when near an egg to carry
    touch creature → bite (strong)                    only when near an egg to carry` : ''}${FEED}${SEXES}`;
soc({ name: 'Nesting colony', unit: 'young alive after 600 beats, from three pairs', atLeast: 4,
  settled: 'cut', why: "Not shown to pay in three settings, the last with egg-eaters too big for a pair to stop: side by side with mobbing, alone, and side by side with no mobbing end level. A colony gathers the clutches for the raider as it gathers the guards. Keep it as something a player may choose.",
  note: "Even with no mobbing the big egg-eaters take few of the eggs here; why was not traced. The sitters now keep close to the eggs: at the middle distance first written they were seldom near enough for the mobbing to be set off.",
  says: 'A female about to lay goes to where others have laid, so the clutches lie side by side. Whoever is near the eggs goes for an intruder, so that it has all of them on it at once',
  text: NESTERS(true, true), plainer: { 'each pair nests alone and guards its own': NESTERS(false, true), 'side by side, with no mobbing': NESTERS(true, false) },
  // three pairs with plenty of food, on a nesting ground whose egg-eaters are too big for a pair to stop before the clutch is gone
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Tern', text), cs = []; plenty(w, 120, 120);
    for (let i = 0; i < 6; i++) { const a = (i >> 1) / 3 * TAU; cs.push(spawn(w, kind, { x: 120 + Math.cos(a) * 45 + (i % 2) * 5, y: 120 + Math.sin(a) * 45, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); } run(w, 600, raids(150, 100, 1.5)); return born(w, 'Tern', cs); } });

// ---------------- 16. Shared nursery
soc({ name: 'Shared nursery', unit: 'young grown up after 700 beats, from four adults', atLeast: 2,
  settled: 'merged', why: 'Tending the young pays; leaving it to born nurses does not, because every adult has time to tend between clutches and a nurse is a layer lost. A nurse by birth pays only when her body is a nurse\'s body, and that is the worker of Hive with one queen.',
  says: 'The young keep together. A third of the adults are born nurses, who stay with them, tend them and feed them, and the rest feed and lay',
  text: `
    Mood
      Nurse: Born with 0.34
    see young → stay near (close)                     only when young
    see young → stay near (close)                     only when Nurse
    touch a young one → tend                          only when Nurse
    touch a young one → give                          only when Nurse, not when hungry${FEED}${MATES}`,
  plainer: { 'no one tends': FEED + MATES, 'every adult tends what young it meets': `
    see young → stay near (close)                     only when young
    touch a young one → tend${FEED}${MATES}` },
  // two pairs with plenty of food and nothing to fear
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Creche', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); run(w, 700); return w.creatures.filter((c) => c.kind === 'Creche' && !cs.includes(c) && c.age >= c.grown).length; } });

// ---------------- 17. Shared larder
const THRIFT = `
    smell plant → approach                            only when hungry
    touch plant → bite                                only when hungry
    always → wander (weak)`;
const STORE = `
    touch food to carry → grab                        not when hungry, not when carrying
    see food to carry → approach                      not when hungry, not when carrying
    see a larder → approach (strong)                  only when carrying
    touch a larder → drop                             only when carrying
    see a larder → approach                           only when hungry`;
soc({ name: 'Shared larder', unit: 'alive at the end of winter, of six', atLeast: 4,
  settled: 'reworked', why: "Storing is what the larder is for, and it pays outright: all six live through a winter that kills every one that did not store. The source's defence of the larder is left out, because it adds nothing: in three settings, the last with four rivals at the larder as winter begins, six that store and do not defend all live as well.",
  note: "The winter now has to be lived on the store: it lasts 2400 beats, the frost takes what stands in the open, and a hungry animal goes to the larder. Why four rivals that eat whatever they find do not empty the larder was not traced.",
  says: 'In autumn each carries what it does not need to the one larder and puts it down there. In winter each goes to it when it is hungry and eats from it',
  text: STORE + THRIFT,
  plainer: { 'each eats what it finds': THRIFT },
  // six small animals and a larder, with 400 beats of autumn left. Food grows round it until autumn ends; then the frost takes whatever stands in the open. The winter is long enough that it has to be lived on the store, and as it begins four bigger animals of another kind come to the larder, which eat whatever they find
  run: (text, s) => { const w = new World(200, s, { light: 1, t0: 3 * 4800 - 400 }), kind = make('Hoarder', text, { size: 0.7 }), rival = make('Rival', RIVAL), cs = []; w.region('made', 'a larder', 100, 100, 7); w.patch('plant', 100, 100, 45, { cap: 30, rate: 0.3, wear: 0, season: 'autumn' });
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.7 }));
    run(w, 400 + 2400, (w, i) => { if (i !== 400) return; w.patches = []; for (const it of w.items.filter((x) => x.kind === 'plant' && !x.kept && !x.held)) w.take(it); ring(4, 100, 100, 30, (x, y) => spawn(w, rival, { x, y, energy: 0.5 })); }); return cs.filter((c) => c.alive).length; } });

// ---------------- 18 to 20, 25 and 26. Hives: one breeder that is fed, and forms by birth
// The recipe is the one the mechanics test of one breeder with helpers found: the queen is mostly brood organ and lays as fast as she is fed, the workers have a gland,
// and the young keep at home and are fed there. The settings of the hives are the walk, with an egg-eater coming to the home every 250 beats
const LAYGATE = `
      feel gravid → lay                               not when smell "Queen"`;
const HEIR = `
      smell no my home's "Queen" → raise Heir (slowly)       only when near my Home place
      smell my home's "Queen" → calm Heir (quickly)`;
const hive = (o = {}) => `${o.head || ''}
    # Species: one breeder with helpers
    # Breeder: queen
    # Brood mix: ${o.mix || 'male 0, worker 0.8, soldier 0.2'}
    # Form queen: brood 0.8, gut 0.2, fat 0.3, muscle 0, lungs 0
    # Form worker: brood 0, gland yes${o.soldier === false ? '' : `
    # Form soldier: brood 0, mouth jaws, muscle 0.5`}
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed${o.moods || ''}
    Signals
      Queen: ${o.mark || 'a mark that lasts'}${o.signals || ''}
    just hatched → raise Home (quickly)
    touch plant → raise Feast (quickly)
    touch plant → bite
    always → wander (weak)
    Young
      my Home place → stay near (close, strong)
    Adult
      my Feast place → approach                       only when a little hungry
      smell plant → approach                          only when a little hungry
    Queen
      touch male → mate
      always → lay
      sometimes → mark "Queen"${o.queen || `
      always → rest`}
    Worker
      my Home place → approach                        not when a little hungry
      touch form queen → give                         not when hungry${o.spare ? '' : `
      touch a young one → give                        not when hungry`}
      touch an egg to carry → tend${o.spare ? '' : `
      touch a young one → tend`}${o.worker || ''}${o.soldier === false ? '' : `
    Soldier
      my Home place → stay near (mid)
      see creature → approach (strong, sprinting)
      touch creature → bite (strong)`}
    Male
      ${o.male || 'see form queen → approach'}
      touch form queen → mate${o.spare ? '' : `
      my Home place → stay near (mid)                 not when hungry`}`;
// six at the home. Without a queen form the same seven are plain animals
const hiveRun = (text, s, o = {}) => walkRun(text, s, Object.assign({ raid: 250, founders: (add, d) => { if (!d.forms.queen) { for (let i = 0; i < 6; i++) add(null, i % 2 ? 'male' : 'female'); return; }
  const q = +((/# Queens at the start: (\d)/.exec(text) || [])[1] || 1); for (let i = 0; i < q; i++) add('queen', 'female'); add(null, 'male'); for (let i = 0; i < 4 - q; i++) add('worker', 'female'); add(d.forms.soldier ? 'soldier' : 'worker', 'female'); } }, o));

soc({ name: 'Hive with one queen', unit: 'young alive after 1000 beats, from six', atLeast: 8,
  settled: 'reworked', why: "As first written the young went to feed for themselves and a helper was a layer lost. The recipe is now the one the mechanics test found: the queen is mostly brood organ and lays as fast as she is fed, the workers have a gland, and the young keep at home and are fed there. The setting is the walk, with egg-eaters coming to the home. The source's soldier is left out: a hive with a soldier in place of one worker raised 19.8 young against 16.1 on twenty maps, inside the noise.",
  note: "The worker's rule \"lay, not when I smell the Queen\" is idle: under this way of breeding only the breeder lays. The queen lies still (rest): one that only held still walked off to feed when she was hungry enough.",
  says: 'One queen lies at home, marks it and lays. The young keep at home. Workers feed, come home, give her and the young what they have and tend the eggs. A worker would lay only where it could not smell her',
  text: hive({ worker: LAYGATE, mix: 'male 0, worker 1', soldier: false }), plainer: { 'the same six in plain pairs': FEED + MATES },
  // here an egg-eater comes to the home every 150 beats
  run: (text, s) => hiveRun(text, s, { raid: 150 }) });

soc({ name: 'Hive that replaces its queen', unit: 'young and eggs 1200 beats on, in a hive whose queen dies early', atLeast: 4,
  settled: 'reworked', why: "In the hives' shared setting the new queens were seldom mated: hungry, they walked off to feed, and the male was at the feeding ground. Now a queen lies still and the male keeps near the home unless he is hungry. It counts young and eggs, as it did before: a worker takes some 380 beats to become a queen, and her first broods are still eggs when the run ends.",
  note: "The mark has to be one that fades soon; a lasting mark outlives the queen by 900 beats. Nothing stops several workers turning queen at once.",
  says: 'The queen dies and her mark fades from the home. A worker at home that can no longer smell it changes slowly, grows into a queen, is mated and lays',
  text: hive({ mark: 'a mark that fades soon', moods: `
      Heir: For life queen, lingers until calmed`, worker: HEIR }),
  plainer: { 'no worker can take her place': hive({ mark: 'a mark that fades soon' }) },
  run: (text, s) => hiveRun(text, s, { kill: 150, beats: 1200, eggs: true }) });

const TWO = `
    # Queens at the start: 2`;
soc({ name: 'Hive with several queens', unit: 'young alive after 900 beats, from six, one of whose queens dies early', atLeast: 8,
  settled: 'fair setting', why: "In a lean world a second queen is a worker lost. What two queens are for is the loss of one: at beat 150 a queen is lost, and the hive with two goes on where the hive with one stops and the hive whose queens fought has none left.",
  says: 'Two queens sit at one home, each marking it, and neither minds the other. The workers feed whichever they come to',
  text: hive({ head: TWO }), plainer: { 'one queen, and a worker in place of the other': hive(), 'two queens that go for each other': hive({ head: TWO, queen: `
      see form queen → approach (sprinting)
      touch form queen → bite` }) },
  // the hives' setting, and at beat 150 one queen is lost
  run: (text, s) => hiveRun(text, s, { kill: 150, beats: 900 }) });

// ---------------- 21. Tasks by age
soc({ name: 'Tasks by age', unit: 'young alive after 800 beats, from five', atLeast: 6,
  settled: 'merged', why: "Merged into Hive with one queen. In the walk, sorting tasks by age is well ahead of doing every task at every age, because the young are kept from the feeding ground, and is not ahead of animals that each live for themselves. With one body for all ages an animal that lays where it feeds loses no more than one that carries everything home; a division of work pays when the bodies differ.",
  note: "On a run of 1000 beats it was ahead of each for itself on ten maps (25.1 young against 19.5) and level on twenty (21.1 against 21); on the 800 beats kept here it is behind.",
  says: 'The young stay at home and tend the eggs and those younger than themselves. Adults feed, come home, lay there and feed the young. The old stay near home and go for anything of another kind',
  text: `
    # Species: alone
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
    just hatched → raise Home (quickly)
    touch plant → raise Feast (quickly)
    touch plant → bite
    always → wander (weak)
    Young
      my Home place → stay near (close, strong)
      touch an egg to carry → tend
      touch younger than me → tend
    Adult
      my Feast place → approach                       only when a little hungry
      smell plant → approach                          only when a little hungry
      my Home place → approach                        not when a little hungry
      always → lay                                    only when near my Home place
      touch young → give                              not when hungry
    Old
      my Home place → stay near (mid)
      see creature → approach (strong, sprinting)
      touch creature → bite (strong)`,
  plainer: { 'each for itself': `
    # Species: alone
    always → lay${FEED}`, 'every task at every age': `
    # Species: alone
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
    just hatched → raise Home (quickly)
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when a little hungry
    smell plant → approach                            only when a little hungry
    touch plant → bite
    my Home place → approach                          not when a little hungry
    touch an egg to carry → tend
    touch younger than me → tend
    always → lay                                      only when near my Home place
    touch young → give                                not when hungry
    see creature → approach (strong, sprinting)
    touch creature → bite (strong)
    always → wander (weak)` },
  // the walk, with an egg-eater coming to the home every 250 beats: two old animals and three adults. They breed alone, grow up in 300 beats and are old at 1200
  run: (text, s) => walkRun(text, s, { raid: 250, old: 1200, beats: 800, founders: (add) => { for (let i = 0; i < 5; i++) { const c = add(null); if (i < 2) c.age = c.old + 1; } } }) });

// ---------------- 22. Soldiers on demand
const SOLDIER = `
    Soldier
      see creature → approach (strong, sprinting)
      touch creature → bite (strong)`;
soc({ name: 'Soldiers on demand', unit: 'young that will lay (not soldiers) alive after 600 beats, from three layers', atLeast: 6,
  settled: 'cut', why: "Run with egg-eaters that have noses and with the same share of soldiers on demand as always: no soldiers, soldiers always and soldiers on demand end level. A soldier settles the raid it sees and none it does not, and a brood takes 160 beats to hatch, by when the raid is over. Keep it as something a player may choose for long wars between neighbours.",
  says: 'A layer that has seen an animal of another kind is alarmed for a long time, and while she is, three in ten of what she lays are soldiers. With nothing about, she lays none',
  text: `
    # Species: alone
    # Brood mix: soldier 0
    # Brood rule: when Alarmed: soldier 0.3
    # Form soldier: brood 0, mouth jaws, muscle 0.5
    Mood
      Alarmed: lingers a long time
    see creature → raise Alarmed (quickly)
    always → lay                                      not when form soldier${FEED}${SOLDIER}`,
  plainer: { 'no soldiers': `
    # Species: alone
    always → lay${FEED}`, 'three soldiers in every ten, attack or none': `
    # Species: alone
    # Brood mix: soldier 0.3
    # Form soldier: brood 0, mouth jaws, muscle 0.5
    always → lay                                      not when form soldier${FEED}${SOLDIER}` },
  // three layers with plenty of food. Peace for 250 beats; then an egg-eater with a nose comes every 100. The young do not grow up inside the run
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Layer', text, {}, { grown: 3000 }), cs = []; plenty(w, 100, 100); for (let i = 0; i < 3; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.8 }));
    run(w, 600, raids(100, 250)); return w.creatures.filter((c) => c.kind === 'Layer' && !cs.includes(c) && !c.form).length; } });

// ---------------- 23 and 24. Two homes of one kind: at war, or as one
const CLAN = `
    # Species: in pairs; wait for a season
    Mood
      Home: Place, lingers until calmed
    my Home place → approach                          not when a little hungry`;
const WAR = `${CLAN}
    see of another home → approach (sprinting)        more when near my Home place
    touch of another home → bite${FEED}${MATES}`, AVOID = `${CLAN}
    see of another home → keep apart (far)${FEED}${MATES}`, ASONE = `${CLAN}
    touch a young one → give                          not when hungry${FEED}${MATES}`;
// food too little for all: two homes of four, each a short way from one small feeding ground that grows about what eight need to stay alive and no more. Their eggs wait for spring
const twoMemo = new Map();
const twoHomes = (text, s) => { const key = s + text; if (twoMemo.has(key)) return twoMemo.get(key); const w = new World(240, s, { light: 1 }), kind = make('Clan', text), cs = []; w.patch('plant', 120, 120, 25, { cap: 4, rate: 0.004, wear: 0 });
  for (let i = 0; i < 8; i++) { const h = i < 4 ? 1 : 2, x = h === 1 ? 75 : 165, c = spawn(w, kind, { x: x + w.rnd() * 10 - 5, y: 115 + w.rnd() * 10, energy: 0.5, sex: i % 2 ? 'male' : 'female', home: h }); athome(c, x, 120); cs.push(c); } run(w, 1500); const n = cs.reduce((a, c) => a + c.laid, 0); twoMemo.set(key, n); return n; };
soc({ name: 'Colonies at war', unit: 'eggs laid in 1500 beats by two homes of four', atLeast: 1,
  settled: 'cut', why: "Between homes of one kind, war costs the kind what the fights cost: level where food is enough (27 eggs against 28 on the first run), and far behind where it is too little for all, the setting kept here. social.md section 13 found the same. Keep it as something a player may choose: it is one home's gain against another's.",
  says: 'An animal that sees one of its kind from another home runs at it and bites, the harder the nearer it is to its own home',
  text: WAR, plainer: { 'the two homes take no notice of each other': ASONE, 'they keep away from each other': AVOID }, run: twoHomes });
soc({ name: 'One colony across many nests', unit: 'eggs laid in 1500 beats by two homes of four', atLeast: 2,
  settled: 'merged', why: "It is the plain case: an animal with no rule about homes. It beats war outright and is level with keeping apart. There is nothing to write, so nothing to test apart from Colonies at war.",
  says: 'An animal treats one from another home as it treats its own: it feeds beside it, mates with it and feeds its young',
  text: ASONE, plainer: { 'the two homes are at war': WAR, 'they keep away from each other': AVOID }, run: twoHomes });

// ---------------- 25. Budding
const FOLLOW = `
      Follow: a call heard near`, BUDBASE = { soldier: false, mix: 'male 0, worker 0.75, queen 0.25', signals: FOLLOW, male: 'see the youngest form queen → approach' };
const LEAVING = `
      Leaving: lingers a long time`, BUDQUEEN = `
      just mated → raise Leaving (quickly)            only when see older than me form queen
      feel Leaving → wander (wide)
      feel Leaving → call "Follow"
      always → hold still (strong)                    not when Leaving`;
soc({ name: 'Budding', unit: 'young alive after 1100 beats, from six whose first home is lost at beat 800', atLeast: 3,
  settled: 'needs', why: "Needs: young that grow only as they are fed. With the first home lost, a hive that had budded leaves young where one whose young queens stayed leaves few (14.3 against 6.9 on an earlier run). But the workers that go with the young queen add nothing: a queen that leaves alone does as well, because a brood that keeps still grows up on what its eggs held.",
  note: "As first written the young queen left before she was mated and never laid; she now leaves once mated, on seeing an older queen, and the male goes to the youngest queen. The setting loses the first home at beat 800: in a world of one home there is nothing for a second to do.",
  says: 'A young queen that has been mated at a home where an older queen sits walks out, calling. Workers that hear her go with her and take the place she stops at as their home',
  text: hive(Object.assign({}, BUDBASE, { moods: LEAVING, queen: BUDQUEEN, worker: `
      hear "Follow" → approach (strong)
      hear "Follow" → raise Home (quickly)` })),
  plainer: { 'a young queen leaves alone, and no worker goes with her': hive(Object.assign({}, BUDBASE, { moods: LEAVING, queen: BUDQUEEN })) },
  // the hives' setting with a second feeding ground farther off. At beat 800 the first home is lost: everything within 25 of it dies, eggs too
  run: (text, s) => hiveRun(text, s, { far: true, flood: 800, beats: 1100 }) });

// ---------------- 26. Swarming
const SWARMBASE = { soldier: false, spare: true, mix: 'male 0, worker 1', mark: 'a mark that fades soon' };
soc({ name: 'Swarming', seeds: 20, unit: 'young alive after 1300 beats, from six whose first home is lost at beat 800', atLeast: 3,
  settled: 'fair setting', why: "In a world of one home there is nothing for a second home to do. The setting loses the first home at beat 800: the swarm that left lives on, and the hive whose old queen stayed is gone. Twenty maps: a swarm either thrives or fails, and on ten the gain is inside the noise.",
  note: "To fit the cap the swarming hive's workers do not feed or tend the young, and its male has no way home.",
  says: 'After three clutches laid in a crowd the old queen walks out, calling. Half the workers are born to follow such a call and go with her. At the old home her mark fades and a worker grows into a queen',
  text: hive(Object.assign({}, SWARMBASE, { moods: `
      Swarm: Count 3
      Rover: Born with 0.5
      Heir: For life queen, lingers until calmed`, signals: FOLLOW, queen: `
      just laid → raise Swarm                         only when crowded
      feel Swarm → wander (wide)
      feel Swarm → call "Follow"
      feel Swarm → calm Swarm (weak, slowly)
      always → hold still (strong)                    not when Swarm`, worker: `
      hear "Follow" → approach (strong)               only when Rover
      hear "Follow" → raise Home (quickly)            only when Rover${HEIR}` })),
  plainer: { 'the old queen stays': hive(Object.assign({}, SWARMBASE, { moods: `
      Heir: For life queen, lingers until calmed`, worker: HEIR })) },
  run: (text, s) => hiveRun(text, s, { far: true, flood: 800, beats: 1300 }) });

// ---------------- 27. Raiders
const LAYER = `
    # Species: alone
    Mood
      Home: Place, lingers until calmed
    Signal
      Nest: a mark that lasts
    just hatched → raise Home (quickly)
    my Home place → approach                          not when a little hungry
    always → lay                                      only when near my Home place
    just laid → mark "Nest"`;
soc({ name: 'Raiders', unit: 'young that are members of the raiders\' home after 800 beats', atLeast: 5,
  settled: 'cut', why: "A stolen egg now hatches as a member of the raiders' home, and it happens: about one egg in two runs. It cannot pay: a raid brings one egg for a long walk, a layer makes four in the time, and an egg lies only 160 beats. Three writings and settings, the last with the raiders' feeding ground reaching the other nest. Keep it as something a player may choose.",
  note: "Each home has a nest, so that an egg put down there takes that home. The raider goes for the eggs it smells, not for the nest scent alone.",
  says: 'An animal that smells the nest of another home goes to it, picks up an egg, carries it back and puts it down at its own home, where it hatches as a member',
  text: `${LAYER}
    smell a stranger's egg → approach                 only when smell another home's "Nest", not when carrying
    touch a stranger's egg → grab                     only when smell another home's "Nest"
    my Home place → approach (strong)                 only when carrying
    touch my Home place → drop                        only when carrying${FEED}`,
  plainer: { 'they do not raid': LAYER + FEED },
  // two homes of three layers, each with a nest, and a lean feeding ground between them: what they can lay is what they can eat. The second home never raids
  run: (text, s) => { const w = new World(250, s, { light: 1 }), A = make('Ant', text), B = make('Ant', LAYER + FEED), cs = []; w.patch('plant', 125, 120, 25, { cap: 6, rate: 0.01, wear: 0 });
    for (const [h, x] of [[1, 95], [2, 155]]) w.region('made', 'a nest', x, 120, 8, { by: 'Ant', home: h });
    for (let i = 0; i < 6; i++) { const x = i < 3 ? 95 : 155, c = spawn(w, i < 3 ? A : B, { x: x + w.rnd() * 8 - 4, y: 116 + w.rnd() * 8, energy: 0.8, home: i < 3 ? 1 : 2 }); athome(c, x, 120); cs.push(c); } run(w, 800);
    return w.creatures.filter((c) => c.kind === 'Ant' && !cs.includes(c) && c.home === 1).length; } });

// ---------------- 28. Nomad army
const RAID = (prey) => `
    see ${prey} creature → approach (sprinting)
    touch ${prey} creature → bite
    smell meat → approach
    touch meat → bite`;
soc({ name: 'Nomad army', unit: 'bites of prey eaten in three days by six', atLeast: 6,
  settled: 'cut', why: "Keeping together and moving on beats a band tied to one ground every time, and never beats six that hunt alone: with small prey six paths find more than one, and with prey of twice a hunter's size that bites back all round a hunter with jaws still takes it alone. Three settings. Keep it as something a player may choose.",
  note: "Why one hunter brings down prey with nearly four times its health was not traced.",
  says: 'They keep together and travel one way, ranging wide. Where they come on prey they kill and eat it and move on. At night they lie down where they are',
  text: `
    see my group → stay near (close)
    see my group → go the same way${RAID('bigger')}
    always → rest                                     only when night
    always → wander (wide)`,
  plainer: { 'each hunts alone': `${RAID('bigger')}
    always → rest                                     only when night
    always → wander (wide)`, 'a band that keeps to one home ground': `
    Mood
      Home: Place, lingers until calmed
    my Home place → stay near (mid)
    see my group → stay near (close)${RAID('bigger')}
    always → rest                                     only when night
    always → wander (wide)` },
  // wide country through three days and nights. Three very big animals graze far apart and far from the middle, where six hunters start. The prey bites back all round: one hunter cannot bring one down
  run: (text, s) => { const w = new World(400, s, { torus: true }), kind = make('Army', text, { size: 1.1, mouth: 'jaws', eyes: 'forward' }), big = make('Big', `
    touch smaller creature → bite (strong)
    see plant → stay near (close)
    always → wander (weak)`, { size: 2, plan: 'round', mouth: 'jaws', eyes: 'stalk', muscle: 0.5 }), cs = [];
    ring(3, 200, 200, 130, (x, y) => { w.patch('plant', x, y, 12, { cap: 5, rate: 0.05, wear: 0 }); spawn(w, big, { x, y }); });
    for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 190 + w.rnd() * 20, y: 190 + w.rnd() * 20, energy: 0.5 }); athome(c, 200, 200); cs.push(c); } run(w, 1200); return cs.reduce((a, c) => a + c.meals, 0); } });

// ---------------- 29. Nest parasite
const HOST = `
    Signal
      Nest: a mark that lasts
    just laid → mark "Nest"
    feel hungry → show "beg"                          only when young
    see an egg to carry → stay near (close)           not when a little hungry
    touch an egg to carry → tend
    see display beg → approach
    touch display beg → give                          not when hungry
    see smaller creature → approach (strong, sprinting)      only when near an egg to carry
    touch smaller creature → bite (strong)${FEED}${MATES}`;
soc({ name: 'Nest parasite', unit: 'young of the parasite alive after 500 beats, from two pairs', atLeast: 2,
  settled: 'needs', why: "Needs: young that grow only as they are fed. The chick's begging is the point, and in the rig a chick grows up on what its egg held, so being fed buys nothing. The other half loses for a plainer reason: she lays only where she finds the hosts' eggs, and that is seldom, while eggs laid where she stands do well on a ground the hosts guard.",
  says: 'A female about to lay follows the nest scent of another kind and lays among its eggs. The hosts sit on what is in their nest, and feed the chick when it begs as their own young do',
  text: `
    feel hungry → show "beg"                          only when young
    smell a stranger's "Nest" → approach (strong)     only when gravid
    feel gravid → lay                                 only when near egg${FEED}${SEXES}`,
  plainer: { 'she lays where she stands': FEED + MATES, 'she lays in their nest, and the chick does not beg': `
    smell a stranger's "Nest" → approach (strong)     only when gravid
    feel gravid → lay                                 only when near egg${FEED}${SEXES}` },
  // the nesting ground: two pairs of a kind that marks its nest, tends, guards and feeds whatever begs; two pairs of the parasite; plenty of food
  run: (text, s) => { const w = new World(220, s, { light: 1 }), host = make('Host', HOST), kind = make('Cuckoo', text), cs = []; plenty(w, 110, 110);
    for (let i = 0; i < 4; i++) spawn(w, host, { x: 85 + (i >> 1) * 50 + (i % 2) * 5, y: 110, energy: 0.8, sex: i % 2 ? 'male' : 'female' });
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 100 + w.rnd() * 20, y: 80 + w.rnd() * 60, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); run(w, 500, raids(150)); return born(w, 'Cuckoo', cs); } });

// ---------------- 30. Tiny clinging mate
const SPARSE = `
    # Species: in pairs; wait for a season`;
// thin country: food scattered thinly over a wide map that wraps round, with no ground to gather at, so that a mate once lost is not soon met again
const sparse = (s) => { const w = new World(600, s, { light: 1, torus: true }); w.patch('plant', 300, 300, 300, { cap: 60, rate: 0.05, wear: 0 }); for (let i = 0; i < 40; i++) w.item('plant', w.rnd() * 600, w.rnd() * 600); return w; };
soc({ name: 'Tiny clinging mate', unit: 'eggs laid in 2000 beats by three females', atLeast: 8,
  settled: 'cut', why: "Ahead in each of four settings, the last on thirty maps in thin country (15.3 eggs against 12), and never clear of the noise. Animals that wander slowly stay near a mate once met, so holding on saves little; it would pay where the two are pulled apart. Keep it as something a player may choose.",
  note: "The small form now carries the sex: \"sex male\" on the form.",
  says: 'The male is small. He finds a female, takes hold and never lets go; she carries him and feeds him, and he is there whenever she is ready',
  text: `${SPARSE}
    # Brood mix: male 0, dwarf 0.5
    # Form dwarf: size 0.7, grip suckers, sex male${FEED}
    feel gravid → lay
    Female
      touch male → mate
      touch a rider of my kind → give                 not when hungry
    Male
      see female → approach                           not when clinging
      touch female → cling                            not when clinging
      touch female → mate`,
  plainer: { 'they meet by chance': SPARSE + FEED + MATES, 'he keeps beside her without holding on': `${SPARSE}${FEED}
    feel gravid → lay
    Female
      touch male → mate
    Male
      see female → stay near (close)
      touch female → mate` },
  // thin country, with three of each sex scattered over it. Their eggs wait for spring. The males are of the small form where the program has one
  run: (text, s) => { const w = sparse(s), kind = make('Angler', text), dwarf = design(text).forms.dwarf ? 'dwarf' : null, cs = [];
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { energy: 0.6, sex: i < 3 ? 'female' : 'male', form: i < 3 ? null : dwarf })); run(w, 2000); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 31. Sex change
soc({ name: 'Sex change', unit: 'eggs laid after the female dies, in 1050 beats, by three that were males', atLeast: 4,
  settled: 'reworked', why: "The rule it needed was added in the first round: a form can carry a sex. The source's recipe was also wrong: \"no female in sight and nobody bigger in sight\" is true of every male whenever the others are out of sight, so in time all turn and none is left to mate. Now a male changes while he can see one smaller than himself and no female, and seeing a female calms it.",
  says: 'When there is no female to be seen, the biggest of the group changes for life and becomes one, and lays',
  text: `${SPARSE}
    # Form female: brood 0.4, sex female
    Mood
      Turn: For life female, lingers until calmed
    see smaller than me → raise Turn (slowly)         not when see female, not when see bigger than me
    see female → calm Turn (quickly)${FEED}${MATES}`,
  plainer: { 'no change': SPARSE + FEED + MATES, 'as first written: nothing calms the mood, so in time every male turns': `${SPARSE}
    # Form female: brood 0.4, sex female
    Mood
      Turn: For life female, lingers until calmed
    see no female → raise Turn (slowly)               not when see bigger than me${FEED}${MATES}` },
  // one female and three males with plenty of food: one male full grown and two newly hatched, so that one is the biggest. She dies after 150 beats
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = make('Wrasse', text), cs = []; plenty(w, 80, 80); for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, Object.assign({ x: 70 + w.rnd() * 20, y: 70 + w.rnd() * 20, energy: 0.8, sex: i ? 'male' : 'female' }, i > 1 ? { age: 10 } : {})));
    for (let i = 0; i < 1200; i++) { if (i === 150 && cs[0].alive) MIND.die(w, cs[0], null); step(w); } return cs.slice(1).reduce((a, c) => a + c.laid, 0); } });

// ---------------- 32. Sneaks
const SNEAKS = (page) => `${HERD}
    # Brood mix: male 0.5, sneak 0.3
    # Form sneak: size 0.7, sex male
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
      see male showing "Off" → raise Beaten (quickly)      not when Holder
      feel Beaten → calm Holder (quickly)
      see male → move away (strong, sprinting)        only when Beaten${page}`;
soc({ name: 'Sneaks', unit: 'matings two small males get in 1000 beats', atLeast: 3,
  settled: 'needs', why: 'Looking like the other sex: a word or a choice of looks by which a male is taken for a female by his own kind. It is deferred with mimicry. Without it the holder treats a small male as any other, and the small males get no more matings than small males with no way of their own.',
  note: 'A form can now be of one sex, so "the small form is male" is said on the form. In the notation a block for a form still adds to the block for its sex and cannot replace it.',
  says: 'Some males are born small. They do not hold females or fight for them: they creep in beside a female while the holder is busy and mate',
  text: SNEAKS(`
    Sneak
      see female → approach (strong, creeping)
      touch female → mate`), plainer: { 'small males with no way of their own': SNEAKS('') },
  // four females, a holder, and two males of the small form, with plenty of food
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Herd', text), at = (sex, form) => spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.7, sex, form }); plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) at('female', null); moodOn(at('male', null), 'Holder'); const sn = [at('male', 'sneak'), at('male', 'sneak')], last = new Map(); let n = 0;
    for (let i = 0; i < 1000; i++) { step(w); for (const c of sn) { const j = c.just['just mated'] || 0; if (j !== (last.get(c) || 0)) { n++; last.set(c, j); } } } return n; } });

// ---------------- 33. Follower of another species
const CARRION = `
    smell meat → approach
    touch meat → bite`;
soc({ name: 'Follower of another species', unit: 'bites of meat eaten in 1200 beats', atLeast: 4,
  settled: 'cut', why: "A body lies for 1500 beats and anything with a nose finds it, so keeping near a hunter brings no more than looking alone, even with three other scavengers about. A second writing, which keeps closer and goes to where the hunter was last seen, does no better. Keep it as something a player may choose.",
  note: "Only the first half of the row is written (eating what a hunter leaves). The second, grazing beside a watchful kind and using its alarm, is not. As first written the follower kept farther off than it could see, so the instinct never pulled.",
  says: 'It keeps a little way from a hunter bigger than itself, wherever the hunter goes, and eats what the hunter kills and leaves',
  text: `
    see bigger creature → stay near (far)${CARRION}
    always → wander (weak)`,
  plainer: { 'it looks for carcasses by itself': `${CARRION}
    always → wander`, 'it keeps closer, and goes to where it lost sight of the hunter': `
    see bigger creature → stay near (mid)
    just lost sight of it → approach${CARRION}
    always → wander` },
  // a hunter that kills small grazers and leaves the bodies, twelve grazers scattered over wide country, one follower too big for the hunter to take, and three others of another kind that look for carcasses, so that a body does not lie waiting
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), f = spawn(w, make('Jackal', text, { size: 1.1, eyes: 'forward' }), { x: 200, y: 215, energy: 0.5 }), prey = make('Prey', FEED, { size: 0.85 }), crow = make('Crow', `${CARRION}
    always → wander`, { size: 1.1 }); hunter(w, { x: 200, y: 200 });
    for (let i = 0; i < 12; i++) spawn(w, prey, {}); for (let i = 0; i < 3; i++) spawn(w, crow, {}); for (let i = 0; i < 30; i++) w.item('plant', w.rnd() * 400, w.rnd() * 400); run(w, 1200); return f.meals; } });

// ---------------- 34. Farmer
const GARDEN = (bite) => `
    # Species: in pairs; wait for a season
    Mood
      Garden: Place, lingers until calmed
    touch plant → raise Garden                        not when Garden
    my Garden place → stay near (mid)
    see creature → approach (strong, sprinting)       only when near my Garden place
    touch creature → bite (strong)
    smell plant → approach                            only when a little hungry
    touch plant → bite${bite}
    always → wander (weak)${MATES}`;
soc({ name: 'Farmer', unit: 'eggs laid in 3000 beats by two pairs of farmers', atLeast: 8,
  settled: 'reworked', why: "Guarding the ground is what pays: two pairs that guard lay more than twice what pairs that do not guard lay. The source's restraint is left out, because it adds nothing: eating only while a few plants stand gives 42.2 eggs against 44.5 for eating all that grows, and no more bites on a ground that wears easily. Tending the plants in place of holding back gives 7.",
  says: 'It takes the ground it first feeds on as its own and stays by it, and goes for any animal of another kind that comes there',
  text: GARDEN(''), plainer: { 'it eats whatever it finds': `
    # Species: in pairs; wait for a season${FEED}${MATES}` },
  // one small feeding ground, two pairs of farmers whose eggs wait for spring, and three grazers of another kind that eat whatever they find. What the farmers can lay is what the ground gives them
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Farmer', text), goat = make('Goat', RIVAL, { size: 0.9 }), fs = []; w.patch('plant', 120, 120, 20);
    for (let i = 0; i < 4; i++) fs.push(spawn(w, kind, { x: 110 + w.rnd() * 20, y: 110 + w.rnd() * 20, energy: 0.6, sex: i % 2 ? 'male' : 'female' })); for (let i = 0; i < 3; i++) spawn(w, goat, {});
    run(w, 3000); return fs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 35. Herder
const APHID = `
    # Species: alone
    just tended → give
    always → lay                                      only when sometimes${FEED}`;
soc({ name: 'Herder', seeds: 30, note: "Since the first round a gland no longer makes energy from nothing: it gives twice as fast and loses nothing on the way. The herder still pays.", unit: 'young and eggs after 900 beats, from one pair', atLeast: 4,
  says: 'It cannot eat plants. It stays by a small kind that can, tends them when it is hungry and is fed by them in return, eats some of their eggs, and goes for the hunter that comes after them',
  text: `
    see smaller creature → stay near (close)
    touch smaller creature → tend                     only when a little hungry
    see bigger creature → approach (strong, sprinting)
    touch bigger creature → bite (strong)
    touch egg → bite                                  only when hungry
    always → wander (weak)${MATES}`,
  plainer: { 'it hunts them': `${RAID('smaller')}
    always → wander (weak)${MATES}`, 'it takes their eggs and does nothing for them': `
    see egg → approach                                only when a little hungry
    touch egg → bite
    always → wander (weak)${MATES}` },
  // four small plant-eaters that give from a gland when they are tended, a pair of the herder, plenty of plants, and a hunter that swallows the small ones
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Herder', text, { size: 1.1, gut: 0.05 }), aphid = make('Aphid', APHID, { size: 0.7, gland: true }), cs = []; plenty(w, 120, 120);
    for (let i = 0; i < 4; i++) spawn(w, aphid, { x: 110 + w.rnd() * 20, y: 110 + w.rnd() * 20, energy: 0.8 }); for (let i = 0; i < 2; i++) cs.push(spawn(w, kind, { x: 116 + i * 8, y: 124, energy: 0.6, sex: i ? 'male' : 'female' })); hunter(w, { x: 30, y: 30 }); run(w, 900); return born(w, 'Herder', cs) + eggsOf(w, 'Herder'); } });

// the helpers, for anyone who wants to run one of these programs by hand
return { read, design, make, egger, hunter, nosy, raids, walk, walkRun, FEED, PAIR, EGGER, HUNTER, NOSE };
};
