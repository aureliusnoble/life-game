// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Beyond nature" and "Seasons, journeys and societies",
// and the ways of living through the year of design/life-cycles.md, section 7. See ../library.js for the form of an entry.
//
// Two things the notation cannot say are carried in lines the reader skips, so that a plainer version can differ in them:
//   # Species: breeds alone; eggs wait for a season         the settings for a whole species, in the words of the vocabulary
//   # Body: size 0.7; fat 0.6                               differences from the body the entry gives
// They are read by setOf() below and handed to the rig as `breed` and as the sheet. This is a gap in the notation, not a way round it.
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU, MIND, H }) => {
const ATLAS = 'neural-blocks.md, section 12, ', BEYOND = ATLAS + 'Beyond nature', DRAFT5 = ATLAS + 'Seasons, journeys and societies', YEAR = 'life-cycles.md, section 7';
const SET = { way: ['alone', 'in pairs', 'one breeder with helpers', 'both sexes in one', 'splitting'], mating: ['each time', 'once and lay for life'], cost: ['nothing', 'the mother dies after laying', 'the father dies after mating'], eggs: ['many small', 'a few large'], where: ['laid', 'kept inside until they hatch'], hatch: ['hatch at once', 'wait for a season'], lay: ['once, with everything', 'repeatedly'], sleep: ['adults sleep through a season', 'no sleep'] };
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
  note: 'In the rig the keeper is noticed from any distance and without eyes, so "raised only when young by see my keeper" tames every young one alive while a keeper is out, wherever it is.',
  // six hatch beside the keeper. After 200 beats the keeper walks 300 away, at less than their walking pace, to a patch of food out of their sight and smell, and stays there
  run: (text, s) => { const w = new World(500, s, { light: 1 }); w.keeper = { x: 100, y: 250 }; const kind = kindOf('Flock', text, {}, { grown: 150 }), cs = []; for (let i = 0; i < 6; i++) cs.push(spawn(w, kind, { x: 90 + w.rnd() * 20, y: 240 + w.rnd() * 20, age: 0, energy: 0.6 }));
    w.patch('plant', 400, 250, 20, { cap: 14, rate: 0.5, wear: 0 }); run(w, 1500, (w, i) => { if (i > 200 && w.keeper.x < 400) w.keeper.x += 0.4; }); return meals(cs); } });

