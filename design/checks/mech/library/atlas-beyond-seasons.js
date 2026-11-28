// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Beyond nature" and "Seasons, journeys and societies",
// and the ways of living through the year of design/life-cycles.md, section 7. See ../library.js for the form of an entry.
//
// Two things that are not part of the notation are carried in lines the reader skips, so that a plainer version can differ in them:
//   # Species: breeds alone; eggs wait for a season         the settings for a whole species, in the words of the vocabulary
//   # Body: size 0.7; fat 0.6                               differences from the body the entry gives
// They are read by setOf() below and handed to the rig as `breed` and as the sheet. Step 3.4 decided that these are chosen in the designer and are not written in a brain: an entry gives them beside its text.
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU, MIND, H }) => {
const ATLAS = 'neural-blocks.md, section 12, ', BEYOND = ATLAS + 'Beyond nature', DRAFT5 = ATLAS + 'Seasons, journeys and societies', YEAR = 'life-cycles.md, section 7';
const SET = { way: ['alone', 'in pairs', 'one breeder with helpers', 'both sexes in one', 'splitting'], cost: ['nothing', 'the mother dies after laying', 'the father dies after mating'], eggs: ['many small', 'a few large'], where: ['laid', 'kept inside until they hatch'], hatch: ['hatch at once', 'wait for a season'], lay: ['once, with everything', 'repeatedly'], sleep: ['adults sleep through a season', 'no sleep'] };
function setOf(text) { const breed = {}, sheet = {}; if (typeof text !== 'string') return { breed, sheet };
  for (const raw of text.split('\n')) { const t = raw.trim(); let m;
    if ((m = /^# Species: (.*)$/.exec(t))) for (const p of m[1].split(';').map((x) => x.trim()).filter(Boolean)) { let hit = false; for (const [k, opts] of Object.entries(SET)) if (opts.includes(p.replace(/^breeds /, ''))) { breed[k] = p.replace(/^breeds /, ''); hit = true; }
      const mx = /^brood mix: (\w+) ([\d.]+)(?: when (.+))?$/.exec(p); if (mx) { hit = true; const mix = { male: 0.5, forms: { [mx[1]]: +mx[2] } }; if (mx[3]) (breed.rule || (breed.rule = [])).push({ when: mx[3], mix }); else breed.mix = mix; } if (!hit) throw new Error('not a species setting: ' + p); }
    if ((m = /^# Body: (.*)$/.exec(t))) for (const p of m[1].split(';').map((x) => x.trim()).filter(Boolean)) { const b = /^(\w+) (\S+)$/.exec(p); if (!b) throw new Error('not a body choice: ' + p); sheet[b[1]] = isNaN(+b[2]) ? (b[2] === 'yes' ? true : b[2] === 'no' ? false : b[2]) : +b[2]; } }
  return { breed, sheet }; }
// a species from its text, with the settings and the body its text carries
const kindOf = (kind, text, sheet = {}, more = {}) => { const s = setOf(text); return species(kind, text, Object.assign({}, sheet, s.sheet), Object.assign({}, more, { breed: Object.assign({}, more.breed, s.breed) })); };
// A year cut short. The seasons are set by hand, so that a journey out and back fits in a few thousand beats. What is not eaten in its season is gone.
const turn = (w, season) => { w.fixedSeason = season; w.moment('the season just turned'); for (const it of w.items.slice()) if (it.patch && it.patch.season && it.patch.season !== season && !it.held) w.take(it); };
const alive = (cs) => cs.filter((c) => c.alive).length, meals = (cs) => cs.reduce((a, c) => a + c.meals, 0);

// ================ Seasons, journeys and societies: the journeys
const GRAZE = `
    smell plant → approach                 only when hungry
    touch plant → bite
    always → wander (weak)`;
// two grounds far apart: the home ground has food in spring and summer, the far ground in autumn and winter. Four animals start on the home ground as autumn begins
function outAndBack(text, s, o) { const w = new World(o.size, s, o.world || { light: 1 }); if (o.land) o.land(w);
  for (const [x, y] of o.home) for (const season of ['spring', 'summer']) w.patch('plant', x, y, o.r || 34, { cap: o.cap || 14, rate: 0.3, wear: 0, season }); for (const [x, y] of o.far) for (const season of ['autumn', 'winter']) w.patch('plant', x, y, o.r || 34, { cap: o.cap || 14, rate: 0.3, wear: 0, season });
  const kind = kindOf('Traveller', text, o.sheet), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: o.start[0] + (i % 2) * 6, y: o.start[1] + (i > 1 ? 6 : 0), energy: o.summer ? 0.4 : 0.7 })); if (o.after) o.after(w, cs);
  if (o.summer) { turn(w, 'summer'); run(w, o.summer); } turn(w, 'autumn'); run(w, o.autumn); turn(w, 'winter'); run(w, o.winter); turn(w, 'spring'); const before = meals(cs); run(w, o.spring); return meals(cs) - before; }
const across = (y) => [70, 190, 310, 430, 550].map((x) => [x, y]);

entry({ name: 'A long journey with no landmark', from: DRAFT5, unit: 'bites the four eat in the spring', atLeast: 8,
  says: 'In autumn they walk south across empty ground to where the winter food is, and in spring they walk north again and feed where they began',
  text: `
    see south → approach                   only when autumn
    see north → approach                   only when spring${GRAZE}`,
  plainer: { 'no journey': GRAZE, 'south in autumn, and no way back': `
    see south → approach                   only when autumn${GRAZE}` },
  note: 'With one patch of food at each end the travellers reached the right edge of the map in spring and were 150 away from the patch along it, having drifted in winter. A compass finds a latitude, not a place, so the grounds here are bands across the map.',
  // a year cut to 4600 beats. The summer food lies all along the north of the map and the winter food all along the south, 520 apart: a compass finds a latitude, not a place.
  // Those that stay in the north have nothing to eat from the start of autumn, for longer than a full belly lasts
  run: (text, s) => outAndBack(text, s, { size: 620, home: across(50), far: across(570), r: 45, cap: 6, start: [310, 50], sheet: { compass: true }, autumn: 1000, winter: 2200, spring: 1400 }) });

entry({ name: 'Wintering low', from: DRAFT5, unit: 'bites the four eat in the spring', atLeast: 8,
  says: 'In autumn they come down off the high ground, winter in the valley where the nights do not kill, and climb back in spring to the summer grazing',
  text: `
    see downhill → approach                only when autumn
    see uphill → approach                  only when spring${GRAZE}`,
  plainer: { 'stays high': GRAZE, 'comes down, and stays down': `
    see downhill → approach                only when autumn${GRAZE}` },
  // one hill with the summer grazing on top. Day and night are real here: a winter night on the top is cold enough to kill a bare-skinned animal, and in the valley it is not
  run: (text, s) => outAndBack(text, s, { size: 440, world: {}, land: (w) => w.hills.push({ x: 200, y: 220, r: 70, h: 1 }), home: [[200, 220]], far: [[405, 220]], start: [210, 220], autumn: 800, winter: 2000, spring: 1200 }) });

entry({ name: 'Follow the seasons', from: YEAR, unit: 'bites the four eat in the spring', atLeast: 8,
  says: 'They remember where they fed in summer and where they fed last winter, and go from the one to the other as the food comes and goes',
  text: `
    Moods
      Summer: Place, lingers until calmed
      Winter: Place, lingers until calmed
    touch plant → raise Summer (quickly)       only when summer
    touch plant → raise Winter (quickly)       only when winter
    my Winter place → approach                 only when autumn
    my Summer place → approach                 only when spring${GRAZE}`,
  plainer: { 'no memory of either ground': GRAZE, 'remembers the winter ground and not the summer one': `
    Mood
      Winter: Place, lingers until calmed
    touch plant → raise Winter (quickly)       only when winter
    my Winter place → approach                 only when autumn${GRAZE}` },
  note: 'The source says only "move between biomes as food comes and goes". It is written here with two remembered places. The setting gives each animal the memory of where it wintered last year; the summer ground it learns for itself in the 300 beats of summer the test begins with. A first-year animal has no winter ground to go to: that would need a leader to follow, which is another behaviour.',
  // a grassland with food in spring and summer and a marsh with food in autumn and winter, 470 apart on no line of the compass
  run: (text, s) => outAndBack(text, s, { size: 500, home: [[80, 80]], far: [[420, 400]], start: [80, 80], summer: 300, autumn: 1000, winter: 2200, spring: 1400, after: (w, cs) => cs.forEach((c) => { if ('Winter' in c.moods) { c.places.Winter = { x: 420, y: 400 }; c.moods.Winter = 1; c.on.Winter = true; } }) }) });

// ================ Beyond nature
entry({ name: 'A flock that follows the player', from: BEYOND, unit: 'bites the six eat in 1500 beats', atLeast: 12,
  says: 'Young that grew up beside the keeper keep near the keeper for life, and are led across empty ground to food they could not have found',
  text: `
    Mood
      Tame: lingers until calmed
    see my keeper → raise Tame                 only when young
    see my keeper → stay near (close)          only when Tame${GRAZE}`,
  plainer: { 'never tamed': GRAZE },
  // six hatch beside the keeper. After 200 beats the keeper walks 300 away, at less than their walking pace, to a patch of food out of their sight and smell, and stays there
  run: (text, s) => { const w = new World(500, s, { light: 1 }); w.keeper = { x: 100, y: 250 }; const kind = kindOf('Flock', text, {}, { grown: 150 }), cs = []; for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 240 + w.rnd() * 20, age: 0, energy: 0.6 }));
    w.patch('plant', 400, 250, 20, { cap: 14, rate: 0.5, wear: 0 }); run(w, 1500, (w, i) => { if (i > 200 && w.keeper.x < 400) w.keeper.x += 0.4; }); return meals(cs); } });

