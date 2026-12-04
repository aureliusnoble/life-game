// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Living in groups", "Colonies" and "Talking".
// See ../library.js for the form of an entry. Flocking is skipped: it is one of the tested recipes (./recipes.js).
// Each row of the atlas is one line of a sketch. Here it is written out as a whole animal: the sketch, and the plain feeding and wandering it needs to live.
// Step 3.4, second round: every entry that failed as first written has `settled` and `why`. Worlds where animals roam have no edge: a wanderer that meets the edge of a world stays pressed against it.
module.exports = ({ entry, species, World, spawn, step, run, hunted, mean, TAU, MIND }) => {
const FROM = 'neural-blocks.md, section 12, ';
// an adult that hatched at (x, y): it already has the place its mood remembers
const knows = (c, mood, x, y) => { if (mood in c.moods) { c.places[mood] = { x, y }; c.moods[mood] = 1; c.on[mood] = true; } return c; };
const eggsOf = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;

// ================================================================ Living in groups
entry({ name: 'Spacing out', from: FROM + 'Living in groups', unit: 'bites eaten by all six in 600 beats, of 60', atLeast: 16,
  says: 'Each marks where it goes and turns away from the marks of the others, so they spread over the ground and each feeds where no other has been',
  settled: 'fair setting', why: 'It was tested where food came up everywhere and appetite set the count, so where an animal fed made no difference. It is now tested where the idea has something to do: six that start together on thin food that does not come back in the time. The line is the atlas\'s own again, since a stranger\'s mark is now any that is neither mine nor my home\'s. The level asked is a fifth more than they eat taking no notice of marks.',
  text: `
    always → mark
    smell a stranger's mark → move away
    see plant → approach
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'marks, and takes no notice of them': `
    always → mark
    see plant → approach
    touch plant → bite
    always → wander (weak)` },
  // six start together in wide country, where sixty single bites of food lie scattered and none comes up again
  run: (text, s) => { const w = new World(500, s, { light: 1, torus: true }), kind = species('Loner', text, {}), cs = []; for (let i = 0; i < 60; i++) w.item('plant', w.rnd() * 500, w.rnd() * 500, { left: 0.3 }); for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 240 + w.rnd() * 20, y: 240 + w.rnd() * 20, energy: 0.3 })); run(w, 600); return cs.reduce((n, c) => n + c.meals, 0); } });

entry({ name: 'Neighbours and strangers', from: FROM + 'Living in groups', unit: 'eggs the two neighbours lay in 2000 beats', atLeast: 30,
  says: 'It knows the one that lives next door and lets it come and go, and bites any other stranger of its kind that comes to its home, so the food there stays its own',
  settled: 'cut', why: 'It can be written: the rig has no rule for "a familiar one" and Learn knows kinds, but a Bond knows one animal, so the first stranger it sees at home becomes its Known one and is left alone. One mood knows one neighbour. Knowing the neighbour pays against driving off every stranger alike, because neighbours that fight kill each other. But in three settings, with three, eight and four homeless strangers about, defending the home never beat leaving it undefended: a holder that sits on its food gets it first, and what a passer-by takes is not worth a fight. That would hold in the game wherever food comes up where its owner sits.',
  text: `
    Moods
      Home: Place, lingers until calmed
      Known: Bond, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see stranger → raise Known (slowly)
    see stranger → approach (strong)          only when near my Home place, not when see my Known one
    touch stranger → bite (strong)            only when near my Home place, not when touch my Known one
    see plant → approach
    touch plant → bite
    always → lay
    always → wander (weak)`,
  plainer: { 'no defence of its home': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see plant → approach
    touch plant → bite
    always → lay
    always → wander (weak)`, 'drives off every stranger alike, the one next door too': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see stranger → approach (strong)          only when near my Home place
    touch stranger → bite (strong)            only when near my Home place
    see plant → approach
    touch plant → bite
    always → lay
    always → wander (weak)` },
  // two homes side by side, each with a little food that comes up slowly and a holder that lays without a mate. Four more of their kind with no home, well fed, are about and eat what they find
  run: (text, s) => { const w = new World(240, s, { light: 1, torus: true }), kind = species('Kin', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' } }), hs = [];
    for (let i = 0; i < 2; i++) { const hx = 105 + i * 30; w.patch('plant', hx, 120, 10, { cap: 3, rate: 0.004, wear: 0 }); hs.push(knows(spawn(w, kind, { x: hx, y: 120, energy: 0.5, home: i + 1, family: i + 1, heading: i ? Math.PI : 0 }), 'Home', hx, 120)); }
    for (let i = 0; i < 4; i++) { const a = w.rnd() * TAU; spawn(w, kind, { x: 120 + Math.cos(a) * 40, y: 120 + Math.sin(a) * 40, energy: 0.6, home: 10 + i, family: 10 + i }); } run(w, 2000); return hs.reduce((n, c) => n + c.laid, 0); } });

entry({ name: 'Rank', from: FROM + 'Living in groups', unit: 'bites that land on one of their own kind in 1500 beats', less: true, atMost: 4.5,
  says: 'At a small pile of food they squabble. The smaller ones stand off from the bigger and wait their turn, except one that has just won a bite, which walks in',
  settled: 'merged', why: 'It is Contests (atlas, Breeding): giving way to the bigger does all that rank does here, 3.4 bites against 3.3. A fight between two of a kind has no winner that size does not already show, because every grown animal of a species is one body, so "just won" says nothing about winning again; and among equals the sketch does nothing, since nobody is bigger.',
  text: `
    Mood
      Confident: lingers a long time
    see plant → approach                      only when hungry
    touch plant → bite
    touch my kind → bite                      only when hungry, only when near plant
    just bit → raise Confident (quickly)
    see bigger than me → keep apart           not when Confident
    always → wander (weak)`,
  plainer: { 'nobody gives way': `
    see plant → approach                      only when hungry
    touch plant → bite
    touch my kind → bite                      only when hungry, only when near plant
    always → wander (weak)`, 'gives way to the bigger, whatever has happened': `
    see plant → approach                      only when hungry
    touch plant → bite
    touch my kind → bite                      only when hungry, only when near plant
    see bigger than me → keep apart
    always → wander (weak)` },
  gap: 'A moment cannot say what it happened to: "just bit one of my kind" has to be written "just bit".',
  note: 'The level asked is half of the bites that land when nobody gives way. All six live in every version; what changes is how often they bite each other, and that is seldom: a hungry one at the pile bites the food first.',
  // three adults and three half-grown, all hungry, round one small pile where food comes up a little at a time
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Kin', text, {}, { grown: 4000 }), cs = []; w.patch('plant', 100, 100, 5, { cap: 2, rate: 0.05, wear: 0 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cs.push(spawn(w, kind, Object.assign({ x: 100 + Math.cos(a) * 25, y: 100 + Math.sin(a) * 25, energy: 0.3 }, i % 2 ? { age: 1600 } : {}))); }
    let n = 0; for (let t = 0; t < 1500; t++) { const b = cs.reduce((k, c) => k + (c.bites || 0), 0); step(w); n += cs.reduce((k, c) => k + (c.bites || 0), 0) - b; } return n; } });

entry({ name: 'Following a leader', from: FROM + 'Living in groups', unit: 'of the five young, how many have fed after 900 beats', atLeast: 3,
  says: 'The young fix on the biggest of their kind and go where it goes. It remembers food a long way off and walks there, and they arrive with it',
  settled: 'reworked', why: 'Two things were wrong in the row. "The biggest of my kind" in sight of the leader is one of its own followers, so it has to be the biggest that is bigger than me. And a young follower moves at four fifths of the leader\'s speed, so "stay near" at a walk loses it: it has to run to keep up.',
  text: `
    Moods
      Leader: Bond, lingers until calmed
      Feast: Place, lingers until calmed
    see biggest bigger than me → raise Leader (quickly)
    my Leader one → stay near (close, sprinting)
    my Leader one → go the same way
    see plant → approach                      only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                 only when hungry, only when Feast
    always → wander (weak)`,
  plainer: { 'no leader': `
    Mood
      Feast: Place, lingers until calmed
    see plant → approach                      only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                 only when hungry, only when Feast
    always → wander (weak)`, 'follows whichever of its kind is nearest': `
    Mood
      Feast: Place, lingers until calmed
    see my kind → stay near (close, sprinting)
    see my kind → go the same way
    see plant → approach                      only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                 only when hungry, only when Feast
    always → wander (weak)`, 'as the source writes it': `
    Moods
      Leader: Bond, lingers until calmed
      Feast: Place, lingers until calmed
    see biggest my kind → raise Leader (quickly)
    my Leader one → stay near (close)
    my Leader one → go the same way
    see plant → approach                      only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                 only when hungry, only when Feast
    always → wander (weak)` },
  // one adult that has fed at a patch 250 away, and five half-grown young beside it that have never been there. All are hungry, and none has a nose
  run: (text, s) => { const w = new World(500, s, { light: 1 }), kind = species('Herd', text, { nose: false }, { grown: 3000 }); w.patch('plant', 380, 250, 12, { cap: 12, rate: 0.5, wear: 0 }); knows(spawn(w, kind, { x: 130, y: 250, energy: 0.4 }), 'Feast', 380, 250);
    const ys = [0, 1, 2, 3, 4].map((i) => spawn(w, kind, { x: 118 + (i % 3) * 6, y: 240 + Math.floor(i / 3) * 16, energy: 0.4, age: 1200 })); run(w, 900); return ys.filter((c) => c.meals > 0).length; } });

entry({ name: 'Deciding together', from: FROM + 'Living in groups', unit: 'the most under any one patch of cover after 1500 beats, of 10', atLeast: 7,
  says: 'Each looks into cover as it finds it. Where one finds a few of its kind already there it settles and calls, and the rest come to that patch and no other',
  settled: 'fair setting', why: 'The three sites stood 173 apart and a call is heard at 165, so a patch that reached its number called to nobody; and with eight among three patches, three, three and two could sit for ever with no patch reaching four. The sites now stand within earshot of each other, and there are ten, so that one patch always reaches the number.',
  text: `
    Signals
      Here: a call heard far
    Mood
      Settled: lingers a long time, kicks in high
    see a few my kind → raise Settled         only when covered
    always → call "Here"                      only when Settled
    hear "Here" → approach (strong)           not when Settled
    see cover → approach                      not when covered
    feel covered → hold still                 not when sometimes
    always → wander`,
  plainer: { 'each stops where it finds cover, and nobody calls': `
    see cover → approach                      not when covered
    feel covered → hold still                 not when sometimes
    always → wander`, 'the first to find cover calls': `
    Signals
      Here: a call heard far
    always → call "Here"                      only when covered
    hear "Here" → approach (strong)           not when covered
    see cover → approach                      not when covered
    feel covered → hold still                 not when sometimes
    always → wander` },
  // three like patches of cover within earshot of each other in open country, and ten scattered about with big voices
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = species('Kin', text, { voice: 0.6 }), sites = [0, 1, 2].map((i) => w.region('shelter', 'cover', 150 + Math.cos(i * TAU / 3 + 0.5) * 60, 150 + Math.sin(i * TAU / 3 + 0.5) * 60, 16)), cs = []; for (let i = 0; i < 10; i++) cs.push(spawn(w, kind, {})); run(w, 1500);
    return Math.max(...sites.map((g) => cs.filter((c) => w.off(g, c)[2] < g.r).length)); } });

const EGGER = `
      see egg → approach
      touch egg → bite
      always → wander (weak)`;
// A colony of six that lay without a mate, with plenty of food, and four small animals that come in from all sides and eat every egg they find. The eggs wait for spring, so the count is eggs left.
// The bodies are given beside the text, in its first line: a soldier is jaws and muscle with no brood organ, a layer is mostly brood organ, and the plain body is a little of each. Every body spends the same on its organs
const SOLDIER = { mouth: 'jaws', muscle: 0.5, brood: 0, lungs: 0.1 }, LAYER = { brood: 0.5, fat: 0.1, muscle: 0.1, lungs: 0.1 };
const colony = (text, s) => { const w = new World(200, s, { light: 1, torus: true }), said = (/# bodies: (.*)/.exec(text) || [])[1] || '', forms = /two soldiers/.test(said) ? ['soldier', 'soldier', 'layer', 'layer', 'layer', 'layer'] : /six layers/.test(said) ? Array(6).fill('layer') : Array(6).fill(null);
  const kind = species('Hive', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' }, forms: { soldier: { sheet: SOLDIER }, layer: { sheet: LAYER } } }); w.patch('plant', 100, 100, 40, { cap: 30, rate: 0.3, wear: 0 });
  for (const form of forms) { const c = spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.9, form }); c.nextLay = Math.floor(w.rnd() * 200); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + w.rnd(); spawn(w, species('Egger', EGGER, { size: 0.75 }), { x: 100 + Math.cos(a) * 90, y: 100 + Math.sin(a) * 90 }); } run(w, 900); return eggsOf(w, 'Hive'); };
entry({ name: 'Castes', from: FROM + 'Living in groups', unit: 'eggs left on the ground after 900 beats', atLeast: 60,
  says: 'Two of the six are soldiers, with jaws and no brood organ, which go for the egg-eaters and do not lay. The other four are layers, which are mostly brood organ, lay, and take no notice',
  settled: 'reworked', why: 'A caste that is a mood on one body cannot pay: a guard that does not lay is a layer lost, and six that all guard and all lay do better. It pays through bodies built for one job (social.md, section 4), so it is written with forms: a block of instincts for each form, and a body for each given in the designer. The row should say "forms, each with its own block" in place of "Born with moods".',
  text: `
    # bodies: two soldiers and four layers
    Soldier
      see smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
    Layer
      always → lay
    All
      smell plant → approach                        only when a little hungry
      touch plant → bite
      always → wander (weak)`,
  plainer: { 'no soldiers: six layers, and nobody guards': `
    # bodies: six layers
    always → lay
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'no castes: six of one plain body, and every one guards and lays': `
    # bodies: six plain
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → lay
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'as the source writes it': `
    # bodies: six plain
    Mood
      Guard: Born with 0.34
    see smaller creature → approach (sprinting)     only when Guard
    touch smaller creature → bite (strong)          only when Guard
    always → lay                                    not when Guard
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  run: colony });

// six of one body that lay without a mate, with plenty of food, and one small animal that eats every egg it finds: the setting of the test of "Born with"
const layers = (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, { brood: 0.5 }, { breed: { way: 'alone', hatch: 'wait for a season' } }); for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); } w.patch('plant', 80, 80, 50, { cap: 30, rate: 0.3, wear: 0 });
  spawn(w, species('Egger', EGGER, { size: 0.75 }), { x: 80, y: 80 }); run(w, 900); return eggsOf(w, 'Layer'); };
