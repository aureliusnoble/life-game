// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Living in groups", "Colonies" and "Talking".
// See ../library.js for the form of an entry. Flocking is skipped: it is one of the tested recipes (./recipes.js).
// Each row of the atlas is one line of a sketch. Here it is written out as a whole animal: the sketch, and the plain feeding and wandering it needs to live.
module.exports = ({ entry, species, World, spawn, step, run, hunted, mean, TAU, MIND }) => {
const FROM = 'neural-blocks.md, section 12, ';
// an adult that hatched at (x, y): it already has the place its mood remembers
const knows = (c, mood, x, y) => { if (mood in c.moods) { c.places[mood] = { x, y }; c.moods[mood] = 1; c.on[mood] = true; } return c; };
const eggsOf = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;

// ================================================================ Living in groups
entry({ name: 'Spacing out', from: FROM + 'Living in groups', unit: 'bites eaten by all six in 1500 beats', atLeast: 36,
  says: 'Each marks where it goes and turns away from the marks of the others, so they spread over the ground and each feeds where no other has been',
  text: `
    always → mark
    smell another home's mark → move away
    see plant → approach                  only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'marks, and takes no notice of them': `
    always → mark
    see plant → approach                  only when hungry
    touch plant → bite
    always → wander (weak)`, 'the atlas\'s own words, "a stranger\'s mark"': `
    always → mark
    smell a stranger's mark → move away
    see plant → approach                  only when hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The atlas writes "smell a stranger\'s mark". In the rig a stranger\'s mark is one left by another kind, so among its own kind that line never fires: it is kept here as a plainer version, and does the same as taking no notice. It is written with "another home\'s mark", each animal having a home of its own. The vocabulary has no word for a mark of my own kind that is not mine. They do keep farther apart (99 from the nearest of their kind against 85, over the last 500 beats) but eat no more for it, with or without "only when hungry": wanderers drawn to food they can see spread over it anyway. The level asked is a fifth more than the 30 bites they eat without.',
  // six loners, each with a home of its own, start together in the middle of a field where food is thin and comes up everywhere
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = species('Loner', text, {}), cs = []; w.patch('plant', 150, 150, 140, { cap: 24, rate: 0.03 }); for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 140 + w.rnd() * 20, y: 140 + w.rnd() * 20, energy: 0.3, home: i + 1 })); run(w, 1500); return cs.reduce((n, c) => n + c.meals, 0); } });