entry({ name: 'Trained individuals', from: BEYOND, unit: 'beats spent at the rocks, of the 400 after it is set down half way', atLeast: 150, seeds: 20,
  says: 'It is drawn as much to rocks as to scrub. Ten times the keeper sets it down near the rocks and touches it as it reaches them. Set down half way between the two, it goes to the rocks',
  settled: 'fair setting', why: 'A habit is now rewarded only for the pull that led. The first text had the two habits weak under a wander of ordinary strength, so neither ever led and neither was trained; the wander is the weak one now. The count was bites of food that could be seen from where it was set down, which the untrained animal found as well; it is now where the animal goes.',
  text: `
    see rock → approach (habit)
    see scrub → approach (habit)
    always → wander (weak)`,
  plainer: { 'the same instincts, not marked as habits': `
    see rock → approach
    see scrub → approach
    always → wander (weak)` },
  // rocks to the west and scrub to the east, each 40 from the middle. Ten times in 600 beats it is set down 20 beyond the rocks, out of sight of the scrub, and the keeper touches it once as it reaches them.
  // Then it is set down half way between the two, in sight of both
  run: (text, s) => { const w = new World(400, s, { light: 1 }), rock = w.region('ground', 'rock', 160, 200, 10); w.region('ground', 'scrub', 240, 200, 10); const c = spawn(w, kindOf('Pupil', text), { x: 140, y: 200, energy: 0.9 }); let done = false;
    run(w, 600, (w, i) => { if (i % 60 === 0) { c.x = 140; c.y = 196 + w.rnd() * 8; done = false; } if (!done && w.off(c, rock)[2] < rock.r) { MIND.keeper.touch(w, c); done = true; } }); c.x = 200; c.y = 200; let at = 0; run(w, 400, (w) => { if (w.off(c, rock)[2] < rock.r + 3) at++; }); return at; } });

// ================ Seasons, journeys and societies: water
const SHORE = `
    see the tide line → stay near (far apart)
    touch food left by the tide → bite
    always → wander (weak)`;
entry({ name: 'Following the tide out', from: DRAFT5, unit: 'alive after sixteen tides, of 3', atLeast: 2.5,
  says: 'As the tide falls they go out over the flat and feed on what it leaves at the low-water mark; when it turns they make for the shore ahead of the water',
  text: `
    see deeper → go along (creeping)           only when tide falling
    see food left by the tide → approach
    see shallower → approach (strong)          only when tide rising${SHORE}`,
  plainer: { 'takes no notice of the tide': `
    see food left by the tide → approach${SHORE}` },
  note: '"See deeper → go along" does nothing in the rig: go along follows an edge, a bank, a wall or a trail of marks, and a direction is none of these. The source says it should follow the tide line. The sight of the food is what takes them out. Being caught by the tide kills slowly: one that takes no notice of it eats more than twice as fast while it lives (133 bites against 55 in twelve tides, for three) and is dead by about the twelfth tide. Counted in bites over twelve tides the behaviour loses; counted in lives it wins.',
  // a round bay whose water reaches 80 from its middle at high tide and 44 at low. Each time the tide begins to fall, food is left along the low-water mark. Waders on stilts, which drown out of their depth
  run: (text, s) => { const w = new World(300, s, { light: 1 }); w.tidal = true; w.t = 50; w.region('water', 'still water', 150, 150, 80, { tidal: true }); const kind = kindOf('Wader', text, { mover: 'longLegs' }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 150 + Math.cos(i * 2.1) * 92, y: 150 + Math.sin(i * 2.1) * 92, energy: 0.6 }));
    run(w, 3200, (w) => { if (w.t % 200 === 50) for (let n = w.items.filter((it) => it.tide).length; n < 14; n++) { const a = w.rnd() * TAU, d = 46 + w.rnd() * 10; w.item('plant', 150 + Math.cos(a) * d, 150 + Math.sin(a) * d, { tide: true, left: 0.5 }); } }); return alive(cs); } });

const FISH = `
    see female → approach                      only when male, only when fertile
    touch female → mate                        only when male
    touch male → mate                          only when female
    see deeper → approach                      not when in water
    smell plant → approach                     only when hungry
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Breeding at the head of a brook', from: DRAFT5, unit: 'young alive after 1500 beats', atLeast: 3,
  settled: 'fair setting', why: 'It did what it says on every map looked at: the egg-eater got none of the eggs laid at the head of the brook and most of those laid in the pool (0 eaten against 23 and 29). But one egg-eater could not keep up with two layers on every map, and the difference was lost in the noise. The big pool now has two.',
  says: 'Once she is carrying eggs she swims up the brook against the current until the current ends in a shallow pool, and lays there, far from the egg-eater in the big pool',
  text: `
    see upstream → approach (strong)           only when gravid
    touch shallows → lay                       only when gravid, not when in a current${FISH}`,
  plainer: { 'lays where she is': `
    feel gravid → lay${FISH}` },
  note: 'The source writes "on shallows, no upstream → lay". The rig reads "see no upstream" as "see upstream": "no" is not applied to a direction. It is written here as "not when in a current", which the vocabulary has. The pull of "upstream" is as strong as the current is fast (the rig does not make it a unit arrow), so in slack water it is barely felt.',
  // a big pool with a slow current, a brook 190 long running into it, and a shallow pool with no current at the brook's head. Two egg-eating fish live in the big pool
  run: (text, s) => { const w = new World(340, s, { light: 1 }); w.region('water', 'running water', 70, 150, 45, { flow: [-0.1, 0] }); for (let x = 112; x <= 300; x += 12) w.region('water', 'running water', x, 150, 9, { flow: [-0.4, 0], depth: 0.5 }); w.region('water', 'shallows', 312, 150, 13);
    w.patch('plant', 70, 150, 36, { cap: 10, rate: 0.2, wear: 0 }); w.patch('plant', 312, 150, 10, { cap: 5, rate: 0.2, wear: 0 });
    const pike = species('Pike', `
      see egg → approach
      touch egg → bite
      see deeper → approach                    not when in water
      always → wander (weak)`, { mover: 'fins', size: 1.1 }); spawn(w, pike, { x: 60, y: 150 }); spawn(w, pike, { x: 84, y: 150 });
    const kind = kindOf('Trout', text, { mover: 'fins', sideLine: true }, { grown: 300 }), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 60 + i * 8, y: 140 + (i % 2) * 16, energy: 0.9, sex: i % 2 ? 'male' : 'female' })); run(w, 1500); return w.creatures.filter((c) => c.kind === 'Trout' && !cs.includes(c)).length; } });

const PAIR = `
    see female → approach                      only when male, only when fertile
    touch female → mate                        only when male
    touch male → mate                          only when female${GRAZE}`;
entry({ name: 'Breeding on the spring flood', from: DRAFT5, unit: 'young alive 1200 beats after the flood', atLeast: 2,
  settled: 'fair setting', why: 'On some maps a pair did not meet until the food was gone, mated only after the flood and laid a full clutch then, whichever way it was written; that chance hid the difference. Each pair now starts side by side.',
  says: 'She carries her eggs through the dry spell and lays them all on the day the water rises, so that the young hatch into the flush of food the flood brings',
  text: `
    # Species: once, with everything
    Mood
      Ready: lingers a while
    the water just rose → raise Ready (quickly)
    feel gravid → lay                          only when Ready${PAIR}`,
  plainer: { 'lays as soon as she is gravid': `
    # Species: once, with everything
    feel gravid → lay${PAIR}` },
  note: 'The rig has no link between a flood and food, so the setting supplies it: nothing grows until the water rises, and then there is plenty. The species lays once, with everything; with repeated laying a female that has waited 1800 beats without food has nothing left to make eggs from. The moment lasts four beats, so Ready has to be raised quickly; raised at the ordinary rate it never comes on.',
  // two pairs, each pair side by side, on dry ground with nothing to eat. After 1800 beats, longer than a hatchling lasts unfed even from a late mating, the flood comes and food with it
  run: (text, s) => { const w = new World(160, s, { light: 1 }); w.region('water', 'a pool left by tide or flood', 80, 80, 45, { flood: true, depth: 0.3 }); const kind = kindOf('Flooder', text), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 70 + (i % 2) * 3, y: 70 + (i > 1 ? 20 : 0), energy: 0.9, sex: i % 2 ? 'male' : 'female' }));
    run(w, 1800); w.flooding(true); w.patch('plant', 80, 80, 40, { cap: 20, rate: 0.5, wear: 0 }); run(w, 1200); return w.creatures.filter((c) => !cs.includes(c)).length; } });

const HUNTER = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`, LISTENER = `
    hear a call → approach${HUNTER}`, hunterBody = { size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 };
const FLEE = `
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (sprinting)
    feel Fear → wander (sprinting)`;
