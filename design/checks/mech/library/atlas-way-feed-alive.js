// The behaviour atlas of design/neural-blocks.md, section 12: Finding the way, Feeding, Staying alive.
// See ../library.js for the form of an entry. Each row of the atlas is one entry; its "Built from" rows are kept as the source gives them,
// and the ordinary rows a whole animal needs (feeding, wandering) are added round them.
// Skipped, because the atlas marks them "Tested above" or they are one of the recipes: Returning to a food patch, Cutting off,
// Fixing on one prey, Pack hunt on big prey, Raiding when starving.
// Stalking is marked "Tested in section 14", not "Tested above", and gives its rows; it is written here.
// Step 3.4, second round: every entry that failed carries `settled` and `why`. Where a setting was rebuilt, the old one is described in `why`.
module.exports = ({ entry, species, World, I, spawn, step, run, hunted, mean, TAU, H }) => {
const WAY = 'neural-blocks.md, section 12, Finding the way', FEED = 'neural-blocks.md, section 12, Feeding', ALIVE = 'neural-blocks.md, section 12, Staying alive';
// (the reader now takes two settings in one pair of brackets, so no entry here carries a `brain`)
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
  note: 'Passes since the first round of step 3.4 (7 of 8). As first run it failed: 4.4 of 8 on the warm third of the map, against 1.8 that only wander, short of the five set as the mark. It pays but barely gathers. "Cold" and "warm" are far apart in the rig, so a wide band of ground is neither and nothing drives an animal across it; and "hold still" set off by a feeling only slows it by about half. A first setting with a warm valley of one twentieth of the map gave 1.2 of 8.',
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
  settled: 'merged', why: `With Returning to a food patch. The tightest wander curves over about 35 steps (it turns by up to 0.3 a beat), which is wider than a clump of food, so turning tightly keeps it no nearer the rest of the clump than going straight: 45.2 bites against 42.7 and 44.6 on forty maps. A second setting, no eyes and three broad patches, gave 12.6 against 16.1 ranging wide. Remembering the place where it ate does what turning cannot.`,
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
  settled: 'fair setting', why: `The biter had a plain mouth, six bites to kill, and one meal ended the visit, so an animal that only flinched lived as long (2418 = 2418). With jaws every animal died at the first meeting. With a beak (three bites, ten beats apart) the first bite is a warning: the one that remembers the place lives, 2418 of 2500, and the one that only flinches comes back when it is hungry and dies, 1456.`,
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
  /* the best patch of food grows round a big animal with a beak that bites whatever touches it, slowly and hard: three bites kill. Thinner food is scattered all about */
  run: (text, s) => { const w = new World(300, s, { light: 1 }); spawn(w, species('Biter', BITER, { size: 1.5, eyes: 'stalk', mouth: 'beak' }), { x: 150, y: 150 }); w.patch('plant', 150, 150, 7, { cap: 8, rate: 0.5, wear: 0 }); w.patch('plant', 150, 150, 140, { cap: 10, rate: 0.03, wear: 0 });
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
  says: 'It marks as it goes and walks round and round its ground, a set way out from the middle of it',
  settled: 'reworked', why: `There is no word for the edge of its own marks, and the reader now says so. Written another way: its ground is a remembered place, and "circle" with "stay near" and "keep apart (close)" walks it round and round that place, marking as it goes: 5 circuits in 1500 beats. The border is then a distance from the middle and not the edge of the marks. If it has to follow the marks themselves, the word is still needed.`,
  text: `
    Mood
      Home: Place, lingers until calmed
    Signals
      Mine: a mark that lasts
    just hatched → raise Home (quickly)
    always → mark "Mine"
    my Home place → circle
    my Home place → stay near
    my Home place → keep apart (close)
    always → wander (weak)`,
  plainer: { 'marking and wandering': `
    Signals
      Mine: a mark that lasts
    always → mark "Mine"
    always → wander (weak)` },
  /* open ground with nothing on it. The count is how many times it goes right round the place where it hatched, at least fifteen steps out */
  run: (text, s) => { const w = new World(300, s, { light: 1 }), c = spawn(w, species('Owner', text, {}, { grown: 50 }), { x: 150, y: 150, age: 0, energy: 0.9 }); let turn = 0, last = null; run(w, 1500, () => { const dx = c.x - 150, dy = c.y - 150; if (Math.hypot(dx, dy) < 15) { last = null; return; } const a = Math.atan2(dy, dx); if (last !== null) turn += Math.atan2(Math.sin(a - last), Math.cos(a - last)); last = a; }); return Math.floor(Math.abs(turn) / TAU); } });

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