entry({ name: 'Neighbours and strangers', from: FROM + 'Living in groups', unit: 'bites it eats at home in 1000 beats', atLeast: 20,
  says: 'It lets those it knows come and go, and drives off any stranger of its kind that it finds at its home, so the food there stays its own',
  text: `
    Moods
      Home: Place, lingers until calmed
      Known: Learn
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see a familiar one → wander (weak)
    see stranger → approach (strong)          only when near my Home place
    touch stranger → bite (strong)            only when near my Home place
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no defence of its home': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The rig has no rule for "a familiar one". Learn fills in kinds of animal (one that hurt me, one that fed me), never single animals of my own kind, and nothing makes one familiar. Who is a stranger is fixed at hatching: neither family nor of my home. So the line for the familiar one is dead, and a neighbour from the next home is bitten like any stranger, however often they have met. The count shows only the half the rig can do, driving strangers off the food at home, and that did not pay here: it ate 46.9 bites against 48.8 with no defence, since it stops feeding to fight.',
  // one at its home, where a little food keeps coming up, and two strangers of its kind, from another home and family, that come to eat there
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Kin', text, {}); w.patch('plant', 120, 120, 9, { cap: 4, rate: 0.04, wear: 0 }); const c = knows(spawn(w, kind, { x: 120, y: 120, energy: 0.3, home: 1, family: 1 }), 'Home', 120, 120);
    for (let i = 0; i < 2; i++) knows(spawn(w, kind, { x: 120 + (i ? 35 : -35), y: 110 + w.rnd() * 20, energy: 0.3, home: 2, family: 2 }), 'Home', 20, 20 + i * 200); run(w, 1000); return c.meals; } });

entry({ name: 'Rank', from: FROM + 'Living in groups', unit: 'bites that land on one of their own kind in 1500 beats', less: true, atMost: 4.5,
  says: 'At a small pile of food they squabble. The smaller ones stand off from the bigger and wait their turn, except one that has just won a bite, which walks in',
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
  note: 'The level asked is half of the 9 bites that land when nobody gives way. Giving way to the bigger does that by itself; the mood adds nothing that shows. In the rig size decides nothing in a fight between two of a kind: a half-grown one bites as hard and has as many hit points as an adult, so having won says nothing about winning again. All six live in every version; what changes is how often they bite each other.',
  // three adults and three half-grown, all hungry, round one small pile where food comes up a little at a time
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Kin', text, {}, { grown: 4000 }), cs = []; w.patch('plant', 100, 100, 5, { cap: 2, rate: 0.05, wear: 0 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cs.push(spawn(w, kind, Object.assign({ x: 100 + Math.cos(a) * 25, y: 100 + Math.sin(a) * 25, energy: 0.3 }, i % 2 ? { age: 1600 } : {}))); }
    let n = 0; for (let t = 0; t < 1500; t++) { const b = cs.reduce((k, c) => k + (c.bites || 0), 0); step(w); n += cs.reduce((k, c) => k + (c.bites || 0), 0) - b; } return n; } });

entry({ name: 'Following a leader', from: FROM + 'Living in groups', unit: 'of the five young, how many have fed after 900 beats', atLeast: 3,
  says: 'The young fix on the biggest of their kind and go where it goes. It remembers food a long way off and walks there, and they arrive with it',
  note: 'The young do fix on the adult and set off after it, and fewer than a third arrive. A young one moves at four fifths of an adult\'s speed and "stay near" is a walk, so over 250 they drop out of its sight and are lost; following whichever is nearest does about as well. As the atlas writes it the adult fixes on a leader too, the biggest it can see being one of the young; writing "biggest bigger than me" changed nothing (1.2 of 5).',
  text: `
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
    see my kind → stay near (close)
    see my kind → go the same way
    see plant → approach                      only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                 only when hungry, only when Feast
    always → wander (weak)` },
  // one adult that has fed at a patch 250 away, and five half-grown young beside it that have never been there. All are hungry, and none has a nose
  run: (text, s) => { const w = new World(500, s, { light: 1 }), kind = species('Herd', text, { nose: false }, { grown: 3000 }); w.patch('plant', 380, 250, 12, { cap: 12, rate: 0.5, wear: 0 }); knows(spawn(w, kind, { x: 130, y: 250, energy: 0.4 }), 'Feast', 380, 250);
    const ys = [0, 1, 2, 3, 4].map((i) => spawn(w, kind, { x: 118 + (i % 3) * 6, y: 240 + Math.floor(i / 3) * 16, energy: 0.4, age: 1200 })); run(w, 900); return ys.filter((c) => c.meals > 0).length; } });

entry({ name: 'Deciding together', from: FROM + 'Living in groups', unit: 'the most under any one patch of cover after 1500 beats, of 8', atLeast: 6,
  says: 'Each looks into cover as it finds it. Where one finds a few of its kind already there it settles and calls, and the rest come to that patch and no other',
  note: 'They do gather more than when nobody calls (5.1 against 2.9), but the group splits about as often as when the first to find cover calls at once (4.7), and seldom is it all eight. With three like patches there is nothing for a quorum to choose between. One line was added to every version, "see cover → approach", or no candidate site is ever looked into.',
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
  // three like patches of cover round the middle of open country, and eight scattered about with big voices
  run: (text, s) => { const w = new World(360, s, { light: 1 }), kind = species('Kin', text, { voice: 0.6 }), sites = [0, 1, 2].map((i) => w.region('shelter', 'cover', 180 + Math.cos(i * TAU / 3 + 0.5) * 100, 180 + Math.sin(i * TAU / 3 + 0.5) * 100, 16)), cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, {})); run(w, 1500);
    return Math.max(...sites.map((g) => cs.filter((c) => w.off(g, c)[2] < g.r).length)); } });

const EGGER = `
      see egg → approach
      touch egg → bite
      always → wander (weak)`;
// six that lay without a mate, with plenty of food, and a small animal that eats every egg it finds: the setting of the test of "Born with". The eggs wait for spring, so the count is eggs
const layers = (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, { brood: 0.5 }, { breed: { way: 'alone', hatch: 'wait for a season' } }); for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); } w.patch('plant', 80, 80, 50, { cap: 30, rate: 0.3, wear: 0 });
  spawn(w, species('Egger', EGGER, { size: 0.75 }), { x: 80, y: 80 }); run(w, 900); return eggsOf(w, 'Layer'); };
entry({ name: 'Castes', from: FROM + 'Living in groups', unit: 'eggs on the ground after 900 beats', atLeast: 30,
  says: 'About a third are born guards, which go for the egg-eater and do not lay. The rest lay and take no notice of it',
  text: `
    Mood
      Guard: Born with 0.34
    see smaller creature → approach (sprinting)     only when Guard
    touch smaller creature → bite (strong)          only when Guard
    always → lay                                    not when Guard
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'no guards: all of them lay': `
    always → lay
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'no castes: every one guards and lays': `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → lay
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'A caste here is a mood and nothing else: guards and layers have one body. A guard that does not lay is a layer lost, and six that all guard and all lay do better. The design says as much (social.md, section 4): castes pay through bodies built for one job, which needs forms.',
  run: layers });