entry({ name: 'Decoys', from: BEYOND, unit: 'alive after 600 beats, of 10', atLeast: 8,
  settled: 'cut', why: 'One that goes to meet the hunter is one more kill: fewer are alive with decoys than when all run. A decoy changes which one dies, and a hunter here is not satisfied with one, so nothing is saved. That would hold in the game too, unless what the decoy saves is worth more than the decoy, which a head count of one kind cannot show.',
  says: 'One in ten is born a decoy. When a hunter comes the rest run, and the decoy goes to meet it, calling',
  text: `
    Moods
      Decoy: Born with 0.1
      Fear: lingers a long time
    see bigger creature → approach             only when Decoy
    see bigger creature → call "Here" (strong) only when Decoy
    see bigger creature → raise Fear (quickly) not when Decoy
    see bigger creature → move away (sprinting)   not when Decoy
    feel Fear → wander (sprinting)${GRAZE}`,
  plainer: { 'no decoys: all run': `
    Mood
      Fear: lingers a long time${FLEE}${GRAZE}` },
  note: 'The decoy goes to the hunter, is killed in a few bites, and the hunter goes on to the rest. It changes which one dies and not how many. As sketched it would need a decoy that is hard to kill, or a hunter that is satisfied with one.',
  // ten grazing together in open country, and one hunter that comes to a call as well as to what it sees
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = kindOf('Herd', text, { size: 0.85 }), cs = []; for (let i = 0; i < 10; i++) cs.push(spawn(w, kind, { x: 180 + w.rnd() * 40, y: 180 + w.rnd() * 40 })); w.patch('plant', 200, 200, 40, { cap: 20, rate: 0.3, wear: 0 });
    spawn(w, species('Hunter', LISTENER, hunterBody), { x: 80, y: 200, heading: 0, energy: 0.9 }); run(w, 600); return alive(cs); } });

entry({ name: 'Lighthouses', from: BEYOND, unit: 'pieces of food in the larder after 2400 beats', atLeast: 6,
  says: 'A few are born beacons: they stand at home and call. The rest go out for food, and when they are carrying they make for the call and put the food in the larder',
  text: `
    Mood
      Beacon: Born with 0.15
    Signals
      Home: a call heard far
    always → hold still                        only when Beacon
    always → call "Home"                       only when Beacon
    hear "Home" → approach (strong)            only when carrying, not when Beacon
    touch a larder → drop                      only when carrying
    touch plant → bite                         only when hungry
    touch food to carry → grab                 not when Beacon
    see food to carry → approach               not when carrying, not when Beacon
    see a larder → approach                    only when carrying
    always → wander`,
  plainer: { 'no beacons: they look for home by eye': `
    touch a larder → drop                      only when carrying
    touch plant → bite                         only when hungry
    touch food to carry → grab
    see food to carry → approach               not when carrying
    see a larder → approach                    only when carrying
    always → wander` },
  // eight hatch at a larder. The food lies in a ring 120 to 150 away, from where the larder cannot be seen but a loud call can be heard. Chance decides which of them are beacons, and on some maps none is
  run: (text, s) => { const w = new World(500, s, { light: 1 }); w.region('made', 'a larder', 250, 250, 7); const kind = kindOf('Carrier', text, { voice: 1, eyeSize: 0 }); for (let i = 0; i < 8; i++) spawn(w, kind, { x: 246 + w.rnd() * 8, y: 246 + w.rnd() * 8, energy: 0.9 });
    for (let i = 0; i < 60; i++) { const a = w.rnd() * TAU, d = 120 + w.rnd() * 30; w.item('plant', 250 + Math.cos(a) * d, 250 + Math.sin(a) * d, { left: 0.5 }); } run(w, 2400); return w.items.filter((it) => it.kept).length; } });

entry({ name: 'A population on one clock', from: BEYOND, unit: 'beats lived, of 1500', atLeast: 600,
  settled: 'needs', why: 'Hurrying a rhythm does not bring animals into step: on four maps the eight were 0.61 of the way from evenly split to all together with the call, and 0.52 without it. It needs a rule by which a rhythm that is hurried falls into step with the one that hurries it; and for being in step to pay, a hunter that is full after a kill. It is the same finding as Breeding all at once.',
  says: 'Each has a slow rhythm of its own: out to feed for half of it, shut in its shell for the other half. Those that are out call, the call hurries those that are in, and before long they all come out together and all shut together',
  text: `
    Mood
      Out: Rhythm 160
    always → call "Out"                        only when Out
    hear "Out" → hurry Out (quickly)           not when Out
    always → hide                              not when Out
    smell plant → approach                     only when Out
    touch plant → bite                         only when Out
    always → wander (weak)                     only when Out`,
  plainer: { 'each on its own clock': `
    Mood
      Out: Rhythm 160
    always → hide                              not when Out
    smell plant → approach                     only when Out
    touch plant → bite                         only when Out
    always → wander (weak)                     only when Out` },
  note: 'Against a hunter that hunts by eye, coming out together did not lengthen lives. The hunter kills no faster than it can find them either way, so there is no swamping it. Against a hunter that also comes to calls it was far worse (516 beats lived against 1058): the call that keeps them in step gives them away.',
  // eight with shells on their backs, about a patch of food, and a hunter that never stops hunting. Shut in its shell an animal cannot be seen
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = kindOf('Clam', text, { skinBack: 'shell' }), cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { x: 120 + w.rnd() * 60, y: 120 + w.rnd() * 60 })); w.patch('plant', 150, 150, 40, { cap: 20, rate: 0.3, wear: 0 });
    spawn(w, species('Hunter', HUNTER, hunterBody), { x: 150, y: 40, heading: Math.PI / 2, energy: 0.9 }); return hunted(w, cs, 1500); } });

const BOLT = `
    see bigger creature → raise Fear (quickly)
    see bigger creature → move away (sprinting)
    my Home place → approach (strong, sprinting)   only when Fear`, SENTRY = (heard) => `
    Moods
      Watch: Born with 0, each with its own kick-in point, lingers a while
      Fear: lingers a long time
      Home: Place, lingers until calmed
    Signals
      Alarm: a call heard far
    see no my kind showing "Watch" → raise Watch (slowly)    not when hungry, not when Fear
    always → show "Watch"                      only when Watch
    always → hold still                        only when Watch, not when Fear
    see bigger creature → call "Alarm" (strong)   only when Watch
    ${heard}${BOLT}
    smell plant → approach                     not when Watch, not when Fear
    touch plant → bite                         not when Watch, not when Fear
    always → wander (weak)                     not when Watch`;
entry({ name: 'One sentinel at a time', from: DRAFT5, unit: 'beats lived, of 600', atLeast: 500,
  says: 'One stands with its head up, showing that it is on watch, while the others feed with their heads down. When it sees a hunter it calls, and they all bolt for the burrow. When it grows hungry it goes back to feeding and another takes the watch',
  settled: 'needs', why: 'It is written so that it does what the source means: each has its own kick-in point for the watch, so one watches at a time, and the alarm raises fear and sends them to their burrow. (The source has them "move away" at the alarm, which is away from the caller, and has all of them watch at once.) It still does not pay: 443 beats lived against 397 with no sentinel, inside the noise, and in the open with no burrow 449 against 519. It needs a hunter that a head start saves them from. The stock hunter takes about one of five in 600 beats whether they see it coming at 15 or at 45.',
  text: SENTRY('hear "Alarm" → raise Fear (quickly)'),
  plainer: { 'no sentinel: each looks out for itself': `
    Moods
      Fear: lingers a long time
      Home: Place, lingers until calmed${BOLT}
    smell plant → approach                     not when Fear
    touch plant → bite                         not when Fear
    always → wander (weak)`, 'as the source writes it: at the alarm they move away': SENTRY('hear "Alarm" → move away (sprinting)') },
  note: 'As the source sketches it (show when nobody is showing) all five start and stop together: in 1500 beats all five were on watch on 439 and exactly one on 163. With each given its own kick-in point exactly one is on watch on 1057 of 1500.',
  // five on a thick patch of food, heads down: an animal that is eating sees only what is near. Their burrow, too small for the hunter, is 65 away. After 300 beats a hunter comes from far off on the other side
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = kindOf('Grazer', text, { size: 0.85, eyeSize: 0.7 }), cs = []; w.region('shelter', 'a burrow', 265, 200, 6, { maxSize: 1.1 }); for (let i = 0; i < 5; i++) { const c = spawn(w, kind, { x: 190 + w.rnd() * 20, y: 190 + w.rnd() * 20, energy: 0.6 }); c.places.Home = { x: 265, y: 200 }; c.moods.Home = 1; c.on.Home = true; cs.push(c); } w.patch('plant', 200, 200, 14, { cap: 30, rate: 0.6, wear: 0 });
    run(w, 300); spawn(w, species('Hunter', HUNTER, hunterBody), { x: 90, y: 200, heading: 0, energy: 0.9 }); return hunted(w, cs, 600); } });