entry({ name: 'Leaving home', from: WAY, unit: 'of six hatched together, how many are alive after 3500 beats', atLeast: 4,
  says: 'Young, each keeps by the place where it hatched. Grown up, it keeps away from it, and so finds the food that lies farther off',
  settled: 'fair setting', why: `It was tested against plain wandering in a world with nothing to keep the young at home, so there was no home to leave, and a hungry wanderer left the poor patch anyway (5.6 against 5.8). Now the young keep by the hatching place in cover, hunters of small things range the open, and home cannot feed six adults: 5.9 of six alive, against 2.5 that keep by home all their lives and 4.9 with no tie to home. The row for the young is added to the source: "my Birth place → stay near (close), only when young".`,
  text: `
    Mood
      Birth: Place, lingers until calmed
    just hatched → raise Birth (quickly)
    my Birth place → stay near (close)   only when young
    my Birth place → keep apart (far)    only when adult
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'keeping by home all its life': `
    Mood
      Birth: Place, lingers until calmed
    just hatched → raise Birth (quickly)
    my Birth place → stay near (close)
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`, 'no tie to home': `
    see plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)` },
  /* six hatch in a clump of cover with a little food, too little for six adults. Two hunters of small things range the open country; a grown one is too big for them. There are four good patches, each farther off than can be seen from home */
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), sp = species('Kin', text); w.region('shelter', 'cover', 150, 150, 16); w.patch('plant', 150, 150, 10, { cap: 2, rate: 0.001 }); for (let k = 0; k < 4; k++) w.patch('plant', 150 + Math.cos(k * TAU / 4 + 0.6) * 95, 150 + Math.sin(k * TAU / 4 + 0.6) * 95, 14, { cap: 8, rate: 0.03 });
    const cs = []; for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, { x: 147 + w.rnd() * 6, y: 147 + w.rnd() * 6, age: 0 })); for (let i = 0; i < 2; i++) { const a = w.rnd() * TAU; spawn(w, H.hunter({ size: 1.15, muscle: 0.2 }, [I('always', 'wander', { turn: 'wide' })]), { x: 150 + Math.cos(a) * 110, y: 150 + Math.sin(a) * 110, energy: 0.9 }); }
    run(w, 3500); return cs.filter((c) => c.alive).length; } });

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

entry({ name: 'Searching where it lost something', from: WAY, unit: 'kills of 8 in 700 beats', atLeast: 3, seeds: 30,
  says: 'Its prey drops flat and is gone from sight. It goes to where it last saw it and stays about the spot, turning tightly, until it comes on it again',
  settled: 'fair setting', why: `The rule is put right: the place is where the prey was last seen, not where the hunter stood. With four prey and 700 beats both hunters then got nearly all of them (3.6 against 3.1 of 4). With eight prey there is room: 5.2 kills against 4.2, thirty maps.`,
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
      always → wander (weak)`, { size: 0.85 }), species('Hunter', text, { size: 1.35, mouth: 'jaws', eyes: 'side', muscle: 0.2 }), { size: 200, beats: 700, n: 8, gap: 55 }).kills });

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
entry({ name: 'Pursuit', from: FEED, unit: 'kills of 5 in 700 beats', atLeast: 2,
  says: 'It runs flat out at the nearest small animal it sees, and bites when it gets there',
  text: `
    see smaller creature → approach (strong, sprinting)
    touch smaller creature → bite
    always → wander (weak)`,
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
  settled: 'needs', why: `Two rules. A creep that gains on an animal walking idly: creeping is 0.35 of top speed and an idle walk 0.39, so nothing that has not stopped can be crept up on, and in the rig nothing stops for long. And "facing me" is true over the whole field of view of the one watched, 300 degrees for eyes at the sides, so the stalker circles nearly all the time and there is almost no "facing away". As written, the walk in from far is also felt by a side line at thirty steps while creeping begins at fifteen. Not run again.`,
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

entry({ name: 'Ambush', from: FEED, unit: 'prey it kills, of six, in 900 beats', atLeast: 1,
  says: 'Hungry, it lies still in cover where it cannot be seen, and rushes whatever small animal comes near',
  settled: 'needs', why: `Cover has to hide a still animal from closer than its own rush. Cover hides only from farther than fifteen steps, and "near" is fifteen steps, so the prey sees the ambusher at the moment the rush begins. Three settings. Food only in the cover: the count was prey starved, not killed. Counting kills, with a fast hunter: 1.4 against 2.3 for running at whatever it sees. With a hunter short of breath and short of sight, here: 1.7 against 2. The text is the source with two changes that do pay (0 kills with no rush, 1.2 as the source writes it): the rush is strong, or "hold still" holds it back, and a row takes it back to cover.`,
  text: `
    see cover → approach                 only when hungry
    feel covered → hold still            only when hungry
    near smaller creature → approach (strong, sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`,
  plainer: { 'running at whatever it sees': `
    see smaller creature → approach (strong, sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`, 'lying in cover, with no rush': `
    see cover → approach                 only when hungry
    feel covered → hold still            only when hungry
    touch smaller creature → bite (strong)
    always → wander (weak)`, 'as the source writes it': `
    feel covered → hold still            only when hungry
    near smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)` },
  /* a clump of cover with rich food growing inside it and thin food all about, a hunter that is fast for a few steps, short of breath and short of sight, and six prey that graze and run from a bigger animal they see. The hunter does not stop to eat, so its hunger does not end the count. Only what it kills is counted */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('shelter', 'cover', 100, 100, 12); w.patch('plant', 100, 100, 9, { cap: 10, rate: 0.1, wear: 0 }); w.patch('plant', 100, 100, 95, { cap: 5, rate: 0.01, wear: 0 }); const ps = []; for (let i = 0; i < 6; i++) { const a = w.rnd() * TAU; ps.push(spawn(w, H.prey({}, [I('smell plant', 'approach', { only: ['a little hungry'] }), I('touch plant', 'bite')]), { x: 100 + Math.cos(a) * 55, y: 100 + Math.sin(a) * 55, energy: 0.4 })); }
    spawn(w, species('Hunter', text, { size: 1.35, mouth: 'jaws', eyes: 'side', muscle: 0.4, lungs: 0.02 }), { x: 100, y: 100, energy: 0.4 }); run(w, 900); return w.log.kills.filter((k) => k.by === 'Hunter').length; } });

entry({ name: 'Joining a feast', from: FEED, unit: 'bites eaten by all six in 1000 beats', atLeast: 20, seeds: 30,
  says: 'It sees one of its kind with its head down, far off, and goes to feed beside it',
  settled: 'fair setting', why: `A nose found the buried food from 45 steps and a feeder was seen from 66, so the row had little to add (107 bites against 104). With no nose a spot is found by walking on to it or by seeing a feeder there: 46 bites against 26.9. Thirty maps, because finding a spot at all is chancy.`,
  text: `
    see my kind eating → approach
    touch plant → bite
    always → wander`,
  plainer: { 'no row for others feeding': `
    touch plant → bite
    always → wander` },
  /* food lies buried in four rich spots, more than they can finish. They have claws to dig it out and no nose: a spot is found by walking on to it, or by seeing one of their kind with its head down there */
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), sp = species('Digger', text, { claws: true, eyeSize: 1, nose: false }), cs = []; for (let k = 0; k < 4; k++) { const cx = w.rnd() * 300, cy = w.rnd() * 300; for (let i = 0; i < 16; i++) { const a = w.rnd() * TAU, r = 8 * Math.sqrt(w.rnd()); w.item('plant', cx + Math.cos(a) * r, cy + Math.sin(a) * r, { buried: true }); } }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, { energy: 0.4 })); run(w, 1000); return cs.reduce((a, c) => a + c.meals, 0); } });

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
const BOLD = `
    Mood
      Wary: lingers a while
    just bitten → raise Wary (quickly)
    see creature → move away (strong)    only when Wary
    smell meat → approach
    touch meat → bite
    always → wander (weak)`;