entry({ name: 'Trained individuals', from: BEYOND, unit: 'bites eaten in the 800 beats after training', atLeast: 60,
  says: 'It is drawn a little to rocks and a little to scrub. The keeper touches it whenever it is at the rocks. Set down half way between the two, it goes to the rocks',
  text: `
    see rock → approach (weak, habit)
    see scrub → approach (weak, habit)
    see plant → approach
    touch plant → bite
    always → wander`,
  brain: (I) => ({ instincts: [I('see rock', 'approach', { str: 'weak', habit: true }), I('see scrub', 'approach', { str: 'weak', habit: true }), I('see plant', 'approach'), I('touch plant', 'bite'), I('always', 'wander')] }),
  gap: 'Two settings in one pair of brackets, such as (weak, habit) or (strong, sprinting), are not read: the reader turns the comma into a space before it reads the brackets. An instinct can be given one setting and no more.',
  plainer: { 'the same instincts, not marked as habits': `
    see rock → approach (weak)
    see scrub → approach (weak)
    see plant → approach
    touch plant → bite
    always → wander` },
  // rocks to the west and scrub to the east, out of sight of each other. It starts near the rocks, and for 600 beats the keeper touches it once every 20 beats that it spends at them.
  // Then it is set down half way between the two, food comes up among the rocks, and it has no nose to find it by
  run: (text, s) => { const w = new World(400, s, { light: 1 }), rock = w.region('ground', 'rock', 90, 200, 12); w.region('ground', 'scrub', 310, 200, 12); const c = spawn(w, kindOf('Pupil', text, { nose: false }), { x: 130, y: 200, energy: 0.9 });
    run(w, 600, (w, i) => { if (i % 20 === 0 && w.off(c, rock)[2] < rock.r + 6) MIND.keeper.touch(w, c); }); c.x = 200; c.y = 200; w.patch('plant', 90, 200, 12, { cap: 8, rate: 0.3, wear: 0 }); run(w, 800); return c.meals; } });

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
  says: 'Once she is carrying eggs she swims up the brook against the current until the current ends in a shallow pool, and lays there, far from the egg-eater in the big pool',
  text: `
    see upstream → approach (strong)           only when gravid
    touch shallows → lay                       only when gravid, not when in a current${FISH}`,
  plainer: { 'lays where she is': `
    feel gravid → lay${FISH}` },
  note: 'The source writes "on shallows, no upstream → lay". The rig reads "see no upstream" as "see upstream": "no" is not applied to a direction. It is written here as "not when in a current", which the vocabulary has. The pull of "upstream" is as strong as the current is fast (the rig does not make it a unit arrow), so in slack water it is barely felt.',
  // a big pool with a slow current, a brook 190 long running into it, and a shallow pool with no current at the brook's head. An egg-eating fish lives in the big pool
  run: (text, s) => { const w = new World(340, s, { light: 1 }); w.region('water', 'running water', 70, 150, 45, { flow: [-0.1, 0] }); for (let x = 112; x <= 300; x += 12) w.region('water', 'running water', x, 150, 9, { flow: [-0.4, 0], depth: 0.5 }); w.region('water', 'shallows', 312, 150, 13);
    w.patch('plant', 70, 150, 36, { cap: 10, rate: 0.2, wear: 0 }); w.patch('plant', 312, 150, 10, { cap: 5, rate: 0.2, wear: 0 });
    spawn(w, species('Pike', `
      see egg → approach
      touch egg → bite
      see deeper → approach                    not when in water
      always → wander (weak)`, { mover: 'fins', size: 1.1 }), { x: 60, y: 150 });
    const kind = kindOf('Trout', text, { mover: 'fins', sideLine: true }, { grown: 300 }), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 60 + i * 8, y: 140 + (i % 2) * 16, energy: 0.9, sex: i % 2 ? 'male' : 'female' })); run(w, 1500); return w.creatures.filter((c) => c.kind === 'Trout' && !cs.includes(c)).length; } });

const PAIR = `
    see female → approach                      only when male, only when fertile
    touch female → mate                        only when male
    touch male → mate                          only when female${GRAZE}`;
entry({ name: 'Breeding on the spring flood', from: DRAFT5, unit: 'young alive 1200 beats after the flood', atLeast: 2,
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
  // two pairs on dry ground with nothing to eat. After 1800 beats, longer than a hatchling lasts unfed even from a late mating, the flood comes and food with it
  run: (text, s) => { const w = new World(160, s, { light: 1 }); w.region('water', 'a pool left by tide or flood', 80, 80, 45, { flood: true, depth: 0.3 }); const kind = kindOf('Flooder', text), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 70 + (i % 2) * 20, y: 70 + (i > 1 ? 20 : 0), energy: 0.9, sex: i % 2 ? 'male' : 'female' }));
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

entry({ name: 'A population on one clock', from: BEYOND, unit: 'beats lived, of 1500', atLeast: 600, seeds: 20,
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
  note: 'Against a hunter that hunts by eye, coming out together did not lengthen lives. The hunter kills no faster than it can find them either way, so there is no swamping it. Against a hunter that also comes to calls it was far worse (516 beats lived against 1058): the call that keeps them in step gives them away. Whether they do fall into step was not counted.',
  // eight with shells on their backs, about a patch of food, and a hunter that never stops hunting. Shut in its shell an animal cannot be seen
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }), kind = kindOf('Clam', text, { skinBack: 'shell' }), cs = []; for (let i = 0; i < 8; i++) cs.push(spawn(w, kind, { x: 120 + w.rnd() * 60, y: 120 + w.rnd() * 60 })); w.patch('plant', 150, 150, 40, { cap: 20, rate: 0.3, wear: 0 });
    spawn(w, species('Hunter', HUNTER, hunterBody), { x: 150, y: 40, heading: Math.PI / 2, energy: 0.9 }); return hunted(w, cs, 1500); } });