entry({ name: 'Toll gates', from: BEYOND, unit: 'times it is fed in six days', atLeast: 30,
  settled: 'cut', why: 'The world has no gap too narrow to pass, and the vocabulary has no way to step to one side: "move away" backs along the line the traveller wants to walk. The keeper is fed about as often when it never moves, and the travellers starve at the gate either way.',
  says: 'A big animal sits in the one narrow gap between where the small ones sleep and where they feed. One that is stopped by it gives it food; it steps back for a moment, and the small one goes through',
  text: `
    Mood
      Paid: lingers briefly
    see a crossing → approach                  not when Paid
    touch a crossing → hold still              not when Paid
    just fed → raise Paid (quickly)
    see smaller creature → move away           only when Paid`,
  plainer: { 'sits in the gap and never steps aside': `
    see a crossing → approach
    touch a crossing → hold still` },
  note: 'The source says "in a narrow gap → hold still". The vocabulary has no word for a narrow gap; "a crossing" is used. Paid has to be raised quickly: the moment of being fed is short, and at the ordinary rate the mood never comes on. The travellers are part of the setting: they give to whatever is bigger and stops them. Stepping back does not clear the way. "Move away" takes the keeper straight back from the one that paid, along the line that one wants to travel, and a body cannot pass a bigger one; the vocabulary has no way to step to one side. So most travellers starve at the gate either way: on three maps 2, 4 and 1 of 4 were alive at the end, against 0, 1 and 1 when the keeper never moves.',
  // two cliffs with a gap four wide between them. Four small travellers sleep on one side and feed on the other, going over each dawn and back each dusk
  run: (text, s) => { const w = new World(300, s, { light: 1 }); w.region('made', 'a wall', 150, 352, 200, { solid: true }); w.region('made', 'a wall', 150, -52, 200, { solid: true }); w.region('ground', 'bare ground', 150, 150, 1, { crossing: true }); w.patch('plant', 215, 150, 10, { cap: 10, rate: 0.3, wear: 0 });
    const k = spawn(w, kindOf('Keeper', text, { size: 1.5, eyes: 'stalk' }), { x: 150, y: 150, energy: 0.6 }), trav = species('Traveller', `
      Moods
        Home: Place, lingers until calmed
        Feast: Place, lingers until calmed
      my Feast place → approach                only when day
      my Home place → approach                 only when night
      touch plant → bite
      touch bigger creature → give             only when stuck
      always → wander (weak)`, { size: 0.8 });
    for (let i = 0; i < 4; i++) { const c = spawn(w, trav, { x: 84 + i * 4, y: 148 + (i % 2) * 4, energy: 0.9 }); c.places.Home = { x: c.x, y: c.y }; c.places.Feast = { x: 215, y: 150 }; for (const m of ['Home', 'Feast']) { c.moods[m] = 1; c.on[m] = true; } }
    let fed = 0, last = -1; run(w, 2400, () => { const j = k.just['just fed']; if (j !== undefined && j !== last) { fed++; last = j; } }); return fed; } });

entry({ name: 'A raid on a signal', from: BEYOND, unit: 'eggs the six eat in 1200 beats', atLeast: 12,
  says: 'The first to find the guarded nest stops short of it and calls. The others come to the call and wait with it. When enough calls have been heard one of them gives the word, and they all go in together',
  settled: 'needs', why: 'Written as the source writes it, it does less than going in one by one: 4.6 eggs against 10.7. Two things are missing. A Count counts every call, so it is a wait and not a number of raiders: it needs a count of different callers. A quorum written with a count that lingers only a while (Count 16, lingers a while, and a second mood to keep the raid going) did worse, 0.9 eggs. And the guards do not stop a lone raider: six that go in singly lose about one and eat a third of the eggs, so waiting only costs time. It needs guards that one raider cannot get past.',
  text: `
    Mood
      Ready: Count 12, lingers a long time
    Signals
      Muster: a call heard far
      Go: a call heard far
    smell a stranger's "Nest" → call "Muster"          not when Ready
    smell a stranger's "Nest" → hold still             not when Ready, not when hear "Go"
    hear "Muster" → approach                           not when Ready
    hear "Muster" → raise Ready
    always → call "Go"                                 only when Ready
    smell a stranger's "Nest" → approach               only when Ready
    smell a stranger's "Nest" → approach               only when hear "Go"
    near egg → approach
    touch egg → bite
    always → wander`,
  plainer: { 'each goes in as it finds the nest': `
    smell a stranger's "Nest" → approach
    near egg → approach
    touch egg → bite
    always → wander` },
  // a nest of thirty eggs with two big guards that go for whatever comes near, and mark the place. Six small raiders start scattered 80 to 140 away
  run: (text, s) => { const w = new World(400, s, { light: 1 }); w.region('made', 'a nest', 200, 200, 6); for (let i = 0; i < 30; i++) w.item('egg', 196 + w.rnd() * 8, 196 + w.rnd() * 8, { of: 'Owner', left: 0.25 });
    const guard = species('Owner', `
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      see a nest → stay near (close)
      always → mark "Nest"`, { size: 1.25, mouth: 'jaws', eyes: 'stalk' }); spawn(w, guard, { x: 196, y: 200 }); spawn(w, guard, { x: 204, y: 200 });
    const kind = kindOf('Raider', text, { size: 0.8 }), cs = []; for (let i = 0; i < 6; i++) { const a = w.rnd() * TAU, d = 80 + w.rnd() * 60; cs.push(spawn(w, kind, { x: 200 + Math.cos(a) * d, y: 200 + Math.sin(a) * d, energy: 0.6 })); } run(w, 1200); return meals(cs); } });

// ================ Seasons, journeys and societies: hunting, colonies and homes
const ring = (w, n, x, y, r0, r1, put) => { for (let i = 0; i < n; i++) { const a = w.rnd() * TAU, d = r0 + w.rnd() * (r1 - r0); put(x + Math.cos(a) * d, y + Math.sin(a) * d, i); } };
const young = (w, cs) => w.creatures.filter((c) => c.kind === cs[0].kind && !cs.includes(c)).length, eggsOf = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;
const EGGER = `
    see egg → approach
    touch egg → bite
    always → wander (weak)`;

entry({ name: 'Hunting from downwind', from: DRAFT5, unit: 'kills of 6 in 900 beats', atLeast: 1, seeds: 20,
  settled: 'fair setting', why: 'Nothing is changed but the level. It pays: more than twice the kills of the same hunter led by its eyes. Two kills was a guess made before it was ever run; one kill in a night says the behaviour is there.',
  says: 'On a dark, windy night it creeps up the scent of its prey. It can only smell what is upwind of it, so it always comes from the side its prey cannot smell, and its tongue reaches them before they know',
  text: `
    smell smaller creature → approach (creeping)
    see smaller creature facing me → hold still
    touch smaller creature → bite
    always → wander (weak)`,
  plainer: { 'goes by what it sees, from any side': `
    see smaller creature → approach (creeping)
    touch smaller creature → bite
    always → wander (weak)` },
  note: 'The plainer version is the same hunter led by its eyes, which see little on a dark night; so this shows a nose at night as much as it shows the wind. A hunter with another sense that works in the dark would be the fairer rival, and needs another body. It pays (1.3 kills against 0.5) and falls short of the two kills that were set as its level before it was run.',
  // a dark night with a steady wind. Six small prey that bolt from the smell of anything big, which reaches them from upwind at 45 and from any side at 12. The hunter has a tongue, which strikes from farther than that, and swallows them whole
  run: (text, s) => { const w = new World(260, s, { light: 0.15, torus: true }); w.windy = true; w.wind = [1, 0]; const prey = species('Prey', `
      Mood
        Fear: lingers a while
      smell bigger creature → raise Fear (quickly)
      smell bigger creature → move away (sprinting)
      feel Fear → wander (sprinting)
      always → wander (weak)`, { size: 0.7, length: -0.3 }), ps = []; ring(w, 6, 130, 130, 30, 110, (x, y) => ps.push(spawn(w, prey, { x, y })));
    spawn(w, kindOf('Stalker', text, { size: 1.5, mouth: 'tongue', eyes: 'forward' }), { x: 130, y: 130, energy: 0.9 }); run(w, 900); return ps.filter((c) => !c.alive).length; } });

entry({ name: 'A colony that lasts one year', from: DRAFT5, unit: 'eggs and young gained in the first 600 beats of spring', atLeast: 6,
  says: 'In autumn the brood changes to founders. They lie up through the winter while the food is gone, and in spring each of them digs in and lays',
  text: `
    # Species: breeds alone; brood mix: founder 0.1; brood mix: founder 0.9 when autumn
    smell plant → approach                     only when hungry
    touch plant → bite
    always → wander (weak)
    Founder
      always → rest                            only when winter
      always → lay                             not when winter
      always → dig                             only when spring`,
  plainer: { 'the same brood all year': `
    # Species: breeds alone; brood mix: founder 0.1
    smell plant → approach                     only when hungry
    touch plant → bite
    always → wander (weak)
    Founder
      always → rest                            only when winter
      always → lay                             not when winter
      always → dig                             only when spring`, 'founders that do not lie up': `
    # Species: breeds alone; brood mix: founder 0.1; brood mix: founder 0.9 when autumn
    smell plant → approach                     only when hungry
    touch plant → bite
    always → wander (weak)
    Founder
      always → lay                             not when winter
      always → dig                             only when spring` },
  note: 'The source has the founders rest "at my Home place" and the workers die of age. Here the year is cut to 3100 beats, nobody dies of age, and the founders rest where winter finds them. The rule on the brood mix is a species setting, which the notation cannot write.',
  // a year cut short: 700 beats of autumn with food, 1800 of winter with none, 600 of spring. One founder and three workers at the start
  run: (text, s) => { const w = new World(200, s, { light: 1 }); for (const season of ['autumn', 'spring']) w.patch('plant', 100, 100, 40, { cap: 8, rate: 0.1, wear: 0, season }); const kind = kindOf('Wasp', text, {}, { grown: 300, forms: { founder: { sheet: { fat: 0.5 } } } }), cs = [spawn(w, kind, { x: 100, y: 100, energy: 0.9, form: 'founder' })]; for (let i = 0; i < 3; i++) cs.push(spawn(w, kind, { x: 94 + i * 6, y: 106, energy: 0.9 }));
    turn(w, 'autumn'); run(w, 700); turn(w, 'winter'); run(w, 1800); turn(w, 'spring'); const before = w.creatures.length + eggsOf(w, 'Wasp'); run(w, 600); return w.creatures.length + eggsOf(w, 'Wasp') - before; } });