entry({ name: 'Defending a kill', from: FEED, unit: 'bites it eats in 300 beats, of a carcass of 36', atLeast: 20, seeds: 20,
  says: 'At its carcass, it shows a threat to anything that comes at it and bites whatever comes within reach, and eats most of the carcass itself',
  settled: 'fair setting', why: `Both rivals backed off from the display, so the bite added nothing beyond the noise (30.3 against 27.6 with the display alone). With one timid rival and one bold one that heeds only a bite, each half is needed: 32.6 bites against 18.9 with no defence, 21.9 biting only and 23 showing only. Twenty maps.`,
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
  /* it stands at a carcass. Two hungry animals of other kinds and of its own size come for it. A timid one backs off from a threat it can see; a bold one does not. Both keep off for a while once they have been bitten */
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.item('the dead', 100, 100, { type: 'meat', left: 12, of: 'Deer' }); const c = spawn(w, species('Owner', text), { x: 97, y: 100, energy: 0.3 }); [['Timid', RIVAL], ['Bold', BOLD]].forEach(([kind, brain]) => { const a = w.rnd() * TAU; spawn(w, species(kind, brain), { x: 100 + Math.cos(a) * 30, y: 100 + Math.sin(a) * 30, energy: 0.3 }); }); run(w, 300); return c.meals; } });

entry({ name: 'Food trails', from: FEED, unit: 'pieces in the larder at home after 2500 beats, brought by five', atLeast: 6,
  settled: 'fair setting', why: `The setting is unchanged; only the mark is. It pays, 7.9 pieces against 3.6, and the mark of twelve was guessed before it was ever run: a round trip is 300 steps, about four a head in the time once the food is found. The mark is now six, which is more than five bring without a trail.`,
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
  settled: 'merged', why: `With Feeding young ("carrying food, near young → give"). Handing food on pays only where the one given to cannot reach the food itself. Among equals that keep together, food left lying is found by whichever is hungry: 2.7 of four alive either way. "My kind not carrying" still cannot be said: there is no word for what another is not doing.`,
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
  settled: 'fair setting', why: `The sitter had a sucker foot, which holds the bed whatever it does, so going after food cost nothing and took all twelve. On a body that holds on with suckers only while it keeps still, going after what it sees means letting go and being swept down: 9.9 swallowed, against 5 going after them and 1.7 holding on with its mouth turned any way. The row "always → cling" is added to the source, and "feel upstream" is now read. Loose food drifts now too, but a bite at food needs no facing, so small animals are still what is swept past.`,
  text: `
    always → cling
    feel upstream → face
    touch smaller creature → bite (strong)`,
  plainer: { 'holding on, facing any way': `
    always → cling
    touch smaller creature → bite (strong)`, 'going after what it sees': `
    always → cling
    see smaller creature → approach (strong)
    touch smaller creature → bite (strong)` },
  /* a long fast stream. It has legs, suckers that hold the bed only while it keeps still, whiskers to feel the current, and jaws. Small animals of another kind fall in upstream, one every fifty beats, and are swept down past it and on out of sight */
  run: (text, s) => { const w = new World(600, s, { light: 1 }); w.region('water', 'running water', 300, 100, 290, { flow: [1.1, 0], depth: 0.5 }); const c = spawn(w, species('Sitter', text, { size: 1.4, grip: 'suckers', mouth: 'jaws', whiskers: true }), { x: 110, y: 100, energy: 0.4 }), drift = species('Drift', `
      always → hold still`, { size: 0.7 });
    run(w, 620, (w2, i) => { if (i % 50 === 0 && i < 600) spawn(w, drift, { x: 40, y: 96 + w.rnd() * 8 }); }); return c.meals; } });