entry({ name: 'One sentinel at a time', from: DRAFT5, unit: 'beats lived, of 600', atLeast: 500, seeds: 20,
  says: 'One stands with its head up, showing that it is on watch, while the others feed with their heads down. When it sees a hunter it calls and they all run. When it grows hungry it goes back to feeding and another takes the watch',
  text: `
    Moods
      Watch: Born with 0, each with its own kick-in point, lingers a while
      Fear: lingers a long time
    Signals
      Alarm: a call heard far
    see no my kind showing "Watch" → raise Watch (slowly)    not when hungry, not when Fear
    always → show "Watch"                      only when Watch
    always → hold still                        only when Watch, not when Fear
    see bigger creature → call "Alarm" (strong)   only when Watch
    hear "Alarm" → raise Fear (quickly)
    hear "Alarm" → move away (sprinting)${FLEE}
    smell plant → approach                     not when Watch
    touch plant → bite                         not when Watch
    always → wander (weak)                     not when Watch`,
  brain: (I) => ({ moods: { Watch: { bornWith: { share: 0, ownKick: true }, lingers: 'a while' }, Fear: { lingers: 'a long time' } }, signals: { Alarm: 'a call heard far' }, instincts: [
    I('see no my kind showing Watch', 'raise Watch', { speed: 'slowly', not: ['hungry', 'Fear'] }), I('always', 'show Watch', { only: ['Watch'] }), I('always', 'hold still', { only: ['Watch'], not: ['Fear'] }), I('see bigger creature', 'call Alarm', { str: 'strong', only: ['Watch'] }),
    I('hear a call Alarm', 'raise Fear', { speed: 'quickly' }), I('hear a call Alarm', 'move away', { pace: 'sprint' }), I('see bigger creature', 'raise Fear', { speed: 'quickly' }), I('see bigger creature', 'move away', { pace: 'sprint' }), I('am Fear', 'wander', { pace: 'sprint' }),
    I('smell plant', 'approach', { not: ['Watch'] }), I('touch plant', 'bite', { not: ['Watch'] }), I('always', 'wander', { str: 'weak', not: ['Watch'] })] }),
  gap: 'A mood cannot be written as "each with its own kick-in point", the second option of Born with. The reader takes "Born with" and a share and nothing more.',
  plainer: { 'no sentinel: each looks out for itself': `
    Mood
      Fear: lingers a long time${FLEE}
    smell plant → approach
    touch plant → bite
    always → wander (weak)` },
  note: 'As the source sketches it (show when nobody is showing) all five start and stop together: in 1500 beats all five were on watch on 439 and exactly one on 163. With each given its own kick-in point exactly one is on watch on 1057 of 1500. Two rows are added so that fear ends the watch; without them "hold still" keeps the sentinel where it stands while the hunter comes. It still does not pay. The call says that there is danger and not where: hearers run from the caller, not from the hunter.',
  // five on a thick patch of food, heads down, and a hunter that comes from far off. An animal that is eating sees only what is near
  run: (text, s) => { const w = new World(400, s, { light: 1, torus: true }), kind = kindOf('Grazer', text, { size: 0.85, eyeSize: 0.7 }), cs = []; for (let i = 0; i < 5; i++) cs.push(spawn(w, kind, { x: 190 + w.rnd() * 20, y: 190 + w.rnd() * 20, energy: 0.6 })); w.patch('plant', 200, 200, 14, { cap: 30, rate: 0.6, wear: 0 });
    run(w, 300); spawn(w, species('Hunter', HUNTER, hunterBody), { x: 90, y: 200, heading: 0, energy: 0.9 }); return hunted(w, cs, 600); } });