entry({ name: 'Division of labour', from: FROM + 'Living in groups', unit: 'eggs on the ground after 900 beats', atLeast: 30,
  says: 'An egg-eater among them rouses them one at a time: the quickest to rouse goes for it at once while the rest go on laying, and more join only if it is still there',
  settled: 'merged', why: 'It is Castes. On one body nothing is saved by some answering while others stay: answering an alarm costs a few tens of beats and a sprint, about a fifth of an egg, so six that all rouse at one point leave as many eggs. Rousing pays; each having its own kick-in point does not show. What the row promises, some defending while others lay, pays through bodies, which is Castes. The words "each its own kick-in point" are now read, and it is tested as its text.',
  text: `
    Mood
      Roused: Born with 0, each its own kick-in point, lingers a while
    see smaller creature → raise Roused (slowly)
    see smaller creature → approach (sprinting)     only when Roused
    touch smaller creature → bite (strong)          only when Roused
    always → lay                                    not when Roused
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'all rouse at the same point': `
    Mood
      Roused: lingers a while
    see smaller creature → raise Roused (slowly)
    see smaller creature → approach (sprinting)     only when Roused
    touch smaller creature → bite (strong)          only when Roused
    always → lay                                    not when Roused
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'none rouses: all of them lay': `
    always → lay
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  run: layers });

entry({ name: 'Age roles', from: FROM + 'Living in groups', unit: 'alive after 2400 beats, of three adults and four young', atLeast: 5,
  says: 'The young keep to the home, where the food lies in a crevice only they can enter. The adults range wide, find the rich food far off, and are too big for the hunter out there',
  settled: 'fair setting', why: 'The home patch fed all seven, so keeping everyone at home did best, and the ranging adults were held against the edge of the world and starved. Now the food at home can be reached only by the young, the country has no edge, and the hunter keeps to the rich ground: staying home starves the adults and ranging loses the young. The level asked is five of seven, more than either plainer way keeps: an adult that does not come on the meadow in time still starves.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    touch plant → bite
    always → wander (weak)
    Young
      my Home place → stay near (close)
      see plant → approach                    only when hungry
    Adult
      always → wander (wide)
      see plant → approach                    only when hungry, not when near my Home place`,
  plainer: { 'all of them range wide': `
    always → wander (wide)
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`, 'all of them keep to the home': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)` },
  // a home where food comes up in a crevice too narrow for an adult, a wide rich meadow a long way off, and a hunter that keeps to the meadow and takes what is smaller than itself: the young, not the adults
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = species('Kin', text, {}, { grown: 5000 }), cs = []; w.region('shelter', 'a crevice', 100, 150, 14, { maxSize: 1 }); w.patch('plant', 100, 150, 6, { cap: 3, rate: 0.03, wear: 0 }); w.patch('plant', 300, 150, 100, { cap: 30, rate: 0.3, wear: 0 });
    for (let i = 0; i < 7; i++) cs.push(knows(spawn(w, kind, i < 3 ? { x: 82 + i * 18, y: 172, energy: 0.4 } : { x: 97 + (i - 3) * 2, y: 150, energy: 0.35, age: 900 }), 'Home', 100, 150));
    knows(spawn(w, species('Hunter', `
      Mood
        Den: Place, lingers until calmed
      see smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      my Den place → stay near (far)
      always → wander`, { size: 1.2, mouth: 'jaws' }), { x: 300, y: 150, energy: 0.9 }), 'Den', 300, 150); run(w, 2400); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Returning favours', from: FROM + 'Living in groups', unit: 'alive after 2400 beats, of four', atLeast: 3,
  says: 'A big animal cracks the nuts they cannot and feeds them from a gland. They know its kind, keep near it, and carry the nuts they find to it and to no other; fed, it goes on feeding them',
  settled: 'fair setting', why: 'The small ones could feed themselves and food was everywhere, so a gift to the wrong animal cost nothing and the count was how often they were fed. Now they live only on what the feeder gives, it lives only on what they bring, and nuts are few: a nut carried to one of the four that give nothing back is a meal lost. They start knowing who has fed them and keep near it: one not yet fed, or one that has wandered out of its sight, has nobody to go back to.',
  text: `
    Mood
      Known: Learn
    see one that fed me → approach            only when hungry, not when see food to carry
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    see one that fed me → approach (strong)   only when carrying
    touch one that fed me → give              only when carrying
    see one that fed me → stay near (mid)
    always → wander (weak)`,
  plainer: { 'takes what it is given and brings nothing back': `
    Mood
      Known: Learn
    see one that fed me → approach            only when hungry
    see one that fed me → stay near (mid)
    always → wander (weak)`, 'gives to anything bigger than itself': `
    Mood
      Known: Learn
    see one that fed me → approach            only when hungry, not when see food to carry
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    see bigger creature → approach (strong)   only when carrying
    touch bigger creature → give              only when carrying
    see one that fed me → stay near (mid)
    always → wander (weak)` },
  note: 'Learn knows kinds, not single animals: "one that fed me" is every animal of the kind that fed it. So a favour can be returned to another kind, as here, and not to one of its own kind in particular.',
  // five big animals with beaks that stay put: a feeder with a gland in the middle, which feeds whatever small animal touches it, and four takers of another kind round it that eat what they are handed and give nothing. A few hard nuts come up round them. Four small lean animals that it has fed before start beside it, hungry
  run: (text, s) => { const w = new World(200, s, { light: 1 }), big = { size: 1.4, gland: true, gut: 0.6, mouth: 'beak' }, cs = []; w.patch('nut', 100, 100, 45, { kind: 'food', more: { hard: true }, cap: 2, rate: 0.0025, wear: 0 });
    spawn(w, species('Feeder', `
      touch smaller creature → give           not when carrying
      feel carrying → bite
      always → hold still`, big), { x: 100, y: 100, energy: 0.7 }); for (let i = 0; i < 4; i++) spawn(w, species('Taker', `
      feel carrying → bite
      always → hold still`, big), { x: 100 + Math.cos(i * TAU / 4) * 30, y: 100 + Math.sin(i * TAU / 4) * 30, energy: 0.5 });
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.8; const c = spawn(w, species('Small', text, { size: 0.8, fat: 0.05, muscle: 0.4 }), { x: 100 + Math.cos(a) * 4, y: 100 + Math.sin(a) * 4, energy: 0.3 }); c.learned['one that fed me'] = new Set(['Feeder']); cs.push(c); } run(w, 2400); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Grudges', seeds: 30, from: FROM + 'Living in groups', unit: 'beats lived of 1200', atLeast: 900,
  says: 'Small animals nip at it. Bitten once, it knows their kind and goes for them wherever it sees them, and leaves the harmless spiny ones alone',
  settled: 'fair setting', why: 'The harmless spiny ones were so small that one bite killed each, so going for everything cost almost nothing. They are now as big as a plain animal, and biting one to death costs a quarter of the biter\'s life: an animal that goes for every smaller creature dies of the spikes.',
  text: `
    Mood
      Grudge: Learn
    see one that hurt me → approach (sprinting)
    touch one that hurt me → bite (strong)
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'bears no grudge': `
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'goes for every smaller creature': `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  // three small animals that come up and nip, and eight harmless ones covered in spikes, smaller than it but not small, which wound the mouth that bites them
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 60, { cap: 14, rate: 0.2, wear: 0 }); const c = spawn(w, species('Big', text, { size: 1.3, mouth: 'jaws' }), { x: 100, y: 100, energy: 0.7 });
    for (let i = 0; i < 3; i++) spawn(w, species('Nipper', `
      see species Big → approach
      touch species Big → bite                only when sometimes
      always → wander (weak)`, { size: 0.75 }), {}); for (let i = 0; i < 8; i++) spawn(w, species('Spiny', 'always → wander (weak)', { skinFront: 'spikes', skinFlanks: 'spikes', skinBack: 'spikes' }), {}); return hunted(w, [c], 1200); } });

