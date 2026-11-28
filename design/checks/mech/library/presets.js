// The twenty preset species of design/presets.md, section 3. See ../library.js for the form of an entry.
// Each is the whole brain of one preset, on the body the species sheet gives it (SHEET.PRESETS, with the changes in SHEETS below), in the kind of place presets.md puts it in.
// The plainer version is the same body with only "eat what it touches, wander", and breeding where the count is young.
// Where presets.md gives a preset a neighbour (its prey, its hunter, its host), the neighbour is that preset's body with a simple brain.
// Five entries carry a second count, `also: { unit, run, atLeast }`: it counts the trick the description names, where the first count could come from something plainer.
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU, SHEET, MIND, SENSES }) => {
const FROM = 'presets.md, section 3';
// Step 3.4, second round: where a sheet and its description disagreed, what the sheet should be for the description to be true under the rig's rules.
// Every preset here is run on its sheet with these differences, as itself and as a neighbour. To be carried into design/sheet/sheet.js.
const SHEETS = {
  Pipkins: { ears: true, claws: true, nose: true },      // a big voice and no ears: the flock could not hear its own sentinel. "Probers": only claws take food that is buried (with a nose and no claws the flock eats nothing) and only a nose finds it (with claws and no nose it eats 10.8 bites against 10.5 for one that wanders; with both, 63.5)
  Snickets: { size: 0.9, sting: 'front' },       // prey and what can be carried have to be under 0.8 of its size: at 0.8 no adult of the cast was, at 0.9 Nubbins, Fidgets and Sippets are. A rear sting reaches only what is behind it
  Lollops: { skinBack: 'smooth' },               // bristles on its back change nothing that was counted: 5.2 of 6 reach the winter ground with them or without. Rolling is its answer to what clings
  Glumps: { glow: false },                       // a display for the dark, and no Glump has eyes to see it; nothing in the rig comes to a light
  Sippets: { mouth: 'plain' },                   // a tongue reaches creatures only: on a flower-sipper it is a hunter's weapon that does nothing
  Frizzles: { brood: 0.5 },                      // "fast" cannot be its speed with spikes and claws (0.74, among the slowest): it is fast to breed, so the brood organ is large
  Clonks: { grip: 'none' },                      // hooks hold stems and bristles: nothing on a shore, and taking food from a carrier needs no grip
  Hobbins: { claws: false },                     // nothing a gardener does needs claws: it plants by setting seed down
  // Scrumps keep the plain mouth, with no change. A nut is too hard for it until it has sprouted in the larder, and that is what "a larder that ripens" is: with a beak they eat nuts as they fall and keep less, 3.4 winter bites against 6.0
};
const sheetOf = (name) => Object.assign({}, SHEET.PRESETS[name], SHEETS[name]);
// a text as it is written here, with the indent of its first line taken off, so that only the rows of a block (Female, Male, Young, a form) are indented
const d = (s) => { const lines = s.split('\n').filter((l) => l.trim()), n = Math.min(...lines.map((l) => /^ */.exec(l)[0].length)); return lines.map((l) => l.slice(n)).join('\n'); };
const preset = (name, text, more) => species(name, typeof text === 'string' ? d(text) : text, sheetOf(name), more);
const count = (w, kind) => w.creatures.filter((c) => c.kind === kind).length, eggs = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;

// ---------------- simple brains for neighbours: another preset's body, doing no more than its part in the scene
// prey that grazes, runs from what it sees that is bigger, and bolts when bitten
const PREY = `
    Mood
      Scared: lingers a long time
    see bigger creature → move away (sprinting)
    just bitten → raise Scared (quickly)
    feel Scared → wander (sprinting)
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
// the same, for prey that lives on seed and leaves other food alone
const SEEDER = PREY.replace(/plant/g, 'seed');
// who killed what, and what a creature has just eaten
const killsBy = (w, kind) => w.log.kills.filter((k) => k.by === kind).length;
const meals = (cs) => cs.reduce((a, c) => a + c.meals, 0);
// a small animal that goes for eggs; one that goes for anything bigger and bites it; one that picks food up and carries it about
const EGGER = `
    see egg → approach
    touch egg → bite
    always → wander (weak)`;
const CLINGER = `
    see bigger creature → approach
    touch bigger creature → bite
    always → wander (weak)`;
const BITER = `
    touch smaller creature → bite (strong)
    always → wander (weak)`;
const CARRIER = `
    see food to carry → approach          not when carrying
    touch food to carry → grab            not when carrying
    always → wander (weak)`;
// a host that lays in its nest, stays by it and feeds whatever begs there
const HOST = `
    touch a nest → lay
    see a nest → stay near (close)        not when hungry
    feel hungry → show "beg"              only when young
    see display beg → approach            not when hungry
    touch display beg → give              not when hungry
    smell plant → approach                only when hungry
    touch plant → bite
    always → wander (weak)`;
// a Glump with a simple brain: it goes for whatever it feels moving, and bites what it touches
const GLUMP = `
    feel movement → approach (sprinting)
    touch smaller creature → bite (strong)
    touch meat → bite
    always → wander (weak)`;
// a shore: a sea that comes and goes over the flat twice a day, leaving food at its edge as it falls and taking back what it covers
const shore = (w, rate, more) => { w.tidal = true; const sea = w.region('water', 'shallows', 120, -150, 260, { tidal: true }), edge = (x) => -150 + Math.sqrt(Math.max(0, w.rOf(sea) ** 2 - (x - 120) ** 2));
  return () => { if (!w.tideRising) { if (w.rnd() < rate) { const x = 20 + w.rnd() * 200; w.item('plant', x, edge(x) + 2, Object.assign({ type: 'worm', tide: true, left: 0.4 }, more)); } } else for (const it of w.items.slice()) if (it.tide && !it.held && w.waterAt(it.x, it.y)) w.take(it); }; };

// ---------------- foragers and farmers
// bare rock with a crevice, lichen round it, a colony with a mated queen, a male, four workers and a guard, and one Fidget after the eggs. The queen dies at beat 300
const nubbins = (text, s) => { const w = new World(160, s, { light: 1, ground: 'rock' }); w.foods = ['lichen']; w.region('shelter', 'a crevice', 80, 80, 8, { maxSize: 0.9 }); for (const [x, y] of [[60, 70], [100, 70], [80, 105]]) w.patch('lichen', x, y, 12, { cap: 5, rate: 0.04, wear: 0 });
  const sp = preset('Nubbins', text, { grown: 300, breed: { way: 'one breeder with helpers', breeder: 'queen', mix: { male: 0.15, forms: { guard: 0.2 } } }, forms: { queen: { sheet: { brood: 0.6 } }, guard: { sheet: { sting: 'front' } } } });
  const q = spawn(w, sp, { x: 80, y: 80, sex: 'female', form: 'queen', energy: 0.8 }); q.mated = 1; spawn(w, sp, { x: 84, y: 80, sex: 'male' }); for (let i = 0; i < 4; i++) spawn(w, sp, { x: 74 + i * 4, y: 84, sex: 'female' }); spawn(w, sp, { x: 80, y: 76, sex: 'female', form: 'guard' }); spawn(w, preset('Fidgets', EGGER), { x: 30, y: 30 });
  const heirs = new Map(); for (let i = 0; i < 1300; i++) { if (i === 300 && q.alive) MIND.die(w, q, null); step(w); for (const c of w.creatures) if (c.kind === 'Nubbins' && c.form === 'queen' && c !== q) heirs.set(c.id, c.laid); }
  return { all: count(w, 'Nubbins') + eggs(w, 'Nubbins'), heir: [...heirs.values()].reduce((a, b) => a + b, 0) }; };
entry({ name: 'Nubbins', from: FROM, unit: 'Nubbins and eggs after 1300 beats, from 7; the queen dies at beat 300', atLeast: 12, foods: ['lichen'],
  says: 'Workers scrape lichen and feed the queen in the crevice, who lays. Guards sting whatever comes near. When she dies her mark fades, one worker slowly becomes a queen, a male finds her, and the laying begins again',
  text: d(`
    Mood
      Heir: For life queen, lingers until calmed
    Signals
      Queen: a mark that fades soon
    smell lichen → approach                    only when a little hungry
    touch lichen → bite
    smell "Queen" → calm Heir (quickly)
    smell no "Queen" → raise Heir (slowly)     only when sometimes
    always → mark "Queen"                      only when Heir
    touch form queen → give                    not when hungry
    see a crevice → stay near                  not when a little hungry
    always → wander (weak)
    Queen
      always → mark "Queen"
      always → lay
      touch male → mate                        only when fertile
    Male
      see form queen → approach                only when fertile
      touch form queen → mate                  only when fertile
    Guard
      near creature → approach (sprinting)
      touch creature → sting`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    always → lay
    always → wander` },
  also: { unit: 'eggs laid by workers that turned queen after the queen died', atLeast: 1, run: (text, s) => nubbins(text, s).heir },
  note: 'The setting kills the queen at beat 300, in both versions. The egg raider is one Fidget. The sheet has no scent gland, so the queen mark is an ordinary mark; it is set to fade soon, or the colony would not know she was gone. The guard\'s sting is the body of its form. A worker that has begun to turn marks as a queen at once, or several turn together. The second count is the trick itself: workers that turned queen laid 78 eggs a run, on ten maps of ten, and with the three rows for it taken out the colony ends at 23 and not 96. Two or three workers turn in most runs, not one.',
  run: (text, s) => nubbins(text, s).all });