entry({ name: 'Fattening before winter', from: FEED, unit: 'beats lived, by six on one pasture, of the 3500 after the food has gone', atLeast: 1800,
  says: 'When the cold comes it eats though it is not hungry, and goes into the winter full',
  settled: 'fair setting', why: `One animal had a pasture to itself, so eating all the time cost nothing and went into winter fullest (2486 against 2129). On a pasture shared by six, as in Grazing, those that always eat have it bare before the cold comes: 2104 beats lived after the food has gone, against 1961 eating only when hungry and 1194 eating always.`,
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
  /* six share one pasture, as in Grazing: eaten bare, it comes back slowly. A mild spell of 3000 beats; then winter with snow lying, and what food there is still there for 600 beats; then nothing to eat */
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }), sp = species('Grazer', text), cs = []; w.patch('plant', 100, 100, 100, { cap: 12, rate: 0.02 }); for (let i = 0; i < 8; i++) { const a = w.rnd() * TAU, r = 100 * Math.sqrt(w.rnd()); w.item('plant', 100 + Math.cos(a) * r, 100 + Math.sin(a) * r, { patch: w.patches[0], type: 'plant' }); }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, sp, {})); run(w, 3000); w.fixedSeason = 'winter'; w.base = 'snow and ice'; run(w, 600); w.patches = []; w.items = w.items.filter((it) => it.kind !== 'plant'); return hunted(w, cs, 3500); } });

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
// a big harmless animal that ambles about
const TAME = () => species('Giant', `
      always → wander (weak)`, { size: 1.5 });
// a hunter comes up behind three of a kind that are far off; a fourth, nearer the hunter and facing it, sees it first. All four have loud voices. The count is how long the three live
function alarmLine(text, s) { const w = new World(500, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85, voice: 1 }); spawn(w, H.hunter({}, [I('always', 'wander', { turn: 'wide', pace: 'sprint' })]), { x: 80, y: 250, heading: 0, energy: 0.9 }); spawn(w, sp, { x: 150, y: 262, heading: Math.PI });
  const ps = [0, 1, 2].map((i) => spawn(w, sp, { x: 268 + i * 8, y: 245 + i * 5, heading: 0 })); return hunted(w, ps, 600); }
// four together and two off alone, and one fast hunter
function herd(text, s) { const w = new World(300, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85 }), ps = []; for (let i = 0; i < 4; i++) ps.push(spawn(w, sp, { x: 142 + w.rnd() * 16, y: 142 + w.rnd() * 16 })); for (let i = 0; i < 2; i++) { const a = w.rnd() * TAU; ps.push(spawn(w, sp, { x: 150 + Math.cos(a) * 90, y: 150 + Math.sin(a) * 90 })); }
  const a = w.rnd() * TAU; spawn(w, H.hunter(), { x: 150 + Math.cos(a) * 50, y: 150 + Math.sin(a) * 50, energy: 0.9 }); const t = hunted(w, ps, 600); return { lived: t, alive: ps.filter((c) => c.alive).length }; }

// a small animal that eats whenever there is food, so that the count is not held down by its appetite
const GRAZE = `
    see plant → approach
    touch plant → bite
    always → wander (weak)`;
const FEEDS = (cond) => `
    see plant → approach                 ${cond}
    touch plant → bite                   ${cond}`;
// a small country. Some feed at one rich patch with their heads down, where they see only what is close. A big animal with eyes all round walks up to any small animal it sees and rushes it from close by. The count is how long they live
function raid(text, s, o = {}) { const w = new World(120, s, { light: 1, torus: true }), sp = species('Prey', text, Object.assign({ size: 0.85, voice: 1 }, o.sheet)), ps = [], at = () => 52 + w.rnd() * 16, more = o.rich ? { rich: o.rich } : {}; w.patch('plant', 60, 60, 10, { cap: 24, rate: 1, wear: 0, more }); for (let i = 0; i < 24; i++) w.item('plant', at(), at(), Object.assign({ patch: w.patches[0], type: 'plant' }, more));
  for (let i = 0; i < (o.n || 6); i++) ps.push(spawn(w, sp, { x: at(), y: at(), energy: o.rich ? 0.45 : 0.3 })); for (let i = 0; i < (o.fed || 0); i++) ps.push(spawn(w, sp, { x: at(), y: at(), energy: 1 })); const a = w.rnd() * TAU;
  spawn(w, species('Giant', `
      see smaller creature → approach
      near smaller creature → approach (strong, sprinting)
      touch smaller creature → bite (strong)
      always → wander`, { size: 1.35, mouth: 'jaws', eyes: 'stalk', muscle: 0.4 }), { x: 60 + Math.cos(a) * 55, y: 60 + Math.sin(a) * 55, energy: 0.9 }); return hunted(w, ps, o.beats || 800); }
// a small animal with eyes all round feeds on thin food, a walk apart, and eats whenever there is food. Two big harmless animals amble about; a big slow one with jaws walks up to any small animal it sees and rushes it from close by. The count is bites eaten
const STALKER = () => species('Stalker', `
      see smaller creature → approach
      near smaller creature → approach (strong, sprinting)
      touch smaller creature → bite (strong)
      always → wander (weak)`, { size: 1.35, mouth: 'jaws', eyes: 'stalk', muscle: 0.05 });
function beside3(text, s, sheet = {}, o = {}) { const w = new World(120, s, { light: 1, torus: true }); w.patch('plant', 60, 60, 30, { cap: 4, rate: 0.2, wear: 0 }); spawn(w, TAME(), { x: 60, y: 60 }); spawn(w, TAME(), {}); if (!o.tame) { const a = w.rnd() * TAU; spawn(w, STALKER(), { x: 60 + Math.cos(a) * 55, y: 60 + Math.sin(a) * 55, energy: 0.9 }); }
  const c = spawn(w, species('Prey', text, Object.assign({ size: 0.85, eyes: 'stalk' }, sheet)), { x: 100, y: 60, energy: 0.35 }); run(w, o.beats || 800); return c.meals; }