const HIVE = `
    smell plant → approach                     only when hungry
    touch plant → bite
    always → wander (weak)`;
// a home of one breeder and five workers about a patch of food. The breeder dies part of the way through. The count is what the home has gained at the end
function hive(text, s, o) { const w = new World(160, s, { light: 1 }); w.patch('plant', 80, 80, 22, { cap: 5, rate: 0.05, wear: 0 }); const kind = kindOf('Hive', text, {}, { grown: 2500, forms: { breeder: { sheet: { brood: 0.6 } }, worker: { sheet: {} } } }), q = spawn(w, kind, { x: 80, y: 80, energy: 0.9, form: 'breeder', home: 1 }), cs = [q];
  for (let i = 0; i < 5; i++) cs.push(spawn(w, kind, { x: 72 + i * 4, y: 86, energy: 0.9, form: 'worker', home: 1 })); run(w, o.dies); MIND.die(w, q, null); const before = w.creatures.length + eggsOf(w, 'Hive'); run(w, o.after); return w.creatures.length + eggsOf(w, 'Hive') - before; }
entry({ name: 'A queen\'s mark', from: DRAFT5, unit: 'eggs and young gained in the 600 beats after the breeder dies', atLeast: 4,
  settled: 'merged', why: 'The mark does what it says: workers that never lay leave nothing when the breeder dies, and those held back by her mark lay once it fades. Against a home where every one lays from the start it gains nothing, because holding back is worth only what one breeder with helpers is worth. What is left is the succession, and A queen replaced is the same thing done better, with a breeder\'s body: keep that one.',
  says: 'The breeder marks the home, and while the workers can smell her mark they do not lay. When she dies the mark fades, and they begin',
  text: `
    # Species: breeds alone; brood mix: worker 1
    Signals
      Queen: a mark that fades soon${HIVE}
    Breeder
      always → mark "Queen"
      always → lay
    Worker
      always → lay                             not when smell "Queen"`,
  plainer: { 'workers that never lay': `
    # Species: breeds alone; brood mix: worker 1
    Signals
      Queen: a mark that fades soon${HIVE}
    Breeder
      always → mark "Queen"
      always → lay`, 'every one lays, mark or no mark': `
    # Species: breeds alone; brood mix: worker 1${HIVE}
    Breeder
      always → lay
    Worker
      always → lay` },
  note: 'The mark does what it says: the workers lay once the breeder is dead and her mark has faded, and a home whose workers never lay gains nothing. But a home where every one lays from the start gains as much. Holding the workers back has no gain of its own in the rig: the open finding on one breeder with helpers, again.',
  run: (text, s) => hive(text, s, { dies: 600, after: 600 }) });

entry({ name: 'A queen replaced', from: DRAFT5, unit: 'eggs and young gained in the 600 beats after the breeder dies', atLeast: 6,
  says: 'When the breeder dies her mark fades. A worker that smells no mark slowly changes, grows into a breeder, marks the home herself, and lays',
  text: `
    # Species: breeds alone; brood mix: worker 1
    Mood
      Heir: For life breeder, lingers until calmed
    Signals
      Queen: a mark that fades soon
    smell no "Queen" → raise Heir (slowly)
    smell "Queen" → calm Heir (quickly)
    always → mark "Queen"                      only when Heir${HIVE}
    Breeder
      always → mark "Queen"
      always → lay`,
  plainer: { 'no heir': `
    # Species: breeds alone; brood mix: worker 1
    Signals
      Queen: a mark that fades soon${HIVE}
    Breeder
      always → mark "Queen"
      always → lay` },
  note: 'The row "mark Queen, only when Heir" is added so that the first worker to change stops the others; without it every worker changes, since a mood that is for life cannot be calmed once it is on.',
  run: (text, s) => hive(text, s, { dies: 300, after: 600 }) });

entry({ name: 'Soldiers after an attack', from: DRAFT5, unit: 'eggs and young of the home after three raids', atLeast: 6,
  says: 'When strangers come the adults mark the home with alarm. Young that smell it grow up as soldiers, with jaws, and the next raid is met',
  text: `
    # Species: breeds alone
    Mood
      Soldier: For life soldier, kicks in high
    Signals
      Alarm: a mark that fades soon
    see creature → mark "Alarm" (strong)
    smell my home's mark Alarm → raise Soldier (quickly)    only when young
    always → lay${HIVE}
    Soldier
      see creature → approach (sprinting)
      touch creature → bite (strong)`,
  plainer: { 'no soldiers': `
    # Species: breeds alone
    always → lay${HIVE}` },
  // three adults and four young at home, with food. An egg-eater comes at 100 beats, two more at 700 and two more at 1100
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 25, { cap: 5, rate: 0.05, wear: 0 }); const kind = kindOf('Home', text, {}, { grown: 2500, forms: { soldier: { sheet: { mouth: 'jaws', muscle: 0.5 } } } }), cs = [];
    for (let i = 0; i < 7; i++) cs.push(spawn(w, kind, { x: 92 + (i % 4) * 5, y: 96 + (i > 3 ? 8 : 0), energy: 0.9, home: 1, age: i < 3 ? undefined : 0 })); const egger = species('Egger', EGGER, { size: 0.75 });
    run(w, 1600, (w, i) => { if (i === 100 || i === 700 || i === 1100) for (let k = 0; k < (i === 100 ? 1 : 2); k++) spawn(w, egger, { x: 40 + k * 120, y: 100, energy: 0.5 }); }); return young(w, cs) + eggsOf(w, 'Home'); } });

entry({ name: 'Border wars', from: DRAFT5, unit: 'bites the three from the other home get in 1500 beats', less: true, atMost: 12,
  says: 'Those of another home that come onto its ground are gone for and bitten, the harder the nearer home, and the home keeps its food',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    see of another home → approach             more when near my Home place
    touch of another home → bite               more when near my Home place
    my Home place → stay near
    smell plant → approach                     only when hungry
    touch plant → bite                         only when hungry
    always → wander (weak)`,
  plainer: { 'does not fight': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    my Home place → stay near
    smell plant → approach                     only when hungry
    touch plant → bite                         only when hungry
    always → wander (weak)` },
  note: '"More when near my Home place" was not tested apart from the fighting itself.',
  // a home with a patch of food that grows slowly, and three hungry ones of another home of the same kind that come to eat it
  run: (text, s) => { const w = new World(240, s, { light: 1 }); w.patch('plant', 100, 120, 20, { cap: 6, rate: 0.02, wear: 0 }); const kind = kindOf('Kin', text, {}, { grown: 50 }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 96 + i * 4, y: 120, age: 0, energy: 0.45, home: 1 }));
    const other = species('Kin', GRAZE.replace('only when hungry', ''), {}), os = [0, 1, 2].map((i) => spawn(w, other, { x: 135 + i * 5, y: 110 + i * 8, energy: 0.3, home: 2 })); run(w, 1500); return meals(os); } });

entry({ name: 'Raiders', from: DRAFT5, unit: 'young at the raiders\' home that carry its scent, after 1600 beats', atLeast: 3,
  says: 'They follow another home\'s nest scent to its eggs, carry the eggs home, and the eggs hatch there as members of the raiders\' home',
  settled: 'fair setting', why: 'An egg now hatches into the home of the nest it lies in, and the raiders had no nest: they dropped the eggs on bare ground, where a hatchling keeps its mother\'s home. The raiders\' home now has a nest, and the other home is a near neighbour, 40 away and not 120, so that its scent reaches the raiders at home: nothing in the source\'s rows takes a raider back to a nest it cannot smell. Its eggs hatch later, so that there is time to carry them. The text is as the source writes it, with whose mark and whose egg said the short way.',
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    smell another home's "Nest" → approach     not when carrying
    touch a stranger's egg → grab              not when near my Home place
    my Home place → approach (strong)          only when carrying
    touch my Home place → drop                 only when carrying
    always → wander`,
  plainer: { 'does not raid': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    always → wander` },
  // another home of the same kind 40 away, near enough for its nest scent to reach the raiders at home: two that sit on a nest of twelve eggs and mark it. Three raiders hatch in the nest of their own home
  run: (text, s) => { const w = new World(300, s, { light: 1 }); w.region('made', 'a nest', 92, 150, 9, { by: 'Ant', home: 1 }); const sitter = species('Ant', `
      always → mark "Nest"
      always → hold still`, {}); spawn(w, sitter, { x: 132, y: 150, home: 2 }); spawn(w, sitter, { x: 136, y: 150, home: 2 });
    for (let i = 0; i < 12; i++) w.item('egg', 130 + w.rnd() * 8, 146 + w.rnd() * 8, { sp: sitter, of: 'Ant', home: 2, family: 2, sex: 'female', form: null, start: 0, energy: 0.5, left: 0.25, hatch: 1300 + i * 10 });
    const kind = kindOf('Ant', text, {}, { grown: 50 }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 88 + i * 4, y: 150, age: 0, energy: 0.9, home: 1 })); run(w, 1600); return w.creatures.filter((c) => c.home === 1 && !cs.includes(c)).length; } });