entry({ name: 'Lollops', from: FROM, unit: 'Lollops alive on the winter ground after 1400 beats, of a herd of 6', atLeast: 4,
  says: 'The herd grazes together. When winter comes the two elders set off for the ground they remember and the rest go where the oldest in sight goes. One that is clung to rolls on its back and crushes what holds it',
  text: d(`
    Mood
      Winter: Place, lingers until calmed
    smell plant → approach                         only when a little hungry
    touch plant → bite
    touch plant → raise Winter (quickly)           only when winter, only when young
    my Winter place → approach                     only when winter
    see the oldest my kind → stay near (close)
    see the oldest my kind → go the same way
    feel clung to → roll
    see my kind → approach                         only when fertile
    touch my kind → mate                           only when fertile
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    always → wander` },
  note: 'A year is too long to run, so the setting gives the two elders their memory of the winter ground and turns summer to winter at beat 300. The route is learned by feeding there when young, which the run is too short to show. Young are kept inside until born by the species setting; none is born in the run. The clingers are two Fidgets on the way. It failed in the first round, 3.2 of 6, because an approach to a remembered place stopped short of it; that rule is put right and the text is unchanged. The sheet as settled has a smooth back.',
  // summer grazing in the west, the winter ground far to the east and out of sight, and two Fidgets between them
  run: (text, s) => { const w = new World(400, s, { light: 1, season: 'summer' }), food = { cap: 14, rate: 0.2, wear: 0, more: { bulky: true } }; w.patch('grass', 80, 200, 40, Object.assign({ season: 'summer' }, food)); w.patch('grass', 320, 200, 40, Object.assign({ season: 'winter' }, food));
    const sp = preset('Lollops', text, { breed: { where: 'kept inside until they hatch', eggs: 'a few large' } }), hs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, sp, { x: 65 + (i % 3) * 15, y: 190 + Math.floor(i / 3) * 20, energy: 0.6, age: i < 2 ? 3000 + i * 500 : 800 + i * 10 }); if (i < 2 && 'Winter' in c.moods) { c.moods.Winter = 1; c.on.Winter = true; c.places.Winter = { x: 320, y: 200 }; } hs.push(c); }
    for (const [x, y] of [[170, 195], [230, 205]]) spawn(w, preset('Fidgets', CLINGER), { x, y }); for (let i = 0; i < 1400; i++) { if (i === 300) w.fixedSeason = 'winter'; step(w); } return hs.filter((c) => c.alive && w.off(c, { x: 320, y: 200 })[2] < 45).length; } });

