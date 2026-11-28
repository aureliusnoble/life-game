// The societies of design/social.md, section 5: "The range: societies and what each is built from". See ../library.js for the form of an entry.
// Each is written whole in the notation, on a body the sheet allows, and run beside the same animals living without the arrangement.
//
// Three things about how these programs are written down:
//   settings   The notation has no place for the settings of a whole species (way of breeding, brood mix, eggs, what breeding costs)
//              or for the bodies of forms. Each program gives them at its head on lines that start with #, which the reader skips:
//                # Species: one breeder with helpers; once and lay for life
//                # Brood mix: male 0.1, worker 0.9          # Brood rule: when see creature: soldier 1
//                # Form queen: brood 1, gut 0.3             # Breeder: queen             # Queens at the start: 2 (read by the hives' setting)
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
const egger = (w, at = {}, size = 0.75) => spawn(w, make('Egger', EGGER, { size }), at);
const hunter = (w, at = {}, sheet = {}) => spawn(w, make('Hunter', HUNTER, Object.assign({ size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }, sheet)), Object.assign({ energy: 0.9 }, at));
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
soc({ name: 'Pair for life, both parents tend', note: "It pays where food is plenty and egg-eaters are the danger. On a feeding ground too small for the brood it does not: 13.3 young against 15.1 for laying and leaving, because the eggs it saves starve as young.", unit: 'young alive after 900 beats, from two pairs', atLeast: 8,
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
soc({ name: 'Harem', note: "Driving the spare males off does not leave the females more to eat or more matings: 27 eggs against 29 and 29. In the rig one male is as good as another, so a holder gains his kind nothing, and the beaten males still feed at the edge of the ground. A first writing, in which the holder bit, killed two of the three males.", unit: 'eggs laid in 1500 beats by four females', atLeast: 16,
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
soc({ name: 'Display ground', seeds: 30, note: "Thirty maps: on ten the gain is inside the noise (48 against 35 and 40). A first setting with small feeding grounds starved most of the animals whatever they did. Choosing the biggest male buys nothing in the rig, where one male is as good as another; what pays is that a ready female knows where the males are.", unit: 'eggs laid in 2000 beats by four females', atLeast: 12,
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
soc({ name: 'One female, many males', note: "It is ahead of the same four with males that do not tend (8.2 against 5.7, inside the noise) and behind two plain pairs (13.5). Each female lays one clutch in 300 beats whatever she is fed, so a second layer is worth more than two more carers. No rival female is in the setting, so her holding the ground is written and not run.", unit: 'young alive after 900 beats', atLeast: 6,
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
soc({ name: 'Mass spawning', note: "Laying only when the rhythm is up gives 13.8 young against 14.8 for laying when ready: no gain. Two egg-eaters take few eggs even from clutches laid one at a time, and a spawner that waits for the night lays less often. How closely they come into step was not measured.", unit: 'young alive after 1000 beats, from six spawners', atLeast: 10,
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
soc({ name: 'One brood and die', note: "The eggs that wait are what pays: 8.9 young in spring against none. The dying does not: where the mother lives she lays again before the frost and leaves 11.3. Her body has rotted long before the eggs hatch, so with waiting eggs her death feeds nobody.", unit: 'young alive 600 beats into spring', atLeast: 6,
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
    Mood
      Parent: Bond, lingers until calmed
    see adult → raise Parent (quickly)                only when young
    my Parent one → stay near (mid)
    see a young one → stay near (close)               not when a little hungry
    touch a young one → give                          not when hungry${FEED}
    feel gravid → lay${gate}
    Female
      see male → approach                             only when fertile
      touch male → mate${gate}
    Male
      see female → approach                           only when fertile
      touch female → mate${gate}`;
soc({ name: 'Family with helpers', note: "The helpers stay, hold off breeding and feed the brood, and the family ends with fewer young: 14.9 against 22. In the rig a young one feeds itself from the day it hatches, so food from a helper buys nothing, and each helper that does not lay is a layer lost.", unit: 'young alive after 900 beats, from a pair and their two grown young', atLeast: 6,
  says: 'The young are bound to a parent and stay by it when they are grown. While they can see it they do not mate or lay, and they feed the next brood',
  text: FAMILY(GATE), plainer: { 'the grown young stay, and breed for themselves': FAMILY(''), 'no family: lay and leave': FEED + MATES },
  // a pair and their two grown young, with plenty of food
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Family', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 92 + i * 5, y: 100, energy: 0.8, sex: i % 2 ? 'male' : 'female', family: 1 })); bondTo(cs[2], 'Parent', cs[0]); bondTo(cs[3], 'Parent', cs[0]); run(w, 900); return born(w, 'Family', cs); } });

// ---------------- 9. Sentinel group
soc({ name: 'Sentinel group', note: "High ground buys nothing in the rig: nothing sees farther from a hill, so the climb is written and idle. The watcher pays by not feeding, which this count does not show.", unit: 'beats lived of 800, by six grazers', atLeast: 500,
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
  // six hungry grazers on rich food round a hill, and a hunter that starts a good way off
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = make('Grazer', text, { size: 0.85, voice: 1 }), cs = []; w.hills.push({ x: 150, y: 150, h: 1, r: 40 }); plenty(w, 150, 150);
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 125 + w.rnd() * 50, y: 125 + w.rnd() * 50, energy: 0.4 })); const a = w.rnd() * TAU; hunter(w, { x: 150 + Math.cos(a) * 120, y: 150 + Math.sin(a) * 120 }); return hunted(w, cs, 800); } });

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
soc({ name: 'Bachelor band', note: "No gain: 828 beats against 847 for beaten males that go off alone. The hunter takes few of them either way.", unit: 'beats lived of 1000, by four beaten males', atLeast: 600,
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
soc({ name: 'Pack', note: "Roles by signal are ahead of the same pack going in on sight (6.7 against 4.6, inside the noise) and not ahead of three pairs that each breed (7.2). Helpers that hold off breeding are layers lost, as in the family with helpers.", unit: 'young and eggs after 1500 beats, from six hunters', atLeast: 4,
  says: 'A pair breeds and their grown young stay by them and do not. The first to see big prey shows that it is driving it and runs at it; the rest, seeing that, run to head it off. They share the meat with the young',
  text: PACK(true, GATE), plainer: { 'the pack with no roles: all go in on sight': PACK(false, GATE), 'three pairs, each breeding for itself': PACK(false, '', false) },
  // six small hunters that eat only meat, and two big animals that bite back
  run: (text, s) => { const w = new World(360, s, { light: 1, torus: true }), kind = make('Wolf', text, { size: 0.9, mouth: 'jaws' }), big = make('Big', BIG, { size: 1.8, mouth: 'jaws', eyes: 'stalk', muscle: 0.5 }), cs = []; spawn(w, big, {}); spawn(w, big, {});
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 170 + w.rnd() * 20, y: 170 + w.rnd() * 20, energy: 0.6, sex: i % 2 ? 'male' : 'female', family: 1 })); for (const c of cs.slice(2)) bondTo(c, 'Parent', cs[0]); run(w, 1500); return born(w, 'Wolf', cs) + eggsOf(w, 'Wolf'); } });

// ---------------- 13. Loose bands that split and merge
const GRAZE = `
    see plant → approach                              only when a little hungry
    touch plant → bite
    always → wander`;
soc({ name: 'Loose bands that split and merge', note: "Spreading out when hungry is worth as much as never joining (59.8 bites against 61.2) and twice what always staying together is (29.4). Drawing together when afraid adds nothing that shows in what they eat.", unit: 'bites eaten in 1200 beats by eight grazers', atLeast: 40,
  says: 'They draw together when they are afraid and where there is plenty in sight. When they are hungry they keep away from each other and spread out over the ground',
  text: `${FEAR}
    see my group → stay near (close)                  only when Fear
    see my group → stay near (mid)                    only when see a few plant
    see my kind → keep apart (far)                    only when hungry${FLEE}${GRAZE}`,
  plainer: { 'always together': `${FEAR}
    see my group → stay near (close)${FLEE}${GRAZE}`, 'each for itself': FEAR + FLEE + GRAZE },
  // thin food scattered over wide country, eight grazers that find food by eye, and a hunter
  run: (text, s) => { const w = new World(360, s, { light: 1, torus: true }), kind = make('Band', text, { size: 0.85 }), cs = []; w.patch('plant', 180, 180, 170, { cap: 30, rate: 0.05, wear: 0 }); for (let i = 0; i < 20; i++) w.item('plant', w.rnd() * 360, w.rnd() * 360);
    for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { x: 160 + w.rnd() * 40, y: 160 + w.rnd() * 40, energy: 0.4 })); hunter(w, { x: 30, y: 30 }); run(w, 1200); return cs.reduce((a, c) => a + c.meals, 0); } });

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
    feel Fear → wander (wide, sprinting)
    always → wander (weak)`;
soc({ name: 'School or flock', note: "The hunter is a weak test here: about one beat in twenty is lost whatever they do, because in open water each of the eight sees the hunter for itself almost as soon as any does. Catching fear is shown to matter in the mechanics test of Catching, where the others have their backs to the hunter.", unit: 'beats lived of 600, by eight', atLeast: 400,
  says: 'They keep together and travel one way. Fear shows on the one that sees the hunter and is caught by those that see it, and the whole school turns and runs before most have seen anything',
  text: SCHOOL('Catching, lingers a long time'), plainer: { 'each for itself': FEAR + FLEE + `
    always → wander (weak)`, 'a school whose fear does not catch': SCHOOL('lingers a long time') },
  // eight close together in open water, and a hunter that starts a little way off
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = make('Fish', text, { size: 0.85 }), cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { x: 185 + w.rnd() * 30, y: 185 + w.rnd() * 30 }));
    const a = w.rnd() * TAU; hunter(w, { x: 200 + Math.cos(a) * 110, y: 200 + Math.sin(a) * 110 }); return hunted(w, cs, 600); } });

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
    see an egg to carry → stay near (mid)             not when a little hungry${mob ? `
    see creature → approach (strong, sprinting)       only when near an egg to carry
    touch creature → bite (strong)                    only when near an egg to carry` : ''}${FEED}${SEXES}`;
soc({ name: 'Nesting colony', note: "No difference: 12.9, 12.9 and 12.8. Three egg-eaters take few eggs wherever the clutches lie, and any guard near any egg deals with them.", unit: 'young alive after 900 beats, from three pairs', atLeast: 10,
  says: 'A female about to lay goes to where others have laid, so the clutches lie side by side. Whoever is near the eggs goes for an intruder, so that it has all of them on it at once',
  text: NESTERS(true, true), plainer: { 'each pair nests alone and guards its own': NESTERS(false, true), 'side by side, with no mobbing': NESTERS(true, false) },
  // three pairs with plenty of food, and three egg-eaters too big for one bite to kill
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Tern', text), cs = []; plenty(w, 120, 120);
    for (let i = 0; i < 6; i++) { const a = (i >> 1) / 3 * TAU; cs.push(spawn(w, kind, { x: 120 + Math.cos(a) * 45 + (i % 2) * 5, y: 120 + Math.sin(a) * 45, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); } for (let i = 0; i < 3; i++) egger(w, {}, 1.1); run(w, 900); return born(w, 'Tern', cs); } });

// ---------------- 16. Shared nursery
soc({ name: 'Shared nursery', note: "Tending pays: 29 grown young against 15 with none. Leaving it to born nurses does not: where every adult tends what it meets there are 36, because a layer has time to spare between clutches.", unit: 'young grown up after 1000 beats, from six adults', atLeast: 12,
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
  // three pairs with plenty of food and nothing to fear
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Creche', text), cs = []; plenty(w, 100, 100);
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); run(w, 1000); return w.creatures.filter((c) => c.kind === 'Creche' && !cs.includes(c) && c.age >= c.grown).length; } });

// ---------------- 17. Shared larder
const THRIFT = `
    smell plant → approach                            only when hungry
    touch plant → bite                                only when hungry
    always → wander (weak)`;
const STORE = `
    touch food to carry → grab                        not when hungry, not when carrying
    see food to carry → approach                      not when hungry, not when carrying
    see a larder → approach (strong)                  only when carrying
    touch a larder → drop                             only when carrying`;
soc({ name: 'Shared larder', note: "Storing pays: all six live through the winter, against 4.7 of those that eat what they find. Defending the larder adds nothing: the six that store and do not defend all live too. The larder is there at the start; nobody builds it.", unit: 'alive at the end of winter, of six', atLeast: 4,
  says: 'In autumn each carries what it does not need to the one larder and puts it down there. Any of them near the larder goes for an animal of another kind. In winter they eat from it',
  text: `${STORE}
    see creature → approach (strong, sprinting)       only when near a larder
    touch creature → bite (strong)                    only when near a larder${THRIFT}`,
  plainer: { 'each eats what it finds': THRIFT, 'they store and do not defend': STORE + THRIFT },
  // six small animals and a larder. Food grows round it until autumn ends and then not at all; two animals of another kind eat whatever they find
  run: (text, s) => { const w = new World(200, s, { light: 1, t0: 3 * 4800 - 500 }), kind = make('Hoarder', text, { size: 0.7 }), rival = make('Rival', RIVAL), cs = []; w.region('made', 'a larder', 100, 100, 7); w.patch('plant', 100, 100, 45, { cap: 30, rate: 0.3, wear: 0, season: 'autumn' });
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.7 })); spawn(w, rival, {}); spawn(w, rival, {}); run(w, 500 + 1600); return cs.filter((c) => c.alive).length; } });

// ---------------- 18 to 20, 25 and 26. Hives: one breeder that is fed, and forms by birth
const LAYGATE = `
      feel gravid → lay                               not when smell "Queen"`;
const HEIR = `
      smell no my home's mark Queen → raise Heir (slowly)       only when near my Home place
      smell my home's mark Queen → calm Heir (quickly)`;
const hive = (o = {}) => `${o.head || ''}
    # Species: one breeder with helpers; once and lay for life
    # Breeder: queen
    # Brood mix: ${o.mix || 'male 0, worker 0.8, soldier 0.2'}
    # Form queen: brood 0.8, gut 0.2, fat 0.3, muscle 0, lungs 0
    # Form worker: brood 0${o.soldier === false ? '' : `
    # Form soldier: brood 0, mouth jaws, muscle 0.5`}
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed${o.moods || ''}
    Signals
      Queen: ${o.mark || 'a mark that lasts'}${o.signals || ''}
    just hatched → raise Home (quickly)
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when a little hungry
    smell plant → approach                            only when a little hungry
    touch plant → bite
    always → wander (weak)
    Queen
      touch male → mate
      always → lay
      sometimes → mark "Queen"${o.queen || `
      always → hold still`}
    Worker
      my Home place → approach                        not when a little hungry
      touch form queen → give                         not when hungry
      touch an egg to carry → tend
      touch a young one → tend${o.worker || ''}${o.soldier === false ? '' : `
    Soldier
      my Home place → stay near (mid)
      see creature → approach (strong, sprinting)
      touch creature → bite (strong)`}
    Male
      see form queen → approach
      touch form queen → mate`;
// a home with its founders, a feeding ground of ordinary richness a little way off, and two egg-eaters too big for one bite to kill. Without a queen form the same seven are plain animals
function hiveRun(text, s, o = {}) { const w = new World(260, s, { light: 1 }), d = design(text), kind = make('Ant', text), cs = [], hx = 70, hy = 130; w.patch('plant', 130, 130, 30); if (o.far) w.patch('plant', 215, 130, 30);
  const add = (form, sex) => { const c = spawn(w, kind, { x: hx + w.rnd() * 8 - 4, y: hy + w.rnd() * 8 - 4, energy: 0.8, sex, form, home: 1 }); athome(c, hx, hy); cs.push(c); return c; };
  if (d.forms.queen) { const q = +((/# Queens at the start: (\d)/.exec(text) || [])[1] || 1); for (let i = 0; i < q; i++) add('queen', 'female'); add(null, 'male'); for (let i = 0; i < 5 - q; i++) add('worker', 'female'); add(d.forms.soldier ? 'soldier' : 'worker', 'female'); }
  else for (let i = 0; i < 7; i++) add(null, i % 2 ? 'male' : 'female');
  egger(w, {}, 1.1); egger(w, {}, 1.1); for (let i = 0; i < (o.beats || 1200); i++) { if (i === o.kill && cs[0].alive) MIND.die(w, cs[0], null); step(w); } return born(w, 'Ant', cs) + eggsOf(w, 'Ant'); }

soc({ name: 'Hive with one queen', note: "A hive of a queen and workers with no soldier gives 22.2 against 13.5 for the same seven in plain pairs, clear of the noise: here one breeder with helpers does pay. As the source writes it, with a soldier in place of one worker, it gives 16.1: two egg-eaters cost less than a worker brings in. The worker's rule \"lay, not when I smell the Queen\" is idle, because under this way of breeding the rig lets only the breeder lay.", unit: 'young and eggs after 1200 beats, from seven', atLeast: 12,
  says: 'One queen sits at home, marks it and lays. Workers feed, come home, give her what they have and tend the eggs and young; a soldier stays by the home and goes for anything of another kind. A worker would lay only where it could not smell her',
  text: hive({ worker: LAYGATE }), plainer: { 'the same seven in plain pairs': FEED + MATES, 'a hive with no soldiers': hive({ worker: LAYGATE, mix: 'male 0, worker 1', soldier: false }) },
  run: (text, s) => hiveRun(text, s) });

soc({ name: 'Hive that replaces its queen', seeds: 30, note: "Thirty maps: on ten the gain is inside the noise (7.4 against 5.4). The mark has to be one that fades soon; a lasting mark outlives the queen by 900 beats. Nothing stops several workers turning queen at once.", unit: 'young and eggs 1500 beats on, in a hive whose queen dies early', atLeast: 6,
  says: 'The queen dies and her mark fades from the home. A worker at home that can no longer smell it changes slowly, grows into a queen, is mated and lays',
  text: hive({ mark: 'a mark that fades soon', moods: `
      Heir: For life queen, lingers until calmed`, worker: HEIR }),
  plainer: { 'no worker can take her place': hive({ mark: 'a mark that fades soon' }) },
  run: (text, s) => hiveRun(text, s, { kill: 150, beats: 1500 }) });

const TWO = `
    # Queens at the start: 2`;
soc({ name: 'Hive with several queens', note: "Two queens at one home give 13.4 and one queen 16.1: the second queen is a worker lost, and the workers left do not keep two fed. Queens that go for each other give 12.2.", unit: 'young and eggs after 1200 beats, from seven', atLeast: 12,
  says: 'Two queens sit at one home, each marking it, and neither minds the other. The workers feed whichever they come to',
  text: hive({ head: TWO }), plainer: { 'one queen, and a worker in place of the other': hive(), 'two queens that go for each other': hive({ head: TWO, queen: `
      see form queen → approach (sprinting)
      touch form queen → bite` }) },
  run: (text, s) => hiveRun(text, s) });

// ---------------- 21. Tasks by age
soc({ name: 'Tasks by age', note: "It beats the same tasks done at every age (49.8 against 10.9) and is far behind animals that only feed and lay (126). Young kept at home have to be fed, and laying only at home costs the adults their time. Old age is set to 900 beats so that all three ages are there.", unit: 'young and eggs after 800 beats, from five', atLeast: 12,
  says: 'The young stay at home and tend the eggs and those younger than themselves. Adults feed, come home, lay there and feed the young. The old stay near home and go for anything of another kind',
  text: `
    # Species: alone
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)                 only when young
    touch an egg to carry → tend                      only when young
    touch younger than me → tend                      only when young
    my Home place → approach                          only when adult, not when a little hungry
    always → lay                                      only when adult, only when near my Home place
    touch young → give                                only when adult, not when hungry
    my Home place → stay near (mid)                   only when old
    see creature → approach (strong, sprinting)       only when old
    touch creature → bite (strong)                    only when old
    smell plant → approach                            only when a little hungry, not when young
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'each for itself': `
    # Species: alone
    always → lay${FEED}`, 'every task at every age': `
    # Species: alone
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → approach                          not when a little hungry
    touch an egg to carry → tend
    touch younger than me → tend
    always → lay                                      only when near my Home place
    touch young → give                                not when hungry
    see creature → approach (strong, sprinting)
    touch creature → bite (strong)${FEED}` },
  // a home with rich food a little way off, two old animals and three adults, and two egg-eaters. They breed alone, grow up in 150 beats and are old at 900
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Mole', text, {}, { grown: 150, old: 900 }), cs = []; w.patch('plant', 140, 120, 30, { cap: 30, rate: 0.3, wear: 0 });
    for (let i = 0; i < 5; i++) { const c = spawn(w, kind, { x: 76 + w.rnd() * 8, y: 116 + w.rnd() * 8, energy: 0.8 }); athome(c, 80, 120); if (i < 2) c.age = c.old + 1; cs.push(c); } egger(w, {}, 1.1); egger(w, {}, 1.1); run(w, 800); return born(w, 'Mole', cs) + eggsOf(w, 'Mole'); } });

// ---------------- 22. Soldiers on demand
const SOLDIER = `
    Soldier
      see creature → approach (strong, sprinting)
      touch creature → bite (strong)`;
soc({ name: 'Soldiers on demand', note: "The rule on the mix is read and makes no difference: 52.5 against 51.2 with no soldiers and 52.8 with a fixed share. Layers that breed alone on plenty of food outgrow what two egg-eaters take.", unit: 'young and eggs after 800 beats, from three layers', atLeast: 12,
  says: 'A layer that has seen an animal of another kind is alarmed for a long time, and while she is, most of what she lays are soldiers. With nothing about, she lays none',
  text: `
    # Species: alone
    # Brood mix: soldier 0
    # Brood rule: when Alarmed: soldier 0.7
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
  // three layers with plenty of food. After 250 beats two egg-eaters arrive, too big for one plain bite to kill
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Layer', text), cs = []; plenty(w, 100, 100); for (let i = 0; i < 3; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.8 }));
    for (let i = 0; i < 800; i++) { if (i === 250) { egger(w, {}, 1.1); egger(w, {}, 1.1); } step(w); } return born(w, 'Layer', cs) + eggsOf(w, 'Layer'); } });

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
// two homes of four, with one feeding ground between them that is not enough for eight. Their eggs wait for spring
const twoHomes = (text, s) => { const w = new World(300, s, { light: 1 }), kind = make('Clan', text), cs = []; w.patch('plant', 150, 150, 30);
  for (let i = 0; i < 8; i++) { const h = i < 4 ? 1 : 2, x = h === 1 ? 90 : 210, c = spawn(w, kind, { x: x + w.rnd() * 10 - 5, y: 145 + w.rnd() * 10, energy: 0.6, sex: i % 2 ? 'male' : 'female', home: h }); athome(c, x, 150); cs.push(c); } run(w, 1500); return cs.reduce((a, c) => a + c.laid, 0); };
soc({ name: 'Colonies at war', note: "War buys nothing: 23.1 eggs against 25.7 for homes that take no notice of each other. social.md section 13 found the same.", unit: 'eggs laid in 1500 beats by two homes of four', atLeast: 12,
  says: 'An animal that sees one of its kind from another home runs at it and bites, the harder the nearer it is to its own home',
  text: WAR, plainer: { 'the two homes take no notice of each other': ASONE, 'they keep away from each other': AVOID }, run: twoHomes });
soc({ name: 'One colony across many nests', note: "This is the plain case, and it is not ahead of war or of keeping apart by more than the noise (25.7 against 23.1 and 23.1). No young are in the setting, so feeding the other home's young is written and not run. The vocabulary cannot say \"a young one of my home\", so a version that feeds only its own cannot be written to set beside it.", unit: 'eggs laid in 1500 beats by two homes of four', atLeast: 12,
  says: 'An animal treats one from another home as it treats its own: it feeds beside it, mates with it and feeds its young',
  text: ASONE, plainer: { 'the two homes are at war': WAR, 'they keep away from each other': AVOID }, run: twoHomes });

// ---------------- 25. Budding
const FOLLOW = `
      Follow: a call heard near`, BUDMIX = 'male 0, worker 0.7, soldier 0.1, queen 0.2';
soc({ name: 'Budding', note: "No gain: 16.2 against 17.1 where the young queens stay. Whether a queen that walks out is mated and lays was not checked. Missing in the rig: nothing founds a home, so the scent of a home never splits; her brood take the place they hatch as home and keep her scent.", unit: 'young and eggs after 1500 beats, from seven', atLeast: 12,
  says: 'A young queen that grows up in a crowded home walks out as she comes of age, calling. Workers that hear her go with her and take the place she stops at as their home',
  text: hive({ mix: BUDMIX, moods: `
      Leaving: lingers a long time`, signals: FOLLOW, queen: `
      feel crowded → raise Leaving (slowly)           only when young
      feel Leaving → wander (wide)
      feel Leaving → call "Follow"
      always → hold still                             not when Leaving`, worker: `
      hear "Follow" → approach (strong)
      hear "Follow" → raise Home (quickly)` }),
  plainer: { 'the young queens stay at home': hive({ mix: BUDMIX }), 'a young queen leaves alone': hive({ mix: BUDMIX, moods: `
      Leaving: lingers a long time`, queen: `
      feel crowded → raise Leaving (slowly)           only when young
      feel Leaving → wander (wide)
      always → hold still                             not when Leaving` }) },
  run: (text, s) => hiveRun(text, s, { far: true, beats: 1500 }) });

// ---------------- 26. Swarming
const SWARMBASE = { soldier: false, mix: 'male 0, worker 1', mark: 'a mark that fades soon' };
soc({ name: 'Swarming', note: "The swarm costs the colony: 9.5 against 17.2 where the old queen stays. The old home has no layer until a worker has changed, which takes most of what is left of the run. Missing in the rig, as for Budding: nothing founds a home.", unit: 'young and eggs after 1500 beats, from seven', atLeast: 12,
  says: 'After three clutches laid in a crowd the old queen walks out, calling. Half the workers are born to follow such a call and go with her. At the old home her mark fades and a worker grows into a queen',
  text: hive(Object.assign({}, SWARMBASE, { moods: `
      Swarm: Count 3
      Rover: Born with 0.5
      Heir: For life queen, lingers until calmed`, signals: FOLLOW, queen: `
      just laid → raise Swarm                         only when crowded
      feel Swarm → wander (wide)
      feel Swarm → call "Follow"
      feel Swarm → calm Swarm (slowly)
      always → hold still                             not when Swarm`, worker: `
      hear "Follow" → approach (strong)               only when Rover
      hear "Follow" → raise Home (quickly)            only when Rover${HEIR}` })),
  plainer: { 'the old queen stays': hive(Object.assign({}, SWARMBASE, { moods: `
      Heir: For life queen, lingers until calmed`, worker: HEIR })) },
  run: (text, s) => hiveRun(text, s, { far: true, beats: 1500 }) });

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
soc({ name: 'Raiders', note: "Missing in the rig: a stolen egg keeps the scent of the home that laid it. Nothing gives it the scent of the home where it hatches or is tended (social.md 3.2, Joining). It does take the place it hatches as its home. Raiding adds nothing to the count: 29.1 young at the raiders' home against 29.8 without. How many eggs were carried was not counted.", unit: 'young at the raiders\' home after 800 beats', atLeast: 12,
  says: 'An animal that smells the nest of another home goes to it, picks up an egg, carries it back and puts it down at its own home, where it hatches',
  text: `${LAYER}
    smell another home's mark Nest → approach         not when carrying
    touch an egg to carry → grab                      only when smell another home's mark Nest
    my Home place → approach (strong)                 only when carrying
    touch my Home place → drop                        only when carrying${FEED}`,
  plainer: { 'they do not raid': LAYER + FEED },
  // two homes of three layers, with food between them. The second home never raids
  run: (text, s) => { const w = new World(250, s, { light: 1 }), A = make('Ant', text), B = make('Ant', LAYER + FEED), cs = []; w.patch('plant', 125, 120, 25, { cap: 30, rate: 0.3, wear: 0 });
    for (let i = 0; i < 6; i++) { const x = i < 3 ? 80 : 170, c = spawn(w, i < 3 ? A : B, { x: x + w.rnd() * 8 - 4, y: 116 + w.rnd() * 8, energy: 0.8, home: i < 3 ? 1 : 2 }); athome(c, x, 120); cs.push(c); } run(w, 800);
    return w.creatures.filter((c) => c.kind === 'Ant' && !cs.includes(c) && Math.hypot(c.x - 80, c.y - 120) < 45).length; } });

// ---------------- 28. Nomad army
const RAID = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite
    smell meat → approach
    touch meat → bite`;
soc({ name: 'Nomad army', note: "Six that hunt alone eat twice what the army eats (11.6 bites against 5.1): one bite kills this prey, so numbers buy nothing and six paths find more than one. Lying down at night costs a share of the day. The army does beat a band tied to one ground (1.2).", unit: 'bites of prey eaten in three days by six', atLeast: 12,
  says: 'They keep together and travel one way, ranging wide. Where they come on small animals they kill and eat them and move on. At night they lie down where they are',
  text: `
    see my group → stay near (close)
    see my group → go the same way${RAID}
    always → rest                                     only when night
    always → wander (wide)`,
  plainer: { 'each hunts alone': `${RAID}
    always → rest                                     only when night
    always → wander (wide)`, 'a band that keeps to one home ground': `
    Mood
      Home: Place, lingers until calmed
    my Home place → stay near (mid)
    see my group → stay near (close)${RAID}
    always → rest                                     only when night
    always → wander (wide)` },
  // wide country through three days and nights, with three far-apart clusters of small grazers, and six hunters that start in the middle
  run: (text, s) => { const w = new World(500, s, { torus: true }), kind = make('Army', text, { mouth: 'jaws' }), grub = make('Grub', FEED, { size: 0.7 }), cs = [];
    ring(3, 250, 250, 150, (x, y) => { w.patch('plant', x, y, 15, { cap: 10, rate: 0.3, wear: 0 }); for (let i = 0; i < 4; i++) spawn(w, grub, { x: x + w.rnd() * 20 - 10, y: y + w.rnd() * 20 - 10 }); });
    for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 240 + w.rnd() * 20, y: 240 + w.rnd() * 20, energy: 0.5 }); athome(c, 250, 250); cs.push(c); } run(w, 1200); return cs.reduce((a, c) => a + c.meals, 0); } });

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
soc({ name: 'Nest parasite', note: "She lays only where she finds the hosts' eggs, and that is seldom: 3.5 young against 9.7 for laying where she stands. Young feed themselves in the rig, so begging buys nothing (4.5 without it).", unit: 'young of the parasite alive after 900 beats, from two pairs', atLeast: 6,
  says: 'A female about to lay follows the nest scent of another kind and lays among its eggs. The hosts sit on what is in their nest, and feed the chick when it begs as their own young do',
  text: `
    feel hungry → show "beg"                          only when young
    smell a stranger's mark Nest → approach (strong)  only when gravid
    feel gravid → lay                                 only when near egg${FEED}${SEXES}`,
  plainer: { 'she lays where she stands': FEED + MATES, 'she lays in their nest, and the chick does not beg': `
    smell a stranger's mark Nest → approach (strong)  only when gravid
    feel gravid → lay                                 only when near egg${FEED}${SEXES}` },
  // two pairs of a kind that marks its nest, tends, guards and feeds whatever begs; two pairs of the parasite; plenty of food; two small egg-eaters
  run: (text, s) => { const w = new World(220, s, { light: 1 }), host = make('Host', HOST), kind = make('Cuckoo', text), cs = []; plenty(w, 110, 110);
    for (let i = 0; i < 4; i++) spawn(w, host, { x: 85 + (i >> 1) * 50 + (i % 2) * 5, y: 110, energy: 0.8, sex: i % 2 ? 'male' : 'female' });
    for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 100 + w.rnd() * 20, y: 80 + w.rnd() * 60, energy: 0.8, sex: i % 2 ? 'male' : 'female' })); egger(w); egger(w); run(w, 900); return born(w, 'Cuckoo', cs); } });

// ---------------- 30. Tiny clinging mate
const SPARSE = `
    # Species: in pairs; wait for a season`;
soc({ name: 'Tiny clinging mate', note: "Missing in the rig: a brood mix draws sex and form separately, so \"males are the small form\" cannot be set; the setting makes the males small. He clings and she feeds him, and it loses: 14.3 eggs against 24.9 for meeting by chance, because the feeding grounds bring the sexes together anyway.", unit: 'eggs laid in 2000 beats by three females', atLeast: 12,
  says: 'The male is small. He finds a female, takes hold and never lets go; she carries him and feeds him, and he is there whenever she is ready',
  text: `${SPARSE}
    # Form dwarf: size 0.7, grip suckers${FEED}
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
  // wide country, with three of each sex scattered over it. Their eggs wait for spring. The males are of the small form where the program has one
  run: (text, s) => { const w = wide(s), kind = make('Angler', text), dwarf = design(text).forms.dwarf ? 'dwarf' : null, cs = [];
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { energy: 0.6, sex: i < 3 ? 'female' : 'male', form: i < 3 ? null : dwarf })); run(w, 2000); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------- 31. Sex change
soc({ name: 'Sex change', note: "Missing in the rig: a form does not carry a sex. For life changes the body and the page, and the animal keeps the sex it hatched with, so the one that turns cannot lay. And \"the biggest\" picks nobody among adults of one size: all three turn.", unit: 'eggs laid after the female dies, in 1050 beats, by three that were males', atLeast: 4,
  says: 'When there is no female to be seen, the biggest of the group changes for life and becomes one, and lays',
  text: `${SPARSE}
    # Form female: brood 0.4
    Mood
      Turn: For life female, lingers until calmed
    see no female → raise Turn (slowly)               not when see bigger than me${FEED}${MATES}`,
  plainer: { 'no change': SPARSE + FEED + MATES },
  // one female and three males with plenty of food. She dies after 150 beats
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = make('Wrasse', text), cs = []; plenty(w, 80, 80); for (let i = 0; i < 4; i++) cs.push(spawn(w, kind, { x: 70 + w.rnd() * 20, y: 70 + w.rnd() * 20, energy: 0.8, sex: i ? 'male' : 'female' }));
    for (let i = 0; i < 1200; i++) { if (i === 150 && cs[0].alive) MIND.die(w, cs[0], null); step(w); } return cs.slice(1).reduce((a, c) => a + c.laid, 0); } });

// ---------------- 32. Sneaks
const SNEAKS = (page) => `${HERD}
    # Brood mix: male 0.5, sneak 0.3
    # Form sneak: size 0.7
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
soc({ name: 'Sneaks', note: "Missing in the vocabulary: looking like a female. A male is known by his body and appearance is deferred, so the holder treats a small male as any other. Missing in the rig: sex and form are drawn separately. In the notation a block for a form adds to the block for its sex and cannot replace it. The small males get 9.8 matings against 8 with no way of their own: inside the noise.", unit: 'matings two small males get in 1500 beats', atLeast: 3,
  says: 'Some males are born small. They do not hold females or fight for them: they creep in beside a female while the holder is busy and mate',
  text: SNEAKS(`
    Sneak
      see female → approach (strong, creeping)
      touch female → mate`), plainer: { 'small males with no way of their own': SNEAKS('') },
  // four females, a holder, and two males of the small form, with plenty of food
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = make('Herd', text), at = (sex, form) => spawn(w, kind, { x: 85 + w.rnd() * 30, y: 85 + w.rnd() * 30, energy: 0.7, sex, form }); plenty(w, 100, 100);
    for (let i = 0; i < 4; i++) at('female', null); moodOn(at('male', null), 'Holder'); const sn = [at('male', 'sneak'), at('male', 'sneak')], last = new Map(); let n = 0;
    for (let i = 0; i < 1500; i++) { step(w); for (const c of sn) { const j = c.just['just mated'] || 0; if (j !== (last.get(c) || 0)) { n++; last.set(c, j); } } } return n; } });

// ---------------- 33. Follower of another species
const CARRION = `
    smell meat → approach
    touch meat → bite`;
soc({ name: 'Follower of another species', note: "Only the first half of the row is written (eating what a hunter leaves). No gain: 3.3 bites against 3.9 for looking alone. The hunter kills four or five in the run, and a wanderer smells those bodies as often as a follower does.", unit: 'bites of meat eaten in 1200 beats', atLeast: 6,
  says: 'It keeps a little way from a hunter bigger than itself, wherever the hunter goes, and eats what the hunter kills and leaves',
  text: `
    see bigger creature → stay near (far)${CARRION}
    always → wander (weak)`,
  plainer: { 'it looks for carcasses by itself': `${CARRION}
    always → wander` },
  // a hunter that kills small grazers and leaves the bodies, eight grazers scattered over wide country, and one follower too big for the hunter to take
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), f = spawn(w, make('Jackal', text, { size: 1.1 }), { x: 200, y: 215, energy: 0.5 }), prey = make('Prey', FEED, { size: 0.85 }); hunter(w, { x: 200, y: 200 });
    for (let i = 0; i < 8; i++) spawn(w, prey, {}); for (let i = 0; i < 30; i++) w.item('plant', w.rnd() * 400, w.rnd() * 400); run(w, 1200); return f.meals; } });

// ---------------- 34. Farmer
const GARDEN = (bite) => `
    Mood
      Garden: Place, lingers until calmed
    touch plant → raise Garden                        not when Garden
    my Garden place → stay near (mid)
    see creature → approach (strong, sprinting)       only when near my Garden place
    touch creature → bite (strong)
    smell plant → approach                            only when a little hungry
    touch plant → bite${bite}
    always → wander (weak)`;
soc({ name: 'Farmer', note: "Guarding the ground is what pays: 19 bites against 0.6 for an animal that does not. Restraint adds nothing (19.2 against 18.6): one farmer does not wear out a ground of ordinary richness in 3000 beats.", unit: 'bites eaten in the second 1500 beats of 3000', atLeast: 8,
  says: 'It takes the ground it first feeds on as its own and stays by it. It goes for any animal of another kind that comes there, and it eats only while it can see a few plants standing',
  text: GARDEN('                                only when see a few plant'), plainer: { 'it eats whatever it finds': FEED, 'it guards its ground and eats all that grows there': GARDEN('') },
  // one feeding ground of ordinary richness, one farmer, and three grazers of another kind that eat whatever they find
  run: (text, s) => { const w = new World(240, s, { light: 1 }), f = spawn(w, make('Farmer', text), { x: 120, y: 120, energy: 0.6 }), goat = make('Goat', RIVAL, { size: 0.9 }); w.patch('plant', 120, 120, 20); for (let i = 0; i < 3; i++) spawn(w, goat, {});
    run(w, 1500); const m0 = f.meals; run(w, 1500); return f.meals - m0; } });

// ---------------- 35. Herder
const APHID = `
    # Species: alone
    just tended → give
    always → lay                                      only when sometimes${FEED}`;
soc({ name: 'Herder', note: "The gland gives more than it costs: at each beat of giving the giver loses 0.03 and the taker gains 0.12. This result leans on that rule.", unit: 'young and eggs after 900 beats, from one pair', atLeast: 4,
  says: 'It cannot eat plants. It stays by a small kind that can, tends them when it is hungry and is fed by them in return, eats some of their eggs, and goes for the hunter that comes after them',
  text: `
    see smaller creature → stay near (close)
    touch smaller creature → tend                     only when a little hungry
    see bigger creature → approach (strong, sprinting)
    touch bigger creature → bite (strong)
    touch egg → bite                                  only when hungry
    always → wander (weak)${MATES}`,
  plainer: { 'it hunts them': `${RAID}
    always → wander (weak)${MATES}`, 'it takes their eggs and does nothing for them': `
    see egg → approach                                only when a little hungry
    touch egg → bite
    always → wander (weak)${MATES}` },
  // four small plant-eaters that give from a gland when they are tended, a pair of the herder, plenty of plants, and a hunter that swallows the small ones
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = make('Herder', text, { size: 1.1, gut: 0.05 }), aphid = make('Aphid', APHID, { size: 0.7, gland: true }), cs = []; plenty(w, 120, 120);
    for (let i = 0; i < 4; i++) spawn(w, aphid, { x: 110 + w.rnd() * 20, y: 110 + w.rnd() * 20, energy: 0.8 }); for (let i = 0; i < 2; i++) cs.push(spawn(w, kind, { x: 116 + i * 8, y: 124, energy: 0.6, sex: i ? 'male' : 'female' })); hunter(w, { x: 30, y: 30 }); run(w, 900); return born(w, 'Herder', cs) + eggsOf(w, 'Herder'); } });

// the helpers, for anyone who wants to run one of these programs by hand
return { read, design, make, egger, hunter, FEED, PAIR, EGGER, HUNTER };
};