const LURKER = `
      Mood
        Den: Place, lingers until calmed
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      my Den place → stay near (close)`;
entry({ name: 'Learning enemies from others', from: FROM + 'Living in groups', unit: 'alive after 1200 beats, of six', atLeast: 4,
  says: 'One of them is taken in sight of the rest. From then on they run from that kind on sight, and go on feeding beside the big harmless ones',
  settled: 'needs', why: 'Needs the lesson to reach those nearby: learning the kind from a kill of my kind anywhere within sight range, head down or not, or from finding the killer by the body. As the rule stands "one that hurt my kind" is learned only by an animal that has the victim in view at the very beat it is bitten, and one that is feeding sees fifteen. With hunters that lie in wait on two of the three patches, three or four were taken on each of five maps and at most one of the rest knew the kind afterwards. Tried before that with a hunter that gives chase, which is too fast for flight to save anyone, and with a slow one, where a fear long enough to get clear starved them.',
  text: `
    Mood
      Wary: Learn
    see one that hurt my kind → move away (sprinting)
    see plant → approach                      only when hungry, not when see one that hurt my kind
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'learns nothing': `
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`, 'learns only from what hurts itself': `
    Mood
      Wary: Learn
    see one that hurt me → move away (sprinting)
    see plant → approach                      only when hungry, not when see one that hurt me
    touch plant → bite
    always → wander (weak)`, 'runs from everything bigger': `
    see bigger creature → move away (sprinting)
    see plant → approach                      only when hungry, not when see bigger creature
    touch plant → bite
    always → wander (weak)` },
  // three patches of food, each with a big animal standing on it. One is harmless. The other two, as big and of another kind, lie in wait and swallow what is small and comes close. Six small ones, hungry
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = species('Small', text, { size: 0.8 }), cs = [], lurker = species('Hunter', LURKER, { size: 1.5, mouth: 'jaws' }); for (let i = 0; i < 3; i++) { const x = 150 + Math.cos(i * TAU / 3) * 70, y = 150 + Math.sin(i * TAU / 3) * 70; w.patch('plant', x, y, 12, { cap: 8, rate: 0.3, wear: 0 }); if (i) knows(spawn(w, lurker, { x, y, energy: 0.9 }), 'Den', x, y); else spawn(w, species('Grazer', 'always → hold still', { size: 1.5 }), { x, y }); }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 130 + w.rnd() * 40, y: 130 + w.rnd() * 40, energy: 0.3 })); run(w, 1200); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Removing the dead', from: FROM + 'Living in groups', unit: 'eggs left in the nest after 800 beats, of 8', atLeast: 5,
  says: 'They pick up the dead that lie in the nest, carry them out and drop them. The scavenger that comes for the dead eats at the dump and never treads on the eggs',
  settled: 'fair setting', why: 'The dead do harm in one way: their smell brings a scavenger to where they lie. In the first setting it ate the meat first and the run ended before it turned to the eggs under its feet. It now eats an egg it treads on before the meat, as an egg-eater would, and the country has no edge, where before it spent half the runs pressed against one. Left where they lie, the dead cost three or four of the eight eggs. It is a small harm, and the only one the dead do.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    touch the dead → grab                     only when near my Home place, not when carrying
    my Home place → keep apart (far)          only when carrying
    feel carrying → drop                      not when near my Home place
    my Home place → stay near (close)         not when carrying
    always → wander (weak)`,
  plainer: { 'leaves the dead where they lie': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    always → wander (weak)` },
  gap: 'There is no way to say whose the dead are: "the dead of my kind" has to be written "the dead".',
  // a nest with eight eggs and three dead of their kind in it, three workers, and a scavenger some way off that goes to meat by smell and eats any egg it treads on
  run: (text, s) => { const w = new World(240, s, { light: 1, torus: true }), kind = species('Kin', text, {}); for (let i = 0; i < 8; i++) w.item('egg', 118 + w.rnd() * 4, 118 + w.rnd() * 4, { of: 'Kin' }); for (let i = 0; i < 3; i++) w.item('the dead', 116 + w.rnd() * 8, 116 + w.rnd() * 8, { type: 'meat', of: 'Kin' });
    for (let i = 0; i < 3; i++) knows(spawn(w, kind, { x: 112 + i * 8, y: 126 }), 'Home', 120, 120); const a = w.rnd() * TAU; spawn(w, species('Scavenger', `
      touch egg → bite
      smell meat → approach
      touch meat → bite
      always → wander`, { size: 1.3 }), { x: 120 + Math.cos(a) * 60, y: 120 + Math.sin(a) * 60 }); run(w, 800); return eggsOf(w, 'Kin'); } });

// ================================================================ Colonies
entry({ name: 'One breeder', from: FROM + 'Colonies', unit: 'eggs laid in 900 beats (none, if more than a tenth of them were not the queen\'s)', atLeast: 15,
  says: 'One is born a queen. She lays and marks as she goes, and the others, who keep within her scent, do not lay',
  settled: 'merged', why: 'It is Hive with one queen (societies). On one body the helpers are five layers lost, and the row gives them nothing to do: one breeder pays only where her body is built for laying and the others feed her and the young, which is the species setting "one breeder with helpers". The scent does hold the others back as the row writes it, once something keeps them within it: here, a home they stay near. With nothing to keep them there, each strayed out of the scent and laid.',
  text: `
    Moods
      Queen: Born with 0.15
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (mid)
    always → lay                              only when Queen
    always → mark "Queen"                     only when Queen
    always → lay                              not when Queen, not when smell "Queen"
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'every one of them lays': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (mid)
    always → lay
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'as the source writes it, with nothing to keep them in her scent': `
    Mood
      Queen: Born with 0.15
    always → lay                              only when Queen
    always → mark "Queen"                     only when Queen
    always → lay                              not when Queen, not when smell "Queen"
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  // a colony of six that lay without a mate, one of them the queen, with plenty of food and scent glands. The eggs wait for spring
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Hive', text, { brood: 0.5, scent: true }, { breed: { way: 'alone', hatch: 'wait for a season' } }), cs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.9 }); c.nextLay = 10 + Math.floor(w.rnd() * 200); knows(c, 'Home', 100, 100); if ('Queen' in c.moods) { c.fixed.Queen = i === 0; c.moods.Queen = i === 0 ? 1 : 0; c.on.Queen = i === 0; } cs.push(c); }
    w.patch('plant', 100, 100, 40, { cap: 30, rate: 0.3, wear: 0 }); run(w, 900); const all = cs.reduce((n, c) => n + c.laid, 0); return 'Queen' in cs[0].moods && all - cs[0].laid > all / 10 ? 0 : all; } });

entry({ name: 'Nurses and foragers', from: FROM + 'Colonies', unit: 'young hatched in 1200 beats and alive at the end', atLeast: 6,
  says: 'The young stay at the nest and tend the eggs, which hatch the sooner for it. The adults go out to feed, past the hunter that takes small things, and come home to lay',
  settled: 'fair setting', why: 'Nothing was out to take the young, so young that wandered off and fed themselves did as well as young that stayed. A hunter of small things now waits by the feeding ground, as in the setting where one breeder with helpers pays. Staying home keeps the young alive, and tending is set against staying home and doing nothing. The egg-eater is left out: where it camped at the nest no egg hatched whatever the young did, and where it stayed away the brood boomed, from 6 young to 67 from one map to the next, which hid everything else.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)         only when young
    see an egg to carry → approach            only when young
    touch an egg to carry → tend              only when young
    see plant → approach                      only when adult, only when a little hungry
    touch plant → bite
    my Home place → approach                  only when adult, not when a little hungry
    touch my Home place → lay                 only when adult
    always → wander (weak)`,
  plainer: { 'nobody tends: the young wander and feed': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see plant → approach                      only when a little hungry
    touch plant → bite
    my Home place → approach                  only when adult, not when a little hungry
    touch my Home place → lay                 only when adult
    always → wander (weak)`, 'the young keep to the nest and do not tend': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)         only when young
    see plant → approach                      only when adult, only when a little hungry
    touch plant → bite
    my Home place → approach                  only when adult, not when a little hungry
    touch my Home place → lay                 only when adult
    always → wander (weak)` },
  // a nest, food a little way off with a hunter denned just beyond it that takes their young and nothing else, three adults and three newly hatched young
  run: (text, s) => { const w = new World(260, s, { light: 1 }), kind = species('Hive', text, { brood: 0.5 }, { breed: { way: 'alone', eggs: 'a few large' }, grown: 400 }); w.patch('plant', 180, 130, 12, { cap: 12, rate: 0.5, wear: 0 });
    for (let i = 0; i < 3; i++) knows(spawn(w, kind, { x: 126 + i * 4, y: 134, energy: 0.9 }), 'Home', 130, 130); for (let i = 0; i < 3; i++) spawn(w, kind, { x: 130, y: 130, age: 0, energy: 0.5 });
    knows(spawn(w, species('Hunter', `
      Mood
        Den: Place, lingers until calmed
      see smaller creature species Hive → approach (sprinting)
      touch smaller creature species Hive → bite (strong)
      my Den place → stay near (close)
      always → wander (weak)`, { size: 1.2, mouth: 'jaws', muscle: 0.4 }), { x: 202, y: 130, energy: 0.9 }), 'Den', 202, 130); run(w, 1200); return w.creatures.filter((c) => c.kind === 'Hive' && c.born > 0).length; } });

entry({ name: 'Recruiting to food', from: FROM + 'Colonies', unit: 'pieces in the larder after 1500 beats, of 30', atLeast: 6,
  says: 'One finds a pile of food and carries a piece home, marking as it goes. The others pick up the trail at the nest and follow it out, away from home, to the pile',
  settled: 'reworked', why: 'A trail has no arrow: "go along" takes it the way the animal already faces, so at the nest end as many set off away from the food as toward it. The row needs one more line, which is why it needs Place: on the trail and with nothing to carry, go away from home. The level asked is three times what comes home with no trail; the twelve first guessed is more than six animals can carry 150 in the time.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    my Home place → approach (strong)         only when carrying
    always → mark "Trail"                     only when carrying
    touch my Home place → drop                only when carrying
    smell "Trail" → go along                  not when carrying
    my Home place → move away                 only when smell "Trail", not when carrying
    my Home place → stay near (close)         not when carrying, not when smell "Trail"
    always → wander (weak)`,
  plainer: { 'no trail': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    my Home place → approach (strong)         only when carrying
    touch my Home place → drop                only when carrying
    always → wander (weak)`, 'as the source writes it': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    my Home place → approach (strong)         only when carrying
    always → mark "Trail"                     only when carrying
    touch my Home place → drop                only when carrying
    smell "Trail" → go along                  not when carrying
    always → wander (weak)` },
  // a nest with a larder, and one pile of food 150 away. Five are at the nest and one is at the pile. None has a memory for where food was
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Ant', text, {}); w.region('made', 'a larder', 80, 200, 7); for (let i = 0; i < 30; i++) w.item('plant', 224 + w.rnd() * 12, 194 + w.rnd() * 12, { left: 0.5 });
    for (let i = 0; i < 6; i++) knows(spawn(w, kind, i ? { x: 76 + i * 2, y: 196 + w.rnd() * 8 } : { x: 226, y: 200, heading: 0 }), 'Home', 80, 200); run(w, 1500); return w.items.filter((it) => it.kept).length; } });

entry({ name: 'Building a mound', from: FROM + 'Colonies', unit: 'pieces in the biggest heap after 1500 beats, of 21', atLeast: 6,
  says: 'Each carries what it finds until it smells the building scent, goes to it, sets its load down against a piece that lies there and adds to the scent. Nothing is taken from where the scent is',
  settled: 'reworked', why: 'As the row writes it the load is dropped wherever the scent is first smelled, the scent spreads with every drop, and a piece set down is picked up by the next to pass. Three things are added: go to the scent, set the load down only against a piece that already lies there, and take nothing from where the scent is. The row has no first piece, so the setting gives one: a marked piece where the mound is begun. The level asked is three times the biggest heap that forms by chance; the eight first guessed was not reached.',
  text: `
    Signals
      Build: a mark that lasts
    see building material → approach          not when carrying, not when smell "Build"
    touch building material → grab            not when carrying, not when smell "Build"
    smell "Build" → approach                  only when carrying
    touch building material → drop            only when carrying, only when smell "Build"
    touch building material → mark "Build"    only when carrying, only when smell "Build"
    always → wander (wide)`,
  plainer: { 'sets its load down anywhere': `
    see building material → approach          not when carrying
    touch building material → grab            not when carrying
    sometimes → drop                          only when carrying
    always → wander (wide)`, 'as the source writes it': `
    Signals
      Build: a mark that lasts
    see building material → approach          not when carrying
    touch building material → grab            not when carrying
    smell "Build" → drop                      only when carrying
    smell "Build" → mark "Build"              only when carrying
    always → wander (wide)` },
  // twenty pieces of material scattered over open ground, one more in the middle with the building scent on it, and five builders with scent glands
  run: (text, s) => { const w = new World(240, s, { light: 1, torus: true }), kind = species('Builder', text, { scent: true }), ms = [w.item('material', 120, 120)]; for (let i = 0; i < 3; i++) w.mark({ x: 119 + i, y: 120, id: -1, kind: 'Builder', home: null }, 'Build', 9000, 60);
    for (let i = 0; i < 20; i++) ms.push(w.item('material', w.rnd() * 240, w.rnd() * 240)); for (let i = 0; i < 5; i++) spawn(w, kind, {}); run(w, 1500); return Math.max(...ms.map((a) => ms.filter((b) => !b.held && w.off(a, b)[2] < 12).length)); } });

entry({ name: 'Living chains', from: FROM + 'Colonies', unit: 'of six, how many have fed on the far side after 800 beats', atLeast: 4,
  says: 'At the edge of fast water one takes hold, the next takes hold of it, and so on until the chain reaches across and the rest cross over it',
  settled: 'cut', why: 'A chain has nothing to do. A body cannot be walked over, so a chain bridges nothing; one that clings to another sits on it and is carried, and cannot steer. All six reach the food with the chain lines or without. It would need bodies that can be walked over, which nothing else in the design asks for.',
  text: `
    smell plant → approach
    touch plant → bite
    feel in water → cling                     only when near the water's edge
    touch my kind clinging → cling            only when near the water's edge
    always → wander (weak)`,
  plainer: { 'no chain: each goes in alone': `
    smell plant → approach
    touch plant → bite
    always → wander (weak)` },
  // fast water between them and food they can smell. They have suckers, and legs that swim badly
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = species('Ant', text, { grip: 'suckers' }), cs = []; w.region('water', 'running water', 150, 150, 14, { flow: [0, 1.2] }); w.patch('plant', 174, 150, 6, { cap: 8, rate: 0.3, wear: 0 }); for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 126 + (i % 2) * 4, y: 142 + Math.floor(i / 2) * 8, energy: 0.4, heading: 0 })); run(w, 800); return cs.filter((c) => c.meals > 0).length; } });

entry({ name: 'Founding a new nest', from: FROM + 'Colonies', unit: 'new homes at the end: a queen that has founded one, with three or more workers that have joined it beside her', atLeast: 1,
  says: 'When the nest is crowded the queens walk out, calling, each away from the other\'s call. Workers follow the nearer one. Where she stops she digs and lays, they tend her eggs, and it is their home',
  settled: 'reworked', why: 'As the row writes it nothing ends the march: the queen is crowded by her own followers and never stops, and nothing makes the place a nest. She now goes a set way from the old home, keeps away from another queen\'s call so that the workers divide between them, digs and lays, which founds a home, and the workers that tend her eggs take that home.',
  text: `
    Signals
      Follow: a call heard far
    Moods
      Queen: Born with 0.1
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    always → call "Follow"                    only when Queen, only when crowded
    hear "Follow" → move away                 only when Queen
    my Home place → keep apart (far)          only when Queen, only when crowded
    feel covered → lay                        only when Queen
    feel covered → hold still (strong)        only when Queen
    always → dig                              only when Queen, not when near my Home place
    hear "Follow" → approach                  not when Queen
    touch an egg to carry → tend              not when Queen
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'the queen leaves and does not call': `
    Moods
      Queen: Born with 0.1
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → keep apart (far)          only when Queen, only when crowded
    feel covered → lay                        only when Queen
    feel covered → hold still (strong)        only when Queen
    always → dig                              only when Queen, not when near my Home place
    touch an egg to carry → tend              not when Queen
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`, 'as the source writes it': `
    Signals
      Follow: a call heard near
    Mood
      Queen: Born with 0.1
    always → wander (wide)                    only when Queen, only when crowded
    always → call "Follow"                    only when Queen, only when crowded
    hear "Follow" → approach                  not when Queen
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)` },
  // two queens and ten workers of one home and one family, crowded together at the old nest, with food there and food far off. They lay without a mate, and the eggs wait for spring
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = species('Hive', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' } }), cs = []; w.patch('plant', 100, 200, 20, { cap: 8, rate: 0.2, wear: 0 }); w.patch('plant', 300, 200, 20, { cap: 8, rate: 0.2, wear: 0 });
    for (let i = 0; i < 12; i++) { const c = knows(spawn(w, kind, { x: 92 + w.rnd() * 16, y: 192 + w.rnd() * 16, energy: 0.6, home: 1, family: 1 }), 'Home', 100, 200); if ('Queen' in c.moods) { c.fixed.Queen = i < 2; c.moods.Queen = i < 2 ? 1 : 0; c.on.Queen = i < 2; } cs.push(c); } run(w, 1000);
    return cs.filter((q) => q.alive && q.on.Queen && q.home !== 1 && cs.filter((c) => c.alive && !c.on.Queen && c.home === q.home && w.off(q, c)[2] < 40).length >= 3).length; } });