entry({ name: 'Frizzles', from: FROM, unit: 'Frizzles and eggs after 1300 beats, from 4; a fire burns a far patch of heath at the start', atLeast: 10,
  says: 'They smell smoke and go toward it, keep back from the flames, wait on the burnt ground, and are there when the new growth seeds. Then they breed fast. From anything big they dig in and hide',
  text: d(`
    Mood
      Scared: lingers a while
    smell seed → approach                       only when a little hungry
    touch seed → bite
    smell smoke → approach (strong)
    see fire → move away (strong)
    see burnt ground → approach
    see new growth → approach
    see bigger creature → raise Scared (quickly)
    feel Scared → dig                           not when covered
    feel covered → hide                         only when Scared
    see my kind → approach                      only when fertile
    touch my kind → mate                        only when fertile
    feel gravid → lay
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch seed → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'New growth grows nothing by itself in the rig, so the setting seeds the burnt patch when it comes back. No hunter is in this setting, so the rows for burrowing are written and do not run; spikes are the body\'s. The sheet as settled has a large brood organ: "fast" is how it breeds, in both versions.',
  // two patches of heath far apart: the Frizzles start on one with a little seed, and the other burns at the start and seeds heavily when it grows back
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'bare ground' }), heath = w.region('ground', 'scrub', 230, 150, 34); w.region('ground', 'scrub', 70, 150, 34); w.patch('seed', 70, 150, 34, { kind: 'seed', cap: 3, rate: 0.004, wear: 0 });
    const sp = preset('Frizzles', text, { grown: 300 }); for (let i = 0; i < 4; i++) spawn(w, sp, { x: 60 + i * 6, y: 150, sex: i % 2 ? 'male' : 'female', energy: 0.6 }); w.burn(230, 150, 250); let sown = false;
    for (let i = 0; i < 1300; i++) { if (!sown && heath.regrown) { sown = true; w.patch('seed', 230, 150, 30, { kind: 'seed', cap: 10, rate: 0.1, wear: 0 }); } step(w); } return count(w, 'Frizzles') + eggs(w, 'Frizzles'); } });

entry({ name: 'Glimps', from: FROM, unit: 'Glimps, young and eggs after two days, from 6, with a Glump in the lake', atLeast: 8,
  says: 'A shoal that grazes weed by day, freezes when something big is in sight and all night long, bolts only when bitten, and spawns together at dusk',
  text: d(`
    Moods
      Wary: lingers briefly
      Scared: lingers a while
      Spawning: Catching, lingers a long time
    see plant → approach                      only when a little hungry
    touch plant → bite
    see my group → stay near
    see my group → go the same way
    see bigger creature → raise Wary (quickly)
    feel Wary → hold still (strong)           not when Scared
    feel night → hold still                   not when Scared
    just bitten → raise Scared (quickly)
    feel Scared → wander (sprinting)
    feel dusk → raise Spawning (quickly)      only when fertile
    see my kind → approach                    only when Spawning
    touch my kind → mate                      only when Spawning
    feel gravid → lay                         only when night
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'What pays here is keeping still: the Glump has no eyes and feels only what moves. Spawning together at dusk is there to be seen and is not shown to pay by itself; nothing in this lake eats eggs. "The same night" is every dusk on which any of them is ready, since the rig has no rarer cue they could share.',
  // a deep lake with beds of coarse weed, through two days and nights, and one Glump that hunts by feeling movement
  run: (text, s) => { const w = new World(150, s, {}); w.region('water', 'deep water', 75, 75, 400); for (const [x, y] of [[40, 45], [110, 50], [75, 115]]) w.patch('weed', x, y, 20, { cap: 6, rate: 0.03, wear: 0, more: { bulky: true } });
    const sp = preset('Glimps', text, { breed: { way: 'both sexes in one' }, grown: 300 }); for (let i = 0; i < 6; i++) spawn(w, sp, { x: 60 + w.rnd() * 30, y: 55 + w.rnd() * 30, energy: 0.7 });
    spawn(w, preset('Glumps', GLUMP), { x: 125, y: 125, energy: 0.6 }); run(w, 800); return count(w, 'Glimps') + eggs(w, 'Glimps'); } });

entry({ name: 'Scrumps', from: FROM, unit: 'bites the pair eat in a winter of 1200 beats with nothing left on the ground', atLeast: 3,
  says: 'In autumn the pair fill their pouches under the nut tree and empty them in the larder, over and over. The nuts are too hard for them to eat as they fall. In winter each goes back to the larder when it is hungry, and eats what has lain there long enough to sprout',
  text: d(`
    Moods
      Larder: Place, lingers until calmed
      Mate: Bond, lingers until calmed
    Signals
      Mine: a mark that lasts
    touch a larder → raise Larder (quickly)
    smell fallen seed → approach                not when very carrying
    touch fallen seed → grab                    only when autumn, not when very carrying
    my Larder place → approach                  only when very carrying
    touch a larder → drop                       only when a little carrying
    my Larder place → approach                  only when hungry, only when winter
    smell seed → approach                       only when hungry
    smell plant → approach                      only when hungry
    touch seed → bite                           only when hungry
    touch plant → bite                          only when hungry
    near my kind → raise Mate (quickly)
    see my Mate one → stay near (far)
    touch my Mate one → mate                    only when fertile
    feel gravid → lay
    always → mark "Mine"                        only when sometimes
    smell another home's "Mine" → move away
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch seed → bite
    touch plant → bite
    always → wander` },
  note: 'The tree drops nuts: hard seed that a plain mouth cannot eat until it has sprouted, in both versions. The larder is given by the setting. The setting clears fallen seed from the ground when winter comes, in both versions. No second pair is here, so the territory rows are written and do not run. "Ripens" is what the rig does to dropped seed: after 400 beats it sprouts into a plant worth twice as much.',
  // a larder, a tree that drops nuts through a short autumn, then winter
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn' }); w.region('made', 'a larder', 70, 100, 7); w.patch('seed', 120, 100, 14, { kind: 'seed', cap: 8, rate: 0.08, wear: 0, season: 'autumn', more: { left: 0.5, hard: true } });
    const sp = preset('Scrumps', text), ab = [spawn(w, sp, { x: 68, y: 100, sex: 'female', home: 1, energy: 0.6 }), spawn(w, sp, { x: 72, y: 100, sex: 'male', home: 1, energy: 0.6 })]; let m0 = 0;
    for (let i = 0; i < 1700; i++) { if (i === 500) { w.fixedSeason = 'winter'; for (const it of w.items.slice()) if (it.kind === 'seed' && !it.sprout && !it.held) w.take(it); m0 = meals(ab); } step(w); } return meals(ab) - m0; } });