const ROUSED = `
    Mood
      Roused: Born with 0, lingers a while
    see smaller creature → raise Roused (slowly)
    see smaller creature → approach (sprinting)     only when Roused
    touch smaller creature → bite (strong)          only when Roused
    always → lay                                    not when Roused
    smell plant → approach                          only when a little hungry
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Division of labour', from: FROM + 'Living in groups', unit: 'eggs on the ground after 900 beats', atLeast: 30,
  says: 'An egg-eater among them rouses them one at a time: the quickest to rouse goes for it at once while the rest go on laying, and more join only if it is still there',
  note: 'Rousing at all pays (96.6 eggs against 50.1). Each animal having its own kick-in point does not show: 94.7 when all rouse at the same point. A mood raised slowly is a timer, so own kick-in points only spread out when each joins, by a few tens of beats.',
  text: ROUSED,
  brain: () => { const b = species('x', ROUSED).brain; b.moods.Roused.bornWith.ownKick = true; return b; },
  gap: 'A mood cannot be given a kick-in point that differs from one animal to the next. The rig has it (bornWith.ownKick); "Born with" in the notation takes only a share.',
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

entry({ name: 'Age roles', from: FROM + 'Living in groups', unit: 'alive after 1500 beats, of three adults and four young', atLeast: 5,
  says: 'The young keep to the home, where there is a little food and no danger. The adults range wide, find the rich food far off, and are too big for the hunter out there',
  note: 'The young that keep to the home live. The adults told to range wide are the ones lost: with no nose they seldom come on the far patch, and starve. Here the home patch turned out to feed all seven, so keeping every one at home did best (7 of 7). The split would need a home too poor for the adults, which was not tried.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near (close)         only when young
    always → wander (wide)                    only when adult
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`,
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
  // a home with a little food, rich food a long way off, and a hunter that keeps to the far ground and takes what is smaller than itself: the young, not the adults
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Kin', text, { nose: false }, { grown: 3000 }), cs = []; w.patch('plant', 100, 150, 10, { cap: 3, rate: 0.03, wear: 0 }); w.patch('plant', 300, 150, 16, { cap: 12, rate: 0.5, wear: 0 });
    for (let i = 0; i < 7; i++) cs.push(knows(spawn(w, kind, Object.assign({ x: 94 + (i % 4) * 4, y: 146 + Math.floor(i / 4) * 8, energy: 0.35 }, i < 3 ? {} : { age: 900 })), 'Home', 100, 150));
    knows(spawn(w, species('Hunter', `
      Mood
        Den: Place, lingers until calmed
      see smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      my Den place → stay near (far)
      always → wander`, { size: 1.2, mouth: 'jaws' }), { x: 300, y: 150, energy: 0.9 }), 'Den', 300, 150); run(w, 1500); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Returning favours', from: FROM + 'Living in groups', unit: 'times they are fed in 1200 beats', atLeast: 60,
  says: 'A big animal feeds them from a gland. They learn its kind, and when they have food to spare they carry it there and to no other; fed, it goes on feeding them',
  text: `
    Mood
      Known: Learn
    see bigger creature → approach            only when hungry, not when carrying
    see plant → approach                      not when carrying
    touch plant → bite                        only when hungry
    touch food to carry → grab                not when hungry, not when carrying
    see one that fed me → approach (strong)   only when carrying
    touch one that fed me → give              only when carrying
    always → wander (weak)`,
  plainer: { 'eats what it finds and takes nothing back': `
    see bigger creature → approach            only when hungry
    see plant → approach
    touch plant → bite
    always → wander (weak)`, 'gives to anything bigger than itself': `
    see bigger creature → approach            only when hungry, not when carrying
    see plant → approach                      not when carrying
    touch plant → bite                        only when hungry
    touch food to carry → grab                not when hungry, not when carrying
    see bigger creature → approach (strong)   only when carrying
    touch bigger creature → give              only when carrying
    always → wander (weak)` },
  note: 'Returning the favour pays: they are fed 160 times against 28 when they take nothing back. Knowing whom to return it to does not: giving to anything bigger is fed more often still, though half of what it gives goes to the taker. Learn knows kinds, not single animals: "one that fed me" is every animal of the kind that fed it. So a favour can be returned to another kind, as here, and not to one of its own kind in particular.',
  // two big animals that stay put, a feeder with a gland that feeds whatever small animal touches it, and a taker of another kind that looks the same and gives nothing. Food comes up thinly all round
  run: (text, s) => { const w = new World(200, s, { light: 1 }), big = { size: 1.4, gland: true, gut: 0.6 }, cs = []; w.patch('plant', 100, 100, 60, { cap: 10, rate: 0.05, wear: 0 });
    spawn(w, species('Feeder', `
      touch smaller creature → give
      touch plant → bite
      feel carrying → drop
      always → hold still`, big), { x: 75, y: 100, energy: 0.5 }); spawn(w, species('Taker', `
      touch plant → bite
      feel carrying → drop
      always → hold still`, big), { x: 125, y: 100, energy: 0.5 });
    for (let i = 0; i < 3; i++) cs.push(spawn(w, species('Small', text, { size: 0.8 }), { x: 100, y: 90 + i * 10, energy: 0.3 })); let n = 0; for (let t = 0; t < 1200; t++) { step(w); for (const c of cs) if (c.just['just fed'] === w.t + 5) n++; } return n; } });

