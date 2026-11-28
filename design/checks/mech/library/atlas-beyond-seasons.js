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
  note: 'The source says "in a narrow gap → hold still". The vocabulary has no word for a narrow gap; "a crossing" is used. Paid has to be raised quickly: the moment of being fed is short, and at the ordinary rate the mood never comes on. The travellers are part of the setting: they give to whatever is bigger and stops them. A keeper that never steps aside is given more at first and then nothing, because the travellers starve on the wrong side of it.',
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
  note: 'The source writes "a stranger\'s \\"Nest\\"". The reader takes smell "X" as my own kind\'s mark only, so whose mark it is has to be written out: smell a stranger\'s mark Nest. A Count of calls heard counts the times a call begins to be heard. One caller gives a count every three beats; two callers out of step are heard without a break and give none. So the count is a wait, not a number of raiders.',
  // a nest of thirty eggs with two big guards that go for whatever comes near, and mark the place. Six small raiders start scattered 80 to 140 away
  run: (text, s) => { const w = new World(400, s, { light: 1 }); w.region('made', 'a nest', 200, 200, 6); for (let i = 0; i < 30; i++) w.item('egg', 196 + w.rnd() * 8, 196 + w.rnd() * 8, { of: 'Owner', left: 0.25 });
    const guard = species('Owner', `
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
      see a nest → stay near (close)
      always → mark "Nest"`, { size: 1.25, mouth: 'jaws', eyes: 'stalk' }); spawn(w, guard, { x: 196, y: 200 }); spawn(w, guard, { x: 204, y: 200 });
    const kind = kindOf('Raider', text, { size: 0.8 }), cs = []; for (let i = 0; i < 6; i++) { const a = w.rnd() * TAU, d = 80 + w.rnd() * 60; cs.push(spawn(w, kind, { x: 200 + Math.cos(a) * d, y: 200 + Math.sin(a) * d, energy: 0.6 })); } run(w, 1200); return meals(cs); } });
};