entry({ name: 'Sippets', from: FROM, unit: 'young alive 500 beats into spring, from 6 adults at the end of autumn', atLeast: 4, foods: ['flower'],
  says: 'In the last of the autumn they sip, pair, and each mother goes in under cover, lays everything she has and dies. The frost takes what is in the open. In spring the eggs hatch and the young find the first flowers',
  text: d(`
    see flower → approach                   only when a little hungry
    touch flower → bite
    see my kind → approach                  only when fertile
    touch my kind → mate                    only when fertile
    see cover → approach (strong)           only when gravid
    feel covered → lay                      only when gravid
    just tended → give
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The sheet as settled has a plain mouth. Nothing in the cast tends them, so the row that gives dew is written and does not run. False eyes are the body\'s; no stalker is here. The winter is run in full, with frost.',
  // grass with two patches of cover, flowers in autumn and again in spring, and a whole winter of frost between
  run: (text, s) => { const SPRING = 19200, w = new World(160, s, { t0: 14400 - 500 }), food = { cap: 10, rate: 0.1, wear: 0 }; w.foods = ['flower']; for (const [x, y] of [[50, 60], [110, 100]]) w.region('shelter', 'cover', x, y, 9); w.patch('flower', 80, 80, 45, Object.assign({ season: 'autumn' }, food)); w.patch('flower', 80, 80, 45, Object.assign({ season: 'spring' }, food));
    const sp = preset('Sippets', text, { grown: 300, breed: { lay: 'once, with everything', cost: 'the mother dies after laying', hatch: 'wait for a season' } }); for (let i = 0; i < 6; i++) spawn(w, sp, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, sex: i % 2 ? 'male' : 'female', energy: 0.7 });
    while (w.t < SPRING + 500) { if (w.season === 'winter' && !w.freezing) w.frost(true); if (w.season === 'spring' && w.freezing) w.frost(false); step(w); } return count(w, 'Sippets'); } });

entry({ name: 'Pipkins', from: FROM, unit: 'bites eaten by a flock of 6 over five tides', atLeast: 30,
  says: 'The flock works along the edge of the falling tide and probes out what it leaves in the mud. One stands watch at a time and would call at anything big. A male ready to breed goes to the sandbar, puffs up and dances, and a female mates only with the one that has charmed her',
  text: d(`
    Mood
      Charmed: Bond, lingers briefly, kicks in high
    Signals
      Alarm: a call heard far
    smell food left by the tide → approach
    touch food left by the tide → bite
    see the tide line → go along                         only when tide falling
    see my group → stay near (far)
    see no my kind showing "Watch" → show "Watch"        not when hungry
    see no my kind showing "Watch" → hold still (strong) not when hungry
    see bigger creature → call "Alarm" (strong)
    hear "Alarm" → move away (sprinting)
    always → wander (weak)
    Male
      see sand → approach                                only when fertile
      feel on sand → show "Dance"                        only when fertile
      feel on sand → puff up                             only when fertile
      touch female → mate                                only when fertile
    Female
      see male showing "Dance" → approach                only when fertile
      near male showing "Dance" → raise Charmed (slowly)
      touch my Charmed one → mate                        only when Charmed
      feel gravid → lay`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    always → wander` },
  note: 'The sheet as settled has ears, claws and a nose. What the tide leaves is buried in the mud, in both versions, and cannot be seen. A nose finds it and claws take it; walking the tide line does not find it by itself, since touch reaches four steps. One of the six stands watch at a time and does not feed. No hunter is in the setting, so the alarm is written and does not run. The display ground does not happen here: the sandbar is out of sight of the flock, so no female sees a male dance. With the two rows that lead there made strong the males dance, no egg is laid and the flock eats half as much, 34.9 bites. Eight of the seventeen rows never run in this setting.',
  // a mud flat that the sea covers and uncovers, a sandbar above high water, and food left buried at the edge of each falling tide
  run: (text, s) => { const w = new World(240, s, { light: 1, ground: 'mud' }), tide = shore(w, 0.3, { buried: true }); w.region('ground', 'sand', 120, 190, 22); const sp = preset('Pipkins', text), ps = []; for (let i = 0; i < 6; i++) ps.push(spawn(w, sp, { x: 80 + i * 16, y: 125, sex: i % 2 ? 'male' : 'female', energy: 0.5 }));
    for (let i = 0; i < 1000; i++) { tide(); step(w); } return meals(ps); } });

// a marsh: one pool with food in it, coarse litter on the mud round it, and two Fibs that eat eggs
const splodges = (text, s) => { const w = new World(200, s, { light: 1, ground: 'mud' }); w.region('water', 'still water', 100, 100, 22, { depth: 0.5 }); w.patch('plant', 100, 100, 18, { cap: 8, rate: 0.06, wear: 0 }); for (const [x, y] of [[50, 60], [150, 60], [100, 160]]) w.patch('litter', x, y, 16, { cap: 5, rate: 0.04, wear: 0, more: { bulky: true } });
  const sp = preset('Splodges', text, { grown: 400, breed: { mix: { male: 0.5, forms: { young: 1 } } }, forms: { young: { sheet: { mover: 'fins', tailFin: true } }, adult: { sheet: {} } } }), fs = []; for (let i = 0; i < 4; i++) fs.push(spawn(w, sp, { x: 70 + i * 20, y: 135, sex: i % 2 ? 'male' : 'female', form: 'adult', energy: 0.8 }));
  for (const [x, y] of [[40, 40], [160, 160]]) spawn(w, preset('Fibs', EGGER), { x, y }); run(w, 1500);
  return { young: w.creatures.filter((c) => c.kind === 'Splodges' && !fs.includes(c)).length, guarded: w.log.kills.filter((k) => k.kind === 'Fibs' && k.by === 'Splodges').length }; };