entry({ name: 'Grudges', from: FROM + 'Living in groups', unit: 'beats lived of 1200', atLeast: 900,
  says: 'Small animals nip at it. Bitten once, it knows their kind and goes for them wherever it sees them, and leaves the harmless spiny ones alone',
  note: 'The grudge works: it lives the whole 1200 beats, against 403 with none. It is not shown to beat going for every smaller creature (1092): the spikes of the harmless ones cost the mouth too little to tell the two apart over ten maps. Spikes wound without teaching: a bite on spikes is not "one that hurt me".',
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
  // three small animals that come up and nip, and eight harmless ones of the same size covered in spikes, which wound the mouth that bites them
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 60, { cap: 14, rate: 0.2, wear: 0 }); const c = spawn(w, species('Big', text, { size: 1.2, mouth: 'jaws' }), { x: 100, y: 100, energy: 0.7 });
    for (let i = 0; i < 3; i++) spawn(w, species('Nipper', `
      see bigger creature → approach
      touch bigger creature → bite            only when sometimes
      always → wander (weak)`, { size: 0.75 }), {}); for (let i = 0; i < 8; i++) spawn(w, species('Spiny', 'always → wander (weak)', { size: 0.75, skinFront: 'spikes', skinFlanks: 'spikes', skinBack: 'spikes' }), {}); return hunted(w, [c], 1200); } });