const SELF = `
    Mood
      Fight: lingers a while
    just bitten → raise Fight (quickly)
    near creature → approach                   only when Fight
    touch creature → bite (strong)             only when Fight${GRAZE}`;
entry({ name: 'Joining a friend\'s fight', from: DRAFT5, unit: 'beats the two friends live, of 500', atLeast: 150,
  says: 'It has one friend. When it sees its friend fighting it goes to it, and bites whatever is there that is not of its own kind',
  settled: 'reworked', why: 'The source aims the bite at "the one it is facing", meaning the one the friend is facing. In the rig that setting takes the one the actor itself is facing, so the source\'s rows do nothing. It is written instead with a mood that the sight of the friend fighting raises: it goes to its friend, turns to any other creature near it, and bites it. (A bite at something beside or behind it does not turn the biter, so "touch creature → bite" alone never lands.) The friends are given jaws, as their attacker has: with plain mouths neither one nor two of them could hurt it in time. The level is that they last half as long again as two that do not fight (96 beats); 450 was a guess, and the attacker still kills both on most maps.',
  text: `
    Moods
      Ally: Bond, lingers until calmed
      Fight: lingers a while
    near my kind → raise Ally (quickly)        not when Ally
    see my Ally one fighting → raise Fight (quickly)
    see my Ally one fighting → approach (strong)
    just bitten → raise Fight (quickly)
    near creature → approach                   only when Fight
    touch creature → bite (strong)             only when Fight${GRAZE}`,
  plainer: { 'no friend: each fights when it is bitten itself': SELF, 'neither fights': GRAZE, 'as the source writes it': `
    Mood
      Ally: Bond, lingers until calmed
    near my kind → raise Ally (quickly)        not when Ally
    see my Ally one fighting → approach (facing)
    see my Ally one fighting → bite (facing)${GRAZE}` },
  // two friends side by side, and an animal of their own size that goes for one of them. All three have jaws
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = kindOf('Friend', text, { mouth: 'jaws' }), cs = [spawn(w, kind, { x: 100, y: 100 }), spawn(w, kind, { x: 106, y: 100 })]; spawn(w, species('Bully', `
      see creature about my size → approach
      touch creature about my size → bite (strong)
      always → wander (weak)`, { mouth: 'jaws' }), { x: 130, y: 100, energy: 0.9 }); return hunted(w, cs, 500); } });

const SCOUT = `
    Moods
      Home: Place, lingers until calmed
      Found: Place, lingers a long time
    just hatched → raise Home (quickly)
    just ate → raise Found (quickly)
    my Found place → approach (strong)         only when hungry
    smell plant → approach (strong)            only when a little hungry
    touch plant → bite`;
entry({ name: 'Telling where food is', from: DRAFT5, unit: 'bites the five at home eat in 1500 beats', atLeast: 5, seeds: 20,
  settled: 'fair setting', why: 'Nothing is changed but the level. It pays: four times the bites of five that each search for themselves. Fifteen was a guess made before it was run; that some of the five come on the food on most maps is the behaviour.',
  says: 'One that has fed far off comes home and stands facing the place, showing. Those at home see it, set off the way it faces, and some of them come on the food',
  text: `${SCOUT}
    Mood
      Sent: lingers until calmed
    my Home place → approach                   only when Found, not when a little hungry
    my Found place → face                      only when near my Home place, not when hungry
    my Found place → show "Found"              only when near my Home place, not when hungry
    see my kind showing "Found" → go the same way (strong)
    see my kind showing "Found" → raise Sent (quickly)
    just ate → calm Sent (quickly)
    always → wander (wide)                     only when Sent
    my Home place → stay near (close)          not when Sent, not when Found`,
  plainer: { 'no showing: each hungry one searches for itself': `${SCOUT}
    always → wander (wide)                     only when hungry
    my Home place → stay near (close)          not when hungry, not when Found` },
  note: 'This is the open finding on pointing from mechanics.md section 2d, written as a whole behaviour. A follower takes its heading from the one that shows and then keeps it by wandering wide while a mood lasts; nothing in the vocabulary holds a heading exactly. It pays (8.8 bites against 2 when each searches for itself) and falls short of the level of 15 set before it was run: some of the five reach the food and most do not.',
  // six hatch at home, hungry. Food lies 170 away, in a direction that differs from map to map, out of sight and smell. One of the six is set down at the food
  run: (text, s) => { const w = new World(600, s, { light: 1 }), a = (s % 8) / 8 * TAU + 0.3, fx = 300 + Math.cos(a) * 170, fy = 300 + Math.sin(a) * 170; w.patch('plant', fx, fy, 15, { cap: 12, rate: 0.3, wear: 0 });
    const kind = kindOf('Bee', text, {}, { grown: 40 }), cs = [0, 1, 2, 3, 4, 5].map((i) => spawn(w, kind, { x: 296 + (i % 3) * 4, y: 298 + (i > 2 ? 4 : 0), age: 0, energy: 0.35 })); run(w, 45); cs[0].x = fx; cs[0].y = fy; run(w, 1500); return meals(cs.slice(1)); } });

entry({ name: 'A garden', from: DRAFT5, unit: 'bites it has eaten, and bites standing in its garden, after 2500 beats', atLeast: 12,
  settled: 'fair setting', why: 'One stranger ate too little of the garden for the guarding to show. Two come now, one after the other.',
  says: 'It cannot crack the seeds that lie about. It carries them home and drops them, they sprout, it tends what comes up and eats it, and it drives off a stranger that comes to share',
  text: `
    Mood
      Garden: Place, lingers until calmed
    just hatched → raise Garden (quickly)
    see fallen seed → approach                 not when carrying
    touch fallen seed → grab                   not when near my Garden place
    my Garden place → approach (strong)        only when carrying
    touch my Garden place → drop               only when carrying
    touch plant → tend                         only when near my Garden place, not when hungry
    see plant → approach                       only when hungry
    touch plant → bite                         only when hungry
    see stranger → approach (sprinting)        only when near my Garden place
    touch stranger → bite (strong)             only when near my Garden place
    always → wander (weak)`,
  plainer: { 'no garden': `
    see fallen seed → approach
    touch fallen seed → bite
    see plant → approach                       only when hungry
    touch plant → bite                         only when hungry
    always → wander (weak)`, 'sows, and neither tends nor guards': `
    Mood
      Garden: Place, lingers until calmed
    just hatched → raise Garden (quickly)
    see fallen seed → approach                 not when carrying
    touch fallen seed → grab                   not when near my Garden place
    my Garden place → approach (strong)        only when carrying
    touch my Garden place → drop               only when carrying
    see plant → approach                       only when hungry
    touch plant → bite                         only when hungry
    always → wander (weak)` },
  note: 'Sowing pays: one that cannot crack the seeds and does not sow them eats nothing. With one stranger, tending and guarding added little (15.4 against 12.1 with neither); with two they keep about twice as much. Counted in bites eaten alone the versions are the same, because each eats only when hungry.',
  // sixteen hard seeds lie 30 to 70 from where it hatched, and nothing else to eat. After 800 beats a hungry stranger of its own kind arrives, and after 1400 another. They eat any plant they find
  run: (text, s) => { const w = new World(240, s, { light: 1 }); ring(w, 16, 120, 120, 30, 70, (x, y) => w.item('seed', x, y, { hard: true })); const c = spawn(w, kindOf('Gardener', text, {}, { grown: 40 }), { x: 120, y: 120, age: 0, energy: 0.8, home: 1, family: 1 });
    const thief = species('Gardener', `
      see plant → approach
      touch plant → bite
      always → wander (weak)`, {}); run(w, 2500, (w, i) => { if (i === 800 || i === 1400) spawn(w, thief, { x: 150, y: 120, energy: 0.3, home: 2, family: 2 }); }); return c.meals + w.items.filter((it) => it.sown).reduce((a, it) => a + it.left / 0.34, 0); } });

