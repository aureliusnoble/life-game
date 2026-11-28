// The behaviour atlas of design/neural-blocks.md, section 12: Finding the way, Feeding, Staying alive.
// See ../library.js for the form of an entry. Each row of the atlas is one entry; its "Built from" rows are kept as the source gives them,
// and the ordinary rows a whole animal needs (feeding, wandering) are added round them.
// Skipped, because the atlas marks them "Tested above" or they are one of the recipes: Returning to a food patch, Cutting off,
// Fixing on one prey, Pack hunt on big prey, Raiding when starving.
// Stalking is marked "Tested in section 14", not "Tested above", and gives its rows; it is written here.
// The reader takes one setting in a bracket: "(strong, sprinting)" stops it. Entries that need two carry a `brain` and a `gap`.
module.exports = ({ entry, species, World, I, spawn, step, run, hunted, mean, TAU, H }) => {
const WAY = 'neural-blocks.md, section 12, Finding the way', FEED = 'neural-blocks.md, section 12, Feeding', ALIVE = 'neural-blocks.md, section 12, Staying alive';
const TWO = 'The reader takes one setting in a bracket. "(strong, sprinting)", which the document writes, stops it';
// a hunt: prey scattered round the middle, hunters in the middle. It gives back how long the prey lived and how many were killed
function hunt(seed, preySp, hunterSp, o = {}) { const size = o.size || 260, w = new World(size, seed, { light: o.light ?? 1, torus: o.torus ?? true }), mid = size / 2, ps = [], hs = []; if (o.setup) o.setup(w, mid);
  for (let i = 0; i < (o.n || 3); i++) { const a = w.rnd() * TAU, r = (o.gap || 45) * (0.8 + 0.4 * w.rnd()); ps.push(spawn(w, preySp, Object.assign({ x: mid + Math.cos(a) * r, y: mid + Math.sin(a) * r }, o.prey))); }
  for (let i = 0; i < (o.hunters ?? 1); i++) hs.push(spawn(w, hunterSp, Object.assign({ x: mid + i * 6, y: mid, energy: 0.9 }, o.hunter))); if (o.after) o.after(w, ps, hs);
  const lived = hunted(w, ps, o.beats || 600); return { w, ps, hs, lived, kills: ps.filter((c) => !c.alive).length }; }

// ================================================================ Finding the way
entry({ name: 'Following a gradient', from: WAY, unit: 'beats lived of 1000, on a hill where the frost kills', atLeast: 900,
  says: 'On a freezing hilltop it turns the way the air gets warmer and walks down out of the cold',
  text: `
    see warmer → approach
    always → wander (weak)`,
  plainer: { 'wandering only': `
    always → wander` },
  /* a hard frost. On the height it is cold enough to kill; the low ground all round is not */
  run: (text, s) => { const w = new World(400, s, { light: 1 }); w.hills.push({ x: 200, y: 200, h: 1.4, r: 80 }); w.frost(true); const c = spawn(w, species('Walker', text), { x: 190 + w.rnd() * 20, y: 190 + w.rnd() * 20, energy: 0.9 }); return hunted(w, [c], 1000); } });

entry({ name: 'Gathering where it is comfortable', from: WAY, unit: 'of eight, how many are on the warm ground after 1500 beats', atLeast: 5,
  says: 'Cold, it strikes out in long runs; warm, it stops. Without knowing the way, they end up together where it is warm',
  note: 'Fails: 4.4 of 8 on the warm third of the map, against 1.8 that only wander, short of the five set as the mark. It pays but barely gathers. "Cold" and "warm" are far apart in the rig, so a wide band of ground is neither and nothing drives an animal across it; and "hold still" set off by a feeling only slows it by about half. A first setting with a warm valley of one twentieth of the map gave 1.2 of 8.',
  text: `
    feel cold → wander (wide)
    feel warm → hold still
    always → wander (weak)`,
  plainer: { 'wandering only': `
    always → wander`, 'moves when cold, does not stop when warm': `
    feel cold → wander (wide)
    always → wander (weak)` },
  /* a steep summer mountain: a third of the map is cold, a third is neither, and a third, round its foot, is warm. No food: the count is taken before hunger tells */
  run: (text, s) => { const w = new World(240, s, { light: 1, torus: true, season: 'summer' }); w.hills.push({ x: 120, y: 120, h: 12, r: 42 }); const cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, species('Louse', text), { energy: 0.9 })); run(w, 1500); return cs.filter((c) => c.alive && w.warmAt(c.x, c.y) >= 0.5).length; } });

const SEARCH_BODY = { nose: false, size: 0.7, length: 0 };
entry({ name: 'Searching where food was', from: WAY, unit: 'bites eaten in 2000 beats', atLeast: 20, seeds: 40,
  says: 'Having eaten, it turns and turns about the spot and finds the rest of the clump; otherwise it travels in long runs',
  note: 'Fails to pay against ranging wide always: 50 bites against 43, inside the noise on 40 maps. It does beat turning tightly always (37). The document\'s own test found the same small gain (22.5 against 21.2).',
  text: `
    Mood
      Searching: lingers a long time
    see plant → approach (strong)
    touch plant → bite
    just ate → raise Searching (quickly)
    always → wander (tight)              only when Searching
    always → wander (wide)               not when Searching`,
  plainer: { 'ranging wide always': `
    see plant → approach (strong)
    touch plant → bite
    always → wander (wide)`, 'turning tightly always': `
    see plant → approach (strong)
    touch plant → bite
    always → wander (tight)` },
  /* a dark night and no nose: food is found by walking into it. It lies in twelve clumps of six, far apart. A small short body, which can turn as tightly as it is told to */
  run: (text, s) => { const w = new World(260, s, { light: 0.15, torus: true }); for (let k = 0; k < 12; k++) { const cx = w.rnd() * 260, cy = w.rnd() * 260; for (let i = 0; i < 6; i++) { const a = w.rnd() * TAU, r = 9 * Math.sqrt(w.rnd()); w.item('plant', cx + Math.cos(a) * r, cy + Math.sin(a) * r); } }
    const c = spawn(w, species('Seeker', text, SEARCH_BODY), { x: 130, y: 130, energy: 0.9 }); run(w, 2000); return c.meals; } });

const BITER = `
    touch smaller creature → bite (strong)
    see smaller creature → face
    always → hold still`;
