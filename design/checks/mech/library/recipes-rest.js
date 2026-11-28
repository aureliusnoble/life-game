// The three tested recipes of design/neural-blocks.md, section 11, that recipes.js does not hold: Choosy courtship, Nesting ground and Choosing a target.
// Each uses the setting of the document's own earlier test (design/checks/moodsim.js) and compares the designs its table compares. See ../library.js for the form of an entry.
module.exports = ({ entry, species, World, spawn, step }) => {
// ---------------- Choosy courtship
// Females of one design, with as many males that display as males that never do. As in the document's own test there is no nesting: a female that has mated is ready again after a while.
// The count is the share of matings that went to males that display. A map with no mating at all shows nothing either way and counts as an even split.
// All of them have eyes on stalks, so that a suitor standing behind a female is still seen: see the note.
const GRAZE = `
    see plant → approach                    only when hungry
    touch plant → bite
    always → wander (weak)`, MALE = `
    Male
      hear "Here" → approach
      see female → approach
      see female → show red
      touch female → mate`;
const courtship = (text, s) => { const w = new World(160, s, { light: 1 }), body = { eyes: 'stalk' }, showy = species('Finch', text, body), dull = species('Finch', text.replace(/\n[^\n]*show red[^\n]*/, ''), body); let all = 0, toShowy = 0;
  const hens = [0, 1, 2, 3, 4].map(() => spawn(w, showy, { sex: 'female', energy: 0.9 })); for (let i = 0; i < 3; i++) { spawn(w, showy, { sex: 'male', tag: 'showy', energy: 0.9 }); spawn(w, dull, { sex: 'male', tag: 'dull', energy: 0.9 }); }
  w.patch('plant', 80, 80, 78, { cap: 24, rate: 0.3, wear: 0 }); const last = hens.map(() => 0);
  for (let i = 0; i < 2000; i++) { step(w); hens.forEach((h, k) => { if (h.alive && h.mated && h.mated !== last[k]) { last[k] = h.mated; all++; const he = h.justWho['just mated']; if (he && he.tag === 'showy') toShowy++; } if (h.gravid) h.gravid = 0; }); }
  return all ? 100 * toShowy / all : 50; };
entry({ name: 'Choosy courtship', from: 'neural-blocks.md, section 11', unit: 'matings in a hundred that go to males that display', atLeast: 90, seeds: 20, sheet: { eyes: 'stalk' },
  note: 'Run on twenty maps: on ten, the gain over the female charmed by a display close by is inside the noise (93 against 86). All of them have eyes on stalks. On the plain body, with eyes on the sides, a suitor that follows a female stands in the blind arc behind her: a displaying male was within reach of "near" on 47 beats in a hundred and seen on 17, the charm hardly ever filled, and ten maps gave 23 matings against 1191 for the female that accepts anyone. The bond does not reach the hundred in a hundred of the document\'s own test, for two reasons that are the rig\'s. A female that wants to mate is mated by any male that touches her and wants to, whoever her instinct was aimed at. And a male that displays turns to face the female, so he cannot walk to food while one is near; he goes hungry and stops being fertile, and the male beside her that never displayed takes his place. In the first 1000 beats fewer than 2 matings in a hundred went to a male that does not display; between beats 1500 and 2000, about a quarter.',
  says: 'A fertile female calls; males come, and some of them display. She is slowly charmed by one that displays close to her, and mates with that one and no other',
  text: `
    Mood
      Charmed: Bond, lingers briefly, kicks in high${GRAZE}
    Female
      feel fertile → call "Here"
      near male showing → raise Charmed (slowly)
      touch my Charmed one → mate           only when Charmed${MALE}`,
  plainer: { 'a female that accepts any male at once': `${GRAZE}
    Female
      feel fertile → call "Here"
      touch male → mate${MALE}`, 'one charmed by any displaying male in sight': `
    Mood
      Charmed: lingers briefly, kicks in high${GRAZE}
    Female
      feel fertile → call "Here"
      see male showing → raise Charmed (slowly)
      touch male → mate                     only when Charmed${MALE}`, 'one charmed only by a displaying male close by': `
    Mood
      Charmed: lingers briefly, kicks in high${GRAZE}
    Female
      feel fertile → call "Here"
      near male showing → raise Charmed (slowly)
      touch male → mate                     only when Charmed${MALE}` },
  run: courtship });

// ---------------- Nesting ground
// Six equal patches of cover in a ring. Twelve females come to the middle one after another, each ready to lay, and each has scent glands.
// The count is how many of the twelve lay in the patch where most of them lay.
const nesting = (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Hen', text, { scent: true }), P = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 120 + Math.cos(i * Math.PI / 3) * 40, y: 120 + Math.sin(i * Math.PI / 3) * 40 })); for (const p of P) w.region('shelter', 'cover', p.x, p.y, 14);
  const hens = [], laid = [], layers = P.map(() => 0);
  for (let i = 0; i < 2800; i++) { if (i % 200 === 0 && hens.length < 12) { const h = spawn(w, kind, { x: 110 + w.rnd() * 20, y: 110 + w.rnd() * 20, sex: 'female', energy: 0.9 }); h.gravid = w.t || 1; hens.push(h); laid.push(0); } step(w); hens.forEach((h, k) => { if (h.laid > laid[k]) { laid[k] = h.laid; let best = 0; P.forEach((p, j) => { if (w.off(h, p)[2] < w.off(h, P[best])[2]) best = j; }); layers[best]++; } }); }
  return Math.max(...layers); };
entry({ name: 'Nesting ground', from: 'neural-blocks.md, section 11', unit: 'females of twelve that lay in the busiest of six patches', atLeast: 5,
  settled: 'fair setting', why: 'It failed because an approach to cover stopped outside it; that is put right. Three things in the setting were also unfair to the scent. The females had no scent glands, so a mark reached 40 steps where the patches lay 50 from the start. They wandered for up to 1300 beats before coming into lay, and so began anywhere. And each came into lay before the one before had laid. They now have scent glands, the patches are 40 steps out, and they come to the middle one at a time, 200 beats apart. All twelve lay in one patch, against four without the scent rows.',
  note: 'Each female leaves one mark, as she lays. With the first setting and scent glands alone it was 4 of twelve against 2.8',
  says: 'A female ready to lay goes under cover, settles if nothing big is about, lays and scents the place; later females follow the scent and lay beside her, so one patch becomes the nesting ground',
  text: `
    Mood
      Settled: lingers briefly, kicks in high
    see cover → approach                   only when gravid
    feel covered → raise Settled (slowly)  only when gravid
    see bigger creature → calm Settled (quickly)
    see bigger creature → move away (strong)
    feel gravid → lay                      only when Settled
    feel gravid → mark "Nest"              only when Settled
    smell "Nest" → approach (strong)       only when gravid
    always → wander (weak)`,
  plainer: { 'no scent rows': `
    Mood
      Settled: lingers briefly, kicks in high
    see cover → approach                   only when gravid
    feel covered → raise Settled (slowly)  only when gravid
    see bigger creature → calm Settled (quickly)
    see bigger creature → move away (strong)
    feel gravid → lay                      only when Settled
    always → wander (weak)` },
  run: nesting });

// ---------------- Choosing a target
// Hunters and a shoal of flocking prey that run at 0.92 of their speed, on an open plain that wraps. Every chase is strong. The count is prey killed by a hunter.
// The document had three hunters and twenty-four prey for 1500 beats. To keep the run short this has two and sixteen, the same eight to one, for 1000 beats.
const SHOAL = `
    see my group → stay near
    see my kind → keep apart (close)
    see my group → go the same way
    see bigger creature → move away (strong)
    always → wander (weak)`, REST = `
    touch smaller creature → bite
    always → wander (weak)`;
const targeting = (text, s) => { const w = new World(300, s, { light: 1, torus: true }), prey = species('Prey', SHOAL, { size: 0.7 }); for (let i = 0; i < 16; i++) spawn(w, prey, { x: 130 + w.rnd() * 40, y: 130 + w.rnd() * 40, energy: 1 });
  const hunter = species('Hunter', text, { mouth: 'jaws', eyeSize: 1, muscle: 0.24 }); for (let i = 0; i < 2; i++) spawn(w, hunter, { energy: 0.9 }); for (let i = 0; i < 1000; i++) step(w); return w.log.kills.filter((k) => k.kind === 'Prey' && k.by === 'Hunter').length; };
entry({ name: 'Choosing a target', from: 'neural-blocks.md, section 11', unit: 'prey caught of 16 in 1000 beats', atLeast: 3, sheet: { mouth: 'jaws', eyeSize: 1, muscle: 0.24 },
  settled: 'cut', why: 'Locking on to one of the shoal catches no more than heading off whichever is nearest (3.7 of 16 against 4.1), now that a bond leaves the dead. Nothing in the rules could make it better: a hunter sees every one of the shoal exactly, so the nearest is always at least as easy to reach as the one it chose. The same would hold in the game unless a hunter among many moving bodies aims worse, a confusion rule the design does not have.',
  note: 'Two things are as the document found: heading off the nearest does a little better than approaching it, and picking a lone one does worst. Catches are fewer than in the document\'s test: 3 or 4 of 16 here, 10 to 12 of 24 there',
  says: 'Each hunter fixes on one of the shoal and runs to where that one is going, and is not drawn off by whichever comes nearer',
  text: `
    Mood
      Chasing: Bond, lingers a while
    see smaller creature → raise Chasing (quickly)
    see my Chasing one → head off (strong)${REST}`,
  plainer: { 'approach the nearest': `
    see smaller creature → approach (strong)${REST}`, 'approach a lone one': `
    see lone smaller creature → approach (strong)${REST}`, 'lock on to one and approach it': `
    Mood
      Chasing: Bond, lingers a while
    see smaller creature → raise Chasing (quickly)
    see my Chasing one → approach (strong)${REST}`, 'head off the nearest': `
    see smaller creature → head off (strong)${REST}` },
  run: targeting });
};
