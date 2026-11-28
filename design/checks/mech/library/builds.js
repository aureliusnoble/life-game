// The builds of design/body.md, section 12, "Builds this should allow". Each is a body and a way of living. See ../library.js for the form of an entry.
// An entry's text is the build's brain. Its first line is a marker, which the notation reads as a comment: "# the build" is run on the build's own body,
// "# plain body" on the plain sheet, and any other marker on the body the entry names for it. The setting is the same for all of them.
// The eight from draft 1 take their bodies from that draft's own tests (design/checks/envaudit.js), brought up to the sheet as it is now.
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU }) => {
const mark = (text) => (/^\s*# (.+)$/m.exec(text) || [])[1], built = (text) => mark(text) === 'the build', plainBody = (text) => text.replace('# the build', '# plain body');
// ---- the animals the settings are made of
const FLEE = `
    Mood
      Fear: lingers a long time
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (strong, sprinting)
    feel Fear → wander (wide, sprinting)`, GRAZE = `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
// the plain animal: the plain body, which runs from what is bigger and grazes
const PLAIN = `
    # plain body${FLEE}
    smell plant → approach                 not when Fear
    touch plant → bite
    always → wander (weak)`;
// the stock hunter: bigger, with jaws, runs down what is smaller. `wary` is one that leaves off for a while when it is hurt
const HUNT = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`, WARY = `
    Mood
      Wary: lingers a long time
    just bitten → raise Wary (quickly)
    see smaller creature → approach (sprinting)     not when Wary
    touch smaller creature → bite (strong)          not when Wary
    always → wander (weak)`;
const hunter = (sheet = {}, text = HUNT) => species('Hunter', text, Object.assign({ size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }, sheet));
// a hunt: `n` of one kind scattered round a hunter in the middle. Food is scattered where `food` is given
function hunt(s, kind, hunterSp, o = {}) { const size = o.size || 260, w = new World(size, s, { light: o.light ?? 1, ground: o.ground, torus: o.torus ?? true }), mid = size / 2, ps = [], hs = []; if (o.setup) o.setup(w, mid);
  for (let i = 0; i < (o.n || 3); i++) { const a = w.rnd() * TAU, r = (o.gap || 45) * (0.8 + 0.4 * w.rnd()); ps.push(spawn(w, kind, Object.assign({ x: mid + Math.cos(a) * r, y: mid + Math.sin(a) * r }, o.prey))); }
  for (let i = 0; i < (o.hunters ?? 1); i++) hs.push(spawn(w, hunterSp, { x: mid + i * 6, y: mid, energy: 0.9 })); for (let i = 0; i < (o.food || 0); i++) w.item('plant', w.rnd() * size, w.rnd() * size); if (o.after) o.after(w, ps, hs); return { w, ps, hs }; }
const lived = (s, kind, hunterSp, o = {}) => { const h = hunt(s, kind, hunterSp, o); return hunted(h.w, h.ps, o.beats || 600); };
const kills = (s, hunterSp, kind, o = {}) => { const h = hunt(s, kind, hunterSp, o); run(h.w, o.beats || 600); return h.ps.filter((p) => !p.alive).length; };
// the hunter comes up from straight behind
const behind = (gap) => (w, ps, hs) => { ps.forEach((p, i) => { p.x = w.size / 2 + i * 9; p.y = w.size / 2; p.hx = 1; p.hy = 0; }); hs.forEach((h) => { h.x = w.size / 2 - gap; h.y = w.size / 2 + 2; h.hx = 1; h.hy = 0; }); };

// ================ the eight from draft 1
const SPRINTER = { length: 1, width: 0.1, taper: -0.5, muscle: 0.5, lungs: 0.4, fat: 0.05, brood: 0.1 }, RUNS = `
    # the build${FLEE}
    smell plant → approach                 not when Fear
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Sprinter', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: SPRINTER,
  says: 'Long, narrow, all muscle and lungs. It sees the hunter, bolts, and is still running when the hunter is out of breath',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a fast hunter in open country, with food about and nowhere to hide
  run: (text, s) => lived(s, species('Prey', text, built(text) ? SPRINTER : {}), hunter(), { food: 30 }) });

const TANK = { length: 0, width: 1, skinFront: 'shell', skinFlanks: 'shell', skinBack: 'shell' }, HIDES = `
    # the build
    see bigger creature → hide (strong)
    just bitten → hide${GRAZE}`;
entry({ name: 'Tank', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: TANK,
  says: 'Shell all round. It does not run: when a hunter comes it pulls in, the bites do next to nothing, and it is still there at the end',
  text: HIDES, plainer: { 'the same brain on the plain body': plainBody(HIDES), 'the plain animal, which runs': PLAIN },
  // the same fast hunter in open country
  run: (text, s) => lived(s, species('Prey', text, built(text) ? TANK : {}), hunter(), { food: 30 }) });

const GIANT = { size: 1.5 }, GRAZES = `
    # the build${GRAZE}`;
entry({ name: 'Giant', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 580, sheet: GIANT,
  says: 'Too big to be anything\'s prey. It grazes in the open and takes no notice of the hunter, which passes it by',
  text: GRAZES, plainer: { 'the same brain on the plain body': plainBody(GRAZES), 'the plain animal, which runs': PLAIN },
  // a hunter that takes what is smaller than itself
  run: (text, s) => lived(s, species('Prey', text, built(text) ? GIANT : {}), hunter(), { food: 30 }) });

const STINGER = { sting: 'rear' }, STINGS = `
    # the build${FLEE}
    touch bigger creature → sting
    smell plant → approach                 not when Fear
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Stinger', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 500, sheet: STINGER,
  says: 'It runs, is caught from behind, and stings; the hunter can only crawl after it',
  text: STINGS, plainer: { 'the same brain on the plain body': plainBody(STINGS) },
  // a hunter of middling speed that starts close and runs it down from behind
  run: (text, s) => lived(s, species('Prey', text, built(text) ? STINGER : {}), hunter({ muscle: 0.3 }), { gap: 30, food: 30 }) });

const GHOST = { camo: 'grass' }, FREEZES = `
    # the build
    see bigger creature → hold still (strong)
    smell plant → approach (weak, creeping)
    touch plant → bite
    always → wander (weak, creeping)`;
entry({ name: 'Ghost', from: 'body.md, section 12', unit: 'beats lived of 700', atLeast: 600, sheet: GHOST,
  says: 'Coloured like the grass. It creeps about its feeding, freezes when it sees a hunter, and the hunter walks past',
  text: FREEZES, plainer: { 'the same brain on the plain body': plainBody(FREEZES), 'the plain animal, which runs': PLAIN },
  // a hunter that hunts by eye, on open grass, with food about
  run: (text, s) => lived(s, species('Prey', text, built(text) ? GHOST : {}), hunter({ muscle: 0.2 }), { size: 150, beats: 700, n: 4, gap: 50, food: 14 }) });

const LOOKOUT = { eyes: 'stalk', eyeSize: 1 };
entry({ name: 'Lookout', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 560, sheet: LOOKOUT,
  says: 'Big eyes on stalks. It sees the hunter coming from behind, where other eyes see nothing, and is gone while it is still far off',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a hunter of middling speed comes up from straight behind
  run: (text, s) => lived(s, species('Prey', text, built(text) ? LOOKOUT : {}), hunter({ muscle: 0.18 }), { n: 2, after: behind(40) }) });

const TIPTOE = { mover: 'cilia', sideLine: true }, FEELS = `
    # the build
    feel movement → move away (strong)${GRAZE}`;
entry({ name: 'Tiptoe', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: TIPTOE,
  says: 'It glides on a skirt of cilia and makes no sound. The hunter that feels for movement never turns toward it, and it feels the hunter and slips away',
  text: FEELS, plainer: { 'the same brain on the plain body': plainBody(FEELS), 'the plain animal, which runs': PLAIN },
  // a dark night, food to be smelled out, and a hunter that feels for movement
  run: (text, s) => lived(s, species('Prey', text, built(text) ? TIPTOE : {}), species('Hunter', `
      feel movement → approach (sprinting)
      touch smaller creature → bite (strong)
      always → wander (weak)`, { size: 1.35, mouth: 'jaws', sideLine: true }), { light: 0.15, size: 160, n: 4, food: 20 }) });

const MITE = { size: 0.7 };
entry({ name: 'Mite', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: MITE,
  says: 'Small enough to run through a thicket as if it were open ground, where a big hunter is dragged back at every step',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a fast hunter, in a thicket
  run: (text, s) => lived(s, species('Prey', text, built(text) ? MITE : {}), hunter(), { ground: 'thicket', food: 30 }) });

// ================ the builds added since
// small animals that feed across the mud, keep clear of any big animal they see, and are faster than it
const SKITTISH = `
    see bigger creature → move away (strong, sprinting)
    smell plant → approach
    touch plant → bite
    always → wander`;
const AMBUSHER = { size: 1.3, mouth: 'tongue', camo: 'mud' }, WAITS = `
    # the build
    touch smaller creature → bite (strong)
    always → hold still`, CHASER = `
    # plain body${HUNT}`;
entry({ name: 'Tongue ambusher', from: 'body.md, section 12', unit: 'prey killed of 6 in 800 beats', atLeast: 3, sheet: AMBUSHER,
  says: 'Coloured like the mud, it does not move. Small animals feeding past do not see it until the tongue has flicked out across the gap',
  text: WAITS, plainer: { 'the same brain on the plain body': plainBody(WAITS), 'the plain animal as a hunter, which chases': CHASER },
  // a mudflat with food growing round the place where it waits, and six small, quick animals that come to feed
  run: (text, s) => kills(s, species('Hunter', text, built(text) ? AMBUSHER : {}), species('Prey', SKITTISH, { size: 0.75, muscle: 0.4 }), { ground: 'mud', torus: false, size: 200, n: 6, gap: 70, beats: 800, prey: { energy: 0.4 }, setup: (w, mid) => w.patch('plant', mid, mid, 26, { cap: 10, rate: 0.3, wear: 0 }) }) });

const URCHIN = { plan: 'round', skinFront: 'spikes', skinFlanks: 'spikes', skinBack: 'spikes' };
entry({ name: 'Urchin', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: URCHIN,
  says: 'No front, and spikes all round. It grazes slowly in the open; a hunter bites once, flinches and leaves it alone',
  text: GRAZES, plainer: { 'the same brain on the plain body': plainBody(GRAZES), 'the plain animal, which runs': PLAIN },
  // a hunter that leaves off for a while when it is hurt, in open country with food about
  run: (text, s) => lived(s, species('Prey', text, built(text) ? URCHIN : {}), hunter({}, WARY), { food: 30 }) });

const CRACKER = { size: 1.35, mouth: 'beak', eyes: 'forward', muscle: 0.4 }, CRACKS = `
    # the build
    see shelled → approach (sprinting)
    touch shelled → bite (strong)
    always → wander (weak)`;
entry({ name: 'Shell-cracker', from: 'body.md, section 12', unit: 'shelled animals killed of 3 in 800 beats', atLeast: 1, sheet: CRACKER,
  says: 'A beak that goes through shell. It takes the animals that pull into their shells and wait, which jaws can do nothing to',
  text: CRACKS, plainer: { 'the same brain on the plain body': plainBody(CRACKS), 'the same body with jaws for a beak': CRACKS.replace('# the build', '# jaws') },
  // three of the Tank build above, which pull in when they see it and while they are bitten
  run: (text, s) => kills(s, species('Hunter', text, built(text) ? CRACKER : mark(text) === 'jaws' ? Object.assign({}, CRACKER, { mouth: 'jaws' }) : {}), species('Tank', HIDES, TANK), { beats: 800, food: 20 }) });

const BULK = { size: 1.4, gut: 0.6 };
entry({ name: 'Bulk grazer', from: 'body.md, section 12', unit: 'bites eaten in 500 beats', atLeast: 10, sheet: BULK,
  says: 'Large, with a large gut. It grazes on coarse growth that other bodies walk over and cannot use',
  text: GRAZES, plainer: { 'the same brain on the plain body': plainBody(GRAZES) },
  note: 'In the rig only the share of the inside that is gut decides who can eat coarse food. Size plays no part, so "what nothing small can use" is not modelled: a body of the smallest size with the same gut eats as many bites.',
  // only coarse, bulky food
  run: (text, s) => { const w = new World(200, s, { light: 1 }), c = spawn(w, species('Grazer', text, built(text) ? BULK : mark(text) === 'small' ? { size: 0.7, gut: 0.6 } : {}), { x: 100, y: 100, energy: 0.4 }); for (let i = 0; i < 12; i++) { const a = w.rnd() * TAU, r = 60 * Math.sqrt(w.rnd()); w.item('plant', 100 + Math.cos(a) * r, 100 + Math.sin(a) * r, { bulky: true }); } run(w, 500); return c.meals; } });

const SWARM = { size: 0.7, brood: 0.5 }, BREEDS = `
    # the build
    see my kind → approach                 only when fertile
    touch my kind → mate                   only when fertile
    feel gravid → lay
    smell plant → approach                 only when a little hungry
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Swarm', from: 'body.md, section 12', unit: 'of them, eggs counted, 1200 beats after a disaster left four', atLeast: 30, sheet: SWARM,
  says: 'Tiny and quick to breed. Whatever happens to it, the few that are left have filled the place again while a bigger animal is still growing up',
  text: BREEDS, plainer: { 'the same brain on the plain body': plainBody(BREEDS) },
  note: 'The count is heads. A plain body weighs about three times as much as one of the swarm, so by living weight the two are closer than the count shows.',
  // a disaster has left two pairs, in a field of food with no enemies
  run: (text, s) => { const w = new World(140, s, { light: 1 }), kind = species('Mote', text, built(text) ? SWARM : {}); for (let i = 0; i < 4; i++) spawn(w, kind, { energy: 0.9, sex: i % 2 ? 'male' : 'female' }); w.patch('plant', 70, 70, 60, { cap: 30, rate: 0.2 }); run(w, 1200); return w.creatures.length + w.items.filter((x) => x.kind === 'egg').length; } });

const PACK = { size: 0.75, mouth: 'locking' }, MOBS = `
    # the build
    see bigger creature → approach (sprinting)
    touch bigger creature → bite (strong)
    always → wander (weak)`;
entry({ name: 'Clinging pack', from: 'body.md, section 12', unit: 'beats the big animal lasts, of 600', less: true, atMost: 300, sheet: PACK,
  says: 'Four small hunters go for an animal eight times their weight. It bolts at the first bite, and they are carried off hanging on by their jaws, still biting, until it drops',
  text: MOBS, plainer: { 'the same brain on the plain body': plainBody(MOBS), 'the same body with jaws that do not lock': MOBS.replace('# the build', '# jaws') },
  // one big, fast animal that bolts when it is bitten, and four hunters round it
  run: (text, s) => { const h = hunt(s, species('Pack', text, built(text) ? PACK : mark(text) === 'jaws' ? { size: 0.75, mouth: 'jaws' } : {}), species('Big', `
      Mood
        Fear: lingers a long time
      just bitten → raise Fear (quickly)
      feel Fear → wander (strong, wide, sprinting)
      always → wander (weak)`, { size: 1.5, muscle: 0.5, lungs: 0.5 }), { n: 4, gap: 40 }); return hunted(h.w, h.hs, 600); } });

const RIDER = { size: 0.7, grip: 'suckers' }, RIDES = `
    # the build
    touch bigger creature → bite           only when clinging
    touch bigger creature → cling          not when clinging
    see bigger creature → approach
    always → wander (weak)`;
entry({ name: 'Rider', from: 'body.md, section 12', unit: 'bites of food two riders get in 600 beats', atLeast: 4, sheet: RIDER,
  says: 'It takes hold of a larger animal with its suckers, is carried about, and feeds on it as it rides: a meal that walks',
  text: RIDES, plainer: { 'the same brain on the plain body': plainBody(RIDES) },
  note: 'Missing from the rig: a bite on a living animal feeds the biter nothing unless it swallows it whole, so a rider cannot live on its carrier. design/social.md, section 11, promises "a small, slow bite from an attached creature takes food from the carrier without wounding it badly"; here each bite is a full wound and gives no food. One rider of the smallest size kills a carrier of the largest in about a hundred beats and is no less hungry for it. The riding itself works: it holds, is carried and can let go (the tests of cling and let go in mechanics.md).',
  // one big animal that wanders, two riders near it, and nothing else to eat
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }); spawn(w, species('Host', `
      always → wander (weak)`, { size: 1.5 }), { x: 100, y: 100 }); const rs = [0, 1].map((i) => spawn(w, species('Rider', text, built(text) ? RIDER : {}), { x: 112, y: 96 + i * 8, energy: 0.5 })); run(w, 600); return rs.reduce((a, r) => a + r.meals, 0); } });

const SLIME = { skinFront: 'slime', skinFlanks: 'slime', skinBack: 'slime' }, STAYS_WET = `
    # the build
    see wetter → go the same way           only when dry${GRAZE}`;
entry({ name: 'Slime body', from: 'body.md, section 12', unit: 'beats lived of 500', atLeast: 450, sheet: SLIME,
  says: 'Slime all over. The small things that come to cling to it and feed slide off and cannot get a hold',
  text: STAYS_WET, plainer: { 'the same brain on the plain body': plainBody(STAYS_WET) },
  note: 'Half of this build is missing from the rig: nothing makes slime dry out away from water or in the heat, so "has to stay wet" costs nothing here and the row that keeps it near water is never needed. Only "nothing can ride it" is tested.',
  // a pond with food round it, and two small riders with suckers that cling on to whatever is bigger and feed on it
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 100, 24); const c = spawn(w, species('Grazer', text, built(text) ? SLIME : {}), { x: 100, y: 60 }); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; w.item('plant', 100 + Math.cos(a) * 40, 100 + Math.sin(a) * 40); }
    [0, 1].forEach((i) => spawn(w, species('Rider', RIDES, RIDER), { x: 86 + i * 28, y: 48 })); return hunted(w, [c], 500); } });

const CARRIER = { pouch: true }, CARRIES = `
    # the build
    see a young one → approach             only when adult
    near a young one → grab                only when adult
    touch no young → drop                  only when carrying${GRAZE}`;
entry({ name: 'Carrier', from: 'body.md, section 12', unit: 'young grown up after 700 beats, of 3', atLeast: 2.5, sheet: CARRIER,
  says: 'She gathers her three young into her pouch, where nothing can see them, carries them until they are grown, and sets them down',
  text: CARRIES, plainer: { 'the same brain on the plain body': plainBody(CARRIES) },
  note: 'Written with "near a young one → grab". With "touch a young one → grab", which is how a player would first write it, a pouch never takes a second young one: the one already in the pouch is always the nearest one touched, and the grab is aimed at it. Things lying about are left out of what is noticed once they are carried; creatures are not.',
  // a mother, three newly hatched young, and a hunter of her own size that takes what is smaller than itself
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Roo', text, built(text) ? CARRIER : {}, { grown: 400 }); spawn(w, kind, { x: 80, y: 80, sex: 'female', energy: 0.9 }); const ys = [0, 1, 2].map((i) => spawn(w, kind, { x: 74 + i * 6, y: 86, age: 0, energy: 0.6 }));
    spawn(w, species('Hunter', HUNT, { mouth: 'jaws', eyes: 'forward' }), { x: 80 + (s % 2 ? 60 : -60), y: 40, energy: 0.9 }); w.patch('plant', 80, 80, 50, { cap: 12, rate: 0.2, wear: 0 }); run(w, 700); return ys.filter((y) => y.alive && y.age >= y.grown).length; } });

const NIGHT = { size: 1.35, mouth: 'jaws', muscle: 0.4, eyes: 'none', heatPits: true, sideLine: true }, STALKS = `
    # the build
    see smaller creature → approach (sprinting)
    feel movement → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`;
entry({ name: 'Night hunter', from: 'body.md, section 12', unit: 'prey killed of 5 in 600 beats', atLeast: 2, sheet: NIGHT, seeds: 16,
  says: 'No eyes at all. In the dark it turns toward warm bodies and toward anything that moves, and runs them down before they know it is there',
  text: STALKS, plainer: { 'the same brain on the plain body': plainBody(STALKS), 'the same hunter with eyes and no other sense': STALKS.replace('# the build', '# eyes') },
  // a dark night, and five small animals that run from what they see
  run: (text, s) => kills(s, species('Hunter', text, built(text) ? NIGHT : mark(text) === 'eyes' ? { size: 1.35, mouth: 'jaws', muscle: 0.4, eyes: 'forward' } : {}), species('Prey', PLAIN, { size: 0.75 }), { light: 0.15, size: 200, gap: 60, n: 5, beats: 600 }) });

const DROPPER = { shedTail: true }, SHEDS = `
    # the build${FLEE}
    just grabbed → shed
    smell plant → approach                 not when Fear
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Tail-dropper', from: 'body.md, section 12', unit: 'beats lived of 500', atLeast: 450, sheet: DROPPER,
  says: 'It is seized from behind, drops its tail and runs. The hunter is left holding the tail, and eats that',
  text: SHEDS, plainer: { 'the same brain on the plain body': plainBody(SHEDS) },
  // a hunter with locking jaws that starts close
  run: (text, s) => lived(s, species('Prey', text, built(text) ? DROPPER : {}), hunter({ mouth: 'locking', muscle: 0.2 }), { beats: 500, gap: 30 }) });