entry({ name: 'Avoiding where it was hurt', from: WAY, unit: 'beats lived of 2500', atLeast: 2000,
  says: 'Bitten once at the best patch, it keeps well away from that spot afterwards and feeds on the thin food elsewhere',
  note: 'Fails. On 4 maps of 10 it dies at the first meeting, standing in the patch. The place is set again on every beat the mood is raised, so while it is being bitten the remembered place trails one step behind it, and keeping apart from a point one step behind pushes it on, toward the biter. "just bitten → move away" does nothing at all in the rig: a moment gives a target but no direction.',
  text: `
    Mood
      Fright: Place, lingers until calmed
    just bitten → raise Fright (quickly)
    my Fright place → keep apart (far)
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no memory': `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`, 'flinching, but no memory': `
    just bitten → move away (strong)
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)` },
  /* the best patch of food grows round a big animal that bites whatever touches it, with a plain mouth: it takes six bites to kill. Thinner food is scattered all about */
  run: (text, s) => { const w = new World(300, s, { light: 1 }); spawn(w, species('Biter', BITER, { size: 1.5, eyes: 'stalk' }), { x: 150, y: 150 }); w.patch('plant', 150, 150, 7, { cap: 8, rate: 0.5, wear: 0 }); w.patch('plant', 150, 150, 140, { cap: 10, rate: 0.03, wear: 0 });
    const c = spawn(w, species('Forager', text), { x: 195, y: 150, energy: 0.45 }); return hunted(w, [c], 2500); } });

entry({ name: 'Following an edge', from: WAY, unit: 'bites eaten in 1200 beats, of 27 along the shore', atLeast: 12,
  says: 'It keeps the water on one side and walks the shore, and comes on each piece of food in turn',
  note: 'The atlas writes "see edge". The vocabulary has five lines and no word for an edge of any kind; this is written with "the water\'s edge".',
  text: `
    see the water's edge → go along
    see plant → approach (strong)
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'wandering only': `
    see plant → approach (strong)
    touch plant → bite
    always → wander (weak)`, 'staying near the water, not going along it': `
    see the water's edge → stay near (close)
    see plant → approach (strong)
    touch plant → bite
    always → wander (weak)` },
  /* a pond with nine pieces of food round its shore, each out of sight of the next. No nose */
  run: (text, s) => { const w = new World(300, s, { light: 1 }); w.region('water', 'still water', 150, 150, 80); const a0 = w.rnd() * TAU; for (let i = 0; i < 9; i++) { const a = a0 + i / 9 * TAU; w.item('plant', 150 + Math.cos(a) * 85, 150 + Math.sin(a) * 85); }
    const c = spawn(w, species('Wader', text, { nose: false }), { x: 150 + Math.cos(a0 + 0.35) * 88, y: 150 + Math.sin(a0 + 0.35) * 88, energy: 0.4 }); run(w, 1200); return c.meals; } });

entry({ name: 'Following a trail', from: WAY, unit: 'bites eaten in 560 beats', atLeast: 8,
  says: 'It comes on a line of its kind\'s marks and walks along it to the food at the far end',
  text: `
    smell "Trail" → go along
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no row for the trail': `
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)`, 'going to the scent, not along it': `
    smell "Trail" → approach
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)` },
  /* a trail of its kind's marks runs from where it starts to food far off, out of sight and out of smell */
  run: (text, s) => { const w = new World(400, s, { light: 1 }), sp = species('Ant', text), layer = spawn(w, sp, { x: 60, y: 200 }); for (let x = 60; x <= 320; x += 7) { layer.x = x; w.mark(layer, 'Trail', 5000, 40); } w.creatures = w.creatures.filter((c) => c !== layer);
    for (let i = 0; i < 12; i++) w.item('plant', 335 + w.rnd() * 20, 190 + w.rnd() * 20); const c = spawn(w, sp, { x: 60, y: 200, heading: 0, energy: 0.5 }); run(w, 560); return c.meals; } });

entry({ name: 'Patrolling a border', from: WAY, unit: 'full circuits made round its own ground in 1500 beats', atLeast: 2,
  says: 'It marks as it goes and walks the edge of its own marks, round and round its ground',
  note: 'Fails. The vocabulary has "my mark" and "a trail of marks" but no word for the edge of a marked ground, and the rig has no rule for one. The rig reads any notice by smell with "mark" in it as "any mark", so this line is wrongly counted as written; what runs is "smell any mark → go along", and an animal that goes along the line of marks it is itself laying walks straight on and never comes round.',
  text: `
    Signals
      Mine: a mark that lasts
    always → mark "Mine"
    smell the edge of my own marks → go along
    always → wander (weak)`,
  plainer: { 'marking and wandering': `
    Signals
      Mine: a mark that lasts
    always → mark "Mine"
    always → wander (weak)` },
  /* open ground with nothing on it. The count is how many times it goes right round the place where it began, at least fifteen steps out */
  run: (text, s) => { const w = new World(300, s, { light: 1 }), c = spawn(w, species('Owner', text), { x: 150, y: 150, energy: 0.9 }); let turn = 0, last = null; run(w, 1500, () => { const dx = c.x - 150, dy = c.y - 150; if (Math.hypot(dx, dy) < 15) { last = null; return; } const a = Math.atan2(dy, dx); if (last !== null) turn += Math.atan2(Math.sin(a - last), Math.cos(a - last)); last = a; }); return Math.floor(Math.abs(turn) / TAU); } });

const FLOCK = `
    see my group → stay near
    see my kind → keep apart (close)
    see my group → go the same way
    always → wander (weak)`;
entry({ name: 'Migration', from: WAY, unit: 'of eight, how many are alive, off the cold ground and within 45 of the flock\'s middle after 900 beats', atLeast: 5,
  says: 'When the cold comes the flock leaves the heights together, one way, and settles on the low ground',
  text: `
    see warmer → approach                only when cold` + FLOCK,
  plainer: { 'flocking, with no row for the cold': FLOCK, 'each going to the warmth alone': `
    see warmer → approach                only when cold
    always → wander (weak)` },
  /* winter, and a mountain that fills the map: cold enough to kill on the heights, and not cold only in the low ground at its foot. The flock starts on the top.
     On a lone hill in open country a flock that merely travels leaves the hill behind, and the test showed nothing */
  run: (text, s) => { const w = new World(400, s, { light: 1, season: 'winter', torus: true }); w.hills.push({ x: 200, y: 200, h: 2.4, r: 130 }); const cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, species('Bird', text, { eyes: 'side' }), { x: 180 + w.rnd() * 40, y: 180 + w.rnd() * 40, energy: 0.9 })); run(w, 900);
    const ok = cs.filter((c) => c.alive && w.heightAt(c.x, c.y) < 0.8); if (!ok.length) return 0; const mid = { x: ok[0].x + mean(ok.map((c) => w.off(ok[0], c)[0])), y: ok[0].y + mean(ok.map((c) => w.off(ok[0], c)[1])) }; return ok.filter((c) => w.off(mid, c)[2] < 45).length; } });

entry({ name: 'Leaving home', from: WAY, unit: 'of six hatched together, how many are alive after 4000 beats', atLeast: 4,
  says: 'Grown up, each keeps away from the place where it hatched, and so finds the food that lies farther off',
  note: 'Passes by a small margin: 6 of 6 against 5.7. A hungry animal that only wanders mostly leaves the poor patch anyway.',
  text: `
    Mood
      Birth: Place, lingers until calmed
    just hatched → raise Birth (quickly)
    my Birth place → keep apart (far)    only when adult
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'never told to leave': `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)` },
  /* six hatch at one small patch that cannot feed six adults. There are four better patches, each farther off than they can see from home */
  run: (text, s) => { const w = new World(300, s, { light: 1 }), sp = species('Kin', text); w.patch('plant', 150, 150, 12, { cap: 4, rate: 0.004 }); for (let k = 0; k < 4; k++) w.patch('plant', 150 + Math.cos(k * TAU / 4 + 0.6) * 95, 150 + Math.sin(k * TAU / 4 + 0.6) * 95, 14, { cap: 8, rate: 0.03 });
    for (let i = 0; i < 4; i++) w.item('plant', 146 + w.rnd() * 8, 146 + w.rnd() * 8); const cs = []; for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, { x: 147 + w.rnd() * 6, y: 147 + w.rnd() * 6, age: 0 })); run(w, 4000); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Breeding where it hatched', from: WAY, unit: 'young alive after 2200 beats', atLeast: 4,
  says: 'Ready to breed, each goes back to the hollow where it hatched. They meet there, and their eggs lie in shelter',
  text: `
    Mood
      Birth: Place, lingers until calmed
    just hatched → raise Birth (quickly)
    my Birth place → approach (strong)   only when fertile
    see my kind → approach               only when fertile
    touch my kind → mate                 only when fertile
    feel gravid → lay
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander`,
  plainer: { 'breeding wherever it happens to be': `
    see my kind → approach               only when fertile
    touch my kind → mate                 only when fertile
    feel gravid → lay
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander` },
  /* wide frozen country with food scattered over it. Two of each sex hatch in the one sheltered hollow; eggs laid in the open freeze */
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), sp = species('Kin', text, {}, { grown: 300 }); w.frost(true); w.region('shelter', 'a hollow', 200, 200, 8); w.patch('plant', 200, 200, 180, { cap: 40, rate: 0.3, wear: 0 }); for (let i = 0; i < 30; i++) { const a = w.rnd() * TAU, r = 180 * Math.sqrt(w.rnd()); w.item('plant', 200 + Math.cos(a) * r, 200 + Math.sin(a) * r); }
    for (let i = 0; i < 4; i++) spawn(w, sp, { x: 198 + w.rnd() * 4, y: 198 + w.rnd() * 4, age: 0, sex: i % 2 ? 'male' : 'female' }); run(w, 2200); return w.creatures.filter((c) => c.born > 0).length; } });