entry({ name: 'Toll gates', from: BEYOND, unit: 'times it is fed in six days', atLeast: 30,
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
  text: `
    Mood
      Ready: Count 12, lingers a long time
    Signals
      Muster: a call heard far
      Go: a call heard far
    smell a stranger's mark Nest → call "Muster"       not when Ready
    smell a stranger's mark Nest → hold still          not when Ready, not when hear "Go"
    hear "Muster" → approach                           not when Ready
    hear "Muster" → raise Ready
    always → call "Go"                                 only when Ready
    smell a stranger's mark Nest → approach            only when Ready
    smell a stranger's mark Nest → approach            only when hear "Go"
    near egg → approach
    touch egg → bite
    always → wander`,
  plainer: { 'each goes in as it finds the nest': `
    smell a stranger's mark Nest → approach
    near egg → approach
    touch egg → bite
    always → wander` },
  note: 'The source writes "a stranger\'s \\"Nest\\"". The reader takes smell "X" as my own kind\'s mark only, so whose mark it is has to be written out: smell a stranger\'s mark Nest. A Count of calls heard counts the times a call begins to be heard. One caller gives a count every three beats; two callers out of step are heard without a break and give none. So the count is a wait, not a number of raiders. On three maps the raiders that mustered ate 9, 7 and 0 eggs and lost 4, 1 and 0 of six; those that went in one by one ate 6, 6 and 0 and lost 1 each time.',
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

entry({ name: 'Hunting from downwind', from: DRAFT5, unit: 'kills of 6 in 900 beats', atLeast: 2, seeds: 20,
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
entry({ name: 'A queen\'s mark', from: DRAFT5, unit: 'eggs and young gained in the 900 beats after the breeder dies', atLeast: 4,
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
  run: (text, s) => hive(text, s, { dies: 600, after: 900 }) });

entry({ name: 'A queen replaced', from: DRAFT5, unit: 'eggs and young gained in the 900 beats after the breeder dies', atLeast: 6,
  says: 'When the breeder dies her mark fades. A worker that smells no mark slowly changes, grows into a breeder, marks the home herself, and lays',
  text: `
    # Species: breeds alone; brood mix: worker 1
    Mood
      Heir: For life breeder, lingers until calmed
    Signals
      Queen: a mark that fades soon
    smell no my kind's mark Queen → raise Heir (slowly)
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
  note: 'The source writes smell no "Queen". The reader does not take "no" with a quoted mark; it has to be written smell no my kind\'s mark Queen. The row "mark Queen, only when Heir" is added so that the first worker to change stops the others; without it every worker changes, since a mood that is for life cannot be calmed once it is on.',
  run: (text, s) => hive(text, s, { dies: 300, after: 900 }) });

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
  text: `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    smell another home's mark Nest → approach  not when carrying
    touch an egg to carry → grab               not when near my Home place
    my Home place → approach (strong)          only when carrying
    touch my Home place → drop                 only when carrying
    always → wander`,
  plainer: { 'does not raid': `
    Mood
      Home: Place, lingers until calmed
    just hatched → raise Home (quickly)
    always → wander` },
  note: 'The raid itself can be written and run. What cannot happen in the rig is the last step: an egg keeps the home of the one that laid it, wherever it hatches and whoever tends it, so stolen eggs hatch as members of the home they were stolen from. The rule in neural-blocks.md section 8 (a creature carries the scent of the home where it hatched) is missing. "Egg" means an egg of another kind; for an egg of its own kind the word is "an egg to carry", which does not tell another home\'s eggs from its own.',
  // another home of the same kind 120 away: two that sit on a nest of twelve eggs and mark it. Three raiders hatch at their own home
  run: (text, s) => { const w = new World(300, s, { light: 1 }); const sitter = species('Ant', `
      always → mark "Nest"
      always → hold still`, {}); spawn(w, sitter, { x: 210, y: 150, home: 2 }); spawn(w, sitter, { x: 214, y: 150, home: 2 });
    for (let i = 0; i < 12; i++) w.item('egg', 208 + w.rnd() * 8, 146 + w.rnd() * 8, { sp: sitter, of: 'Ant', home: 2, family: 2, sex: 'female', form: null, start: 0, energy: 0.5, left: 0.25, hatch: 1000 + i * 10 });
    const kind = kindOf('Ant', text, {}, { grown: 50 }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 88 + i * 4, y: 150, age: 0, energy: 0.9, home: 1 })); run(w, 1600); return w.creatures.filter((c) => c.home === 1 && !cs.includes(c)).length; } });

entry({ name: 'Joining a friend\'s fight', from: DRAFT5, unit: 'beats the two friends live, of 500', atLeast: 450,
  says: 'It has one friend. When it sees its friend fighting it goes for whatever its friend is facing, and bites it',
  text: `
    Mood
      Ally: Bond, lingers until calmed
    near my kind → raise Ally (quickly)        not when Ally
    see my Ally one fighting → approach (facing)
    see my Ally one fighting → bite (facing)${GRAZE}`,
  plainer: { 'no friend': GRAZE },
  note: 'Cannot be written, for two reasons. The rig cannot notice what a bonded one is doing: "my Ally one" is read only when nothing follows it. And "the one it is facing" in the rig is the one the actor itself is facing, not the one the noticed creature is facing, which is what rule 8 of neural-blocks.md section 2 says and what this behaviour needs.',
  // two friends side by side, and an animal of their own size that goes for one of them
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = kindOf('Friend', text), cs = [spawn(w, kind, { x: 100, y: 100 }), spawn(w, kind, { x: 106, y: 100 })]; spawn(w, species('Bully', `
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
entry({ name: 'Telling where food is', from: DRAFT5, unit: 'bites the five at home eat in 1500 beats', atLeast: 15, seeds: 20,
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
  note: 'Sowing pays: one that cannot crack the seeds and does not sow them eats nothing. Tending and guarding add little: 15.4 against 12.1 with neither, inside the noise from map to map. Counted in bites eaten alone the versions are the same, because each eats only when hungry.',
  // sixteen hard seeds lie 30 to 70 from where it hatched, and nothing else to eat. After 800 beats a hungry stranger of its own kind arrives, which eats any plant it finds
  run: (text, s) => { const w = new World(240, s, { light: 1 }); ring(w, 16, 120, 120, 30, 70, (x, y) => w.item('seed', x, y, { hard: true })); const c = spawn(w, kindOf('Gardener', text, {}, { grown: 40 }), { x: 120, y: 120, age: 0, energy: 0.8, home: 1, family: 1 });
    const thief = species('Gardener', `
      see plant → approach
      touch plant → bite
      always → wander (weak)`, {}); run(w, 2500, (w, i) => { if (i === 800) spawn(w, thief, { x: 150, y: 120, energy: 0.3, home: 2, family: 2 }); }); return c.meals + w.items.filter((it) => it.sown).reduce((a, it) => a + it.left / 0.34, 0); } });

entry({ name: 'A larder that ripens', from: DRAFT5, unit: 'bites of food in the larder after 3000 beats', atLeast: 30,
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
  note: 'The source writes "touch stored food → tend". The vocabulary has no word for stored food; it is written as a plant touched at a larder. It tends only some of the time: an animal that is tending sees only what is near, and one that tends whenever it can never looks up to see the food it has still to fetch. In the rig a tended plant grows to twice a whole piece and gets no richer, and tended meat keeps; "ripens into richer food" has no rule. It ends with less than one that only stores (10.3 bites against 21.2): time spent tending is time not fetching, and a tended piece grows slowly.',
  // sixteen half pieces of food lie within 60 of a larder
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('made', 'a larder', 100, 100, 7); ring(w, 16, 100, 100, 15, 60, (x, y) => w.item('plant', x, y, { left: 0.5 })); spawn(w, kindOf('Keeper', text), { x: 100, y: 100, energy: 0.9 }); run(w, 3000); return w.items.filter((it) => it.kept).reduce((a, it) => a + it.left / 0.34, 0); } });

const HOST = `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
entry({ name: 'A parasite', from: DRAFT5, unit: 'beats lived of 2000, with nothing to eat but its host', atLeast: 1900,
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
  note: 'In the rig a bite on a living animal wounds it and feeds the biter nothing, unless the animal is small enough to swallow. The rule in neural-blocks.md section 4 (a small, slow bite from a clinging creature feeds it) is missing. So the parasite is never less hungry, never lets go, and starves on its host.',
  // one small animal with suckers, hungry, and two big grazers on a patch of food
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const host = species('Host', HOST, { size: 1.3 }); spawn(w, host, { x: 95, y: 100 }); spawn(w, host, { x: 110, y: 104 }); const c = spawn(w, kindOf('Tick', text, { size: 0.7, grip: 'suckers' }), { x: 130, y: 100, energy: 0.3 }); return hunted(w, [c], 2000); } });

const RIDER = `
    touch bigger creature → bite               only when clinging
    touch bigger creature → cling              not when clinging
    see bigger creature → approach
    always → wander (weak)`;
entry({ name: 'Throwing off a rider', from: DRAFT5, unit: 'beats lived of 600', atLeast: 500,
  says: 'One with a rider on it rolls, and shows that it wants cleaning; another of its kind comes and picks the rider off',
  text: `
    feel clung to → roll
    feel clung to → show "Clean"
    see my kind showing "Clean" → approach
    touch my kind showing "Clean" → tend${GRAZE}`,
  plainer: { 'does nothing about them': GRAZE, 'rolls, and nobody cleans': `
    feel clung to → roll${GRAZE}` },
  note: 'The display is called "Clean": the reader does not take a name of two words after "showing". Rolling alone does all of it here: the riders are thrown and crushed, and all three hosts live with or without the cleaning. Being cleaned only sets a rider down beside its host, where it can take hold again.',
  // three big grazers and three small riders with suckers that cling to them and feed
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const kind = kindOf('Host', text, { size: 1.2 }), cs = [0, 1, 2].map((i) => spawn(w, kind, { x: 90 + i * 10, y: 100, energy: 0.6 })); const rider = species('Rider', RIDER, { size: 0.7, grip: 'suckers' }); for (let i = 0; i < 3; i++) spawn(w, rider, { x: 92 + i * 10, y: 112 }); return hunted(w, cs, 600); } });

entry({ name: 'A larder of living prey', from: DRAFT5, unit: 'young alive after 1500 beats', atLeast: 2,
  says: 'It stings a smaller animal so that it cannot run, carries it home alive, and lays its egg on it',
  text: `
    # Species: breeds alone
    Mood
      Nest: Place, lingers until calmed
    just hatched → raise Nest (quickly)
    see smaller creature → approach            not when carrying
    touch smaller creature → sting
    touch tired creature → grab
    my Nest place → approach (strong)          only when carrying
    touch my Nest place → drop                 only when carrying
    near tired creature → lay                  only when near my Nest place
    always → wander (weak)`,
  plainer: { 'lays at its nest, on the ground': `
    # Species: breeds alone
    Mood
      Nest: Place, lingers until calmed
    just hatched → raise Nest (quickly)
    touch my Nest place → lay
    always → wander (weak)` },
  note: 'Cannot be written: there is no word for noticing that another creature is tired. Two more things are missing. The sheet has one sting, which in the rig wounds and tires at once; "built to wound or to tire" is not a choice. And in the rig any smaller animal can be grabbed and carried without being tired first, and goes on acting while it is carried.',
  // one that hatches at its nest, with a sting, and five small animals wandering near. Nothing for its young to eat but what it brings
  run: (text, s) => { const w = new World(200, s, { light: 1 }), c = spawn(w, kindOf('Wasp', text, { size: 1.2, sting: 'front' }, { grown: 40 }), { x: 100, y: 100, age: 0, energy: 0.9 }), prey = species('Grub', `
      always → wander (weak)`, { size: 0.7 }); ring(w, 5, 100, 100, 15, 50, (x, y) => spawn(w, prey, { x, y })); run(w, 1500); return young(w, [c]); } });

entry({ name: 'Young that eat their host', from: DRAFT5, unit: 'young alive after 1500 beats', atLeast: 3,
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
  note: 'The source has the young "just hatched → cling". A moment points at nothing, so that clings to the ground or to nothing; it is written "touch bigger creature → cling, only when young". In the rig an egg laid on a host hatches with its young fully fed and the host wounded; a bite from the clinging young then feeds it nothing until the host is dead. Laying on the ground did better (9.3 young against 4.6); why was not traced. The young of both find and eat the hosts in the same way, and the one that has to creep up behind a host before it can lay probably lays later and less often.',
  // two small adults with suckers and three big grazers on a patch of food. Nothing for the young to eat but the grazers
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.patch('plant', 100, 100, 30, { cap: 14, rate: 0.3, wear: 0 }); const host = species('Host', HOST, { size: 1.4 }); for (let i = 0; i < 3; i++) spawn(w, host, { x: 90 + i * 10, y: 100 });
    const kind = kindOf('Fly', text, { size: 0.7, grip: 'suckers' }, { grown: 400 }), cs = [spawn(w, kind, { x: 130, y: 96, energy: 0.9 }), spawn(w, kind, { x: 130, y: 106, energy: 0.9 })]; run(w, 1500); return young(w, cs); } });

// ================ Ways of living through the year (life-cycles.md, section 7)
const LATE_AUTUMN = 3 * 4800, clearAt = (w, t) => { if (w.t === t) for (const it of w.items.slice()) if (it.kind === 'plant') w.take(it); };
// four adults late in autumn, with food; a whole winter with none; then spring, and food again
function overWinter(text, s, o) { const w = new World(200, s, { light: 1 }); w.t = LATE_AUTUMN - o.autumn; for (const season of ['autumn', 'spring']) w.patch('plant', 100, 100, 40, { cap: 20, rate: 0.3, wear: 0, season }); const kind = kindOf('Annual', text), cs = [0, 1, 2, 3].map((i) => spawn(w, kind, { x: 90 + (i % 2) * 20, y: 90 + (i > 1 ? 20 : 0), energy: 0.9 }));
  run(w, o.autumn + 4800 + o.spring, (w) => clearAt(w, LATE_AUTUMN)); return o.count(w, cs); }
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
entry({ name: 'Sleep through it', from: YEAR, unit: 'alive at the end of the winter, of 4', atLeast: 3.5,
  says: 'They feed up in autumn, sleep through the winter using almost nothing, and wake in spring',
  text: `
    # Species: breeds alone; adults sleep through a season
    # Body: fat 0.6${EATER}`,
  plainer: { 'awake all winter': `
    # Species: breeds alone
    # Body: fat 0.6${EATER}`, 'sleeps, with no more fat than most': `
    # Species: breeds alone; adults sleep through a season${EATER}` },
  note: 'Either half is enough alone. Sleep in the rig costs about a ninth of being awake, so a body with ordinary fat sleeps through a winter on an eighth of what it holds; and a body with this much fat, fed in autumn, just lasts a winter of one season awake. All four live each way, so the two together do no better than either.',
  run: (text, s) => overWinter(text, s, { autumn: 600, spring: 50, count: (w, cs) => alive(cs) }) });

entry({ name: 'Stay and hoard', from: YEAR, unit: 'beats lived of 7600', atLeast: 7000,
  says: 'When the fruit falls it eats, then carries what it can to its larder before the others clear the ground. It lives on the larder until the next fall, and bites any small thing it finds there',
  text: `
    touch plant → bite                         only when hungry
    touch food to carry → grab                 not when hungry
    see a larder → approach (strong)           only when carrying
    touch a larder → drop                      only when carrying
    see food to carry → approach               not when carrying
    see a larder → approach                    only when hungry
    near smaller creature → approach           only when near a larder
    touch smaller creature → bite (strong)
    always → wander (weak)`,
  plainer: { 'eats under the tree and stores nothing': EATER },
  note: 'In the rig fruit does not rot, so a hoard is only worth having where others clear the ground; the setting has two small fruit-eaters that eat whether hungry or not. Food carried off still counts toward what lies under the tree, so the next fall is smaller by whatever is still in the larder. It lives longer than one that stores nothing (5238 beats of 7600 against 3562) and does not last to the second fall, which is the level set before it was run.',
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