entry({ name: 'Splodges', from: FROM, unit: 'young alive after 1500 beats, from two pairs, with two Fibs after the eggs', atLeast: 4,
  says: 'Adults nose out litter on the mud, come to the one pool to lay, and stay about it and go for anything small that comes near. The young have fins, keep to the pool and feed there until they are grown, then walk out on legs',
  text: d(`
    Mood
      Grown: For life adult
    smell plant → approach                         only when a little hungry
    touch plant → bite
    feel adult → raise Grown (quickly)
    Adult
      see adult → approach                         only when fertile
      touch adult → mate                           only when fertile
      see still water → approach                   only when gravid
      touch still water → lay                      only when gravid
      see still water → stay near                  not when a little hungry
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
    Young
      see deeper → approach                        not when in water`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  also: { unit: 'Fibs killed by the adults at the pool, of 2', atLeast: 1, run: (text, s) => splodges(text, s).guarded },
  note: 'The rig has no form that goes with a stage of life. Every egg is laid as the young form by the brood mix, and the change of body on coming of age is written with a For life mood, which is the nearest thing the rig has. The run is too short for a young one to come of age. The second count: the adults kill 1.1 of the two Fibs a run. With the two guarding rows taken out 25.7 young live and not 37.9, so about a third of the first count is the guarding and the rest is laying in a pool with food in it.',
  run: (text, s) => splodges(text, s).young });

entry({ name: 'Blibs', from: FROM, unit: 'Blibs after 1500 beats, from 3', atLeast: 6,
  says: 'Eyeless, it feels its way from one piece of food to the next along the shallow edge of a lake, keeps out of the deep, and splits in two when it is full',
  text: d(`
    near plant → approach
    touch plant → bite
    always → lay                           not when a little hungry
    near shallower → approach (strong)     only when out of my depth
    near wetter → approach                 not when in water
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and splitting': `
    touch plant → bite
    always → lay
    always → wander` },
  note: 'The rig now has food that drifts in a current, but a lake has none, so "drift-feeder" is still played as feeling for food on the bed of the shallows. Its slime is the body\'s and is the same in the plainer version; nothing here tries to cling to it. Without eyes it cannot notice water as a place, so it keeps to the shallows by the direction words, which need no eyes.',
  // a lake that shelves from its edge: food comes up in the shallow ring, and the middle is too deep for a body that cannot swim
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 100, 60); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; w.patch('plant', 100 + Math.cos(a) * 52, 100 + Math.sin(a) * 52, 6, { cap: 2, rate: 0.004, wear: 0 }); }
    const sp = preset('Blibs', text, { breed: { way: 'splitting' } }); for (let i = 0; i < 3; i++) { const a = (i + 0.5) / 3 * TAU; spawn(w, sp, { x: 100 + Math.cos(a) * 52, y: 100 + Math.sin(a) * 52, energy: 0.6 }); } run(w, 1500); return count(w, 'Blibs'); } });

entry({ name: 'Hobbins', from: FROM, unit: 'bites eaten in a winter of 1200 beats with nothing left on the ground, by three of one home and one of another', atLeast: 4,
  says: 'In autumn they carry seed home from the tree and set it down by the burrow, where it sprouts. They tend what grows and eat only when hungry. One that knows where the seed is faces it as it leaves the burrow, and another that sees it sets off that way',
  text: d(`
    Moods
      Garden: Place, lingers until calmed
      Found: Place, lingers until calmed
      Sent: lingers a while
    touch a burrow → raise Garden (quickly)
    smell fallen seed → approach                      not when very carrying
    touch fallen seed → grab                          not when very carrying
    touch fallen seed → raise Found (quickly)
    my Found place → approach                         only when autumn, not when a little carrying
    my Garden place → approach                        only when very carrying
    touch a burrow → drop                             only when a little carrying
    my Garden place → approach                        only when winter
    touch plant → tend                                not when hungry
    smell plant → approach                            only when hungry
    touch plant → bite                                only when hungry
    my Found place → show "Found"                     only when touch a burrow, not when a little carrying
    see my kind showing "Found" → go the same way     not when Found
    see my kind showing "Found" → raise Sent (quickly)   not when Found
    feel Sent → wander (wide)
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch seed → bite
    touch plant → bite
    always → wander` },
  settled: 'reworked', why: 'It passed in the first round and failed after it, 1.3 bites, by a hair, because of one rule: a remembered place is now where the thing was, so the Garden is the middle of the burrow and not the spot at its edge where the carrier stood. To show "Found" turns the body to the seed, and that row ran as soon as a carrier touched the burrow, so it was turned back at the edge with full pouches. Whether it got within reach of the place first hung on its speed: on the sheet without claws, which is a little faster, the first text passes again, 10.1. The brain follows the rule and no longer hangs on that: it drops on touching the burrow, and points only when it carries nothing. It eats 10.4 bites; before the row for tending seed was taken out, 9.8, and 9.5 on the sheet with claws.',
  note: 'The burrow is given by the setting, and the garden is the ground beside it. The setting clears fallen seed when winter comes, in both versions. No thief is here, so nothing is guarded: there is no row for it. "With restraint" is only that they eat when hungry and tend when not. The sheet as settled has no claws. Pointing runs and is not shown to matter here: 2.5 of the 4 find the tree with the pointing rows or without them, and the winter count is the same. Tending seed made no difference to the count either, and its row is gone.',
  // a burrow, a tree that drops seed through a short autumn, then winter
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn' }); w.region('shelter', 'a burrow', 70, 100, 6); w.patch('seed', 128, 100, 12, { kind: 'seed', cap: 9, rate: 0.1, wear: 0, season: 'autumn', more: { left: 0.5 } });
    const sp = preset('Hobbins', text), hs = [0, 1, 2, 3].map((i) => spawn(w, sp, { x: 66 + i * 3, y: 100 + (i % 2) * 4, home: i < 3 ? 1 : 2, energy: 0.6 })); let m0 = 0;
    for (let i = 0; i < 1700; i++) { if (i === 500) { w.fixedSeason = 'winter'; for (const it of w.items.slice()) if (it.kind === 'seed' && !it.sprout && !it.held) w.take(it); m0 = meals(hs); } step(w); } return meals(hs) - m0; } });

// ---------------- hunters
// open grassland with no edge to it, three Lollops grazing, and the pack some way off
const yips = (text, s) => { const w = new World(300, s, { light: 1, torus: true }), ls = [], ys = []; w.patch('grass', 200, 200, 60, { cap: 12, rate: 0.1, wear: 0, more: { bulky: true } }); for (let i = 0; i < 3; i++) ls.push(spawn(w, preset('Lollops', PREY), { x: 180 + i * 20, y: 200, energy: 0.6 }));
  const sp = preset('Yips', text, { breed: { way: 'one breeder with helpers', breeder: 'mother' }, forms: { mother: { sheet: {} } } }); for (let i = 0; i < 5; i++) ys.push(spawn(w, sp, { x: 60 + i * 6, y: 60 + (i % 2) * 6, sex: i % 2 ? 'male' : 'female', form: i === 0 ? 'mother' : null, energy: 0.6 }));
  const last = new Map(); let ahead = 0;      // each bite on a Lollop that has bolted: did it land from in front, the Lollop running toward the Yip that bit it?
  run(w, 1200, () => { for (const l of ls) { if (!l.alive) continue; const v = l.just['just bitten'] || 0, y = l.justWho['just bitten']; if (v > (last.get(l.id) || 0)) { last.set(l.id, v); if (y && y.kind === 'Yips' && l.on.Scared && l.spd > 0.3) { const [dx, dy] = w.off(l, y); if (dx * l.vx + dy * l.vy > 0) ahead++; } } } });
  return { kills: w.log.kills.filter((k) => k.kind === 'Lollops' && k.by === 'Yips').length, ahead }; };
entry({ name: 'Yips', from: FROM, unit: 'Lollops killed by a pack of 5 in 1200 beats, of 3', atLeast: 1,
  says: 'One sees the herd and calls, and the pack comes. Some run straight at the weakest and some cut ahead of it; they bite what they reach, kill it and eat together. Only one pair breeds, and the rest feed the young',
  text: d(`
    Mood
      Flanker: Born with 0.5
    Signals
      Prey!: a call heard far
    see bigger creature → call "Prey!" (strong)
    hear "Prey!" → approach                                     not when see bigger creature
    see the weakest bigger creature → approach (sprinting)      not when Flanker
    see the weakest bigger creature → head off (sprinting)      only when Flanker
    touch bigger creature → bite (strong)
    see meat → approach (strong)
    touch meat → bite
    see my group → stay near (far)
    touch a young one → give                                    not when hungry
    touch my kind → mate                                        only when fertile
    feel gravid → lay
    always → wander (wide)`),
  plainer: { 'only biting what it touches and wandering': `
    touch bigger creature → bite
    touch meat → bite
    always → wander` },
  also: { unit: 'bites landed from in front of a Lollop that had bolted: the Yip had cut ahead of it', atLeast: 2, run: (text, s) => yips(text, s).ahead },
  note: 'The prey are Lollops that graze and bolt when bitten. No young are in the run, so the rows for breeding and for feeding young are written and do not run. Only the breeding form is fertile, so one row for mating serves both sexes. The second count: 3.0 bites a run land from in front of a Lollop that has bolted. With no flankers in the pack it is 1.9, and as many Lollops die, 3.0 of 3 either way: the kills come from five that run at what they see and bite, and cutting ahead adds little that can be counted. Choosing the weakest is not separated.',
  run: (text, s) => yips(text, s).kills });

entry({ name: 'Gawps', from: FROM, unit: 'Splodges caught by two Gawps in 1500 beats, of 6', atLeast: 2,
  says: 'It walks to the reeds on the bank, settles a good way from the next Gawp and keeps still. What comes within reach of its tongue is taken, and it moves only to eat what it has killed',
  text: d(`
    see thicket → approach                       not when on thicket
    see my kind → keep apart (far)
    feel on thicket → hold still
    touch smaller creature → bite (strong)
    see meat → approach (strong)
    touch meat → bite
    always → wander (weak)`),
  plainer: { 'only biting what it touches and wandering': `
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  note: 'Camouflage on reed works on the ground the rig calls thicket, so the reed bed is thicket. The prey are Splodges that run from any bigger animal they see. Holding still is a pull that a stronger one overrides, so it needs no conditions: the pull to its kill is strong, and so is the push from a Gawp that is too near.',
  // a pond with reed beds along its bank, litter in the reeds that Splodges come for, and open ground behind
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 30, 45); for (const a of [0.6, 1.1, 1.57, 2.04, 2.54]) { const x = 100 + Math.cos(a) * 56, y = 30 + Math.sin(a) * 56; w.region('ground', 'thicket', x, y, 15); w.patch('litter', x, y, 12, { cap: 3, rate: 0.02, wear: 0, more: { bulky: true } }); }
    for (let i = 0; i < 6; i++) spawn(w, preset('Splodges', PREY), { x: 30 + w.rnd() * 140, y: 110 + w.rnd() * 70, energy: 0.4 }); const g = preset('Gawps', text); spawn(w, g, { x: 80, y: 170, energy: 0.6 }); spawn(w, g, { x: 120, y: 170, energy: 0.6 }); run(w, 1500); return killsBy(w, 'Gawps'); } });