// two forms: the base body has fins; grown, it changes into a walker with legs
const TWOFORM = `
    # the build
    Mood
      Grown: For life walker, lingers until calmed
    feel adult → raise Grown (quickly)
    see deeper → go the same way (strong)         not when in water, not when form walker
    smell plant → approach                        not when form walker
    touch plant → bite
    always → wander (weak)
    Walker
      see shallower → go the same way (strong)    only when in water
      smell seed → approach
      touch seed → bite`;
entry({ name: 'Two-form species', from: 'body.md, section 12', unit: 'seeds eaten on land in 1500 beats by five hatched in a pond', atLeast: 10, sheet: { mover: 'fins' },
  says: 'The young have fins and feed on the weed of the pond they hatch in. Grown, they change: they come out on legs and feed on the seed that lies on the land',
  text: TWOFORM, plainer: { 'one form, with legs from the egg': TWOFORM.replace('# the build', '# legs'), 'one form, with fins for life': TWOFORM.replace('# the build', '# fins') },
  note: 'The change of form is set off by "Grown: For life walker", raised by "feel adult". The rig takes about 200 beats over any change of form; that it should take longer the more the two bodies differ, with the animal slow and exposed meanwhile (body.md, section 2), is not modelled.',
  // five hatch in the middle of a deep pond with weed in it. The seed they need when grown lies on the land around
  run: (text, s) => { const m = mark(text), w = new World(240, s, { light: 1 }), kind = species('Newt', text, { mover: m === 'legs' ? 'legs' : 'fins' }, { grown: 300, forms: { walker: { sheet: { mover: m === 'fins' ? 'fins' : 'legs' } } } }); w.region('water', 'still water', 120, 120, 50); w.patch('plant', 120, 120, 30, { cap: 14, rate: 0.3, wear: 0 });
    for (let i = 0; i < 5; i++) spawn(w, kind, { x: 116 + w.rnd() * 8, y: 116 + w.rnd() * 8, age: 0, energy: 0.5 }); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 70 + (i % 4) * 9; w.item('seed', 120 + Math.cos(a) * r, 120 + Math.sin(a) * r); } run(w, 1500); return 40 - w.items.filter((x) => x.kind === 'seed').length; } });