entry({ name: 'Learning enemies from others', from: FROM + 'Living in groups', unit: 'bites eaten by all six in 1200 beats', atLeast: 25,
  says: 'One of them is taken in sight of the rest. From then on they run from that kind on sight, and go on feeding beside the big harmless ones',
  note: 'Not shown. The six eat 37.3 bites against 34.5 when they learn nothing, inside the noise. The hunter swallows a small one whole at the first touch and is a quarter faster, so knowing its kind and running at 45 does not save the next one. Running from everything bigger starves them beside the harmless ones, which is the half of the idea that does show. In a first setting, with the hunter starting far off, it took one of the six in either version.',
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
  // three patches of food, each with a big harmless animal standing on it, and one hunter as big that swallows what is small. Six small ones, hungry
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = species('Small', text, { size: 0.8 }), cs = []; for (let i = 0; i < 3; i++) { const x = 150 + Math.cos(i * TAU / 3) * 70, y = 150 + Math.sin(i * TAU / 3) * 70; w.patch('plant', x, y, 12, { cap: 8, rate: 0.3, wear: 0 }); spawn(w, species('Grazer', 'always → hold still', { size: 1.5 }), { x, y }); }
    for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 130 + w.rnd() * 40, y: 130 + w.rnd() * 40, energy: 0.3 })); spawn(w, species('Hunter', `
      see smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      always → wander`, { size: 1.5, mouth: 'jaws', muscle: 0.6 }), { x: 150, y: 150, energy: 0.9 }); run(w, 1200); return cs.reduce((n, c) => n + c.meals, 0); } });

entry({ name: 'Removing the dead', from: FROM + 'Living in groups', unit: 'eggs left in the nest after 800 beats, of 8', atLeast: 6,
  says: 'They pick up the dead that lie in the nest, carry them out and drop them. The scavenger that comes for the dead eats at the dump and never treads on the eggs',
  note: 'They do carry the dead out and drop them some fifteen from the nest. It saved no eggs worth counting (7.9 left against 7.3): a scavenger that only eats the eggs it treads on seldom treads on any. The rig has no other harm from the dead: no sickness, and nothing drawn to a nest but by the smell of meat.',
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
  // a nest with eight eggs and three dead of their kind in it, three workers, and a scavenger that goes to meat by smell and eats any egg it treads on
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Kin', text, {}); for (let i = 0; i < 8; i++) w.item('egg', 118 + w.rnd() * 4, 118 + w.rnd() * 4, { of: 'Kin' }); for (let i = 0; i < 3; i++) w.item('the dead', 116 + w.rnd() * 8, 116 + w.rnd() * 8, { type: 'meat', of: 'Kin' });
    for (let i = 0; i < 3; i++) knows(spawn(w, kind, { x: 112 + i * 8, y: 126 }), 'Home', 120, 120); const a = w.rnd() * TAU; spawn(w, species('Scavenger', `
      smell meat → approach
      touch meat → bite
      touch egg → bite
      always → wander`, { size: 1.3 }), { x: 120 + Math.cos(a) * 40, y: 120 + Math.sin(a) * 40 }); run(w, 800); return eggsOf(w, 'Kin'); } });