entry({ name: 'Searching where it lost something', from: WAY, unit: 'kills of 4 in 700 beats', atLeast: 2,
  says: 'Its prey drops flat and is gone from sight. It stays about the spot, turning tightly, until it comes on it again',
  note: 'Fails to pay: 2.9 kills of 4 against 3.2 when it simply wanders on. A Place mood remembers where the creature itself stood when the mood was raised, not where the thing was last seen, so "my Seeking place" holds the hunter back at its own position; an animal that wanders on drifts the way it was already going, which is toward the prey.',
  text: `
    Mood
      Seeking: Place, lingers a while
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    just lost sight of it → raise Seeking (quickly)
    my Seeking place → approach          only when Seeking
    always → wander (tight)              only when Seeking
    always → wander (weak)               not when Seeking`,
  plainer: { 'wandering on when it loses sight': `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)` },
  /* open ground, a hunter that hunts by eye, and prey that drops flat when it sees it: a crouching body is seen from a third as far */
  run: (text, s) => hunt(s, species('Prey', `
      see bigger creature → crouch (strong)
      always → wander (weak)`, { size: 0.85 }), species('Hunter', text, { size: 1.35, mouth: 'jaws', eyes: 'side', muscle: 0.2 }), { size: 150, beats: 700, n: 4, gap: 50 }).kills });

// ================================================================ Feeding
entry({ name: 'Grazing', from: FEED, unit: 'of six on one pasture, how many are alive after 6000 beats', atLeast: 5,
  says: 'Hungry, it walks to the food it sees and eats; fed, it leaves the pasture alone, and the pasture keeps growing',
  text: `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'not going to food it sees': `
    touch plant → bite
    always → wander (weak)`, 'eating whether hungry or not': `
    see plant → approach
    touch plant → bite
    always → wander (weak)` },
  /* six share one pasture that covers the country. Pasture eaten bare comes back slowly; pasture left some of its growth comes back fast.
     A first setting, one small patch in open ground, showed nothing: a fed animal that only wanders loses sight of the patch and starves beside it */
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }), sp = species('Grazer', text), cs = []; w.patch('plant', 100, 100, 100, { cap: 12, rate: 0.02 }); for (let i = 0; i < 8; i++) { const a = w.rnd() * TAU, r = 100 * Math.sqrt(w.rnd()); w.item('plant', 100 + Math.cos(a) * r, 100 + Math.sin(a) * r, { patch: w.patches[0], type: 'plant' }); }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, {})); run(w, 6000); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Scavenging', from: FEED, unit: 'bites eaten in 1200 beats', atLeast: 6,
  says: 'Where nothing grows it walks to the carcasses it sees and feeds on them',
  text: `
    see meat → approach
    touch meat → bite
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'grazing only': `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`, 'biting meat only when it walks into it': `
    touch meat → bite
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)` },
  /* a hard season: no plants, and eight carcasses lying about in wide country */
  run: (text, s) => { const w = new World(300, s, { light: 1 }); for (let i = 0; i < 8; i++) w.item('the dead', 20 + w.rnd() * 260, 20 + w.rnd() * 260, { type: 'meat', left: 1.5, of: 'Deer' }); const c = spawn(w, species('Scavenger', text), { x: 150, y: 150, energy: 0.4 }); run(w, 1200); return c.meals; } });

const HUNTER = { size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }, SLOW_HUNTER = { size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.18 };
entry({ name: 'Pursuit', from: FEED, unit: 'kills of 5 in 700 beats', atLeast: 2, gap: TWO,
  says: 'It runs flat out at the nearest small animal it sees, and bites when it gets there',
  text: `
    see smaller creature → approach (strong, sprinting)
    touch smaller creature → bite
    always → wander (weak)`,
  brain: (I) => ({ instincts: [I('see smaller creature', 'approach', { str: 'strong', pace: 'sprint' }), I('touch smaller creature', 'bite'), I('always', 'wander', { str: 'weak' })] }),
  plainer: { 'biting only what it walks into': `
    touch smaller creature → bite
    always → wander (weak)`, 'going after it at a walk': `
    see smaller creature → approach (strong)
    touch smaller creature → bite
    always → wander (weak)` },
  /* open country, and five of the stock prey, which run from what is bigger and keep running for a while */
  run: (text, s) => hunt(s, H.prey(), species('Hunter', text, HUNTER), { n: 5, beats: 700 }).kills });

const FELT = (I) => [I('feel movement', 'raise fear', { speed: 'quickly' }), I('feel movement', 'move away', { pace: 'sprint', str: 'strong' })];
entry({ name: 'Stalking', from: FEED, unit: 'kills of 4 in 900 beats', atLeast: 2,
  says: 'While its prey faces it, it circles at a distance. When the prey faces away it goes in, and creeps the last few steps',
  note: 'Fails: no kills, for it or for either plainer hunter, in this setting. Not traced. By the rig\'s numbers the rows cannot close: the third row walks in from far, a walk is felt through a side line from 30, and creeping only begins at 15; and this hunter creeps at about 0.32 a beat while the prey ambles at 0.34.',
  text: `
    see smaller creature facing me → circle
    see smaller creature facing me → keep apart (far)
    far smaller creature facing away → approach
    near smaller creature → approach (creeping)
    touch smaller creature → bite (strong)
    always → wander (weak)`,
  plainer: { 'running straight at it': `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`, 'creeping straight in, from any side': `
    see smaller creature → approach (creeping)
    touch smaller creature → bite (strong)
    always → wander (weak)` },
  /* a hunter too slow to run its prey down. The prey run from a bigger animal they see, and from movement they feel through a side line */
  run: (text, s) => hunt(s, H.prey({ sideLine: true }, FELT(I)), species('Hunter', text, SLOW_HUNTER), { n: 4, beats: 900, gap: 60 }).kills });