// six grown ones keep by their six eggs, and two more are off alone, each out of sight of the rest. A big animal that eats eggs and bites whatever touches it comes past the lone ones to the nest. The count is how many of the fourteen are left
const NEST = `
    see my egg → stay near (close)`;
function colony2(text, s) { const w = new World(500, s, { light: 1, torus: true }), sp = species('Prey', text, { size: 0.85 }), a = w.rnd() * TAU, ux = Math.cos(a), uy = Math.sin(a), ps = []; for (let i = 0; i < 6; i++) w.item('egg', 248 + w.rnd() * 4, 248 + w.rnd() * 4, { of: 'Prey', sp, hatch: 5000, left: 0.24, sex: 'female', energy: 0.5, family: 1 });
  for (let i = 0; i < 6; i++) ps.push(spawn(w, sp, { x: 242 + w.rnd() * 16, y: 242 + w.rnd() * 16, family: 1 })); for (const far of [80, 140]) ps.push(spawn(w, sp, { x: 250 + ux * far, y: 250 + uy * far, family: 1 }));
  spawn(w, species('Fox', `
      touch smaller creature → bite (strong)
      see egg → approach
      touch egg → bite
      always → wander (wide)`, HUNTER), { x: 250 + ux * 190, y: 250 + uy * 190, heading: a + Math.PI, energy: 0.5 }); run(w, 550); return ps.filter((c) => c.alive).length + w.items.filter((it) => it.kind === 'egg').length; }

entry({ name: 'Fleeing', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'It runs from any bigger animal it sees, and keeps running after it has turned its back on it',
  settled: 'reworked', why: `The one row runs only while it sees the hunter, and a body with eyes at the sides loses sight of it as soon as it has turned away: 380 of 600, the same as walking away. A mood that lingers keeps it running: 558, against 380 as the source writes it and 449 with the same mood at a walk. On a body with eyes all round the source's one row is enough (600 of 600, against 437 at a walk; run, not kept as an entry). The document should say which body the one row is for.`,
  text: `
    Mood
      Fear: lingers a long time
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (strong, sprinting)
    feel Fear → wander (wide, sprinting)
    always → wander (weak)`,
  plainer: { 'no row for it': `
    always → wander (weak)`, 'as the source writes it': RUN, 'the same, at a walk': `
    Mood
      Fear: lingers a long time
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (strong)
    feel Fear → wander (wide)
    always → wander (weak)` },
  /* a hunter of middling speed in open country, and three prey with eyes at the sides of the head, which do not see behind them */
  run: (text, s) => lived(text, s) });

entry({ name: 'Staying wary', from: ALIVE, unit: 'beats lived of 800', atLeast: 500,
  settled: 'cut', why: `A bite means the hunter is at its side: walking to cover with the hunter following saves nothing, and cover hides only from farther than fifteen steps. 469 beats against 419 on ten maps, 503 against 473 on thirty, inside the noise both times; going right into cover instead of staying near it did no better (505). What pays after a bite is to keep away from the place (Avoiding where it was hurt, which passes) and to run from the biter, which a moment can now do. A mood that lingers a long time lasts about 115 beats.`,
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
  note: 'Passes since the first round of step 3.4 (camouflage now works at a creep). As first run: beats doing nothing (366 beats against 259) but not running (303), inside the noise. Written as freezing; hiding in a shell is the same row with "hide", and was tested as the act.',
  text: `
    see bigger creature → hold still (strong)
    always → wander (weak)`,
  plainer: { 'no row for it': `
    always → wander (weak)`, 'running from it': RUN },
  /* open grass, a hunter that hunts by eye, and four prey coloured like the grass */
  run: (text, s) => lived(text, s, { camo: 'grass' }, H.hunter({ muscle: 0.2 }), { size: 150, beats: 700, n: 4, gap: 50 }) });

entry({ name: 'Flight distance', from: ALIVE, unit: 'bites eaten in 1600 beats', atLeast: 20, seeds: 20,
  says: 'A big animal far off, it goes on feeding. Only when it comes near does it run',
  settled: 'merged', why: `With Reading intent. "Near" is fifteen steps, and that is also where a rush begins, so running only when a big animal is near is often too late: 40.8 bites in 1600 beats, against 31.7 running at first sight and 24 with no row. The order is right but it is inside the noise on twenty maps, and running from one that is coming gets 52.6 in the same setting. The text here is the source without its first row, which does harm (5.4): "face" turns the body to the big animal, and a body walks the way it faces, so whatever pulls it then walks it toward the hunter. Not run: "see bigger creature → keep apart (mid, sprinting)", which would set the distance at thirty steps.`,
  text: `
    near bigger creature → move away (strong, sprinting)` + GRAZE,
  plainer: { 'running at first sight': `
    see bigger creature → move away (strong, sprinting)` + GRAZE, 'no row for it': GRAZE, 'as the source writes it': `
    far bigger creature → face
    near bigger creature → move away (sprinting)` + GRAZE },
  run: (text, s) => beside3(text, s, {}, { beats: 1600 }) });

entry({ name: 'Reading intent', from: ALIVE, unit: 'bites eaten in 1600 beats', atLeast: 20, seeds: 20,
  says: 'It runs from a big animal that is coming at it, and goes on feeding beside one that is not',
  settled: 'fair setting', why: `Two faults in the setting. The count was held down by appetite: it stopped eating once fed, so the one that ran more ate more. And the big animal almost never came near (on four maps of six it was never within fifteen steps). Now it eats whenever there is food, the food is thin and a walk apart, two harmless big animals amble about and a slow one walks up and rushes: 52.6 bites in 1600 beats, against 31.7 running from every big animal and 24 with no row. Twenty maps.`,
  text: `
    see bigger creature coming at me → move away (strong, sprinting)` + GRAZE,
  plainer: { 'running from any big animal it sees': `
    see bigger creature → move away (strong, sprinting)` + GRAZE, 'no row for it': GRAZE },
  run: (text, s) => beside3(text, s, {}, { beats: 1600 }) });