entry({ name: 'Raiding a rival nest', from: FROM + 'Colonies', unit: 'eggs taken from the other kind\'s nest in 1500 beats, of 10', atLeast: 2,
  says: 'They follow another kind\'s nest scent to its eggs, pick them up, carry them home and eat them there',
  settled: 'fair setting', why: 'Two of the three raiders spent the run pressed against the edge of the world: a wanderer that meets the edge stays there. In country with no edge the row does what it says, slowly: a raider has no memory of the nest, so each trip is a fresh search for its scent. The level asked is two of ten, more than are found by eye alone; the five first guessed was never run. It is written as the atlas writes it, now that smell a stranger\'s "Nest" is read.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    smell a stranger's "Nest" → approach      not when carrying
    see egg → approach                        not when carrying, not when near my Home place
    touch egg → grab                          not when carrying, not when near my Home place
    my Home place → approach (strong)         only when carrying
    touch my Home place → drop                only when carrying
    touch egg → bite                          only when near my Home place
    always → wander`,
  plainer: { 'finds nests by eye alone': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see egg → approach                        not when carrying, not when near my Home place
    touch egg → grab                          not when carrying, not when near my Home place
    my Home place → approach (strong)         only when carrying
    touch my Home place → drop                only when carrying
    touch egg → bite                          only when near my Home place
    always → wander` },
  note: 'An egg set down at home, in a larder or not, is still an egg to fetch: nothing tells a stolen egg that is already home from one still to be taken. So they eat what they bring, which the atlas does not say; otherwise they stand over the first egg for ever. A raider has no memory of where the nest was: each trip is a fresh search for the scent.',
  // a nest of another kind 120 from home, with ten eggs, and its scent laid over the ground round it. Three raiders set out from home
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = species('Raider', text, {}), nest = { x: 200, y: 200 + (s % 5) * 20 - 40 }, layer = { id: -1, kind: 'Layer', home: null }; for (let i = 0; i < 10; i++) w.item('egg', nest.x + w.rnd() * 6 - 3, nest.y + w.rnd() * 6 - 3, { of: 'Layer', rival: true });
    for (let i = 0; i < 12; i++) { const a = w.rnd() * TAU, r = w.rnd() * 35; w.mark(Object.assign({ x: nest.x + Math.cos(a) * r, y: nest.y + Math.sin(a) * r }, layer), 'Nest', 9000, 60); } for (let i = 0; i < 3; i++) knows(spawn(w, kind, { x: 76 + i * 4, y: 200 }), 'Home', 80, 200); run(w, 1500);
    return 10 - w.items.filter((it) => it.rival && !it.held && w.off(nest, it)[2] < 12).length; } });