entry({ name: 'Ambush', from: FEED, unit: 'kills of 5 in 900 beats', atLeast: 2,
  says: 'Hungry, it lies still in cover where it cannot be seen, and rushes whatever small animal comes near',
  note: 'Fails: no kills, against 1.8 of 5 for the same hunter running at what it sees. "Hold still" damps all movement while it applies, so the rush in the second row never happens while it is covered and hungry. Not run: the same rows with "not when near smaller creature" on the first.',
  text: `
    feel covered → hold still            only when hungry
    near smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    touch meat → bite
    always → wander (weak)`,
  plainer: { 'running at whatever it sees': `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    touch meat → bite
    always → wander (weak)`, 'lying in cover, with no rush': `
    feel covered → hold still            only when hungry
    touch smaller creature → bite (strong)
    touch meat → bite
    always → wander (weak)` },
  /* a clump of cover with food growing in and round it, a hunter too slow to run its prey down, and five prey that graze there and run from a bigger animal they see */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('shelter', 'cover', 100, 100, 12); w.patch('plant', 100, 100, 40, { cap: 12, rate: 0.1, wear: 0 }); const ps = []; for (let i = 0; i < 5; i++) { const a = w.rnd() * TAU; ps.push(spawn(w, H.prey({}, [I('smell plant', 'approach', { only: ['a little hungry'] }), I('touch plant', 'bite')]), { x: 100 + Math.cos(a) * 70, y: 100 + Math.sin(a) * 70, energy: 0.5 })); }
    spawn(w, species('Hunter', text, SLOW_HUNTER), { x: 100, y: 100, energy: 0.4 }); run(w, 900); return ps.filter((c) => !c.alive).length; } });

entry({ name: 'Joining a feast', from: FEED, unit: 'bites eaten by all six in 600 beats', atLeast: 20,
  says: 'It sees one of its kind with its head down, far off, and goes to feed beside it',
  note: 'Fails to pay: 107 bites against 104. A feeder is seen from 66 and the buried food is smelled from 45, and that difference brings few in. A first setting, where the six ate nearly all the food either way, showed nothing.',
  text: `
    see my kind eating → approach
    smell plant → approach (strong)
    touch plant → bite
    always → wander`,
  plainer: { 'no row for others feeding': `
    smell plant → approach (strong)
    touch plant → bite
    always → wander` },
  /* food lies buried in three rich spots, more than they can finish, found by nose from close by and dug out with claws. An animal with its head down can be seen from farther off than the food can be smelled */
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), sp = species('Digger', text, { claws: true, eyeSize: 1 }), cs = []; for (let k = 0; k < 3; k++) { const cx = w.rnd() * 400, cy = w.rnd() * 400; for (let i = 0; i < 16; i++) { const a = w.rnd() * TAU, r = 8 * Math.sqrt(w.rnd()); w.item('plant', cx + Math.cos(a) * r, cy + Math.sin(a) * r, { buried: true }); } }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, { energy: 0.4 })); run(w, 600); return cs.reduce((a, c) => a + c.meals, 0); } });

entry({ name: 'Stealing', from: FEED, unit: 'bites eaten in 600 beats', atLeast: 4,
  says: 'It runs up to an animal that is carrying food, takes the food from it, puts it down and eats it',
  note: 'A creature cannot eat what it is carrying: it has to drop it first. The atlas row stops at "grab".',
  text: `
    see creature carrying → approach (strong)
    touch creature carrying → grab
    feel carrying → drop
    see plant → approach
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'finding its own food': `
    see plant → approach
    touch plant → bite
    always → wander (weak)` },
  /* the only food about is in the jaws of five animals of another kind, which pick up any food they find and carry it about */
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }), porter = species('Porter', `
      see food to carry → approach       not when carrying
      touch food to carry → grab         not when carrying
      always → wander (weak)`); for (let i = 0; i < 5; i++) { const p = spawn(w, porter, {}), it = w.item('plant', p.x, p.y); it.held = p; p.carry.push(it); }
    const c = spawn(w, species('Thief', text), { x: 100, y: 100, energy: 0.4 }); run(w, 600); return c.meals; } });

entry({ name: 'Hoarding', from: FEED, unit: 'beats lived of 8000', atLeast: 6500,
  says: 'It carries the meat home piece by piece and puts it in its larder, and lives on it long after the rest has rotted',
  note: 'The setting gives its home a larder. Without one, food put down at home is still "food to carry", and the animal picks the same piece up and puts it down for ever.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach         not when carrying
    touch food to carry → grab           not when carrying
    my Home place → approach (strong)    only when carrying
    touch my Home place → drop           only when carrying
    my Home place → approach             only when hungry
    see meat → approach                  only when hungry
    touch meat → bite                    only when hungry
    always → wander (weak)`,
  plainer: { 'eating when hungry, storing nothing': `
    see meat → approach                  only when hungry
    touch meat → bite                    only when hungry
    always → wander (weak)`, 'eating its fill, storing nothing': `
    see meat → approach
    touch meat → bite
    always → wander (weak)` },
  /* six pieces of meat lie within sight of where it hatched, and there will be no more. Meat rots where it lies; in a larder it keeps */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('made', 'a larder', 100, 100, 7); for (let i = 0; i < 6; i++) { const a = w.rnd() * TAU, r = 25 + w.rnd() * 15; w.item('meat', 100 + Math.cos(a) * r, 100 + Math.sin(a) * r, { left: 1.5 }); }
    const c = spawn(w, species('Hoarder', text, {}, { grown: 50 }), { x: 100, y: 100, age: 0, energy: 0.7 }); return hunted(w, [c], 8000); } });

const RIVAL = `
    Mood
      Wary: lingers a while
    see creature showing "threat" → move away (strong)
    just bitten → raise Wary (quickly)
    see creature → move away (strong)    only when Wary
    smell meat → approach
    touch meat → bite
    always → wander (weak)`;
entry({ name: 'Defending a kill', from: FEED, unit: 'bites it eats in 300 beats, of a carcass of 36', atLeast: 20,
  says: 'At its carcass, it shows a threat to anything that comes at it and bites whatever comes within reach, and eats most of the carcass itself',
  text: `
    see creature coming at me → show "threat" (strong)     only when near meat
    touch creature → bite                only when near meat
    see meat → approach
    touch meat → bite
    always → wander (weak)`,
  plainer: { 'no defence': `
    see meat → approach
    touch meat → bite
    always → wander (weak)`, 'biting, with no display': `
    touch creature → bite                only when near meat
    see meat → approach
    touch meat → bite
    always → wander (weak)`, 'the display, with no bite': `
    see creature coming at me → show "threat" (strong)     only when near meat
    see meat → approach
    touch meat → bite
    always → wander (weak)` },
  /* it stands at a carcass. Two hungry animals of another kind and of its own size come for it; they back off from a threat they can see, and for a while from anything once they have been bitten */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.item('the dead', 100, 100, { type: 'meat', left: 12, of: 'Deer' }); const c = spawn(w, species('Owner', text), { x: 97, y: 100, energy: 0.3 }); for (let i = 0; i < 2; i++) { const a = w.rnd() * TAU; spawn(w, species('Rival', RIVAL), { x: 100 + Math.cos(a) * 30, y: 100 + Math.sin(a) * 30, energy: 0.3 }); } run(w, 300); return c.meals; } });