entry({ name: 'Glumps', from: FROM, unit: 'Glimps killed in 1500 beats in the dark, of 8, by a female with her male', atLeast: 3,
  says: 'In the dark of the deep the big female turns to whatever she feels moving and runs it down. The tiny male goes to what he feels moving too; when it is a female he takes hold and rides her from then on; she feeds him when he begs, and they mate where they are',
  text: d(`
    feel movement → approach (sprinting)
    touch smaller creature → bite (strong)
    touch meat → bite
    feel gravid → lay
    always → wander (weak)
    Female
      touch male showing "Feed" → give             not when hungry
      touch male → mate                            only when fertile
    Dwarf
      touch female → cling                         not when clinging
      touch female → mate                          only when fertile
      feel hungry → show "Feed"                    only when clinging`),
  plainer: { 'only biting what it touches, wandering and breeding': `
    touch smaller creature → bite
    touch meat → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The dwarf is a form of one sex, given beside the text: half of a brood are dwarf males, and the founding male is one, in both versions. The side line says only that something moves, so the male finds a female by going to what moves and holding on when it is one. The sheet as settled has no glow. With no eyes, nose or whiskers a Glump notices the body of what it has killed by touch, and an act on what it touches now keeps it there.',
  // the deep, open water where it is always dark: Glimps that wander and feed, and one pair of Glumps
  run: (text, s) => { const w = new World(180, s, { light: 0.15, torus: true }); w.region('water', 'deep water', 90, 90, 400); w.patch('weed', 90, 90, 70, { cap: 10, rate: 0.03, wear: 0, more: { bulky: true } });
    for (let i = 0; i < 8; i++) spawn(w, preset('Glimps', PREY), { energy: 0.6 }); const g = preset('Glumps', text, { forms: { dwarf: { sex: 'male', sheet: { size: 0.7, grip: 'suckers', mouth: 'plain' } } }, breed: { eggs: 'a few large', mix: { male: 0, forms: { dwarf: 0.5 } } } });
    spawn(w, g, { x: 80, y: 90, sex: 'female', energy: 0.5 }); spawn(w, g, { x: 100, y: 90, sex: 'male', form: 'dwarf', energy: 0.6 }); run(w, 1500); return killsBy(w, 'Glumps'); } });

entry({ name: 'Snickets', from: FROM, unit: 'small animals brought to the nest alive in 1500 beats of night, of 6 Sippets', atLeast: 1,
  says: 'In the dark it follows scent up the wind. Close to its prey it rushes in and stings, takes up the tired animal and carries it to the nest, and sets it down there for the young to eat',
  text: d(`
    Mood
      Nest: Place, lingers until calmed
    touch a nest → raise Nest (quickly)
    smell smaller creature → approach                        not when carrying
    near smaller creature → approach (strong, sprinting)     not when carrying
    touch smaller creature tired → grab                      not when touch a nest
    touch smaller creature → sting                           not when carrying
    my Nest place → approach                                 only when carrying
    touch my Nest place → drop                               only when carrying
    touch meat → bite
    feel light → rest
    always → wander (wide)
    Young
      touch creature → bite`),
  plainer: { 'only biting what it touches and wandering': `
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  settled: 'reworked', why: 'The sheet was at fault, and a word was missing. At 0.8 no adult of the cast was "smaller" or could be carried, and a rear sting reaches only what is behind: the sheet as settled is 0.9 with the sting at the front. Both are needed: this text brings home none at 0.8, and none at 0.9 with the sting at the rear. On the settled sheet the first text passes too, 1.7. The text here is shorter and brings home 2.4: it grabs prey that is "tired", the word the first round added, where the first grabbed prey that was "hurt", and it no longer turns its back to sting.',
  note: 'The prey are six grown Sippets that run from anything bigger they see, which in the dark is only a few steps. Scent carries from upwind, as the rig has it, and the heat pits tell it when prey is near. Creeping is left out: nothing in the rig hears, so it gains nothing. No young are at the nest in the run, so their row is written and does not run.',
  // a dark, windy wood: a nest, two Snickets, and six Sippets about
  run: (text, s) => { const w = new World(220, s, { light: 0.15 }); w.windy = true; w.region('made', 'a nest', 110, 110, 5); w.patch('flower', 110, 110, 90, { cap: 10, rate: 0.05, wear: 0 }); const prey = []; for (let i = 0; i < 6; i++) prey.push(spawn(w, preset('Sippets', PREY), {}));
    const sp = preset('Snickets', text); spawn(w, sp, { x: 108, y: 110, energy: 0.6 }); spawn(w, sp, { x: 112, y: 110, energy: 0.6 }); const held = new Set(), home = new Set();
    for (let i = 0; i < 1500; i++) { step(w); for (const p of prey) { if (p.heldBy) held.add(p.id); else if (held.has(p.id) && p.alive && w.off(p, { x: 110, y: 110 })[2] < 12) home.add(p.id); } } return home.size; } });

entry({ name: 'Fidgets', from: FROM, unit: 'Grumbles brought down by an army of 8 in 1200 beats, of 2', atLeast: 1,
  says: 'The army travels together with no home. When one sees something big they all run at it, lock on and ride it, biting, until it falls, and then they eat. They go for any egg they see, and for their own kind from another home',
  text: d(`
    see bigger creature → approach (sprinting)
    touch bigger creature → bite (strong)
    see my group → stay near
    see my group → go the same way
    see egg → approach
    touch egg → bite
    see of another home → approach (sprinting)
    touch of another home → bite
    see meat → approach
    touch meat → bite
    touch form queen → give                        not when hungry
    always → wander (wide)
    Queen
      always → lay
      touch male → mate                            only when fertile
    Male
      touch form queen → mate                      only when fertile`),
  plainer: { 'only biting what it touches and wandering': `
    touch bigger creature → bite
    touch meat → bite
    touch egg → bite
    always → wander` },
  note: 'The prey are Grumbles that bite whatever small thing touches them, and swallow a Fidget that comes at the front. Locking on is the jaws\' doing and is the same in the plainer version. There is no queen, no egg and no second home in the run, so those rows are written and do not run. It did not pay in the first round, 1.4 against 0.9; after the rules were put right it does, and the text is unchanged.',
  // open heath with no edge to it, two Grumbles, and the army together some way off
  run: (text, s) => { const w = new World(260, s, { light: 1, torus: true }); for (const [x, y] of [[170, 90], [90, 190]]) spawn(w, preset('Grumbles', BITER), { x, y, energy: 0.7 });
    const sp = preset('Fidgets', text, { breed: { way: 'one breeder with helpers', breeder: 'queen' }, forms: { queen: { sheet: { brood: 0.6 } } } }); for (let i = 0; i < 8; i++) spawn(w, sp, { x: 30 + (i % 4) * 5, y: 30 + Math.floor(i / 4) * 5, home: 1, energy: 0.7 });
    run(w, 1200); return w.log.kills.filter((k) => k.kind === 'Grumbles' && k.by === 'Fidgets').length; } });

entry({ name: 'Galumphs', from: FROM, unit: 'large animals killed in 1500 beats, of a Lollop and a Clonk, with four Nubbins about', atLeast: 1,
  says: 'It ranges in long straight lines over wide country. When it is hungry it picks the biggest animal in sight, runs it down and breaks it open, shell or no shell, and stays to eat it',
  text: d(`
    see the biggest creature → approach (strong, sprinting)     only when a little hungry, not when see meat
    touch creature → bite (strong)                              only when a little hungry
    see meat → approach (strong)
    touch meat → bite
    see my kind → approach                                      only when fertile
    touch my kind → mate                                        only when fertile
    feel gravid → lay
    always → wander (wide)`),
  plainer: { 'only biting what it touches and wandering': `
    touch creature → bite
    touch meat → bite
    always → wander` },
  settled: 'reworked', why: 'It passed in the first round, 1.3 of 2, and failed after it, 0.9, because of one rule: an approach now stops beside what it goes to, and what has arrived stays only while nothing pulls as hard. Its wandering is at full strength, which is what makes it range, and that pull matched the hold: it walked on past the prey it had caught up with and over the body of its kill without eating. The brain follows the rule: the pulls to its prey and to meat are strong. With the Lollop\'s back still bristled the first text kills 0.9 and this one 1.1; on the settled sheets this one kills 1.3.',
  note: '"Very few" and "slow to breed" are settings of the species and of the world and are not counted here: one Galumph hunts alone. Its mating rows are written and do not run.',
  // wide open highland with no edge to it: one Lollop and one Clonk a long way apart, and a few Nubbins that are not worth its while
  run: (text, s) => { const w = new World(320, s, { light: 1, ground: 'rock', torus: true }); w.patch('plant', 160, 160, 150, { cap: 12, rate: 0.03, wear: 0 });
    spawn(w, preset('Lollops', PREY), { x: 60 + w.rnd() * 60, y: 200 + w.rnd() * 60 }); spawn(w, preset('Clonks', PREY), { x: 200 + w.rnd() * 60, y: 60 + w.rnd() * 60 }); for (let i = 0; i < 4; i++) spawn(w, preset('Nubbins', PREY), {});
    spawn(w, preset('Galumphs', text, { breed: { eggs: 'a few large' }, grown: 900 }), { x: 160, y: 160, energy: 0.6 }); run(w, 1500); return w.log.kills.filter((k) => k.by === 'Galumphs' && k.kind !== 'Nubbins').length; } });

entry({ name: 'Grumbles', from: FROM, unit: 'kinds of food it eats in one autumn, of four on offer: buried roots, fruit, small prey and another animal\'s larder', atLeast: 3,
  says: 'A slow loner led by its nose. It digs up roots, goes to the fruit when it is in season, empties a larder it comes on, and takes a small animal when one is close enough to catch',
  text: d(`
    smell plant → approach (strong)                           only when a little hungry
    touch plant → bite                                        only when a little hungry
    near smaller creature → approach (strong, sprinting)      only when a little hungry
    touch smaller creature → bite (strong)
    smell meat → approach (strong)
    touch meat → bite
    see my kind → approach                                    only when fertile
    touch my kind → mate                                      only when fertile
    feel gravid → lay
    always → wander (wide)
    Young
      see family older than me → stay near (close)`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  settled: 'reworked', why: 'Both the setting and the brain were at fault. The setting: its five Frizzles ate plants like any prey, and with their claws dug up the roots and emptied the fruit and the larder before the Grumble came; and the run was a third of an autumn, for a slow animal that has to come on each food by its nose. Frizzles are seed-eaters, so they are given seed, and the run is one autumn. The brain: its two rows of wandering pulled nearly as hard as its nose, so it drifted past what it smelled; the pulls to food are now strong. Neither is enough alone: the first text in the new setting eats 2.1 kinds, the new text in 1500 beats 2.2, and together 3.6.',
  note: 'One adult in one autumn. Sleeping through winter is a setting of the species and is not run. A young one keeps near family older than itself; that it learns her places is not written, since a place is remembered only by the one that raised the mood there. With claws it eats buried food where it lies, so there is no row for digging. A larder and fruit have no rows either: both are found by the nose like any other food. It took a Frizzle in six maps of ten over the autumn, though a Frizzle that sees it coming outruns it.',
  // heath in autumn, with a little of each food and not enough of any one: buried roots in one corner, a stand in fruit in another, a larder with two pieces in it, and five Frizzles on a patch of seed
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn', torus: true }); w.patch('root', 50, 55, 14, { cap: 3, rate: 0.004, wear: 0, more: { buried: true } }); w.patch('fruit', 150, 55, 12, { cap: 3, rate: 0.004, wear: 0, season: 'autumn' }); w.region('made', 'a larder', 150, 150, 6); for (let i = 0; i < 2; i++) w.item('plant', 148 + w.rnd() * 4, 148 + w.rnd() * 4, { type: 'store', kept: true });
    w.patch('seed', 50, 150, 30, { kind: 'seed', cap: 6, rate: 0.02, wear: 0 }); for (let i = 0; i < 5; i++) spawn(w, preset('Frizzles', SEEDER), { x: 25 + w.rnd() * 50, y: 125 + w.rnd() * 50 }); const g = spawn(w, preset('Grumbles', text, { breed: { sleep: 'adults sleep through a season', eggs: 'a few large' } }), { x: 100, y: 100, energy: 0.4 }), kinds = new Set(); let last = -1;
    for (let i = 0; i < 4800; i++) { step(w); if (g.alive && g.just['just ate'] !== last) { last = g.just['just ate']; const it = g.justWho['just ate']; if (it) kinds.add(it.B || it.of === 'Frizzles' ? 'prey' : it.kept ? 'larder' : it.type === 'fruit' ? 'fruit' : it.type === 'root' ? 'root' : 'other'); } } kinds.delete('other'); return kinds.size; } });

// ---------------- scavengers
entry({ name: 'Mooches', from: FROM, unit: 'Mooches that fed at one dead animal, of 5 scattered over the dunes', atLeast: 3,
  says: 'Each ranges far on its own, nose down. The one that finds a dead animal eats and calls, and the others come from a long way off and feed too. Between finds they pick up seed',
  text: d(`
    Signals
      Here!: a call heard far
    smell meat → approach (strong)
    touch meat → bite                    only when a little hungry
    touch meat → call "Here!"
    hear "Here!" → approach              only when a little hungry
    smell seed → approach                only when hungry
    touch seed → bite                    only when hungry
    touch plant → bite                   only when hungry
    always → wander (wide)`),
  plainer: { 'only eating what it touches and wandering': `
    touch meat → bite
    touch seed → bite
    touch plant → bite
    always → wander` },
  note: 'One bite of meat fills a Mooch, so each can feed once at a find; the count is how many of the five got there.',
  // open dunes with no edge to them and a little seed, five Mooches scattered, and one large animal that has died somewhere
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'sand', torus: true }); w.patch('seed', 150, 150, 140, { kind: 'seed', cap: 8, rate: 0.01, wear: 0 }); const sp = preset('Mooches', text), ms = []; for (let i = 0; i < 5; i++) ms.push(spawn(w, sp, { energy: 0.45 }));
    const body = w.item('the dead', w.rnd() * 300, w.rnd() * 300, { type: 'meat', left: 4, of: 'Lollops' }), fed = new Set(); for (let i = 0; i < 1000; i++) { step(w); for (const c of ms) if (c.alive && c.just['just ate'] >= w.t && c.justWho['just ate'] === body) fed.add(c.id); } return fed.size; } });