// ================================================================ Colonies
entry({ name: 'One breeder', from: FROM + 'Colonies', unit: 'eggs laid in 900 beats (none, if more than a tenth of them were not the queen\'s)', atLeast: 15,
  says: 'One is born a queen. She lays and marks as she goes, and the others, who can smell her mark, do not lay',
  note: 'The mark does not keep the others from laying. With scent glands a worker smells the queen\'s mark on 84 beats in 100, and the five still lay 31 eggs to her 16 (55 to 17 with a plain body): "not when smell" has no memory, so one that strays out of the scent lays the clutch it has ready at once. Six that all lay leave 92. As the atlas sketches it the workers do nothing for the queen, so even a mark that held would only take five layers away. This is the open finding on one breeder with helpers again.',
  text: `
    Mood
      Queen: Born with 0.15
    always → lay                              only when Queen
    always → mark "Queen"                     only when Queen
    always → lay                              not when Queen, not when smell "Queen"
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'every one of them lays': `
    always → lay
    smell plant → approach                    only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  // a colony of six that lay without a mate, one of them the queen, with plenty of food. The eggs wait for spring
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Hive', text, { brood: 0.5, scent: true }, { breed: { way: 'alone', hatch: 'wait for a season' } }), cs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 90 + w.rnd() * 20, y: 90 + w.rnd() * 20, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 200); if ('Queen' in c.moods) { c.fixed.Queen = i === 0; c.moods.Queen = i === 0 ? 1 : 0; c.on.Queen = i === 0; } cs.push(c); }
    w.patch('plant', 100, 100, 40, { cap: 30, rate: 0.3, wear: 0 }); run(w, 900); const all = cs.reduce((n, c) => n + c.laid, 0); return 'Queen' in cs[0].moods && all - cs[0].laid > all / 10 ? 0 : all; } });