entry({ name: 'Food trails', from: FEED, unit: 'pieces in the larder at home after 2500 beats, brought by five', atLeast: 12,
  says: 'One finds food far from home and marks its way back. The others walk out along the marks and bring more',
  note: 'Pays: 7.7 pieces against 3.6 with no trail. It fails the mark of twelve set beforehand for a trail that works. The setting gives the home a larder, as for Hoarding.',
  text: `
    Mood
      Home: Place, lingers until calmed
    Signals
      Trail: a mark that lasts
    just hatched → raise Home (quickly)
    see food to carry → approach (strong)      not when carrying
    touch food to carry → grab           not when carrying
    my Home place → approach (strong)    only when carrying
    always → mark "Trail"                only when carrying
    touch my Home place → drop           only when carrying
    smell "Trail" → go along             not when carrying
    my Home place → keep apart           not when carrying
    always → wander`,
  plainer: { 'no trail': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach (strong)      not when carrying
    touch food to carry → grab           not when carrying
    my Home place → approach (strong)    only when carrying
    touch my Home place → drop           only when carrying
    my Home place → keep apart           not when carrying
    always → wander` },
  /* five hatch at a larder in wide country. Forty pieces of food lie in one place far off, out of sight */
  run: (text, s) => { const w = new World(400, s, { light: 1 }), sp = species('Ant', text, {}, { grown: 50 }), a0 = w.rnd() * TAU; w.region('made', 'a larder', 200, 200, 7); for (let i = 0; i < 40; i++) { const a = w.rnd() * TAU, r = 15 * Math.sqrt(w.rnd()); w.item('plant', 200 + Math.cos(a0) * 150 + Math.cos(a) * r, 200 + Math.sin(a0) * 150 + Math.sin(a) * r); }
    for (let i = 0; i < 5; i++) spawn(w, sp, { x: 198 + w.rnd() * 4, y: 198 + w.rnd() * 4, age: 0, energy: 0.9 }); run(w, 2500); return w.items.filter((it) => it.kept).length; } });

entry({ name: 'Passing food along', from: FEED, unit: 'of four that keep together, how many are alive after 5000 beats', atLeast: 3,
  says: 'One that is carrying food hands it to one that is not, which takes a bite and hands on the rest',
  note: 'Fails: 2.4 of four alive against 2.7 when each eats what it finds. Food left lying can be eaten by any of them that sees it, so handing it on adds nothing here; a setting where some cannot reach the food was not built. The atlas writes "my kind not carrying". The vocabulary has no way to say that one noticed creature is not doing a thing; "not when touch my kind carrying" is the nearest, and is about any of them in reach.',
  text: `
    see my group → stay near
    touch plant → bite                   only when hungry
    see food to carry → approach (strong)      not when carrying
    touch food to carry → grab           not when carrying
    see my kind → approach               only when carrying
    touch my kind → give                 only when carrying, not when touch my kind carrying
    always → wander (weak)`,
  plainer: { 'each eating what it finds, when hungry': `
    see my group → stay near
    see plant → approach (strong)        only when hungry
    touch plant → bite                   only when hungry
    always → wander (weak)` },
  /* four that keep together, and food that comes up a piece at a time, too little to waste */
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }), sp = species('Kin', text), cs = []; w.patch('plant', 100, 100, 60, { cap: 3, rate: 0.003, wear: 0 }); for (let i = 0; i < 4; i++) cs.push(spawn(w, sp, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.5 })); run(w, 5000); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Feeding in a current', from: FEED, unit: 'small animals swallowed of the twelve that are swept past, in 620 beats', atLeast: 5,
  says: 'It holds to the bed of the stream with its mouth upstream and swallows what the current brings to it',
  note: 'It does what it says (11 of 12 swallowed) and beats holding still facing any way (9.2), but an animal that simply goes after what it sees gets all 12. Nothing drifts in the rig but creatures: food lying in a current stays where it is, so this is run with small animals that are swept down the stream. "Upstream" has to be written with "see", though it is felt.',
  text: `
    see upstream → face
    touch smaller creature → bite (strong)`,
  plainer: { 'holding still, facing any way': `
    always → hold still
    touch smaller creature → bite (strong)`, 'going after what it sees': `
    see smaller creature → approach (strong)
    touch smaller creature → bite (strong)` },
  /* a fast stream. It has one broad foot, which holds to the bed, whiskers to feel the current, and jaws. Small animals of another kind fall in upstream, one every fifty beats, and are swept down past it */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'running water', 100, 100, 80, { flow: [1.1, 0], depth: 0.5 }); const c = spawn(w, species('Sitter', text, { size: 1.4, mover: 'suckerFoot', mouth: 'jaws', whiskers: true }), { x: 110, y: 100, energy: 0.4 }), drift = species('Drift', `
      always → hold still`, { size: 0.7 });
    run(w, 620, (w2, i) => { if (i % 50 === 0 && i < 600) spawn(w, drift, { x: 40, y: 96 + w.rnd() * 8 }); }); return c.meals; } });

entry({ name: 'Fattening before winter', from: FEED, unit: 'beats lived of the 3500 after the food has gone', atLeast: 1800,
  says: 'When the cold comes it eats though it is not hungry, and goes into the winter full',
  note: 'Pays against eating only when hungry: 2134 beats against 1690. Fails against eating whenever it sees food (2486): nothing in this setting makes eating always cost anything. Grazing shows that cost, on a shared pasture.',
  text: `
    see plant → approach                 only when hungry
    see plant → approach                 only when cold
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'eating only when hungry': `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`, 'eating whenever it sees food': `
    see plant → approach
    touch plant → bite
    always → wander (weak)` },
  /* a mild spell with food; then winter with snow lying, and the food still there for 600 beats; then nothing to eat. A frost in daylight on flat ground is not "cold" in the rig: it comes to exactly one half and the feeling needs to reach it */
  run: (text, s) => { const w = new World(200, s, { light: 1 }), c = spawn(w, species('Grazer', text), { x: 100, y: 100, energy: 0.6 }); w.patch('plant', 100, 100, 40, { cap: 12, rate: 0.1, wear: 0 }); run(w, 1000); w.fixedSeason = 'winter'; w.base = 'snow and ice'; run(w, 600); w.patches = []; w.items = w.items.filter((it) => it.kind !== 'plant'); return hunted(w, [c], 3500); } });

entry({ name: 'Keeping another species', from: FEED, unit: 'beats lived of 4000, with nothing it can eat itself', atLeast: 3500,
  says: 'It stays by the big grazers of another kind and tends them, and they feed it from what they have eaten',
  note: 'The other half of this is the kept animal\'s own row, "just tended → give". "Stay near" alone stops short of touching, so a row to go right up to them is added.',
  text: `
    see species Cattle → stay near (close)
    see species Cattle → approach        only when a little hungry
    touch species Cattle → tend
    always → wander (weak)`,
  plainer: { 'staying near, never tending': `
    see species Cattle → stay near (close)
    see species Cattle → approach        only when a little hungry
    always → wander (weak)`, 'no rows for the other kind': `
    always → wander (weak)` },
  /* the only food is coarse and bulky, which takes a large gut. Three big grazers of another kind live on it; they have a gland, and give when they are tended */
  run: (text, s) => { const w = new World(200, s, { light: 1 }), cattle = species('Cattle', `
      smell plant → approach             only when a little hungry
      touch plant → bite
      just tended → give
      always → wander (weak)`, { size: 1.3, gut: 0.6, gland: true }); w.patch('plant', 100, 100, 50, { cap: 16, rate: 0.2, wear: 0, more: { bulky: true } }); for (let i = 0; i < 3; i++) spawn(w, cattle, { x: 80 + w.rnd() * 40, y: 80 + w.rnd() * 40, energy: 0.8 });
    const c = spawn(w, species('Herder', text), { x: 100, y: 100, energy: 0.5 }); return hunted(w, [c], 4000); } });