entry({ name: 'A larder that ripens', from: DRAFT5, unit: 'bites of food in the larder after 3000 beats', atLeast: 24,
  settled: 'fair setting', why: 'Nothing is changed but the level, which was a guess. All the food there is to fetch comes to 23.5 bites, so a larder that holds more than that has grown. In the rig a tended plant grows, in a larder as in a garden; it gets no richer. So a store that grows when it is tended can be written as it stands; "ripens into richer food" has no rule.',
  says: 'It carries food home to the larder, and when there is no more to fetch it stands over its store and tends it, and the store grows',
  text: `
    see food to carry → approach (strong)      not when carrying
    touch food to carry → grab
    see a larder → approach                    only when carrying
    touch a larder → drop                      only when carrying
    touch plant → tend                         only when touch a larder, only when sometimes
    see a larder → stay near (close)           not when carrying
    always → wander (weak)`,
  plainer: { 'stores, and does not tend': `
    see food to carry → approach (strong)      not when carrying
    touch food to carry → grab
    see a larder → approach                    only when carrying
    touch a larder → drop                      only when carrying
    see a larder → stay near (close)           not when carrying
    always → wander (weak)`, 'no larder': `
    see plant → approach                       only when hungry
    touch plant → bite                         only when hungry
    always → wander (weak)` },
  note: 'The source writes "touch stored food → tend". The vocabulary has no word for stored food; it is written as a plant touched at a larder. It tends only some of the time: an animal that is tending sees only what is near, and one that tends whenever it can never looks up to see the food it has still to fetch. In the rig a tended plant grows to twice a whole piece and gets no richer, and tended meat keeps; "ripens into richer food" has no rule. As first run it ended with less than one that only stores (10.3 bites against 21.2); since the first round of step 3.4 it ends with more.',
  // sixteen half pieces of food lie within 60 of a larder
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('made', 'a larder', 100, 100, 7); ring(w, 16, 100, 100, 15, 60, (x, y) => w.item('plant', x, y, { left: 0.5 })); spawn(w, kindOf('Keeper', text), { x: 100, y: 100, energy: 0.9 }); run(w, 3000); return w.items.filter((it) => it.kept).reduce((a, it) => a + it.left / 0.34, 0); } });

const HOST = `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'A parasite', from: DRAFT5, unit: 'beats lived of 2000, with nothing to eat but its host', atLeast: 1500,
  settled: 'fair setting', why: 'A rider that clings by a grip now feeds on its carrier. On the maps where it reached a host it lived the whole time and the hosts stayed whole; on the others it starved in 800 beats without ever getting behind one of two hosts at a creep. It now starts less hungry, with three hosts.',
  says: 'It creeps up behind a bigger animal and takes hold. While it is hungry it feeds on it; when it is full it lets go',
  text: `
    see bigger creature facing away → approach (creeping)
    touch bigger creature → cling              not when clinging
    touch bigger creature → bite               only when clinging, only when hungry
    always → let go                            only when clinging, not when hungry
    always → wander (weak)`,
  plainer: { 'bites, and does not take hold': `
    see bigger creature facing away → approach (creeping)
    touch bigger creature → bite               only when hungry
    always → wander (weak)` },
  // one small animal with suckers and three big grazers on a patch of food
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const host = species('Host', HOST, { size: 1.3 }); spawn(w, host, { x: 95, y: 100 }); spawn(w, host, { x: 110, y: 104 }); spawn(w, host, { x: 104, y: 90 }); const c = spawn(w, kindOf('Tick', text, { size: 0.7, grip: 'suckers' }), { x: 130, y: 100, energy: 0.6 }); return hunted(w, [c], 2000); } });

const RIDER = `
    touch bigger creature → bite               only when clinging
    touch bigger creature → cling              not when clinging
    see bigger creature → approach
    always → wander (weak)`;
entry({ name: 'Throwing off a rider', from: DRAFT5, unit: 'beats lived of 600', atLeast: 500,
  settled: 'merged', why: 'Rolling alone does all of it: a roll throws every rider at once, costs nothing and crushes a small one, so all three live with or without the cleaning. Being cleaned only sets the rider down beside its host. Keep "feel clung to → roll", which is the act roll in mechanics.md, and drop the display and the cleaning unless some body is made that cannot roll.',
  says: 'One with a rider on it rolls, and shows that it wants cleaning; another of its kind comes and picks the rider off',
  text: `
    feel clung to → roll
    feel clung to → show "Clean me"
    see my kind showing "Clean me" → approach
    touch my kind showing "Clean me" → tend${GRAZE}`,
  plainer: { 'does nothing about them': GRAZE, 'rolls, and nobody cleans': `
    feel clung to → roll${GRAZE}` },
  note: 'Rolling alone does all of it here: the riders are thrown and crushed, and all three hosts live with or without the cleaning. Being cleaned only sets a rider down beside its host, where it can take hold again.',
  // three big grazers and three small riders with suckers that cling to them and feed
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const kind = kindOf('Host', text, { size: 1.2 }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 90 + i * 10, y: 100, energy: 0.6 })); const rider = species('Rider', RIDER, { size: 0.7, grip: 'suckers' }); for (let i = 0; i < 3; i++) spawn(w, rider, { x: 92 + i * 10, y: 112 }); return hunted(w, cs, 600); } });

entry({ name: 'A larder of living prey', from: DRAFT5, unit: 'young alive after 1500 beats', atLeast: 2,
  says: 'It stings a smaller animal so that it cannot run, carries it home alive, and lays its egg on it. The young hatch fed, and eat what is left',
  settled: 'reworked', why: 'The source writes "touch tired creature", which is not a notice: tired is now a state of another, said after its kind, as in "touch smaller creature tired". The grab is kept off at the nest, or the prey is picked up again each time it is put down and the egg is never laid. Two rows are added so that the young eat the prey when it is dead.',
  text: `
    # Species: breeds alone
    Mood
      Nest: Place, lingers until calmed
    just hatched → raise Nest (quickly)
    see smaller creature → approach            not when carrying
    touch smaller creature → sting             not when carrying
    touch smaller creature tired → grab        not when near my Nest place
    my Nest place → approach (strong)          only when carrying
    touch my Nest place → drop                 only when carrying
    near smaller creature tired → lay          only when near my Nest place
    see meat → approach                        only when hungry
    touch meat → bite
    always → wander (weak)`,
  plainer: { 'lays at its nest, on the ground': `
    # Species: breeds alone
    Mood
      Nest: Place, lingers until calmed
    just hatched → raise Nest (quickly)
    touch my Nest place → lay
    see meat → approach                        only when hungry
    touch meat → bite
    always → wander (weak)` },
  note: 'The sheet has one sting, which in the rig wounds and tires at once; "built to wound or to tire" is not a choice. Any smaller animal can be grabbed and carried without being tired first.',
  // one that hatches at its nest, with a sting, and five small animals wandering near. Nothing for its young to eat but what it brings
  run: (text, s) => { const w = new World(200, s, { light: 1 }), c = spawn(w, kindOf('Wasp', text, { size: 1.2, sting: 'front' }, { grown: 40 }), { x: 100, y: 100, age: 0, energy: 0.9 }), prey = species('Grub', `
      always → wander (weak)`, { size: 0.7 }); ring(w, 5, 100, 100, 15, 50, (x, y) => spawn(w, prey, { x, y })); run(w, 1500); return young(w, [c]); } });

entry({ name: 'Young that eat their host', from: DRAFT5, unit: 'young alive after 1500 beats', atLeast: 3,
  settled: 'cut', why: 'Laying on the ground wins by far: 99 young against 7. It wins by more when the hosts keep away from small things they see (221 against 5). Young that can take hold and feed find a host for themselves, and a mother that lays wherever she is lays many times more than one that has to creep up behind a host first. That would hold in the game too. The riding and feeding is A parasite, which passes; laying on the host adds nothing to it.',
  says: 'It creeps up behind a bigger animal and lays on it. The young hatch on the host already fed, hold on, bite, and when it dies they eat it',
  text: `
    # Species: breeds alone
    see bigger creature facing away → approach (creeping)   not when young
    touch bigger creature facing away → lay
    see bigger creature → approach             only when young
    touch bigger creature → cling              only when young, not when clinging
    touch bigger creature → bite               only when clinging
    see meat → approach
    touch meat → bite
    always → wander (weak)`,
  plainer: { 'lays on the ground': `
    # Species: breeds alone
    always → lay
    see bigger creature → approach             only when young
    touch bigger creature → cling              only when young, not when clinging
    touch bigger creature → bite               only when clinging
    see meat → approach
    touch meat → bite
    always → wander (weak)` },
  note: 'The source has the young "just hatched → cling". A moment points at nothing, so that clings to the ground or to nothing; it is written "touch bigger creature → cling, only when young". An egg laid on a host hatches with its young fully fed and the host wounded.',
  // two small adults with suckers and three big grazers on a patch of food. Nothing for the young to eat but the grazers
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const host = species('Host', HOST, { size: 1.4 }); for (let i = 0; i < 3; i++) spawn(w, host, { x: 90 + i * 10, y: 100 });
    const kind = kindOf('Fly', text, { size: 0.7, grip: 'suckers' }, { grown: 400 }), cs = [spawn(w, kind, { x: 130, y: 96, energy: 0.9 }), spawn(w, kind, { x: 130, y: 106, energy: 0.9 })]; run(w, 1500); return young(w, cs); } });

// ================ Ways of living through the year (life-cycles.md, section 7)
const LATE_AUTUMN = 3 * 4800, clearAt = (w, t) => { if (w.t === t) for (const it of w.items.slice()) if (it.kind === 'plant') w.take(it); };
// four adults in autumn, with food; a whole winter with none; then spring, and food again. o.gone: a long winter, in which the food is gone that many beats before the winter and is not back when the run ends. That run is longer than the 7500 beats the stand-in gives a grown animal to live, so they are given a life of 20000
function overWinter(text, s, o) { const w = new World(200, s, { light: 1 }), gone = LATE_AUTUMN - (o.gone || 0); w.t = LATE_AUTUMN - o.autumn; for (const season of o.gone ? ['autumn'] : ['autumn', 'spring']) w.patch('plant', 100, 100, 40, { cap: 20, rate: 0.3, wear: 0, season }); const kind = kindOf('Annual', text, {}, o.gone ? { old: 20000 } : {}), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 90 + (i % 2) * 20, y: 90 + (i > 1 ? 20 : 0), energy: 0.9 }));
  run(w, o.autumn + 4800 + o.spring, (w) => { if (w.t === gone && o.gone) w.patches = []; clearAt(w, gone); }); return o.count(w, cs); }
entry({ name: 'One-season boom', from: YEAR, unit: 'young alive 700 beats into the next spring', atLeast: 8,
  says: 'In autumn each lays everything it has and dies. The eggs lie through the winter, when there is nothing to eat, and hatch in spring',
  text: `
    # Species: breeds alone; once, with everything; the mother dies after laying; wait for a season
    always → lay                               only when autumn${GRAZE}`,
  plainer: { 'the eggs hatch at once': `
    # Species: breeds alone; once, with everything; the mother dies after laying
    always → lay                               only when autumn${GRAZE}`, 'lays again and again, and lives': `
    # Species: breeds alone
    always → lay                               only when autumn${GRAZE}` },
  note: 'The winter here has no frost. In a frost the rig kills an egg that is not in a nest or under shelter, waiting or not, so in a hard winter this way of life needs a nest as well.',
  run: (text, s) => overWinter(text, s, { autumn: 200, spring: 700, count: (w, cs) => w.creatures.filter((c) => !cs.includes(c)).length }) });

const EATER = `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'Sleep through it', from: YEAR, unit: 'alive in the middle of spring, of 4', atLeast: 3.5,
  says: 'They feed up while there is food, sleep through the winter using almost nothing, and are still alive when the food comes back in the middle of spring',
  settled: 'fair setting', why: 'It was tested through a winter of one season with food up to its first day, which either half gets through alone. The source says it is for a long winter, and the setting is now one: nothing to eat from the middle of autumn to the middle of spring. Fat alone does not last that awake, and sleep alone does not cover the fast on either side.',
  text: `
    # Species: breeds alone; adults sleep through a season
    # Body: fat 0.6${EATER}`,
  plainer: { 'awake all winter': `
    # Species: breeds alone
    # Body: fat 0.6${EATER}`, 'sleeps, with no more fat than most': `
    # Species: breeds alone; adults sleep through a season${EATER}` },
  // 600 beats of autumn with food. Then nothing for 1500 beats of autumn, the whole winter, and 1500 beats of spring
  run: (text, s) => overWinter(text, s, { autumn: 2100, gone: 1500, spring: 1500, count: (w, cs) => alive(cs) }) });

