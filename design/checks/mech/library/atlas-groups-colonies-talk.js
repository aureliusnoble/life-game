// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Living in groups", "Colonies" and "Talking".
// See ../library.js for the form of an entry. Flocking is skipped: it is one of the tested recipes (./recipes.js).
// Each row of the atlas is one line of a sketch. Here it is written out as a whole animal: the sketch, and the plain feeding and wandering it needs to live.
module.exports = ({ entry, species, World, spawn, step, run, hunted, mean, TAU, MIND }) => {
const FROM = 'neural-blocks.md, section 12, ';
// an adult that hatched at (x, y): it already has the place its mood remembers
const knows = (c, mood, x, y) => { c.places[mood] = { x, y }; c.moods[mood] = 1; c.on[mood] = true; return c; };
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
  note: 'The rig has no rule for "a familiar one". Learn fills in kinds of animal (one that hurt me, one that fed me), never single animals of my own kind, and nothing makes one familiar. Who is a stranger is fixed at hatching: neither family nor of my home. So the line for the familiar one is dead, and a neighbour from the next home is bitten like any stranger, however often they have met. The count shows only the half the rig can do: driving strangers off the food at home.',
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
  text: `
    Signals
      Here: a call heard far
    Mood
      Settled: lingers a long time, kicks in high
    see a few my kind → raise Settled         only when covered
    always → call "Here"                      only when Settled
    hear "Here" → approach (strong)           not when Settled
    feel covered → hold still                 not when sometimes
    always → wander`,
  plainer: { 'each stops where it finds cover, and nobody calls': `
    feel covered → hold still                 not when sometimes
    always → wander`, 'the first to find cover calls': `
    Signals
      Here: a call heard far
    always → call "Here"                      only when covered
    hear "Here" → approach (strong)           not when covered
    feel covered → hold still                 not when sometimes
    always → wander` },
  // three like patches of cover round the middle of open country, and eight scattered about with big voices
  run: (text, s) => { const w = new World(360, s, { light: 1 }), kind = species('Kin', text, { voice: 0.6 }), sites = [0, 1, 2].map((i) => w.region('shelter', 'cover', 180 + Math.cos(i * TAU / 3 + 0.5) * 100, 180 + Math.sin(i * TAU / 3 + 0.5) * 100, 16)), cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, {})); run(w, 1500);
    return Math.max(...sites.map((g) => cs.filter((c) => w.off(g, c)[2] < g.r).length)); } });

entry({ name: 'Castes', from: FROM + 'Living in groups', unit: 'young hatched in 1500 beats', atLeast: 120, seeds: 16,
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
  // six that lay without a mate, with plenty of food, and a small animal that eats every egg it finds. The setting of the test of "Born with"
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, { brood: 0.5 }, { breed: { way: 'alone' }, grown: 9000 }); for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); } w.patch('plant', 80, 80, 50, { cap: 30, rate: 0.3, wear: 0 });
    spawn(w, species('Egger', `
      see egg → approach
      touch egg → bite
      always → wander (weak)`, { size: 0.75 }), { x: 80, y: 80 }); run(w, 1500); return w.creatures.filter((c) => c.kind === 'Layer').length - 6; } });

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