// ================================================================ Staying alive
const EAT = `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`, RUN = `
    see bigger creature → move away (sprinting)
    always → wander (weak)`;
// three prey scattered round a hunter in open country; the count is how long they live. The hunter is of middling speed unless another is given
const lived = (text, s, sheet = {}, hunterSp, o = {}) => hunt(s, species('Prey', text, Object.assign({ size: 0.85 }, sheet)), hunterSp || H.hunter({ muscle: 0.18 }), o).lived;
// one small animal at a patch of food with one big animal that ambles about it; the count is bites eaten
const LUNGER = () => species('Giant', `
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      always → wander (weak)`, { size: 1.35, mouth: 'jaws', eyes: 'stalk' }), TAME = () => species('Giant', `
      always → wander (weak)`, { size: 1.5 });
function beside(text, s, big) { const w = new World(120, s, { light: 1, torus: true }); w.patch('plant', 60, 60, 30, { cap: 12, rate: 0.2, wear: 0 }); spawn(w, big, { x: 60, y: 60 }); const c = spawn(w, species('Prey', text, { size: 0.85 }), { x: 100, y: 60, energy: 0.35 }); run(w, 800); return c.meals; }
// a hunter comes up behind three of a kind that are far off; a fourth, nearer the hunter and facing it, sees it first. All four have loud voices. The count is how long the three live
function alarmLine(text, s) { const w = new World(500, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85, voice: 1 }); spawn(w, H.hunter({}, [I('always', 'wander', { turn: 'wide', pace: 'sprint' })]), { x: 80, y: 250, heading: 0, energy: 0.9 }); spawn(w, sp, { x: 150, y: 262, heading: Math.PI });
  const ps = [0, 1, 2].map((i) => spawn(w, sp, { x: 268 + i * 8, y: 245 + i * 5, heading: 0 })); return hunted(w, ps, 600); }
// four together and two off alone, and one fast hunter
function herd(text, s) { const w = new World(300, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85 }), ps = []; for (let i = 0; i < 4; i++) ps.push(spawn(w, sp, { x: 142 + w.rnd() * 16, y: 142 + w.rnd() * 16 })); for (let i = 0; i < 2; i++) { const a = w.rnd() * TAU; ps.push(spawn(w, sp, { x: 150 + Math.cos(a) * 90, y: 150 + Math.sin(a) * 90 })); }
  const a = w.rnd() * TAU; spawn(w, H.hunter(), { x: 150 + Math.cos(a) * 50, y: 150 + Math.sin(a) * 50, energy: 0.9 }); const t = hunted(w, ps, 600); return { lived: t, alive: ps.filter((c) => c.alive).length }; }
// a number of them feed at one rich patch, heads down, and a fast hunter comes straight at the patch from far off. The count is how long they live
function feeders(text, s, n) { const w = new World(400, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85, voice: 1 }), ps = []; w.patch('plant', 200, 200, 14, { cap: 20, rate: 1, wear: 0 }); for (let i = 0; i < 20; i++) w.item('plant', 190 + w.rnd() * 20, 190 + w.rnd() * 20, { patch: w.patches[0], type: 'plant' });
  for (let i = 0; i < n; i++) ps.push(spawn(w, sp, { x: 190 + w.rnd() * 20, y: 190 + w.rnd() * 20, energy: 0.3 })); const a = w.rnd() * TAU; spawn(w, H.hunter({}, [I('always', 'wander', { turn: 'wide' })]), { x: 200 + Math.cos(a) * 120, y: 200 + Math.sin(a) * 120, heading: a + Math.PI, energy: 0.9 }); return hunted(w, ps, 600); }

entry({ name: 'Fleeing', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'It runs from any bigger animal it sees',
  note: 'Fails the mark: 380 beats of 600, against 287 with no row, and the same as moving away at a walk. It runs only while it sees the hunter. As soon as it has turned away the hunter is in the blind arc behind it, and it stops: the finding already in mechanics.md. The stock prey adds a fear that lingers.',
  text: RUN,
  plainer: { 'no row for it': `
    always → wander (weak)`, 'moving away at a walk': `
    see bigger creature → move away
    always → wander (weak)` },
  /* a hunter of middling speed in open country, and three prey */
  run: (text, s) => lived(text, s) });

entry({ name: 'Staying wary', from: ALIVE, unit: 'beats lived of 800', atLeast: 500,
  says: 'Once it has been bitten it keeps close to cover for a long while',
  note: 'Fails: 449 beats against 439 with no wariness. Not traced. "Stay near (close)" holds it within 12 of the edge of cover, not inside it, and outside it is seen.',
  text: `
    Mood
      Wary: lingers a long time
    just bitten → raise Wary (quickly)
    see cover → stay near (close)        only when Wary
    see bigger creature → move away (sprinting)` + EAT,
  plainer: { 'no wariness': `
    see bigger creature → move away (sprinting)` + EAT },
  /* open country with food, one clump of cover, and a hunter of middling speed with a plain mouth: it takes four bites to kill */
  run: (text, s) => lived(text, s, {}, H.hunter({ mouth: 'plain', muscle: 0.18 }), { beats: 800, setup: (w, mid) => { w.region('shelter', 'cover', mid + 40, mid, 25); w.patch('plant', mid, mid, 100, { cap: 16, rate: 0.1, wear: 0 }); } }) });

entry({ name: 'Freezing or hiding', from: ALIVE, unit: 'beats lived of 700', atLeast: 330,
  says: 'It sees the hunter and stops dead; matching the ground, it is walked past',
  note: 'Beats doing nothing (366 beats against 259) but not running (303), inside the noise. Written as freezing; hiding in a shell is the same row with "hide", and was tested as the act.',
  text: `
    see bigger creature → hold still (strong)
    always → wander (weak)`,
  plainer: { 'no row for it': `
    always → wander (weak)`, 'running from it': RUN },
  /* open grass, a hunter that hunts by eye, and four prey coloured like the grass */
  run: (text, s) => lived(text, s, { camo: 'grass' }, H.hunter({ muscle: 0.2 }), { size: 150, beats: 700, n: 4, gap: 50 }) });

entry({ name: 'Flight distance', from: ALIVE, unit: 'bites eaten in 800 beats', atLeast: 10,
  says: 'A big animal far off, it stops and watches. Only when it comes near does it run',
  note: 'Fails: 8 bites against 13.8 for running at first sight. "Face" stops all movement, so while a big animal is in view far off it stands and watches and does not feed.',
  text: `
    far bigger creature → face
    near bigger creature → move away (sprinting)` + EAT,
  plainer: { 'running at first sight': `
    see bigger creature → move away (sprinting)` + EAT, 'no row for it': EAT },
  /* a patch of food, and a big animal that ambles about it and rushes only what comes near */
  run: (text, s) => beside(text, s, LUNGER()) });

entry({ name: 'Reading intent', from: ALIVE, unit: 'bites eaten in 800 beats', atLeast: 10,
  says: 'It runs from a big animal that is coming at it, and goes on feeding beside one that is not',
  note: 'Fails to pay: 11.9 bites against 13.8 for running from any big animal it sees. It beats having no row (7.6).',
  text: `
    see bigger creature coming at me → move away (sprinting)` + EAT,
  plainer: { 'running from any big animal it sees': `
    see bigger creature → move away (sprinting)` + EAT, 'no row for it': EAT },
  /* the same patch and the same big animal as for Flight distance */
  run: (text, s) => beside(text, s, LUNGER()) });

