// The builds of design/body.md, section 12, "Builds this should allow". Each is a body and a way of living. See ../library.js for the form of an entry.
// An entry's text is the build's brain. Its first line is a marker, which the notation reads as a comment: "# the build" is run on the build's own body,
// "# plain body" on the plain sheet, and any other marker on the body the entry names for it. The setting is the same for all of them.
// The eight from draft 1 take their bodies from that draft's own tests (design/checks/envaudit.js), brought up to the sheet as it is now.
module.exports = ({ entry, species: read, World, spawn, step, run, hunted, TAU }) => {
// The reader takes two settings in one pair of brackets, and "feel movement" as the sense of movement (step 3.4, first round), so every entry is run as its text.
// Every version reaches `run` as text; its first line says which body it is run on.
const species = read, put = entry;
const mark = (text) => (typeof text === 'string' ? (/^\s*# (.+)$/m.exec(text) || [])[1] : 'the build'), built = (text) => mark(text) === 'the build', plainBody = (text) => text.replace('# the build', '# plain body');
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
put({ name: 'Sprinter', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: SPRINTER,
  says: 'Long, narrow, all muscle and lungs. It sees the hunter, bolts, and is still running when the hunter is out of breath',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a fast hunter in open country, with food about and nowhere to hide
  run: (text, s) => lived(s, species('Prey', text, built(text) ? SPRINTER : {}), hunter(), { food: 30 }) });

const TANK = { length: 0, width: 1, skinFront: 'shell', skinFlanks: 'shell', skinBack: 'shell' }, HIDES = `
    # the build
    see bigger creature → hide (strong)
    just bitten → hide${GRAZE}`;
put({ name: 'Tank', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: TANK,
  says: 'Shell all round. It does not run: when a hunter comes it pulls in, the bites do next to nothing, and it is still there at the end',
  text: HIDES, plainer: { 'the same brain on the plain body': plainBody(HIDES), 'the plain animal, which runs': PLAIN },
  // the same fast hunter in open country
  run: (text, s) => lived(s, species('Prey', text, built(text) ? TANK : {}), hunter(), { food: 30 }) });

const GIANT = { size: 1.5 }, GRAZES = `
    # the build${GRAZE}`;
put({ name: 'Giant', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 580, sheet: GIANT,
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
put({ name: 'Stinger', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 500, sheet: STINGER,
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
put({ name: 'Ghost', from: 'body.md, section 12', unit: 'beats lived of 700', atLeast: 600, sheet: GHOST,
  settled: 'fair setting', why: 'Camouflage now works at a creep, as the body document says, so the ghost lives. It was set against a hunter slower than the plain body, which the plain animal simply outran; the hunter is now the stock one, which catches what runs.',
  says: 'Coloured like the grass. It creeps about its feeding, freezes when it sees a hunter, and the hunter walks past',
  text: FREEZES, plainer: { 'the same brain on the plain body': plainBody(FREEZES), 'the plain animal, which runs': PLAIN },
  // the stock hunter, which hunts by eye and is faster than the plain body, on open grass with food about
  run: (text, s) => lived(s, species('Prey', text, built(text) ? GHOST : {}), hunter(), { size: 150, beats: 700, n: 4, gap: 50, food: 14 }) });

const LOOKOUT = { eyes: 'stalk', eyeSize: 1 };
put({ name: 'Lookout', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 560, sheet: LOOKOUT,
  says: 'Big eyes on stalks. It sees the hunter coming from behind, where other eyes see nothing, and is gone while it is still far off',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a hunter of middling speed comes up from straight behind
  run: (text, s) => lived(s, species('Prey', text, built(text) ? LOOKOUT : {}), hunter({ muscle: 0.18 }), { n: 2, after: behind(40) }) });

const TIPTOE = { mover: 'cilia', sideLine: true }, FEELS = `
    # the build
    feel movement → move away (strong)${GRAZE}`;
put({ name: 'Tiptoe', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: TIPTOE,
  says: 'It glides on a skirt of cilia and makes no sound. The hunter that feels for movement never turns toward it, and it feels the hunter and slips away',
  text: FEELS, plainer: { 'the same brain on the plain body': plainBody(FEELS), 'the plain animal, which runs': PLAIN },
  // a dark night, food to be smelled out, and a hunter that feels for movement
  run: (text, s) => lived(s, species('Prey', text, built(text) ? TIPTOE : {}), species('Hunter', `
      feel movement → approach (sprinting)
      touch smaller creature → bite (strong)
      always → wander (weak)`, { size: 1.35, mouth: 'jaws', sideLine: true }), { light: 0.15, size: 160, n: 4, food: 20 }) });

const MITE = { size: 0.7 };
put({ name: 'Mite', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: MITE,
  says: 'Small enough to run through a thicket as if it were open ground, where a big hunter is dragged back at every step',
  settled: 'fair setting', why: 'In a thicket the stock hunter is slowed to the speed of the plain body, so the plain body got away as well and the small one had nothing to show. The hunter is now fast enough to catch the plain body in the thicket; the small body, which the thicket does not slow, still gets away.',
  text: RUNS, plainer: { 'the same brain on the plain body': plainBody(RUNS) },
  // a thicket, and a hunter with more muscle than the stock one: fast enough to run down the plain body there, and faster than either body in the open
  run: (text, s) => lived(s, species('Prey', text, built(text) ? MITE : {}), hunter({ muscle: 0.55 }), { ground: 'thicket', food: 30 }) });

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
put({ name: 'Tongue ambusher', from: 'body.md, section 12', unit: 'prey killed of 6 in 800 beats', atLeast: 3, sheet: AMBUSHER,
  says: 'Coloured like the mud, it does not move. Small animals feeding past do not see it until the tongue has flicked out across the gap',
  text: WAITS, plainer: { 'the same brain on the plain body': plainBody(WAITS), 'the plain animal as a hunter, which chases': CHASER },
  // a mudflat with food growing round the place where it waits, and six small, quick animals that come to feed
  run: (text, s) => kills(s, species('Hunter', text, built(text) ? AMBUSHER : {}), species('Prey', SKITTISH, { size: 0.75, muscle: 0.4 }), { ground: 'mud', torus: false, size: 200, n: 6, gap: 70, beats: 800, prey: { energy: 0.4 }, setup: (w, mid) => w.patch('plant', mid, mid, 26, { cap: 10, rate: 0.3, wear: 0 }) }) });

const URCHIN = { plan: 'round', skinFront: 'spikes', skinFlanks: 'spikes', skinBack: 'spikes' };
put({ name: 'Urchin', from: 'body.md, section 12', unit: 'beats lived of 600', atLeast: 540, sheet: URCHIN,
  says: 'No front, and spikes all round. It grazes slowly in the open; a hunter bites once, flinches and leaves it alone',
  text: GRAZES, plainer: { 'the same brain on the plain body': plainBody(GRAZES), 'the plain animal, which runs': PLAIN },
  // a hunter that leaves off for a while when it is hurt, in open country with food about
  run: (text, s) => lived(s, species('Prey', text, built(text) ? URCHIN : {}), hunter({}, WARY), { food: 30 }) });

const CRACKER = { size: 1.35, mouth: 'beak', eyes: 'forward', muscle: 0.4 }, CRACKS = `
    # the build
    see shelled → approach (sprinting)
    touch shelled → bite (strong)
    always → wander (weak)`;
put({ name: 'Shell-cracker', from: 'body.md, section 12', unit: 'shelled animals killed of 3 in 800 beats', atLeast: 1, sheet: CRACKER,
  says: 'A beak that goes through shell. It takes the animals that pull into their shells and wait, which jaws can do nothing to',
  text: CRACKS, plainer: { 'the same brain on the plain body': plainBody(CRACKS), 'the same body with jaws for a beak': CRACKS.replace('# the build', '# jaws') },
  // three of the Tank build above, which pull in when they see it and while they are bitten
  run: (text, s) => kills(s, species('Hunter', text, built(text) ? CRACKER : mark(text) === 'jaws' ? Object.assign({}, CRACKER, { mouth: 'jaws' }) : {}), species('Tank', HIDES, TANK), { beats: 800, food: 20 }) });

const BULK = { size: 1.4, gut: 0.6 };
put({ name: 'Bulk grazer', from: 'body.md, section 12', unit: 'bites eaten in 500 beats', atLeast: 10, sheet: BULK,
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
put({ name: 'Swarm', from: 'body.md, section 12', unit: 'of them, eggs counted, 1200 beats after a disaster left four', atLeast: 30, sheet: SWARM,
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
put({ name: 'Clinging pack', from: 'body.md, section 12', unit: 'beats the big animal lasts, of 600', less: true, atMost: 300, sheet: PACK,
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
put({ name: 'Rider', from: 'body.md, section 12', unit: 'bites of food two riders get in 600 beats', atLeast: 4, sheet: RIDER,
  says: 'It takes hold of a larger animal with its suckers, is carried about, and feeds on it as it rides: a meal that walks',
  text: RIDES, plainer: { 'the same brain on the plain body': plainBody(RIDES) },
  // one big animal that wanders, two riders near it, and nothing else to eat
  run: (text, s) => { const w = new World(200, s, { light: 1, torus: true }); spawn(w, species('Host', `
      always → wander (weak)`, { size: 1.5 }), { x: 100, y: 100 }); const rs = [0, 1].map((i) => spawn(w, species('Rider', text, built(text) ? RIDER : {}), { x: 112, y: 96 + i * 8, energy: 0.5 })); run(w, 600); return rs.reduce((a, r) => a + r.meals, 0); } });

const SLIME = { skinFront: 'slime', skinFlanks: 'slime', skinBack: 'slime' }, STAYS_WET = `
    # the build
    see wetter → go the same way           only when dry${GRAZE}`;
put({ name: 'Slime body', from: 'body.md, section 12', unit: 'beats lived of 500', atLeast: 450, sheet: SLIME,
  says: 'Slime all over. The small things that come to cling to it and feed slide off and cannot get a hold',
  text: STAYS_WET, plainer: { 'the same brain on the plain body': plainBody(STAYS_WET) },
  note: 'This setting counts only that nothing can ride it. Slime now dries away from water; what staying wet costs is not counted here.',
  // a pond with food round it, and two small riders with suckers that cling on to whatever is bigger and feed on it
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 100, 24); const c = spawn(w, species('Grazer', text, built(text) ? SLIME : {}), { x: 100, y: 60 }); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; w.item('plant', 100 + Math.cos(a) * 40, 100 + Math.sin(a) * 40); }
    [0, 1].forEach((i) => spawn(w, species('Rider', RIDES, RIDER), { x: 86 + i * 28, y: 48 })); return hunted(w, [c], 500); } });

const CARRIER = { pouch: true, gland: true }, CARRIES = `
    # the build
    see a young one → approach             only when adult
    near a young one → grab                only when adult
    feel a little carrying → give          not when hungry${GRAZE}`;
put({ name: 'Carrier', from: 'body.md, section 12', unit: 'young grown up after 700 beats, of 3', atLeast: 2.5, sheet: CARRIER,
  says: 'She gathers her three young into her pouch, where nothing can see them, carries them until they are grown, and sets them down',
  text: CARRIES, plainer: { 'the same brain on the plain body': plainBody(CARRIES) },
  settled: 'reworked', why: 'A young one now grows only as it is fed, and one in a pouch cannot feed itself. The build is a pouch and a gland: she feeds what she carries ("feel carrying → give"), which is what milk is. The row that set them down is gone: a young one that has grown up climbs down by itself.',
  note: 'Written with "near a young one → grab". A young one in the pouch is no longer noticed, so "touch a young one → grab" now fills the pouch too, but it gathers them later: 2.2 grown of 3 against 2.6.',
  // a mother, three newly hatched young, and a hunter of her own size that takes what is smaller than itself
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Roo', text, built(text) ? CARRIER : {}, { grown: 400 }); spawn(w, kind, { x: 80, y: 80, sex: 'female', energy: 0.9 }); const ys = [0, 1, 2].map((i) => spawn(w, kind, { x: 74 + i * 6, y: 86, age: 0, energy: 0.6 }));
    spawn(w, species('Hunter', HUNT, { mouth: 'jaws', eyes: 'forward' }), { x: 80 + (s % 2 ? 60 : -60), y: 40, energy: 0.9 }); w.patch('plant', 80, 80, 50, { cap: 12, rate: 0.2, wear: 0 }); run(w, 700); return ys.filter((y) => y.alive && y.age >= y.grown).length; } });

const NIGHT = { size: 1.35, mouth: 'jaws', muscle: 0.4, eyes: 'none', heatPits: true, sideLine: true }, STALKS = `
    # the build
    see smaller creature → approach (sprinting)
    feel movement → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`;
put({ name: 'Night hunter', from: 'body.md, section 12', unit: 'prey killed of 5 in 600 beats', atLeast: 2, sheet: NIGHT, seeds: 16,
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
put({ name: 'Tail-dropper', from: 'body.md, section 12', unit: 'beats lived of 500', atLeast: 450, sheet: DROPPER,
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
    see deeper → go the same way (strong)         only when young, not when in water
    see shallower → go the same way (strong)      only when adult, only when in water
    smell plant → approach                        not when form walker
    touch plant → bite
    always → wander (weak)
    Walker
      smell seed → approach
      touch seed → bite`;
put({ name: 'Two-form species', from: 'body.md, section 12', unit: 'seeds eaten on land in 1500 beats by five hatched in a pond', atLeast: 10, sheet: { mover: 'fins' },
  says: 'The young have fins and feed on the weed of the pond they hatch in. Grown, they change: they come out on legs and feed on the seed that lies on the land',
  text: TWOFORM, plainer: { 'one form, with legs from the egg': TWOFORM.replace('# the build', '# legs'), 'one form, with fins for life': TWOFORM.replace('# the build', '# fins') },
  note: 'The change of form is set off by "Grown: For life walker", raised by "feel adult". The rig takes about 200 beats over any change of form; that it should take longer the more the two bodies differ, with the animal slow and exposed meanwhile (body.md, section 2), is not modelled.',
  // five hatch in the middle of a deep pond with weed in it. The seed they need when grown lies on the land around
  run: (text, s) => { const m = mark(text), w = new World(240, s, { light: 1 }), kind = species('Newt', text, { mover: m === 'legs' ? 'legs' : 'fins' }, { grown: 300, forms: { walker: { sheet: { mover: m === 'fins' ? 'fins' : 'legs' } } } }); w.region('water', 'still water', 120, 120, 50); w.patch('plant', 120, 120, 30, { cap: 14, rate: 0.3, wear: 0 });
    for (let i = 0; i < 5; i++) spawn(w, kind, { x: 116 + w.rnd() * 8, y: 116 + w.rnd() * 8, age: 0, energy: 0.5 }); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = 70 + (i % 4) * 9; w.item('seed', 120 + Math.cos(a) * r, 120 + Math.sin(a) * r); } run(w, 1500); return 40 - w.items.filter((x) => x.kind === 'seed').length; } });

const SLEEPER = { fat: 0.6 };
put({ name: 'Wintering sleeper', from: 'body.md, section 12', unit: 'alive in the middle of spring, of 4', atLeast: 3.5, sheet: SLEEPER,
  says: 'Fat and slow. It feeds while there is food, sleeps the winter through using almost nothing, and is still alive when the food comes back in the middle of spring',
  settled: 'fair setting', why: 'It was tested through a winter of one season with food up to its first day, which a plain store lasts asleep. The setting is now the long winter the build is for: nothing to eat from the middle of autumn to the middle of spring. Asleep it uses a sixth of what it uses awake; the fat is for the fast on either side of the sleep.',
  text: GRAZES, plainer: { 'the same brain on the plain body, which also sleeps': GRAZES.replace('# the build', '# plain body, asleep'), 'the plain animal, awake all winter': GRAZES.replace('# the build', '# plain body') },
  note: 'The run is longer than the 7500 beats the stand-in gives a grown animal to live, so all three versions are given a life of 20000. A body that sleeps a season away has to live more than a year.',
  // 600 beats of autumn with food about. Then nothing to eat for 1500 beats of autumn, the whole winter, and 1500 beats of spring
  run: (text, s) => { const m = mark(text), w = new World(160, s, { light: 1, t0: 14400 - 2100 }), kind = species('Dozer', text, built(text) ? SLEEPER : {}, { old: 20000, breed: { way: 'alone', sleep: m === 'plain body' ? 'no sleep' : 'adults sleep through a season' } }), cs = [0, 1, 2, 3].map(() => spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }));
    w.patch('plant', 80, 80, 50, { cap: 20, rate: 0.3, wear: 0 }); run(w, 600); w.patches = []; for (const it of w.items.slice()) w.take(it); run(w, 1500 + 4800 + 1500); return cs.filter((c) => c.alive).length; } });

const WADER = { mover: 'longLegs', eyes: 'stalk' }, WADES = `
    # the build${FLEE}
    see food left by the tide → approach   not when Fear
    touch food left by the tide → bite
    see the tide line → go along (weak)
    always → wander (weak)`;
put({ name: 'Wader', from: 'body.md, section 12', unit: 'bites three of them eat in 800 beats', atLeast: 20, sheet: WADER, seeds: 30,
  settled: 'fair setting', why: 'The setting is unchanged. The wader ate about a sixth more every way it was run, which ten maps could not tell from chance; it is run on thirty.',
  says: 'On long legs it works along the tide line, taking what each tide leaves. It sees a hunter from any side and wades away at a run while the hunter flounders',
  text: WADES, plainer: { 'the same brain on the plain body': plainBody(WADES) },
  // a mudflat with a tide that comes over it twice a day and leaves food each time, and a hunter on ordinary legs that starts in the middle of them
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'mud' }); w.tidal = true; w.region('water', 'shallows', 150, 700, 560, { tidal: true }); for (const x of [60, 150, 240]) w.patch('plant', x, 220, 34, { cap: 6, every: 200, more: { tide: true }, wear: 0 });
    const cs = [[95, 200], [205, 200], [150, 255]].map(([x, y]) => spawn(w, species('Wader', text, built(text) ? WADER : {}), { x, y, energy: 0.4 })); spawn(w, hunter(), { x: 150, y: 200, energy: 0.9 }); run(w, 800); return cs.reduce((a, c) => a + c.meals, 0); } });

// three castes as three forms of one species. Who lays is decided by the brain: only the breeder's page has the row
const CASTES = `
    # the build
    smell plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)
    Breeder
      always → lay
    Forager
      touch food to carry → grab           not when very carrying
      see food to carry → approach         not when very carrying
      see form breeder → approach (strong) only when very carrying
      touch form breeder → give            only when carrying
    Guard
      see smaller creature → approach (sprinting)
      touch smaller creature → sting
      touch smaller creature → bite (strong)`, EACH_LAYS = `
    # each lays
    always → lay
    smell plant → approach                 only when a little hungry
    touch plant → bite
    always → wander (weak)`;
put({ name: 'Caste species', from: 'body.md, section 12', unit: 'more of them, eggs counted, after 1000 beats', atLeast: 8, sheet: { },
  says: 'One breeder that is mostly brood organ stays put and lays. Foragers fill their pouches and bring her food. Guards with a sting and no gut to speak of go for whatever comes after the eggs',
  settled: 'merged', why: 'As bodies the three castes pay: the same three pages on plain bodies leave a third as many. As a way of breeding this is One breeder with helpers, and it loses to six that each lay wherever that does. It was also tried at a home a walk from the feeding ground with a hunter of small things there, the setting in which one breeder with helpers pays in mechanics.md: 0.1 young against 21 for six that lay alone. Keep the three bodies as the bodies of that society; it stands or falls with it.',
  note: 'Written with breeding "alone", so that the brain decides who lays. Not shown: guards with no gut being fed by the foragers; they last the run on what they start with.',
  text: CASTES, plainer: { 'the same castes, each on the plain body': plainBody(CASTES), 'the plain animal: six that each lay for themselves': EACH_LAYS },
  // six of them in a field of food: one breeder, three foragers and two guards. A small animal that eats every egg it finds starts at the edge
  run: (text, s) => { const m = mark(text), own = m === 'the build', w = new World(160, s, { light: 1 }), forms = { breeder: { sheet: own ? { brood: 0.8 } : {} }, forager: { sheet: own ? { pouch: true } : {} }, guard: { sheet: own ? { sting: 'front', gut: 0.05 } : {} } };
    const kind = species('Ant', text, {}, { grown: 3000, forms, breed: { way: 'alone', mix: m === 'each lays' ? {} : { forms: { forager: 0.6, guard: 0.25, breeder: 0.15 } } } });
    ['breeder', 'forager', 'forager', 'forager', 'guard', 'guard'].forEach((f, i) => spawn(w, kind, { x: 70 + i * 4, y: 80, energy: 0.9, form: m === 'each lays' ? null : f })); w.patch('plant', 80, 80, 50, { cap: 30, rate: 0.3, wear: 0 });
    spawn(w, species('Egger', `
      see egg → approach
      touch egg → bite
      always → wander (weak)`, { size: 0.75 }), { x: 20, y: 20 }); run(w, 1000); return w.creatures.filter((c) => c.kind === 'Ant').length + w.items.filter((x) => x.kind === 'egg' && x.of === 'Ant').length - 6; } });
};