// ================================================================ Talking
entry({ name: 'Keeping in touch', from: FROM + 'Talking', unit: 'young and eggs after 1200 beats', atLeast: 10,
  says: 'On a night that does not end each calls now and then, and one that can see none of its kind goes toward a call. So they find each other, and breed',
  text: `
    sometimes → call "Here"
    hear "Here" → approach                only when see no my kind
    see my kind → approach                only when fertile
    touch my kind → mate                  only when fertile
    feel gravid → lay
    smell plant → approach                only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no calls': `
    see my kind → approach                only when fertile
    touch my kind → mate                  only when fertile
    feel gravid → lay
    smell plant → approach                only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  // four of a kind, two of each sex, scattered over wide country in the dark, with food everywhere. They have ears and a big voice
  run: (text, s) => { const w = new World(260, s, { light: 0.15, torus: true }), kind = species('Caller', text, { voice: 0.6 }, { grown: 150 }); for (let i = 0; i < 4; i++) spawn(w, kind, { energy: 0.9, sex: i % 2 ? 'male' : 'female' }); w.patch('plant', 130, 130, 125, { cap: 40, rate: 0.2 }); run(w, 1200); return w.creatures.length + eggsOf(w, 'Caller') - 4; } });

entry({ name: 'Food calls', from: FROM + 'Talking', unit: 'bites eaten in 600 beats by the five that were far off', atLeast: 25,
  says: 'One comes on food, eats and calls. The hungry ones that hear it come, eat, and call in their turn',
  text: `
    Signals
      Food: a call heard far
    just ate → call "Food"
    hear "Food" → approach (strong)       only when hungry
    see plant → approach                  only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no call': `
    see plant → approach                  only when hungry
    touch plant → bite
    always → wander (weak)` },
  // one rich patch in wide country. One of the six is beside it; the other five are a long way off, hungry, with no nose to find it. They have a big voice
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Kin', text, { nose: false, voice: 0.6 }), cs = []; w.patch('plant', 200, 200, 10, { cap: 12, rate: 0.5, wear: 0 }); spawn(w, kind, { x: 212, y: 200, energy: 0.3, heading: Math.PI });
    for (let i = 0; i < 5; i++) { const a = w.rnd() * TAU, r = 90 + w.rnd() * 60; cs.push(spawn(w, kind, { x: 200 + Math.cos(a) * r, y: 200 + Math.sin(a) * r, energy: 0.3 })); } run(w, 600); return cs.reduce((a, c) => a + c.meals, 0); } });

entry({ name: 'A false alarm', from: FROM + 'Talking', unit: 'bites it gets of a carcass of twenty-four', atLeast: 13,
  says: 'It is at a carcass. Others come up to share it; it gives the cry that means danger, they bolt, and it eats on alone',
  text: `
    see meat → approach
    touch meat → bite
    see creature coming at me → call "Danger" (strong)     only when near meat
    always → wander (weak)`,
  plainer: { 'no call': `
    see meat → approach
    touch meat → bite
    always → wander (weak)` },
  // one carcass, and three of another kind, about its size, that run from the cry "Danger" as they would from their own
  run: (text, s) => { const w = new World(240, s, { light: 1 }); w.item('meat', 120, 120, { left: 8 }); const c = spawn(w, species('Liar', text, {}), { x: 130, y: 120, energy: 0.3 });
    const rival = species('Rival', `
      Mood
        Scared: lingers a while
      hear "Danger" → raise Scared (quickly)
      hear "Danger" → move away (sprinting)
      see meat → approach                 not when Scared
      touch meat → bite
      always → wander (weak)`, {}); for (let i = 0; i < 3; i++) { const a = w.rnd() * TAU; spawn(w, rival, { x: 120 + Math.cos(a) * 35, y: 120 + Math.sin(a) * 35, energy: 0.3 }); } run(w, 500); return c.meals; } });

entry({ name: 'No-entry marks', from: FROM + 'Talking', unit: 'bites eaten by all four in 1200 beats', atLeast: 21,
  says: 'One goes after food it can smell, down a crevice too narrow for it, sticks fast and marks the place. The others smell the mark, turn away, and feed elsewhere',
  text: `
    smell plant → approach                only when hungry
    touch plant → bite
    feel stuck → mark "Keep out"
    smell "Keep out" → move away (strong)
    always → wander (weak)`,
  plainer: { 'no marks': `
    smell plant → approach                only when hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The level asked is half of the 43 bites the same four eat when there is nothing in the crevice. The body has scent glands: a plain mark reaches 40 and food is smelled from 45, so with a plain body the others dither at the edge of the scent.',
  // food lies in a crevice too narrow to enter, where it can be smelled and not reached. There is food in the open farther off
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = species('Kin', text, { scent: true }), cs = []; w.region('shelter', 'a crevice', 150, 150, 12, { maxSize: 0.5 }); for (let i = 0; i < 8; i++) w.item('plant', 147 + w.rnd() * 6, 147 + w.rnd() * 6);
    w.patch('plant', 150, 60, 14, { cap: 10, rate: 0.3, wear: 0 }); w.patch('plant', 150, 240, 14, { cap: 10, rate: 0.3, wear: 0 }); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; cs.push(spawn(w, kind, { x: 150 + Math.cos(a) * 30, y: 150 + Math.sin(a) * 30, energy: 0.3 })); } run(w, 1200); return cs.reduce((a, c) => a + c.meals, 0); } });