entry({ name: 'Getting used to it', from: ALIVE, unit: 'bites eaten in 800 beats', atLeast: 10,
  says: 'At first it runs from the big animal at the patch. Having seen it for a while, it stops running and feeds',
  note: 'Fails: 9.4 bites against 12.4 for always running. With the mood set to linger a long time it never came on, and the count was 12.4, the same as always running: the animal runs out of sight before a mood raised slowly can rise. With a mood that lasts until calmed, as here, it does come on and the animal stops running, and then eats less; why was not traced.',
  text: `
    Mood
      Used: lingers until calmed
    see bigger creature → raise Used (slowly)
    see bigger creature → move away (sprinting)      not when Used` + EAT,
  plainer: { 'always running from it': `
    see bigger creature → move away (sprinting)` + EAT },
  /* a patch of food, and a big harmless animal that ambles about it */
  run: (text, s) => beside(text, s, TAME()) });

const SCARED = `
    hear "Danger" → raise Scared (quickly)
    see bigger creature → raise Scared (quickly)
    see bigger creature → move away (sprinting)
    feel Scared → wander (sprinting)
    always → wander (weak)`;
entry({ name: 'Alarm calls', from: ALIVE, unit: 'beats its kin live, of 600', atLeast: 500,
  says: 'One sees the hunter and calls. The others, far off with their backs to it, hear and run',
  note: 'Fails to pay: the three live 591 beats of 600 with the call and 580 without, so this setting leaves little room. It is the setting of the test of the word "call", with one species throughout.',
  text: `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + SCARED,
  plainer: { 'never calling': `
    Mood
      Scared: lingers a long time` + SCARED },
  run: (text, s) => alarmLine(text, s) });

entry({ name: 'Different alarms', from: ALIVE, unit: 'beats lived of 700', atLeast: 450,
  says: 'One call for the fast hunter that hunts by eye, and they freeze. Another for the slow one that finds them by their warmth, and they run',
  note: 'Fails: 437 beats, against 475 when one call makes all run and 374 when one call makes all freeze. Not traced.',
  text: `
    Moods
      Still: lingers a while
      Flee: lingers a long time
    see species Hawk → call "Hawk" (strong)
    see species Snake → call "Snake" (strong)
    hear "Hawk" → raise Still (quickly)
    see species Hawk → raise Still (quickly)
    hear "Snake" → raise Flee (quickly)
    see species Snake → raise Flee (quickly)
    feel Still → hold still (strong)
    feel Flee → wander (sprinting)
    see species Snake → move away (sprinting)
    always → wander (weak)`,
  plainer: { 'one call, and all run': `
    Mood
      Flee: lingers a long time
    see bigger creature → call "Danger" (strong)
    hear "Danger" → raise Flee (quickly)
    see bigger creature → raise Flee (quickly)
    feel Flee → wander (sprinting)
    see bigger creature → move away (sprinting)
    always → wander (weak)`, 'one call, and all freeze': `
    Mood
      Still: lingers a while
    see bigger creature → call "Danger" (strong)
    hear "Danger" → raise Still (quickly)
    see bigger creature → raise Still (quickly)
    feel Still → hold still (strong)
    always → wander (weak)` },
  /* open grass and four prey coloured like it, with loud voices. Two hunters: a fast one that hunts by eye, and a slow one with heat pits, which finds a warm body whether it moves or not */
  run: (text, s) => hunt(s, species('Prey', text, { size: 0.85, camo: 'grass', voice: 1 }), H.hunter({ muscle: 0.6 }, [], { kind: 'Hawk' }), { size: 300, beats: 700, n: 4, gap: 50, after: (w) => spawn(w, H.hunter({ heatPits: true, muscle: 0.05 }, [], { kind: 'Snake' }), { x: 50, y: 150, energy: 0.9 }) }).lived });

entry({ name: 'Graded alarm', from: ALIVE, unit: 'beats its kin live, of 600', atLeast: 500,
  says: 'The more frightened it is, the louder it calls and the farther the call carries',
  note: 'Fails: 586 beats against 589 ungraded. The document says a call scaled with "more when Scared" is louder. In the rig how far a call carries comes from the voice and the kind of signal only; the strength of the instinct decides whether the call is made at all, not how far it reaches.',
  text: `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger"            more when Scared` + SCARED,
  plainer: { 'the same call, not graded': `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger"` + SCARED },
  run: (text, s) => alarmLine(text, s) });

const ATTACK = `
    see bigger creature → approach
    touch bigger creature → bite
    always → wander (weak)`;
entry({ name: 'Mobbing', from: ALIVE, unit: 'of six, how many are alive after 600 beats', atLeast: 4,
  says: 'With a few of its kind in sight it goes for the hunter and bites; alone, it runs',
  note: 'Fails: 2.9 of six alive, against 3.1 that always run and 3.4 that attack alone or not. Not traced. By the rig\'s numbers six small plain mouths need about nine bites to kill this hunter, which kills one of them in two.',
  text: `
    Mood
      Brave: lingers briefly, kicks in high
    see a few my kind → raise Brave (quickly)
    see bigger creature → approach       only when Brave
    touch bigger creature → bite         only when Brave
    see bigger creature → move away (sprinting)      not when Brave
    always → wander (weak)`,
  plainer: { 'always running': RUN, 'attacking, alone or not': ATTACK },
  run: (text, s) => herd(text, s).alive });

entry({ name: 'Standing ground in numbers', from: ALIVE, unit: 'of six, how many are alive after 600 beats', atLeast: 4,
  says: 'When its kind in view outnumber the others it goes in and bites; when they are outnumbered it runs',
  note: 'Fails: 2.6 of six alive, against 3.1 that always run and 3.4 that attack alone or not. The atlas writes "feel outnumbering → approach". A feeling has no direction, so the rows are written from the sight of the big animal, with the feeling as the condition. One against one is neither outnumbering nor outnumbered, and no row applies.',
  text: `
    see bigger creature → approach       only when outnumbering
    touch bigger creature → bite         only when outnumbering
    see bigger creature → move away (sprinting)      only when outnumbered
    always → wander (weak)`,
  plainer: { 'always running': RUN, 'attacking, alone or not': ATTACK },
  run: (text, s) => herd(text, s).alive });

entry({ name: 'Hiding in the herd', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'Frightened, it goes to the middle of its group',
  note: 'Fails: 392 beats against 440 when each runs for itself. Nothing in the rig makes the middle of a group safer, and gathering puts them all in the hunter\'s sight at once.',
  text: `
    Mood
      Scared: lingers a long time
    see bigger creature → raise Scared (quickly)
    see my group → approach              only when Scared
    see bigger creature → move away (sprinting)
    always → wander (weak)`,
  plainer: { 'running, each for itself': RUN },
  run: (text, s) => herd(text, s).lived });

const FEEDING = (cond) => `
    see plant → approach                 ${cond}
    touch plant → bite                   ${cond}`;
entry({ name: 'Sentinels', from: ALIVE, unit: 'beats lived of 600, by eight at one patch', atLeast: 400,
  says: 'One in eight is born a watcher: it stands with its head up, never eats, and calls when it sees a hunter. The rest feed and run at the call',
  note: 'Fails to pay: 501 beats against 468, inside the noise. The watcher holds still, and "hold still" damps its own flight as well. mechanics.md found the same of born watchers.',
  text: `
    Moods
      Watchful: Born with 0.125
      Scared: lingers a long time
    always → hold still                  only when Watchful
    see bigger creature → call "Danger" (strong)   only when Watchful` + FEEDING('not when Watchful') + SCARED,
  plainer: { 'nobody born to watch': `
    Mood
      Scared: lingers a long time` + FEEDING('') + SCARED },
  run: (text, s) => feeders(text, s, 8) });