// a sandy shore that the sea covers and uncovers, food left at the edge of each falling tide, and two Scrumps that carry it off
const clonks = (text, s) => { const w = new World(240, s, { light: 1, ground: 'sand' }), tide = shore(w, 0.12), carriers = []; for (let i = 0; i < 2; i++) carriers.push(spawn(w, preset('Scrumps', CARRIER), { x: 70 + i * 100, y: 120 }));
  const sp = preset('Clonks', text), cs = [0, 1, 2].map((i) => spawn(w, sp, { x: 90 + i * 30, y: 130, sex: i ? 'female' : 'male', energy: 0.5 })), last = new Map(); let taken = 0;
  for (let i = 0; i < 1200; i++) { tide(); step(w); for (const c of carriers) { const v = c.just['just grabbed'] || 0, by = c.justWho['just grabbed']; if (v > (last.get(c.id) || 0)) { last.set(c.id, v); if (by && by.kind === 'Clonks') taken++; } } }
  return { bites: meals(cs), taken }; };
entry({ name: 'Clonks', from: FROM, unit: 'bites eaten by a male and two females over six tides', atLeast: 12,
  says: 'It plods to what the tide has left and eats it. When it sees an animal carrying food it goes over, takes the food and eats it. The females keep near the one male, and he goes for any other male',
  text: d(`
    see food left by the tide → approach
    see creature carrying → approach
    touch creature carrying → grab
    feel carrying → bite
    touch plant → bite
    touch meat → bite
    touch my kind → mate                  only when fertile
    feel gravid → lay
    always → wander (weak)
    Male
      see male → approach (strong)
      touch male → bite
    Female
      see male → stay near (far)`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    touch meat → bite
    always → wander` },
  also: { unit: 'pieces of food taken from an animal that was carrying them, over six tides', atLeast: 2, run: (text, s) => clonks(text, s).taken },
  note: 'The carriers are two Scrumps that pick up tide food and walk about with it. There is no second male, so the row that drives one off is written and does not run. With one male on a stretch of shore, a female that keeps near any male she sees keeps near him: no bond is needed. The sheet as settled has no hooks. The second count: 6.4 pieces taken from a carrier in a run. It adds little food: with the three rows for it taken out they eat 26.3 bites against 30.3. It eats what it has taken out of its own grip; when it put the food down first, the carrier picked it up again, and it was taken 71 times a run for no more food.',
  run: (text, s) => clonks(text, s).bites });

// ---------------- living off the others
// a marsh with one nest and its two hosts, food round the nest, and a Fib that arrives from a distance
const fibs = (text, s) => { const w = new World(200, s, { light: 1, ground: 'mud' }); w.region('made', 'a nest', 100, 100, 5, { by: 'Scrumps' }); w.patch('plant', 100, 100, 30, { cap: 8, rate: 0.06, wear: 0 });
  const host = preset('Scrumps', HOST, { breed: { way: 'alone' }, grown: 400 }); for (let i = 0; i < 2; i++) spawn(w, host, { x: 96 + i * 8, y: 100, energy: 0.8 });
  const f = spawn(w, preset('Fibs', text, { grown: 400 }), { x: 40, y: 100, sex: 'female', energy: 0.9 }), last = new Map(), fed = new Set(); f.gravid = 1;
  run(w, 1400, () => { for (const c of w.creatures) { if (c.kind !== 'Fibs' || c === f) continue; const v = c.just['just fed'] || 0, by = c.justWho['just fed']; if (v > (last.get(c.id) || 0)) { last.set(c.id, v); if (by && by.kind === 'Scrumps') fed.add(c.id); } } });
  return { young: w.creatures.filter((c) => c.kind === 'Fibs' && c !== f).length, fed: fed.size }; };
entry({ name: 'Fibs', from: FROM, unit: 'Fib young alive after 1400 beats, from one mated female near a nest of Scrumps', atLeast: 2,
  says: 'A female ready to lay goes quietly to another animal\'s nest, eats an egg there and lays her own. Her chicks hatch in it and beg as the host\'s own young do, and the hosts feed them',
  text: d(`
    see a nest → approach                      only when gravid
    touch a nest → lay                         only when gravid
    see egg → approach                         only when a little hungry
    touch egg → bite
    just grabbed → shed
    smell plant → approach                     only when hungry
    touch plant → bite
    see my kind → approach                     only when fertile
    touch my kind → mate                       only when fertile
    always → wander (weak)
    Young
      feel hungry → show "beg"`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch egg → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  also: { unit: 'Fib chicks that a host fed at least once', atLeast: 2, run: (text, s) => fibs(text, s).fed },
  note: 'The hosts are two Scrumps that lay alone in a nest the setting gives them, stay by it, and feed whatever shows "beg" there. The female starts mated, in both versions. The host\'s display is a public word, so the chick only has to use the same one. Nothing grabs a Fib in the run, so the row that sheds the tail is written and does not run. The second count: the hosts feed 10.6 chicks a run. The first count does not come from that. With the begging row taken out the hosts feed none and nearly as many young live, 18.4 against 20.1: a chick feeds itself from the moment it hatches, and the nest is in the middle of the food.',
  run: (text, s) => fibs(text, s).young });

};