const SLEEPER = { fat: 0.6 };
entry({ name: 'Wintering sleeper', from: 'body.md, section 12', unit: 'alive when spring comes, of 4', atLeast: 3.5, sheet: SLEEPER,
  says: 'Fat and slow. It feeds through the last of autumn, sleeps the winter through using almost nothing, and wakes in spring',
  text: GRAZES, plainer: { 'the same brain on the plain body, which also sleeps': GRAZES.replace('# the build', '# plain body, asleep'), 'the plain animal, awake all winter': GRAZES.replace('# the build', '# plain body') },
  // the last 600 beats of autumn with food about, then a whole winter with nothing to eat
  run: (text, s) => { const m = mark(text), w = new World(160, s, { t0: 14400 - 600 }), kind = species('Dozer', text, built(text) ? SLEEPER : {}, { breed: { way: 'alone', sleep: m === 'plain body' ? 'no sleep' : 'adults sleep through a season' } }), cs = [0, 1, 2, 3].map(() => spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.5 }));
    w.patch('plant', 80, 80, 50, { cap: 20, rate: 0.3, wear: 0 }); run(w, 600); w.patches = []; for (const it of w.items.slice()) w.take(it); run(w, 4800 + 10); return cs.filter((c) => c.alive).length; } });

const WADER = { mover: 'longLegs', eyes: 'stalk' }, WADES = `
    # the build${FLEE}
    see food left by the tide → approach   not when Fear
    touch food left by the tide → bite
    see the tide line → go along (weak)
    always → wander (weak)`;
entry({ name: 'Wader', from: 'body.md, section 12', unit: 'bites three of them eat in 800 beats', atLeast: 20, sheet: WADER,
  says: 'On long legs it works along the tide line, taking what each tide leaves. It sees a hunter from any side and wades away at a run while the hunter flounders',
  text: WADES, plainer: { 'the same brain on the plain body': plainBody(WADES) },
  // a mudflat with a tide that comes over it twice a day and leaves food each time, and a hunter on ordinary legs
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'mud' }); w.tidal = true; w.region('water', 'shallows', 150, 700, 560, { tidal: true }); for (const x of [60, 150, 240]) w.patch('plant', x, 220, 34, { cap: 6, every: 200, more: { tide: true }, wear: 0 });
    const cs = [0, 1, 2].map((i) => spawn(w, species('Wader', text, built(text) ? WADER : {}), { x: 90 + i * 60, y: 200, energy: 0.4 })); spawn(w, hunter(), { x: 150, y: 60, energy: 0.9 }); run(w, 800); return cs.reduce((a, c) => a + c.meals, 0); } });
};