entry({ name: 'Pointing the way', from: FROM + 'Talking', unit: 'of the four that had never been there, how many have fed after 900 beats', atLeast: 2,
  says: 'One that has fed comes home, turns toward where the food is and dances. The others set off the way it points, and find the food',
  note: 'This is the pointing left open in mechanics.md, section 2d. What holds the heading is a mood, Sent, raised by seeing the dance: while it lasts the follower wanders (wide), which carries on the way it is already going. The food is 110 from home, about two and a half times as far as they see. Farther was not tried.',
  text: `
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
      Dancing: lingers briefly
      Sent: lingers a long time
    just hatched → raise Home (quickly)
    see plant → approach                              only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when hungry, only when Feast
    my Home place → approach                          only when Feast, not when hungry
    near my Home place → raise Dancing (quickly)      only when Feast, not when hungry
    my Feast place → face                             only when Dancing
    my Feast place → show "dance"                     only when Dancing
    see my kind showing "dance" → go the same way (strong)
    see my kind showing "dance" → raise Sent (quickly)
    always → wander (wide)                            only when Sent
    my Home place → stay near (mid)                   not when Feast, not when Sent
    always → wander (weak)`,
  plainer: { 'a dance that does not point': `
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
      Dancing: lingers briefly
      Sent: lingers a long time
    just hatched → raise Home (quickly)
    see plant → approach                              only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when hungry, only when Feast
    my Home place → approach                          only when Feast, not when hungry
    near my Home place → raise Dancing (quickly)      only when Feast, not when hungry
    always → hold still                               only when Dancing
    always → show "dance"                             only when Dancing
    see my kind showing "dance" → go the same way (strong)
    see my kind showing "dance" → raise Sent (quickly)
    always → wander (wide)                            only when Sent
    my Home place → stay near (mid)                   not when Feast, not when Sent
    always → wander (weak)`, 'no dance': `
    Moods
      Home: Place, lingers until calmed
      Feast: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see plant → approach                              only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                         only when hungry, only when Feast
    my Home place → approach                          only when Feast, not when hungry
    my Home place → stay near (mid)                   not when Feast
    always → wander (weak)` },
  // a home, and one patch of food 110 away, out of sight. One of the five has fed there and is at home, full. The other four are at home and hungry
  run: (text, s) => { const w = new World(500, s, { light: 1 }), a = (s % 8) / 8 * TAU, fx = 250 + Math.cos(a) * 110, fy = 250 + Math.sin(a) * 110, kind = species('Kin', text, { nose: false }); w.patch('plant', fx, fy, 10, { cap: 12, rate: 0.5, wear: 0 });
    knows(knows(spawn(w, kind, { x: 250, y: 250, energy: 0.9 }), 'Home', 250, 250), 'Feast', fx, fy); const cs = [0, 1, 2, 3].map((i) => knows(spawn(w, kind, { x: 244 + (i % 2) * 12, y: 244 + Math.floor(i / 2) * 12, energy: 0.3 }), 'Home', 250, 250)); run(w, 900); return cs.filter((c) => c.meals > 0).length; } });