entry({ name: 'Stay and hoard', from: YEAR, unit: 'beats lived of 7600', atLeast: 5000,
  says: 'When the fruit falls it eats, then fills its pouch and carries what it can to its larder before the others clear the ground. It lives on the larder until the next fall, and bites any small thing it finds there',
  settled: 'reworked', why: 'As first written it took its fruit home "only when carrying". With a pouch for three, one piece is not carrying, so one that got a single piece before the ground was cleared stood at its larder holding it until it starved. The rows that take food home and put it down now say "a little carrying". It also stood in its larder hungry, a step from its food: a place is now reached by standing well inside it, so a row is added that takes it to food it sees when it is hungry. The source gives no program for this one. The level is that it lives well past the next fall, at 3600 beats, which one that stores nothing does not reach; 7000 was a guess.',
  text: `
    touch plant → bite                         only when hungry
    see plant → approach                       only when hungry
    touch food to carry → grab                 not when hungry
    see food to carry → approach (strong)      not when very carrying
    see a larder → approach                    only when a little carrying
    touch a larder → drop                      only when a little carrying
    see a larder → approach                    only when hungry
    near smaller creature → approach           only when near a larder
    touch smaller creature → bite (strong)
    always → wander (weak)`,
  plainer: { 'eats under the tree and stores nothing': EATER },
  note: 'In the rig fruit does not rot, so a hoard is only worth having where others clear the ground; the setting has two small fruit-eaters that eat whether hungry or not.',
  // twenty fruits fall under one tree every 3600 beats, longer than a full belly lasts. Two small animals eat whatever lies there. A larder stands 50 away
  run: (text, s) => { const w = new World(260, s, { light: 1 }); w.patch('plant', 100, 130, 14, { cap: 20, every: 3600, type: 'fruit', wear: 0 }); w.region('made', 'a larder', 150, 130, 6); const eater = species('Eater', EATER, { size: 0.75 }); spawn(w, eater, { x: 96, y: 126 }); spawn(w, eater, { x: 104, y: 134 });
    const c = spawn(w, kindOf('Hoarder', text, { pouch: true }), { x: 110, y: 130, energy: 0.5 }); return hunted(w, [c], 7600); } });

const POND = `
    see still water → approach                 only when fertile
    touch still water → lay
    see shallower → approach (strong)          only when in water`;
entry({ name: 'Two homes', from: YEAR, unit: 'young alive after 1500 beats', atLeast: 6,
  says: 'The adults live on land and lay at the water\'s edge. The young hatch with fins and feed in the pond, where the adults cannot go; grown, they change, wade out and live on land',
  text: `
    # Species: breeds alone; brood mix: tadpole 1
    Mood
      Grown: For life adult
    feel adult → raise Grown (quickly)${GRAZE}
    Tadpole
      see deeper → approach (weak)             not when Grown
      see shallower → approach                 only when Grown
    Adult${POND}`,
  plainer: { 'young like small adults': `
    # Species: breeds alone${GRAZE}${POND}` },
  note: 'A young form is a species setting (the brood mix) and a For life mood that comes on when the animal is adult; the notation has no plainer way to say "young are this form".',
  // a pond with weed in it, deep in the middle, and thin grazing on the land beside it. Two adults on the land
  run: (text, s) => { const w = new World(260, s, { light: 1 }); w.region('water', 'still water', 160, 130, 40); w.patch('plant', 160, 130, 28, { cap: 8, rate: 0.1, wear: 0 }); w.patch('plant', 70, 130, 25, { cap: 4, rate: 0.03, wear: 0 });
    const kind = kindOf('Newt', text, {}, { grown: 500, forms: { tadpole: { sheet: { mover: 'fins' } }, adult: { sheet: {} } } }), cs = [spawn(w, kind, { x: 70, y: 126, energy: 0.9, form: 'adult' }), spawn(w, kind, { x: 76, y: 134, energy: 0.9, form: 'adult' })]; run(w, 1500); return young(w, cs); } });

const SLOW = `
    # Species: breeds alone; a few large
    # Body: size 1.4
    always → lay                               not when hungry
    see an egg to carry → stay near (close)
    touch an egg to carry → tend
    touch a young one → tend
    near smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)${GRAZE}`, FAST = `
    # Species: breeds alone; many small
    # Body: size 0.7
    always → lay${GRAZE}`;
// two founders and a patch of food. o.eater: an animal that eats every egg it finds lives there too
function settle(text, s, o) { const w = new World(160, s, { light: 1 }); w.patch('plant', 80, 80, 40, { cap: o.food, rate: o.rate || 0.3, wear: 0 }); const kind = kindOf('Settler', text), cs = [spawn(w, kind, { x: 76, y: 80, energy: 0.9 }), spawn(w, kind, { x: 84, y: 80, energy: 0.9 })];
  if (o.eater) spawn(w, species('Egger', EGGER, { size: 0.9 }), { x: 80, y: 60, energy: 0.6 }); run(w, o.beats); return o.eggs ? young(w, cs) + eggsOf(w, 'Settler') : young(w, cs); }
entry({ name: 'Slow and steady', from: YEAR, unit: 'young alive after 1500 beats', atLeast: 3,
  says: 'A large animal lays one big egg at a time, stays by it, tends it and the young one, and drives off the egg-eater',
  settled: 'needs', why: 'It needs a place that is full. In the rig food does not run short inside a test and young feed themselves from the day they hatch, so nothing holds numbers down and the small layer always leaves more: 161 young against 2, and still 41 against 0.7 with a hunter of small things added. It needs food that runs out, so that young with nothing behind them starve, or young that have to be fed. Both are on the list in mechanics.md of rules that keep helping from paying.',
  text: SLOW, plainer: { 'small, with many eggs and no care': FAST },
  note: 'Counted in young alive, the small animal with many eggs wins here too, by a long way: it lays far faster than one egg-eater can eat. The count is of heads, and a large animal is worth more than a small one in ways a head count does not show; but nothing in this setting makes the slow way the better one.',
  // a place that does not change: steady food and not much of it, and an egg-eater that is always there
  run: (text, s) => settle(text, s, { food: 6, rate: 0.05, eater: true, beats: 1500 }) });
entry({ name: 'Fast and many', from: YEAR, unit: 'young and eggs after 800 beats', atLeast: 15,
  says: 'A small animal that lays many small eggs and leaves them is on its second generation while a large one is still raising its first young',
  text: FAST, plainer: { 'large, with a few tended young': SLOW },
  // an empty place with a flush of food, as after a fire or a flood, and nobody else there
  run: (text, s) => settle(text, s, { food: 24, beats: 800, eggs: true }) });
};