entry({ name: 'Nurses and foragers', from: FROM + 'Colonies', unit: 'young hatched in 1500 beats', atLeast: 6,
  says: 'The young stay at the nest and tend the eggs, which hatch the sooner for it. The adults go out to feed and come home to lay',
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
    always → wander (weak)` },
  // a nest, food a little way off, three adults and three newly hatched young, and a small animal that eats every egg it finds
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Hive', text, { brood: 0.5 }, { breed: { way: 'alone', eggs: 'a few large' }, grown: 400 }); w.patch('plant', 170, 120, 12, { cap: 12, rate: 0.5, wear: 0 });
    for (let i = 0; i < 3; i++) knows(spawn(w, kind, { x: 116 + i * 4, y: 124, energy: 0.9 }), 'Home', 120, 120); for (let i = 0; i < 3; i++) spawn(w, kind, { x: 120, y: 120, age: 0, energy: 0.5 }); spawn(w, species('Egger', EGGER, { size: 0.75 }), { x: 60, y: 60 }); run(w, 1500); return w.creatures.filter((c) => c.kind === 'Hive' && c.born > 0).length; } });

entry({ name: 'Recruiting to food', from: FROM + 'Colonies', unit: 'pieces in the larder after 1200 beats, of 30', atLeast: 12,
  says: 'One finds a pile of food and carries a piece home, marking as it goes. The others pick up the trail at the nest and follow it out to the pile',
  note: 'A trail is laid and a few follow it, and little comes home either way (3.8 pieces of 30 against 1.9). "Go along" takes a trail the way the animal already faces, so at the nest end as many set off away from the food as toward it; and the carrier has no memory of the pile, so each trip depends on finding the trail again before it fades.',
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
    always → wander (weak)`,
  plainer: { 'no trail': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see food to carry → approach              not when carrying
    touch food to carry → grab                not when carrying
    my Home place → approach (strong)         only when carrying
    touch my Home place → drop                only when carrying
    always → wander (weak)` },
  // a nest with a larder, and one pile of food 150 away. Five are at the nest and one has just found the pile. None has a memory for where food was
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Ant', text, {}); w.region('made', 'a larder', 80, 200, 7); for (let i = 0; i < 30; i++) w.item('plant', 224 + w.rnd() * 12, 194 + w.rnd() * 12, { left: 0.5 });
    for (let i = 0; i < 6; i++) knows(spawn(w, kind, i ? { x: 76 + i * 2, y: 196 + w.rnd() * 8 } : { x: 215, y: 200, heading: 0 }), 'Home', 80, 200); run(w, 1200); return w.items.filter((it) => it.kept).length; } });

entry({ name: 'Building a mound', from: FROM + 'Colonies', unit: 'pieces in the biggest heap after 900 beats, of 20', atLeast: 8,
  says: 'Each carries what it finds until it smells the building scent, sets its load down there and adds to the scent. The stronger a heap smells the more is brought to it',
  text: `
    Signals
      Build: a mark that lasts
    see building material → approach          not when carrying
    touch building material → grab            not when carrying
    smell "Build" → approach                  only when carrying
    smell "Build" → mark "Build" (strong)     only when carrying
    smell "Build" → drop (strong)             only when carrying
    sometimes → mark "Build"                  only when carrying, not when smell "Build"
    always → wander`,
  plainer: { 'sets its load down anywhere': `
    see building material → approach          not when carrying
    touch building material → grab            not when carrying
    sometimes → drop                          only when carrying
    always → wander` },
  note: 'The atlas has no line for the first piece: with no scent yet, nothing is ever set down. One line was added, by which a carrier that smells none sometimes starts one. No heap forms. At normal strength the two acts set off by the scent never fired: one mark smells at half strength at the most, even to an animal standing on it, and an act needs half (three marks were made in a whole run). Made (strong), as here, they fire wherever the scent is, every drop is marked, and the scent spreads over the ground instead of gathering; a piece set down is picked up again by the next to pass. Forbidding pick-up within the scent was tried first: then a few marks cover the ground and nothing is picked up at all. The rig\'s own "build" turns material into a nest or a wall without any scent.',
  // twenty pieces of material scattered over open ground, and five builders with scent glands
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Builder', text, { scent: true }), ms = []; for (let i = 0; i < 20; i++) ms.push(w.item('material', 30 + w.rnd() * 180, 30 + w.rnd() * 180)); for (let i = 0; i < 5; i++) spawn(w, kind, {}); run(w, 900);
    return Math.max(...ms.map((a) => ms.filter((b) => !b.held && w.off(a, b)[2] < 12).length)); } });

entry({ name: 'Living chains', from: FROM + 'Colonies', unit: 'the most holding on to one another at any one time, of six', atLeast: 3,
  says: 'At the edge of fast water one takes hold, the next takes hold of it, and so on until the chain reaches across and the rest cross over it',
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
  note: 'The rig has nothing a chain could do. A body cannot walk over other bodies, so a chain bridges nothing; one that clings to another sits behind it and is carried, and cannot steer. One holding to the ground is not "clinging" as others see it (that word is true only of one riding a creature), so the second link never forms as the atlas writes it; and a hold on the ground is dropped the moment its owner wants to move.',
  // a band of fast water between them and food they can smell. They have suckers, and legs that swim badly
  run: (text, s) => { const w = new World(300, s, { light: 1 }), kind = species('Ant', text, { grip: 'suckers' }), cs = []; w.region('water', 'running water', 150, 150, 14, { flow: [0, 1.2] }); w.patch('plant', 174, 150, 6, { cap: 8, rate: 0.3, wear: 0 }); for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 126 + (i % 2) * 4, y: 142 + Math.floor(i / 2) * 8, energy: 0.4, heading: 0 })); let most = 0; for (let t = 0; t < 800; t++) { step(w); most = Math.max(most, cs.filter((c) => c.riding).length); } return most; } });

entry({ name: 'Founding a new nest', from: FROM + 'Colonies', unit: 'nests at the end: queens more than 60 apart, each with three workers or more by her', atLeast: 1.5,
  says: 'When the nest is crowded one queen walks off, calling. Some of the workers follow her, and where she stops there is a second nest',
  note: 'No second nest. Where the call is heard every worker goes to it, so the old nest is left with none; and the queen that left is crowded by her own followers, so she never stops walking or calling. Nothing in the sketch sends some and keeps others, and nothing ends the march.',
  text: `
    Signals
      Follow: a call heard near
    Mood
      Queen: Born with 0.1
    always → wander (wide)                    only when Queen, only when crowded
    always → call "Follow"                    only when Queen, only when crowded
    hear "Follow" → approach                  not when Queen
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'the queen leaves and does not call': `
    Mood
      Queen: Born with 0.1
    always → wander (wide)                    only when Queen, only when crowded
    see plant → approach                      only when hungry
    touch plant → bite
    always → wander (weak)` },
  // two queens and ten workers crowded together at one nest, with food there and food far off
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Hive', text, {}), cs = []; w.patch('plant', 100, 200, 20, { cap: 8, rate: 0.2, wear: 0 }); w.patch('plant', 300, 200, 20, { cap: 8, rate: 0.2, wear: 0 });
    for (let i = 0; i < 12; i++) { const c = spawn(w, kind, { x: 92 + w.rnd() * 16, y: 192 + w.rnd() * 16, energy: 0.6 }); if ('Queen' in c.moods) { c.fixed.Queen = i < 2; c.moods.Queen = i < 2 ? 1 : 0; c.on.Queen = i < 2; } cs.push(c); } run(w, 1200);
    const by = (q) => cs.filter((c) => c.alive && !c.on.Queen && w.off(q, c)[2] < 30).length, a = by(cs[0]) >= 3, b = by(cs[1]) >= 3; return a && b && w.off(cs[0], cs[1])[2] > 60 ? 2 : a || b ? 1 : 0; } });