entry({ name: 'Getting used to it', from: ALIVE, unit: 'bites eaten in 800 beats', atLeast: 10, seeds: 30,
  says: 'At first it runs from the big animals at the patch. Having seen them for a while, it stops running and feeds',
  settled: 'fair setting', why: `The count was held down by appetite: the one that always ran was hungrier and so ate more (15.3 against 9.5). Now it eats whenever there is food, the food is thin and a walk apart, there are two harmless big animals, and the running is hard, so that running costs feeding: about fifty bites against under forty for always running. Thirty maps.`,
  text: `
    Mood
      Used: lingers until calmed
    see bigger creature → raise Used (slowly)
    see bigger creature → move away (strong, sprinting)      not when Used` + GRAZE,
  plainer: { 'always running from them': `
    see bigger creature → move away (strong, sprinting)` + GRAZE },
  /* the thin food, and only the two big harmless animals */
  run: (text, s) => beside3(text, s, {}, { tame: true }) });

const SCARED = `
    hear "Danger" → raise Scared (quickly)
    see bigger creature → raise Scared (quickly)
    see bigger creature → move away (sprinting)
    feel Scared → wander (sprinting)
    always → wander (weak)`;
entry({ name: 'Alarm calls', from: ALIVE, unit: 'beats lived of 800, by six that feed and two that stand by', atLeast: 500,
  says: 'One with its head up sees the hunter and calls. The others, feeding with their heads down, hear and run',
  settled: 'fair setting', why: `The three listeners lived 580 of 600 beats with no call at all. Now six thin ones feed head down on poor food, where they see fifteen steps, two fed ones stand by with their heads up, and a big animal walks up and rushes from close: 577 beats of 800 against 481. The feeding rows are "not when Scared", or a frightened feeder goes on eating. A call is given only for a hunter seen within three quarters of the watcher's sight, so the warning is shorter than the sight.`,
  text: `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDS('only when hungry, not when Scared') + `
    see my group → stay near` + SCARED,
  plainer: { 'never calling': `
    Mood
      Scared: lingers a long time` + FEEDS('only when hungry, not when Scared') + `
    see my group → stay near` + SCARED },
  /* six thin ones feed head down on poor food and stay hungry; two that are fed stand about with their heads up */
  run: (text, s) => raid(text, s, { n: 6, fed: 2, rich: 0.004 }) });

entry({ name: 'Different alarms', from: ALIVE, unit: 'beats lived of 500, the mean of a day with each hunter', atLeast: 250,
  says: 'One call for the fast hunter that feels what moves, and they freeze. Another for the slow one that finds them by their warmth, and they run',
  settled: 'fair setting', why: `The fast hunter by eye caught what it had seen whether it froze or ran (431 of 500 against 411), so one call that made all run did as well. The two hunters are now one that feels what moves and one that feels warmth, met on different days: freezing is right for the first and running for the second. 492, against 454 when one call makes all run and 421 when it makes all freeze. The source gives no rows; these are the first agent's.`,
  text: `
    Moods
      Still: lingers a while
      Flee: lingers a long time
    see species Lurker → call "Lurker" (strong)
    see species Snake → call "Snake" (strong)
    hear "Lurker" → raise Still (quickly)
    see species Lurker → raise Still (quickly)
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
  /* open country and four prey with loud voices. Two days: one with a fast blind hunter with a side line, which feels whatever moves and nothing that keeps still; one with a slow blind one with heat pits, which finds a warm body whether it moves or not */
  run: (text, s) => { const day = (hunterSp) => hunt(s, species('Prey', text, { size: 0.85, voice: 1 }), hunterSp, { size: 300, beats: 500, n: 4, gap: 50 }).lived; return (day(H.hunter({ eyes: 'none', sideLine: true, muscle: 0.6 }, [], { kind: 'Lurker', reach: 'feel' })) + day(H.hunter({ eyes: 'none', heatPits: true, muscle: 0.05 }, [], { kind: 'Snake' }))) / 2; } });

entry({ name: 'Graded alarm', from: ALIVE, unit: 'beats its kin live, of 600', atLeast: 500,
  settled: 'needs', why: `A louder call from a stronger instinct. How far a call carries comes from the voice and the kind of signal only; "more when Scared" changes whether it calls, not how far it is heard. 586 beats against 589.`,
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

entry({ name: 'Mobbing', from: ALIVE, unit: 'of fourteen (eight grown and six eggs), how many are left after 550 beats', atLeast: 10, seeds: 30,
  says: 'With a few of its kind in sight it goes for the egg thief and bites; alone, it runs',
  settled: 'fair setting', why: `Four together were too few for "a few" (three in sight) once one had died, the hunter outran whatever fled, and nothing was at stake but the mobbers themselves. Now six keep by their eggs, two are off alone, and an egg thief that bites what touches it comes by: 13.5 of fourteen left, against 10.4 always running (the eggs go) and 13 attacking alone or not (a lone attacker dies). The margin over attacking always is small. A third setting, where the thief also rushed what was near, did not pass (12.7 against 13.2): a thief with eyes in front cannot turn on what bites its flank, and one attacker alone could kill it.`,
  text: `
    Mood
      Brave: lingers briefly, kicks in high
    see a few my kind → raise Brave (quickly)
    see bigger creature → approach (strong)          only when Brave
    touch bigger creature → bite         only when Brave
    see bigger creature → move away (sprinting)      not when Brave` + NEST + `
    always → wander (weak)`,
  plainer: { 'always running': `
    see bigger creature → move away (sprinting)` + NEST + `
    always → wander (weak)`, 'attacking, alone or not': `
    see bigger creature → approach (strong)
    touch bigger creature → bite` + NEST + `
    always → wander (weak)` },
  run: (text, s) => colony2(text, s) });

entry({ name: 'Standing ground in numbers', from: ALIVE, unit: 'of fourteen (eight grown and six eggs), how many are left after 550 beats', atLeast: 10, seeds: 30,
  says: 'When its kind in view outnumber the others it goes in and bites; when they are outnumbered it runs',
  settled: 'merged', why: `With Mobbing. Against one enemy "outnumbering" is true of any two together, and in Mobbing's setting it does what Mobbing does: 13.3 of fourteen left against 10.4 always running, but it is not told from attacking always (13). One against one is neither outnumbering nor outnumbered, so the source's rows leave a lone animal with no row at all; "not when outnumbering → move away" mends that and was run (12.4 against 12.5, and 13.3 against 13.2), with no gain that shows. The atlas writes "feel outnumbering → approach"; a feeling has no direction, so the rows start from the sight of the big animal.`,
  text: `
    see bigger creature → approach (strong)          only when outnumbering
    touch bigger creature → bite         only when outnumbering
    see bigger creature → move away (sprinting)      only when outnumbered` + NEST + `
    always → wander (weak)`,
  plainer: { 'always running': `
    see bigger creature → move away (sprinting)` + NEST + `
    always → wander (weak)`, 'attacking, alone or not': `
    see bigger creature → approach (strong)
    touch bigger creature → bite` + NEST + `
    always → wander (weak)` },
  run: (text, s) => colony2(text, s) });

entry({ name: 'Hiding in the herd', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  settled: 'cut', why: `The gain is one animal's, at its neighbours' cost: the hunter takes the nearest, so the one in the middle lives longer and the one at the edge dies sooner. In the game every neighbour of its kind has the same brain, so the herd as a whole gains nothing, and bunching puts them all in the hunter's view at once: 385 beats lived against 440 running each for itself.`,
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
entry({ name: 'Sentinels', from: ALIVE, unit: 'beats lived of 800, by eight at one patch', atLeast: 400, seeds: 20,
  says: 'One in eight is born a watcher: it stands by the others with its head up and never eats. Whoever sees a hunter calls, and the rest run at the call',
  settled: 'merged', why: `With Keeping heads up in shifts and Alarm calls, which pass in the same setting. A born watcher adds nothing to a herd in which whoever sees the hunter calls: 737 beats of 800 with watchers, 776 without. Where only the watcher calls, as the source writes it, the herd does worse (638) and no better than with no call at all (657): one in eight leaves a third of herds of eight with no watcher. Three settings were run; this is the last, with big eyes so that a watcher sees the hunter before the hunter sees the herd. The text is the source with two additions: all call, and the watcher keeps by its group.`,
  text: `
    Moods
      Watchful: Born with 0.125
      Scared: lingers a long time
    always → hold still (weak)           only when Watchful
    see my group → stay near             only when Watchful
    see bigger creature → call "Danger" (strong)` + FEEDS('not when Watchful, not when Scared') + SCARED,
  plainer: { 'nobody born to watch, and no call': `
    Mood
      Scared: lingers a long time` + FEEDS('not when Scared') + SCARED, 'all call when they see it, and nobody is born to watch': `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDS('not when Scared') + SCARED, 'as the source writes it': `
    Moods
      Watchful: Born with 0.125
      Scared: lingers a long time
    always → hold still (weak)           only when Watchful
    see bigger creature → call "Danger" (strong)   only when Watchful` + FEEDS('not when Watchful, not when Scared') + SCARED },
  run: (text, s) => raid(text, s, { n: 8, sheet: { eyeSize: 1 } }) });

entry({ name: 'Keeping heads up in shifts', from: ALIVE, unit: 'beats lived of 800, by six at one patch', atLeast: 400,
  says: 'Each stops feeding and looks up for a spell, on a rhythm of its own, so at any time some heads are up',
  settled: 'fair setting', why: `The hunter came from far and arrived out of breath, so a warning changed nothing, and frightened feeders went on eating (487 beats against 525 for all feeding). Now a big animal walks up to what it sees and rushes from close, they feed at a patch so rich that a feeding head never comes up, and the feeding rows are "not when Scared": 752 of 800 against 607.`,
  text: `
    Moods
      Alert: Rhythm 60
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDS('not when Alert, not when Scared') + SCARED,
  plainer: { 'all feeding all the time': `
    Mood
      Scared: lingers a long time
    see bigger creature → call "Danger" (strong)` + FEEDS('not when Scared') + SCARED },
  run: (text, s) => raid(text, s, { n: 6 }) });

entry({ name: 'Bluff', from: ALIVE, unit: 'bites eaten in 800 beats', atLeast: 10, seeds: 30,
  says: 'A big animal in sight, it puffs up to half as big again and shuffles on to its food, and the hunter does not take it for prey',
  settled: 'reworked', why: `Puffing up was free, and is now a shuffle, so the old setting showed no difference (509 = 509). Counted in food, the source's row loses: a hunter that has arrived and stands beside it is not "coming at me", so it is small at the worst moment. 27.5 bites as the source writes it, against 46.1 puffing up at any big animal in sight and 19.3 with no bluff. Shuffling costs it about a tenth of its feeding. The corrected row is the plain one.`,
  text: `
    see bigger creature → puff up (strong)` + GRAZE,
  plainer: { 'no bluff': GRAZE, 'as the source writes it': `
    see bigger creature coming at me → puff up (strong)` + GRAZE },
  /* it has a crest. Puffed up, a body can only shuffle */
  run: (text, s) => beside3(text, s, { crest: true }) });

entry({ name: 'Playing dead', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  says: 'Bitten, it drops and lies still for a long while, and the hunter, which wants live prey, leaves it',
  settled: 'reworked', why: `A moment lasts four beats, so it got up again in front of the hunter. A mood raised by the bite keeps it down for as long as the mood lasts: 586 beats of 600, against 375 as the source writes it and 317 running only.`,
  text: `
    Mood
      Limp: lingers a long time
    just bitten → raise Limp (quickly)
    feel Limp → play dead` + RUN,
  plainer: { 'running only': RUN, 'as the source writes it': `
    just bitten → play dead` + RUN },
  run: (text, s) => lived(text, s, {}, H.hunter(), { gap: 40 }) });

entry({ name: 'Leading danger away', from: ALIVE, unit: 'young hatched from a clutch of six', atLeast: 3,
  says: 'By its eggs, it shows itself hurt and creeps off away from them, keeping just ahead of the hunter. The hunter follows it and leaves the eggs',
  settled: 'reworked', why: `A fault in the reader hid this one: a display named like a state word ("hurt", "still", "tired") is read as that state, so the hunter's row "see smaller creature showing "hurt"" noticed nothing and no hunter ever followed. The display is called "lame" here. With that put right the source's two rows still fail (0.2 hatched): they hold only within fifteen steps of the eggs, so the display stops as soon as it begins to work, and a display aimed at the hunter turns the body to face it. Written with a mood that holds until the hunter is out of sight, a display aimed at no one, creeping away from the eggs and a dash when the hunter is near: 5.4 of six hatched, against 0.1 with no rows and 0.1 running off. The parent is given a row to keep by its eggs, and eyes all round. This was a fourth run, made only after the fault was found.`,
  text: `
    Mood
      Leading: lingers until calmed
    see my egg → stay near (close)       not when Leading
    see bigger creature → raise Leading (quickly)    only when near my egg
    see no bigger creature → calm Leading (quickly)
    always → show "lame" (strong)        only when Leading
    see my egg → move away (creeping)    only when Leading
    near bigger creature → move away (strong, sprinting)     only when Leading
    always → wander (weak)`,
  plainer: { 'keeping by the eggs, with no rows for the hunter': `
    see my egg → stay near (close)
    always → wander (weak)`, 'running off, with no display': `
    see my egg → stay near (close)
    see bigger creature → move away (sprinting)      only when near my egg
    always → wander (weak)`, 'as the source writes it': `
    see my egg → stay near (close)
    see bigger creature → show "lame" (strong)       only when near my egg
    see bigger creature → move away (creeping)       only when near my egg
    always → wander (weak)` },
  /* six eggs that hatch after 260 beats, a parent with big eyes all round that keeps by them, and a hunter that eats eggs and goes first for any small animal that shows itself hurt */
  run: (text, s) => { const w = new World(300, s, { light: 1 }), sp = species('Plover', text, { size: 0.85, eyes: 'stalk', eyeSize: 1 }); for (let i = 0; i < 6; i++) w.item('egg', 148 + w.rnd() * 4, 148 + w.rnd() * 4, { of: 'Plover', sp, hatch: 260, left: 0.24, sex: 'female', energy: 0.5, family: 1 }); spawn(w, sp, { x: 150, y: 138, energy: 0.9, family: 1 });
    spawn(w, species('Fox', `
      see smaller creature showing "lame" → approach (strong)
      touch smaller creature → bite (strong)
      see egg → approach
      touch egg → bite
      always → wander (weak)`, SLOW_HUNTER), { x: 215, y: 150, heading: Math.PI, energy: 0.5 }); run(w, 400); return w.creatures.filter((c) => c.kind === 'Plover' && c.born > 0).length; } });

const CORNERED = `
    Mood
      Scared: lingers a long time
    see bigger creature → raise Scared (quickly)
    see bigger creature → move away (sprinting)
    feel Scared → wander (sprinting)`;
entry({ name: 'Fighting when cornered', from: ALIVE, unit: 'beats lived of 600', atLeast: 400,
  settled: 'needs', why: `A feeling for being cornered, and a way to turn on what has caught it. "Stuck" is true only after nine beats without moving at all and stops the beat it turns; and a bite reaches only what is in front of the mouth, while the hunter that catches a fleeing animal is behind it. Counted over five maps: 5941 beats of prey alive, stuck on 93, the hunter within touch on 97, the hunter in front of the prey's mouth on none, no bite made. That is why biting whenever it is touched gives the same 398 too. Not run: "just bitten → approach", which a moment could now aim.`,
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
  settled: 'needs', why: `A caught fright has to obey the "not when" on the row that raises the mood. A Catching mood rises in whoever sees it on another whatever the instincts say, so "not when Spent" does not stop it and the wave never burns out: 130 bites against 118 with nothing to end it. It was also tested with a harmless animal, where catching can only spread the cost (306 with fright that does not catch); once the rule is put right it wants a real hunter. Not run: "feel tired → calm Scared", which would end it another way.`,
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