entry({ name: 'Passing a message on', from: FROM + 'Talking', unit: 'alive after 900 beats, of 6', atLeast: 3, seeds: 20,
  says: 'One sees the hunter and cries out. Each that hears the cry repeats it, so it runs down the whole line, and those farther along are underground before the hunter is among them',
  settled: 'fair setting', why: 'The setting is unchanged and the behaviour is there: more than twice as many live as when the cry is not passed on. Only the level asked is lowered, from the four of six guessed before it was run to three. The two nearest the hunter are caught whatever they hear, since home is far and the hunter is a quarter faster.',
  text: `
    Moods
      Home: Place, lingers until calmed
      Scared: lingers a long time
      Spent: lingers a while
    just hatched → raise Home (quickly)
    see bigger creature → call "Danger" (strong)
    see bigger creature → raise Scared (quickly)
    hear "Danger" → raise Scared (quickly)
    hear "Danger" → call "Danger"               not when Spent
    hear "Danger" → raise Spent
    my Home place → approach (sprinting)        only when Scared
    smell plant → approach                      not when Scared
    touch plant → bite                          not when Scared
    always → wander (weak)                      not when Scared`,
  plainer: { 'a cry that is not passed on': `
    Moods
      Home: Place, lingers until calmed
      Scared: lingers a long time
    just hatched → raise Home (quickly)
    see bigger creature → call "Danger" (strong)
    see bigger creature → raise Scared (quickly)
    hear "Danger" → raise Scared (quickly)
    my Home place → approach (sprinting)        only when Scared
    smell plant → approach                      not when Scared
    touch plant → bite                          not when Scared
    always → wander (weak)                      not when Scared`, 'no cry': `
    Moods
      Home: Place, lingers until calmed
      Scared: lingers a long time
    just hatched → raise Home (quickly)
    see bigger creature → raise Scared (quickly)
    my Home place → approach (sprinting)        only when Scared
    smell plant → approach                      not when Scared
    touch plant → bite                          not when Scared
    always → wander (weak)                      not when Scared` },
  // one burrow, which the hunter is too big to enter, and a meadow a long way from it. Six feed there in a line, fifty apart; a plain cry carries sixty. The hunter comes in from the far end
  run: (text, s) => { const w = new World(700, s, { light: 1 }), kind = species('Prey', text, { size: 0.85 }), cs = []; w.region('shelter', 'a burrow', 80, 250, 18, { maxSize: 1.2 }); for (let i = 0; i < 6; i++) { const x = 250 + i * 50; w.patch('plant', x, 250, 7, { cap: 5, rate: 0.2, wear: 0 }); cs.push(knows(spawn(w, kind, { x, y: 247 + w.rnd() * 6, energy: 0.6 }), 'Home', 80, 250)); }
    spawn(w, species('Hunter', `
      see smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      always → wander (wide)`, { size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 }), { x: 620, y: 250, heading: Math.PI, energy: 0.9 }); run(w, 900); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Overmarking', seeds: 30, why: 'It does what it says, and gains nothing clear over simply following the trail: 39.7 bites against 34.5 on thirty maps.', settled: 'cut', from: FROM + 'Talking', unit: 'bites eaten at the end of the trail by the two of its kind that come later', atLeast: 20,
  says: 'It comes on another kind\'s trail to food, follows it, rubs it out as it goes and leaves its own. Its kin follow its marks to the food; the others find their trail gone',
  note: 'As first run it failed for a fault in the rig: wiping removed the wiper\'s own marks, so it left none. Wiping now leaves its own marks, and it passes as first written.',
  text: `
    smell a stranger's mark → go along
    smell a stranger's mark → wipe
    smell a stranger's mark → mark "Ours"
    smell "Ours" → go along
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'follows the trail and leaves it as it is': `
    smell a stranger's mark → go along
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)`, 'rubs the trail out and leaves none of its own': `
    smell a stranger's mark → go along
    smell a stranger's mark → wipe
    smell plant → approach (strong)
    touch plant → bite
    always → wander (weak)` },
  // another kind's trail of marks leads to a small patch of food far off. One comes to the start of it; two more of its kind and two of the others come to the start later
  run: (text, s) => { const w = new World(400, s, { light: 1 }), layer = spawn(w, species('Rival', 'always → hold still'), { x: 60, y: 200 }); for (let x = 60; x <= 320; x += 7) { layer.x = x; w.mark(layer, 'trail', 5000, 40); } w.creatures = w.creatures.filter((c) => c !== layer); w.patch('plant', 340, 200, 9, { cap: 6, rate: 0.06, wear: 0 });
    const kind = species('Kin', text, {}), rival = species('Rival', `
      smell "trail" → go along
      smell plant → approach (strong)
      touch plant → bite
      always → wander (weak)`, {}), cs = [spawn(w, kind, { x: 60, y: 200, heading: 0, energy: 0.5 })]; run(w, 500); for (let i = 0; i < 2; i++) { cs.push(spawn(w, kind, { x: 60, y: 194 + i * 12, heading: 0, energy: 0.5 })); spawn(w, rival, { x: 54, y: 194 + i * 12, heading: 0, energy: 0.5 }); } run(w, 800); return cs[1].meals + cs[2].meals; } });
};