entry({ name: 'Raiding a rival nest', from: FROM + 'Colonies', unit: 'eggs taken from the other kind\'s nest in 1500 beats, of 10', atLeast: 5,
  says: 'They follow another kind\'s nest scent to its eggs, pick them up, carry them home and eat them there',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    smell a stranger's mark Nest → approach   not when carrying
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
  gap: 'A named mark with an owner is read only without its quotation marks: smell a stranger\'s mark Nest. The atlas\'s smell a stranger\'s "Nest" is not read; smell "Nest" alone means a mark of my own kind.',
  note: 'An egg set down at home, in a larder or not, is still an egg to fetch: nothing tells a stolen egg that is already home from one still to be taken. So they eat what they bring, which the atlas does not say; otherwise they stand over the first egg for ever. Few eggs are taken with the scent or without (1.8 of 10 against 1.3): a raider has no memory of where the nest was, so each trip is a fresh search, and the scent shortens it only a little. A first setting, with the nest 180 away, gave 1 against 0.8.',
  // a nest of another kind 120 from home, with ten eggs, and its scent laid over the ground round it. Three raiders set out from home
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Raider', text, {}), nest = { x: 200, y: 200 + (s % 5) * 20 - 40 }, layer = { id: -1, kind: 'Layer', home: null }; for (let i = 0; i < 10; i++) w.item('egg', nest.x + w.rnd() * 6 - 3, nest.y + w.rnd() * 6 - 3, { of: 'Layer', rival: true });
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
  note: 'The level asked is half of the 43 bites the same four eat when there is nothing in the crevice. The body has scent glands. With a plain body they eat 13.3: a plain mark reaches 40 and food is smelled from 45, so the others dither at the edge of the scent. The one that sticks does not get free by its own mark: a scent it is standing on points nowhere.',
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

entry({ name: 'Passing a message on', from: FROM + 'Talking', unit: 'alive after 900 beats, of 6', atLeast: 4, seeds: 20,
  says: 'One sees the hunter and cries out. Each that hears the cry repeats it, so it runs down the whole line, and they are all underground before the hunter is among them',
  note: 'The cry does run down the line, and more than twice as many live as when it is not passed on (3.3 against 1.5, and 0.1 with no cry). It falls short of the four asked because the two nearest the hunter are caught whatever they hear: home is 170 to 420 away and the hunter is a quarter faster. In a first setting, each with its own burrow 28 away, nobody was caught with or without a cry: an animal that sees the hunter at 45 is home in time.',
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

entry({ name: 'Overmarking', from: FROM + 'Talking', unit: 'bites eaten at the end of the trail by the two of its kind that come later', atLeast: 20,
  says: 'It comes on another kind\'s trail to food, follows it, rubs it out as it goes and leaves its own. Its kin follow its marks to the food; the others find their trail gone',
  note: 'It leaves no mark of its own. "Wipe" removes every mark within 8, its own among them, and the instinct fires on every beat that the other kind\'s scent is within reach (40), so each mark it lays is rubbed out on the next beat: after 500 beats one mark of the other kind was left and one of its own. Its kin that come later find nothing to follow.',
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