entry({ name: 'Keeping heads up in shifts', from: ALIVE, unit: 'beats lived of 600, by six at one patch', atLeast: 400,
  says: 'Each stops feeding and looks up for a spell, on a rhythm of its own, so at any time some heads are up',
  note: 'Fails to pay: 464 beats against 485 when all feed all the time.',
  text: `
    Moods
      Alert: Rhythm 60
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDING('not when Alert') + SCARED,
  plainer: { 'all feeding all the time': `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDING('') + SCARED },
  run: (text, s) => feeders(text, s, 6) });

entry({ name: 'Bluff', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'A hunter comes at it; it puffs up to half as big again, and the hunter no longer takes it for prey',
  note: 'Beats no bluff: 486 beats against 276. Fails against puffing up at any big animal in sight (511): puffing costs nothing in the rig, so waiting until it is coming adds nothing.',
  text: `
    see bigger creature coming at me → puff up (strong)
    always → wander (weak)`,
  plainer: { 'no bluff': `
    always → wander (weak)`, 'puffing up at any big animal, coming or not': `
    see bigger creature → puff up (strong)
    always → wander (weak)` },
  /* it has a crest. A fast hunter that takes what is smaller than itself */
  run: (text, s) => lived(text, s, { crest: true }, H.hunter(), { gap: 40 }) });

entry({ name: 'Playing dead', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'Bitten, it drops and lies still, and the hunter, which wants live prey, leaves it',
  note: 'Fails the mark: 366 beats against 317 for running only. A moment lasts four beats, so it lies still for four beats and then gets up in front of the hunter. It needs a mood: "just bitten → raise Limp; feel Limp → play dead". Not run.',
  text: `
    just bitten → play dead` + RUN,
  plainer: { 'running only': RUN },
  run: (text, s) => lived(text, s, {}, H.hunter(), { gap: 40 }) });

entry({ name: 'Leading danger away', from: ALIVE, unit: 'young hatched from a clutch of six', atLeast: 3,
  says: 'By its eggs, it shows itself hurt to the hunter and creeps away, and the hunter follows it and leaves the eggs',
  note: 'Fails: 0.8 young of six, the same as doing nothing. Not traced. Once it is fifteen steps from the eggs it is no longer near them, and both rows stop. The atlas writes "my egg". The vocabulary has "egg", which is another kind\'s, and "an egg to carry", which is any egg; the second is used.',
  text: `
    see bigger creature → show "hurt" (strong)       only when near an egg to carry
    see bigger creature → move away (creeping)       only when near an egg to carry
    always → wander (weak)`,
  plainer: { 'no rows for it': `
    always → wander (weak)`, 'running off, with no display': `
    see bigger creature → move away (sprinting)      only when near an egg to carry
    always → wander (weak)` },
  /* six eggs that hatch after 260 beats, a parent beside them, and a hunter that eats eggs and goes first for any small animal that shows itself hurt */
  run: (text, s) => { const w = new World(300, s, { light: 1 }), sp = species('Plover', text, { size: 0.85 }); for (let i = 0; i < 6; i++) w.item('egg', 148 + w.rnd() * 4, 148 + w.rnd() * 4, { of: 'Plover', sp, hatch: 260, left: 0.24, sex: 'female', energy: 0.5 }); spawn(w, sp, { x: 152, y: 150, energy: 0.9 });
    spawn(w, species('Fox', `
      see smaller creature showing "hurt" → approach (strong)
      touch smaller creature → bite (strong)
      see egg → approach
      touch egg → bite
      always → wander (weak)`, HUNTER), { x: 215, y: 150, heading: Math.PI, energy: 0.5 }); run(w, 400); return w.creatures.filter((c) => c.kind === 'Plover' && c.born > 0).length; } });

const CORNERED = `
    Mood
      Scared: lingers a long time
    see bigger creature → raise Scared (quickly)
    see bigger creature → move away (sprinting)
    feel Scared → wander (sprinting)`;
entry({ name: 'Fighting when cornered', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'It runs until it is against the wall and can run no farther; then it turns and bites',
  note: 'Fails: 398 beats, exactly as when it never fights, so the bite row did not fire on any map. Not traced. The atlas writes "feel stuck, only when Scared → bite". A feeling gives a bite nothing to aim at, so the row is written from the touch of the big animal, with both feelings as conditions.',
  text: CORNERED + `
    touch bigger creature → bite (strong)            only when stuck, only when Scared
    always → wander (weak)`,
  plainer: { 'never fighting': CORNERED + `
    always → wander (weak)`, 'biting whenever it is touched': CORNERED + `
    touch bigger creature → bite (strong)
    always → wander (weak)` },
  /* a small walled ground, three prey, and a fast hunter that backs off for a long while once it has been bitten */
  run: (text, s) => { const w = new World(110, s, { light: 1 }), ps = []; for (let i = 0; i < 3; i++) ps.push(spawn(w, species('Prey', text, { size: 0.85 }), { x: 20 + w.rnd() * 70, y: 20 + w.rnd() * 70 })); spawn(w, species('Hunter', `
      Mood
        Wary: lingers a long time
      just bitten → raise Wary (quickly)
      see smaller creature → approach (sprinting)    not when Wary
      touch smaller creature → bite (strong)         not when Wary
      always → wander (weak)`, HUNTER), { x: 55, y: 55, energy: 0.9 }); return hunted(w, ps, 600); } });

const PANIC = `
    feel Scared → wander (sprinting)` + FEEDING('not when Scared') + `
    always → wander (weak)`;
entry({ name: 'A wave of panic', from: ALIVE, unit: 'bites eaten by six in 900 beats', atLeast: 40,
  says: 'One takes fright and the fright runs through the herd. Then it burns out: each is spent for a while, and they go back to feeding',
  note: 'Fails to pay against fright that is not catching: 138 bites against 300. The big animal is harmless, and catching only spreads the cost. It barely beats panic with nothing to end it (126): a Catching mood rises in whoever sees it on another, and "not when Spent" on the raising row does not stop that.',
  text: `
    Moods
      Scared: Catching, lingers a while
      Spent: lingers a long time
    see bigger creature → raise Scared (quickly)     not when Spent
    Scared just ended → raise Spent (quickly)` + PANIC,
  plainer: { 'panic with nothing to end it': `
    Mood
      Scared: Catching, lingers a while
    see bigger creature → raise Scared (quickly)` + PANIC, 'fright that is not catching': `
    Mood
      Scared: lingers a while
    see bigger creature → raise Scared (quickly)` + PANIC },
  /* six feed at one patch. A big harmless animal walks past once and goes on out of sight */
  run: (text, s) => { const w = new World(200, s, { light: 1 }), sp = species('Prey', text, { size: 0.85 }), ps = []; w.patch('plant', 100, 100, 25, { cap: 14, rate: 0.3, wear: 0 }); for (let i = 0; i < 6; i++) ps.push(spawn(w, sp, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.35 }));
    spawn(w, species('Giant', `
      see east → go the same way`, { size: 1.6, compass: true }), { x: 30, y: 112, heading: 0 }); run(w, 900); return ps.reduce((a, c) => a + c.meals, 0); } });
};
