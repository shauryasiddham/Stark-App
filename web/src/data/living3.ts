import type { Topic } from './types';

export const LIVING3: Topic[] = [
  {
    id: 'leaf', area: 'living', name: 'Photosynthesis', ask: 'where a tree’s weight comes from',
    hook: 'A tree isn’t made of soil. It’s made mostly of air.',
    nudge: 'A seed becomes a ten-tonne tree. Where did the ten tonnes come from?',
    gist: 'Leaves use light to split water, and join its hydrogen to carbon dioxide from the air. That makes sugar, which the plant builds itself from. Oxygen is the leftover.',
    steps: [
      { t: 'Not from the soil', cam: [8, 14, 9.5], set: { light: 0.8, open: 1 }, say: [
        { x: 'In the 1600s, Jan van Helmont grew a willow in a pot for five years. It gained about **74 kg**. The soil lost about 60 **grams**.' },
        { x: 'He thought it was all water. He’d missed something he couldn’t see: **carbon dioxide**.', at: 'Carbon dioxide' },
      ] },
      { t: 'What goes in', cam: [4, 10, 7.5], set: { light: 0.8, open: 1 }, say: [
        { x: '**Sunlight** passes through the clear top skin.', at: 'Sunlight' },
        { x: '**Water** comes up from the roots, along the veins.', at: 'Water' },
        { x: '**Carbon dioxide** drifts in through tiny pores underneath.', at: 'Pore' },
      ] },
      { t: 'The green machines', cam: [-6, 12, 6, 0, 0.1, 0], set: { light: 1, open: 1 }, say: [
        { x: 'Inside the cells are **chloroplasts**. They catch red and blue light and waste most of the green. That’s why leaves look green.', at: 'Chloroplasts' },
        { x: 'First, the light’s energy **splits water**. Oxygen is thrown away. You’re breathing it.', at: 'Oxygen' },
        { x: 'Then the hydrogen is joined to carbon dioxide to make **sugar**.', at: 'Sugar' },
      ], ex: { q: 'How much of dry wood came from the air?', a: ['Take 180 g of sugar. Making it uses 264 g of carbon dioxide and 108 g of water, and gives off 192 g of oxygen.', 'The oxygen given off comes from the water. So all the carbon and all the oxygen in the sugar came from carbon dioxide.', 'That’s 72 g of carbon + 96 g of oxygen = 168 g out of 180 g.'], so: '168 ÷ 180 is about 93%. The other 7% is hydrogen from water.' } },
      { t: 'The bottleneck', cam: [6, 10, 8.5], set: { light: 1, open: 1 }, say: [
        { x: 'The pores are a trade-off. Open lets carbon dioxide **in**, but lets water **out**.', at: 'Pore' },
        { x: 'On a hot, dry day the plant shuts them, and growth **stops**, however bright it is.', at: 'Pore', from: { open: 1 }, to: { open: 0 } },
        { x: 'In the shade it’s the reverse: the pores are fine, and **light** is what’s missing.', at: 'Sunlight', from: { light: 1, open: 1 }, to: { light: 0.15, open: 1 } },
      ] },
    ],
    points: ['Light is caught by chloroplasts', 'Its energy splits water, and oxygen is released', 'Hydrogen joins carbon dioxide to make sugar', 'Most of a plant’s dry weight comes from the air', 'Pores let carbon dioxide in but lose water'],
    quiz: { q: 'You burn a log until only ash is left. Where did most of the log go?', a: ['It was destroyed', 'Back into the air, as carbon dioxide and water', 'Into the heat', 'Into the ground'], right: 1, why: 'Burning is photosynthesis backwards. The ash is the small part that really did come from the soil.' },
    build: 'Design a bedroom plant setup that grows herbs with almost no sunlight. What would you measure to see what’s holding it back?',
    more: ['Would more carbon dioxide make plants grow faster?', 'Why do leaves turn red in autumn?', 'Could humans photosynthesise?'],
    fine: 'It’s really dozens of chemical steps, and the cells are far more crowded than this.',
  },
  {
    id: 'evolve', area: 'living', name: 'Evolution', ask: 'how evolution works without a plan',
    hook: 'No animal ever evolved because it needed to.',
    nudge: 'Who or what does the choosing? Does any single animal change?',
    gist: 'Young are slightly different from each other. The ones that suit their surroundings have more young, who inherit what helped. Repeat, and the whole group shifts.',
    steps: [
      { t: 'Everyone’s a bit different', cam: [8, 30, 9], set: { dark: 0.15, auto: 0 }, say: [
        { x: 'These **beetles** come in many shades. Each was born that way, and its young will be **close** to the same shade.', at: 'Beetle' },
        { x: 'The bars at the back count them, from **light to dark**.', at: 'How many of each shade' },
      ] },
      { t: 'Some get eaten', cam: [0, 26, 9], set: { dark: 0.9, auto: 0 }, say: [
        { x: 'Now the bark is dark, perhaps after a fire. A **bird** eats the ones it notices.', at: 'Bird', to: { dark: 0.9 }, act: 'next' },
        { x: 'Light beetles **stand out**, so they’re eaten first. Dark ones live and have young.', at: 'Beetle', to: { dark: 0.9 }, act: 'next' },
        { x: 'No beetle changed colour. The **mix** changed.', at: 'How many of each shade', to: { dark: 0.9 }, act: 'next' },
      ] },
      { t: 'Repeat', cam: [6, 28, 9.5], set: { dark: 0.9, auto: 1 }, say: [
        { x: 'Let it run. Each generation starts from the **survivors** of the last.', at: 'How many of each shade', to: { dark: 0.9, auto: 1 } },
        { x: 'Small copying mistakes add shades darker than any before. So it can go **past** where it began.', at: 'Beetle', to: { dark: 0.9, auto: 1 } },
      ], ex: { q: 'How fast can a tiny advantage win? Say dark beetles leave 10% more young.', a: ['Start with 1 dark beetle for every 99 light ones.', 'Each generation, the ratio of dark to light is multiplied by 1.1.', 'To go from 1:99 to 99:1, it must grow 99 × 99 = 9,801 times.', '1.1 multiplied by itself 97 times is about 10,000.'], so: 'Under 100 generations, which is about a century for beetles. Evolution is slow for us, but not for insects or germs.' } },
      { t: 'Change the rules', cam: [-8, 28, 9], set: { dark: 0.5, auto: 1 }, say: [
        { x: 'Make the bark light again, and everything **reverses**. “Fittest” only means fits **here, now**.', at: 'Tree bark', from: { dark: 0.9, auto: 1 }, to: { dark: 0.1, auto: 1 } },
        { x: 'There’s no goal, and no ladder with humans at the top. A bacterium is as evolved as you are.', to: { dark: 0.1, auto: 1 } },
      ] },
    ],
    points: ['Young differ slightly, at random', 'Differences are passed on', 'Some survive and breed more than others', 'So helpful traits become more common', 'Groups change, not single animals, and there’s no goal'],
    quiz: { q: 'Why do giraffes have long necks?', a: ['They stretched them by reaching', 'Ones born with slightly longer necks left more young', 'They needed them, so they grew', 'Nature designed them that way'], right: 1, why: 'Stretching isn’t inherited. Needing something doesn’t make it happen. Only differences that were already there can be picked.' },
    build: 'You could evolve something else this way: a paper plane, a song, a study habit. What varies, what gets kept, and who chooses?',
    more: ['How did something as complex as an eye evolve?', 'Are humans still evolving?', 'How do we know we share ancestors with apes?'],
    fine: 'Half are eaten each generation here. Real differences are usually smaller, and luck matters a lot.',
  },
  {
    id: 'resist', area: 'living', name: 'Antibiotic resistance', ask: 'how germs become resistant to drugs',
    hook: 'You don’t become resistant to antibiotics. The bacteria do.',
    nudge: 'Where does the first resistant germ come from? What does the drug have to do with it?',
    gist: 'A few bacteria survive a drug by chance. The drug kills their rivals and leaves them all the room, so the next crowd is made of survivors.',
    steps: [
      { t: 'A mixed crowd', cam: [0, 42, 8], set: { mut: 1 }, say: [
        { x: '**Bacteria** copy themselves, sometimes every 20 minutes. Each copy can have small mistakes.', at: 'Bacteria' },
        { x: 'By luck, a few are harder to kill: **orange** a bit, **red** a lot. The drug didn’t cause that.', at: 'Bacteria' },
      ], ex: { q: 'How can something that rare be there already?', a: ['Say one in 100 million copies is resistant by chance.', 'An infection can hold 10 billion bacteria.', '10,000,000,000 ÷ 100,000,000 = 100.'], so: 'About 100 resistant ones before you take a single pill. With numbers that big, rare things are certain.' } },
      { t: 'The first dose', cam: [6, 38, 8], set: { mut: 1 }, say: [
        { x: 'The **antibiotic** attacks something bacteria have and your cells don’t, such as their wall.', at: 'Antibiotic', act: 'pill' },
        { x: 'The weak ones die first. You feel **much better**.', at: 'Bacteria' },
      ] },
      { t: 'What’s left', cam: [-4, 40, 7.5], set: { mut: 1 }, say: [
        { x: 'Take more doses. The red ones survive, and now they have all the food and space to **themselves**.', at: 'Bacteria', act: 'pill' },
        { x: 'They multiply. The next infection is mostly **red**, and the drug no longer works.', at: 'Bacteria', act: 'pill' },
        { x: 'They can also hand the trick to **other kinds** of bacteria, as a loop of DNA.', at: 'Bacteria' },
      ] },
      { t: 'What makes it worse', cam: [4, 36, 8.5], set: { mut: 1 }, say: [
        { x: 'Every use gives the tough ones a chance. Taking antibiotics for a **cold or flu** does nothing, since those are viruses, but it still breeds resistance.', at: 'Antibiotic' },
        { x: 'A large share of the world’s antibiotics go to **farm animals**.' },
        { x: 'Resistant infections directly caused about **1.1 to 1.3 million** deaths a year, in recent estimates. So: only when prescribed, exactly as prescribed, and never leftovers.' },
      ] },
      { t: 'If nothing could survive', cam: [0, 42, 8], set: { mut: 0 }, say: [
        { x: 'With no lucky survivors, the drug **clears everything**.', at: 'Antibiotic', to: { mut: 0 }, act: 'pill' },
        { x: 'That’s why doctors sometimes use two drugs at once. Surviving both by luck is **far** rarer.', at: 'Bacteria', to: { mut: 0 }, act: 'pill' },
      ] },
    ],
    points: ['Bacteria copy fast, with random mistakes', 'A few can survive a drug by chance', 'The drug kills the rest', 'Survivors multiply with no competition', 'Unneeded use breeds resistance without any benefit'],
    quiz: { q: 'One in 10 million bacteria resists drug A, and one in 10 million resists drug B, independently. How many resist both?', a: ['One in 20 million', 'One in 100 trillion', 'One in 10 million', 'None, ever'], right: 1, why: 'Multiply the chances: 10 million × 10 million = 100 trillion. Most infections never hold that many, so nobody’s left.' },
    build: 'People stop taking pills when they feel better, or share leftovers. Design a pill pack that makes the right thing easy.',
    more: ['Why are there so few new antibiotics?', 'What are phages, the viruses that kill bacteria?', 'Is hand sanitiser making germs resistant?'],
    fine: 'For some infections, doctors now find shorter courses work just as well. Follow what you’re told for yours.',
  },
  {
    id: 'fat', area: 'living', name: 'Losing fat', ask: 'where fat goes when you lose weight',
    hook: 'When you lose fat, you mostly breathe it out.',
    nudge: 'Ten kilos disappear. They had to go somewhere. Is it heat? Sweat? The toilet?',
    gist: 'Fat is made of carbon, hydrogen and oxygen. Your cells join it with the oxygen you breathe, and it turns into carbon dioxide and water. Most leaves through your lungs.',
    steps: [
      { t: 'It can’t just vanish', cam: [4, 6, 9.5], set: { burn: 0, move: 0.3 }, say: [
        { x: 'Many people say fat “turns into energy”. But **weight** has to go somewhere. Energy weighs next to nothing.', at: '10 kg of fat' },
        { x: 'A **fat molecule** is three long chains of carbon and hydrogen.', at: 'Fat molecule' },
      ] },
      { t: 'Slow burning', cam: [0, 6, 9.5, 0, 0, 0], set: { burn: 0.3, move: 0.4 }, say: [
        { x: '**Oxygen** from your breath reaches your cells.', at: 'Oxygen', to: { burn: 0.2 } },
        { x: 'The fat is taken apart, and each carbon leaves with two oxygens, as **carbon dioxide**.', at: 'Carbon dioxide', from: { burn: 0.15 }, to: { burn: 0.6 } },
        { x: 'The hydrogen leaves as **water**. It’s the same reaction as a candle, only slower and cooler.', at: 'Water', from: { burn: 0.4 }, to: { burn: 0.8 } },
      ] },
      { t: 'Do the sums', cam: [2, 4, 9], set: { burn: 1, move: 0.3 }, say: [
        { x: 'Of 10 kg of fat, **8.4 kg** goes out as carbon dioxide.', at: 'Breathed out', from: { burn: 0 }, to: { burn: 1 } },
        { x: 'Only **1.6 kg** leaves as water.', at: 'Left as water', to: { burn: 1 } },
      ], ex: { q: 'How much carbon do you breathe out in a day?', a: ['At rest, you breathe out about 200 ml of carbon dioxide a minute.', 'Over a day: 0.2 × 60 × 24 = 288 litres.', 'A litre weighs about 1.8 g, and 12/44 of that is carbon: 288 × 1.8 × 12 ÷ 44.'], so: 'About 140 g of pure carbon a day, just lying still. An hour of jogging adds roughly 40 g more.' } },
      { t: 'So can I just breathe more?', cam: [-4, 6, 9.5], set: { burn: 0.5, move: 0.2 }, say: [
        { x: 'No. Panting only makes you **dizzy**. Your lungs only remove what your cells have made.', at: 'Your breath', to: { burn: 0.5, move: 0 } },
        { x: 'Use your **muscles**, and the cells make more. Then you breathe faster because you need to.', at: 'Your breath', from: { burn: 0.5, move: 0.1 }, to: { burn: 0.5, move: 1 } },
        { x: 'But eating puts carbon back. One big muffin can undo an hour’s jog. That’s why exercise alone often **disappoints** people on the scale.', at: 'Fat molecule' },
      ] },
      { t: 'What matters more', cam: [6, 6, 10], set: { burn: 0.5, move: 0.6 }, say: [
        { x: 'While you’re still **growing**, chasing a lower number is the wrong goal. Food is building bone and brain.' },
        { x: 'Exercise helps heart, sleep, mood and energy **even if** your weight never moves. If you’re worried about your weight, ask a doctor and don’t cut food yourself.' },
      ] },
    ],
    points: ['Fat is carbon, hydrogen and a little oxygen', 'Cells join it with oxygen from your breath', 'It becomes carbon dioxide and water', 'About 84% of it leaves through your lungs', 'Breathing more does nothing unless your cells burn more'],
    quiz: { q: 'You drink a litre of water and step on the scale. Then you sweat a litre out on a run. How much fat did the sweat remove?', a: ['1 kg', 'None: sweat is just water', 'Half a kilo', 'It depends on how hot it is'], right: 1, why: 'Sweat weight comes straight back when you drink. The run did burn a little fat, but that left in your breath.' },
    build: 'Design a fitness tracker for someone unfit that never shows weight. What would it show so they’d want to keep going?',
    more: ['Why is it easier to gain weight than lose it?', 'What does a “calorie” measure?', 'Does muscle burn fat while I sleep?'],
    fine: 'The split (84% and 16%) comes from a 2014 study in the BMJ, which worked it out from the chemistry. The fat molecule is shortened.',
  },
  {
    id: 'memory', area: 'living', name: 'Memory', ask: 'how memories are made, and why you forget',
    hook: 'Reading your notes again feels like learning. It mostly isn’t.',
    nudge: 'What changes in your brain when you remember something? Why does spacing help?',
    gist: 'A memory is a pattern of connections between brain cells. Pulling it out makes them stronger, and it works best just as you’re starting to forget.',
    steps: [
      { t: 'A pattern, not a file', cam: [6, 6, 8.5, 0, 0.5, 0], set: { day: 0, plan: 0 }, say: [
        { x: 'There’s no cell that holds your friend’s face. Learning makes a group of **brain cells** fire together.', at: 'Brain cells' },
        { x: 'Cells that fire together build stronger **connections**. Later, part of the pattern can set off the rest.', at: 'Connections' },
      ] },
      { t: 'It fades', cam: [0, 4, 9], set: { day: 0, plan: 0 }, say: [
        { x: 'If you never use it, the connections **weaken**. Most of the loss is in the first day or two.', at: 'Forgetting curve', from: { day: 0 }, to: { day: 8 } },
        { x: 'That isn’t a fault. Your brain is guessing what’s **worth keeping**, and unused means unimportant.', at: 'Connections', to: { day: 20 } },
      ] },
      { t: 'Cramming', cam: [0, 4, 9], set: { day: 0, plan: 2 }, say: [
        { x: 'Review four times on **one day**. The next morning it’s all there. It feels great.', at: 'Recall', from: { day: 0, plan: 2 }, to: { day: 2, plan: 2 } },
        { x: 'Two weeks later, much of it has **gone**. You’d hardly forgotten anything when you reviewed, so your brain learned little.', at: 'Forgetting curve', from: { day: 2, plan: 2 }, to: { day: 24, plan: 2 } },
      ] },
      { t: 'Spread it out', cam: [0, 4, 9], set: { day: 0, plan: 1 }, say: [
        { x: 'Use the same four reviews, but after 1, 3, 8 and 18 **days**.', at: 'Recall', from: { day: 0, plan: 1 }, to: { day: 10, plan: 1 } },
        { x: 'Each one comes when it’s getting **hard**. The effort is what tells your brain to keep it.', at: 'Forgetting curve', from: { day: 8, plan: 1 }, to: { day: 30, plan: 1 } },
      ], ex: { q: 'Your maths exam is in 30 days and you have 2 hours for one topic. How do you spend them?', a: ['Split 120 minutes: 60 to learn it now, then four reviews of 15 minutes.', 'Put them at about days 1, 3, 8 and 18.', 'In each, close the notes and do questions from memory. Then check.', 'Anything you get wrong comes back the next day.'], so: 'The same two hours as one evening of cramming, but you’ll still have it in the exam, and after.' } },
      { t: 'Test, don’t reread', cam: [-6, 6, 8.5, 0, 0.5, 0], set: { day: 12, plan: 1 }, say: [
        { x: 'In a well-known 2006 study, students either reread a text or tried to **recall** it. A week later, recallers remembered about 56%, and rereaders about 42%.', at: 'Recall' },
        { x: 'And **sleep** is when your brain replays the day and makes it stick. An all-nighter throws away what you just studied.', at: 'Connections' },
        { x: 'It’s why Stark asks you to explain **before** it shows you, and brings topics back after 3, 10, 30 and 90 days.' },
      ] },
    ],
    points: ['A memory is a pattern of connections between brain cells', 'Using it strengthens them, and not using it weakens them', 'Forgetting is fastest at first', 'Spaced reviews beat the same time all at once', 'Recalling beats rereading, and sleep helps it stick'],
    quiz: { q: 'You do flashcards and get every one right, easily. What should you do?', a: ['Do them again right away', 'Wait longer before the next round', 'Stop for good', 'Read the notes instead'], right: 1, why: 'Easy means you haven’t started to forget, so reviewing now teaches you little. Leave a longer gap and spend the time on what you got wrong.' },
    build: 'Maths is hard to put on flashcards. Design a system that brings back the kinds of question you got wrong, at the right time.',
    more: ['How do memory champions remember so much?', 'Why do I forget names so quickly?', 'Can memories be false?'],
    fine: 'The curve is a simple model. How fast you forget depends on you and on what you’re learning.',
  },
  {
    id: 'cyclone', area: 'living', name: 'Typhoons', ask: 'what powers a typhoon',
    hook: 'A typhoon is an engine that runs on warm water. Singapore almost never gets one, because we’re too close to the equator.',
    nudge: 'Where does the energy come from? Why does it spin? Why is the middle calm?',
    gist: 'Warm sea water evaporates, rises, and turns back to rain, letting out heat. That pulls in more wet air, and the Earth’s turning makes it spin.',
    steps: [
      { t: 'Warm water is the fuel', cam: [10, 24, 10], set: { heat: 0.3, spin: 1, land: 0 }, say: [
        { x: 'The sea must be about **26.5 °C** or more, down to 50 metres or so.', at: 'Warm sea', from: { heat: 0.1 }, to: { heat: 0.8 } },
        { x: 'Water evaporates and takes heat with it. The wet air **rises**.', at: 'Rising warm air', to: { heat: 0.8 } },
      ] },
      { t: 'The engine feeds itself', cam: [4, 16, 8.5], set: { heat: 0.85, spin: 1, land: 0 }, say: [
        { x: 'Higher up it’s cold, so the vapour turns back into **cloud**. That lets the heat out again.', at: 'Cloud' },
        { x: 'Warmer air rises faster, so air pressure at the sea drops, and **more** wet air rushes in.', at: 'Wind' },
        { x: 'More wind means more evaporation, and so on. It **feeds itself**.', at: 'Cloud', from: { heat: 0.5 }, to: { heat: 1 } },
      ], ex: { q: 'How much heat is in the rain?', a: ['A big typhoon can drop about 20 billion tonnes of rain a day.', 'Each kilogram that condenses gives out about 2.5 million joules.', '2 × 10¹³ kg × 2.5 × 10⁶ J = 5 × 10¹⁹ J a day.', 'Divide by 86,400 seconds: about 6 × 10¹⁴ watts.'], so: 'About 600 trillion watts, well over 100 times all the electricity humans generate. Under 1% of it becomes wind.' } },
      { t: 'Why it spins', cam: [0, 52, 10.5], set: { heat: 0.85, spin: 1, land: 0 }, say: [
        { x: 'The Earth is turning underneath, so air rushing in **misses** the middle and curves round it.', at: 'Wind', to: { spin: 1 } },
        { x: 'Stop the turning, and you’d just have a **thunderstorm**.', at: 'Cloud', to: { spin: 0 } },
        { x: 'At the equator this effect is **zero**. Singapore is only 137 km from it. The one typhoon recorded near here, Vamei in 2001, was astonishing.', to: { spin: 1 } },
      ] },
      { t: 'The calm eye', cam: [6, 46, 7.5], set: { heat: 1, spin: 1, land: 0 }, say: [
        { x: 'As air spirals in, it goes **faster**, like a skater pulling in their arms.', at: 'Wind' },
        { x: 'In the end it’s too fast to turn any tighter. It goes **up** instead, and the middle is left calm. That’s the **eye**.', at: 'Eye' },
        { x: 'People have walked outside in the eye, thinking it was over. Then the **other side** arrived.', at: 'Eye' },
      ] },
      { t: 'How it dies', cam: [10, 26, 10], set: { heat: 0.9, spin: 1, land: 0 }, say: [
        { x: 'Over land there’s **no more warm water**. Within a day or two it falls apart, but it drops all its rain.', at: 'Cloud', to: { heat: 0.9, land: 1 } },
        { x: 'Wind isn’t the main killer. **Water** is: the sea pushed ashore, and floods.', to: { land: 0 } },
        { x: 'A warmer sea is more fuel. There may not be more of them, but the strong ones are expected to get **stronger** and wetter.', at: 'Warm sea', to: { heat: 1, land: 0 } },
      ] },
    ],
    points: ['Warm sea water evaporates and rises', 'Condensing into cloud lets out its heat', 'That pulls in more air, so it feeds itself', 'Earth’s rotation makes it spin, except at the equator', 'Without warm water, it dies'],
    quiz: { q: 'A typhoon passes over a patch of sea where deep, cold water has been stirred up. What happens?', a: ['It speeds up', 'It weakens', 'It starts to spin the other way', 'Nothing'], right: 1, why: 'Cold water evaporates less, so there’s less fuel. Typhoons stir the sea themselves, so a slow one can starve itself.' },
    build: 'Most deaths come from people not leaving in time. Design a warning that a stubborn neighbour would actually act on.',
    more: ['What’s the difference between a typhoon and a hurricane?', 'How are typhoons named?', 'What is a Sumatra squall?'],
    fine: 'It’s squashed: a real one is hundreds of kilometres wide, and only about 15 km tall.',
  },
  {
    id: 'ice', area: 'living', name: 'Why ice floats', ask: 'why ice floats on water',
    hook: 'Nearly everything shrinks when it freezes. If water did too, lakes might be solid and dead.',
    nudge: 'It’s the same stuff, just colder. Why would it get lighter for its size?',
    gist: 'In ice, each water molecule holds its neighbours at arm’s length in an open pattern. Melt it, and the pattern collapses, so the molecules pack closer together.',
    steps: [
      { t: 'The odd one out', cam: [0, 4, 8.5, 0.6, 0, 0], set: { temp: 0.1, sink: 0 }, say: [
        { x: 'Cool most things, and their molecules move less and sit **closer**. Solid wax sinks in melted wax.' },
        { x: 'But an **ice cube** floats. So ice must be **lighter** for its size than water.', at: 'Ice cube' },
      ] },
      { t: 'Molecules with sides', cam: [0, 2, 5.5, -0.9, 0.3, 0], set: { temp: 0.1, sink: 0 }, say: [
        { x: 'A **water molecule** is bent. Its hydrogen ends are a bit positive, and its oxygen is a bit negative.', at: 'Water molecule' },
        { x: 'So each hydrogen is drawn to a neighbour’s oxygen. These are **weak bonds**, and they only work in certain directions.', at: 'Weak bonds' },
      ] },
      { t: 'Ice is full of holes', cam: [4, 2, 6.5, -0.7, 0.3, 0], set: { temp: 0, sink: 0 }, say: [
        { x: 'When it’s cold, every molecule settles with **four** neighbours at fixed angles. That makes six-sided rings with gaps in the middle.', at: 'Weak bonds', from: { temp: 0.6 }, to: { temp: 0 } },
        { x: 'Look familiar? It’s why snowflakes have **six** sides.', at: 'Water molecule' },
        { x: 'Warm it up. The bonds keep breaking, and molecules **fall into the gaps**. Now it’s denser.', at: 'Water molecule', from: { temp: 0.1 }, to: { temp: 0.6 } },
      ] },
      { t: 'How much floats', cam: [-4, 4, 5.5, 2.5, 0, 0], set: { temp: 0.15, sink: 0 }, say: [
        { x: 'Only about a **tenth** of the ice sticks out.', at: 'Ice cube' },
        { x: 'It sinks just far enough to push aside **its own weight** of water, and then it stops.', at: 'Liquid water' },
      ], ex: { q: 'Exactly how much of an iceberg can you see?', a: ['Ice weighs 917 kg per cubic metre. Sea water weighs about 1,025.', 'Floating means the water pushed aside weighs the same as the ice.', 'Share under water = 917 ÷ 1,025 = 0.895.'], so: 'About 89% is under water, and 11% shows. In fresh water it’s about 8%.' } },
      { t: 'Why it matters', cam: [4, 4, 6.5, 2.2, 0, 0], set: { temp: 0.15, sink: 0 }, say: [
        { x: 'Ice sits on top of a lake like a **lid**, and keeps the cold out.', at: 'Liquid water' },
        { x: 'Water is heaviest at **4 °C**, so that’s what’s at the bottom. Fish survive the winter there.', at: 'Fish' },
        { x: 'If ice **sank**, lakes would fill with it from the bottom, and summer might never melt it all.', at: 'Ice cube', to: { sink: 1 } },
        { x: 'The same trick bursts pipes: water gets about **9% bigger** as it freezes.', at: 'Weak bonds', to: { sink: 0 } },
      ] },
    ],
    points: ['Water molecules are bent, with a positive and a negative side', 'They form weak bonds in certain directions', 'In ice, that makes an open pattern with gaps', 'Melting lets them pack closer, so water is denser', 'So ice floats and protects the water below'],
    quiz: { q: 'A glass is filled to the very top with water, with ice cubes floating in it. The ice melts. What happens?', a: ['It overflows', 'The level stays the same', 'The level drops a lot', 'It depends on the glass'], right: 1, why: 'The ice was already pushing aside its own weight of water. Melted, it becomes exactly that much water. Ice on land is different: it adds to the sea when it melts.' },
    build: 'Freezing water pushes hard enough to split rock. What useful thing could you build that’s powered only by water freezing at night?',
    more: ['Why does salt melt ice?', 'Can hot water freeze faster than cold?', 'Why do melting glaciers raise the sea?'],
    fine: 'This is a flat version. Real ice is a 3D network, and liquid water still has most of its bonds, breaking and re-forming all the time.',
  },
  {
    id: 'greenhouse', area: 'living', name: 'The greenhouse effect', ask: 'how the greenhouse effect warms the Earth',
    hook: 'Without greenhouse gases, the Earth would average about −18 °C.',
    nudge: 'The air lets sunlight in. So why doesn’t it let the heat back out?',
    gist: 'Sunlight goes through the air and warms the ground. The ground glows with heat rays, and gases like carbon dioxide catch those and send some back down.',
    steps: [
      { t: 'In and out', cam: [0, 8, 9.5], set: { co2: 0 }, say: [
        { x: '**Sunlight** passes through clear air and warms the ground.', at: 'Sunlight' },
        { x: 'Everything warm glows. The ground glows in **infrared**, which you can’t see. It’s what you feel from a hot pan.', at: 'Heat rays' },
        { x: 'With no greenhouse gases, it all goes straight to **space**. The Earth freezes.', at: 'Thermometer', to: { co2: 0 } },
      ] },
      { t: 'A gas that catches heat', cam: [4, 8, 7.5, 0, 0.3, 0], set: { co2: 0.35 }, say: [
        { x: '**Carbon dioxide** ignores visible light. But it wobbles at just the right speed to catch infrared.', at: 'Carbon dioxide', from: { co2: 0 }, to: { co2: 0.35 } },
        { x: 'Then it throws the heat out again in a **random** direction. Some goes back down.', at: 'Heat rays', to: { co2: 0.35 } },
        { x: 'Nitrogen and oxygen, 99% of dry air, **don’t** do this. Their two-atom molecules can’t wobble the right way.' },
      ] },
      { t: 'A new balance', cam: [-4, 8, 9.5], set: { co2: 0.35 }, say: [
        { x: 'With more gas, less heat escapes than arrives. So the ground **warms up**.', at: 'Thermometer', from: { co2: 0.35 }, to: { co2: 1 } },
        { x: 'Warmer things glow **brighter**. It settles when what escapes equals what arrives again, at a higher temperature.', at: 'Ground', to: { co2: 1 } },
      ], ex: { q: 'How much warmer does each doubling make it?', a: ['Scientists’ best estimate is about 3 °C per doubling, likely between 2.5 and 4.', 'Before factories there were 280 parts per million. Now it’s over 420.', '420 ÷ 280 = 1.5. That’s 0.58 of a doubling.', '0.58 × 3 ≈ 1.8 °C.'], so: 'About 1.8 °C in the end. We’ve had roughly 1.3 so far, because the oceans are slow to warm up.' } },
      { t: 'How we know it’s us', cam: [0, 10, 10], set: { co2: 0.6 }, say: [
        { x: 'Carbon from coal and oil has a **fingerprint**: none of it is radioactive, since it’s so old. The air’s carbon is shifting that way.', at: 'Carbon dioxide' },
        { x: 'And the upper air is **cooling** while the ground warms. A brighter Sun would warm both.', at: 'Thermometer' },
      ] },
      { t: 'What it means here', cam: [6, 8, 9.5], set: { co2: 0.6 }, say: [
        { x: 'A few degrees sounds small. But the last ice age was only about **5 to 6 °C** colder on average.', at: 'Thermometer', from: { co2: 0.35 }, to: { co2: 0.8 } },
        { x: 'About **30%** of Singapore is less than 5 metres above sea level. That’s why there are plans to raise the coast.' },
      ] },
    ],
    points: ['Sunlight passes through the air and warms the ground', 'The ground gives off infrared', 'Greenhouse gases catch it and send it out in all directions', 'So less escapes, and the ground warms', 'It settles at a new, higher temperature'],
    quiz: { q: 'Why are clear desert nights so cold, when humid Singapore nights stay warm?', a: ['Deserts are higher', 'Water vapour is a greenhouse gas too, and deserts have little', 'Sand is cold', 'The Moon is closer'], right: 1, why: 'Water vapour catches infrared even more than carbon dioxide does. Dry air lets the ground’s heat straight out to space.' },
    build: 'Cities are hotter than the land around them. Pick one surface near your home and redesign it to stay cool.',
    more: ['Why does a real greenhouse stay warm? It’s a different reason.', 'How much do cows matter?', 'Can we take carbon dioxide out of the air?'],
    fine: 'There are far too many gas molecules here: carbon dioxide is about 4 in every 10,000. Each step also takes years in real life.',
  },
  {
    id: 'ants', area: 'living', name: 'Ant trails', ask: 'how ants find the shortest path',
    hook: 'No ant knows the way. Together, they find the best one.',
    nudge: 'Nobody’s in charge and they can barely see. How could the shorter path win?',
    gist: 'Ants leave a smell as they walk, and follow stronger smells. A shorter path gets walked more often before the smell fades, so it gets stronger and draws more ants.',
    steps: [
      { t: 'Two ways to go', cam: [0, 46, 9], set: { fade: 0.5, block: 0 }, say: [
        { x: 'At first there’s no smell, so each **ant** picks at random. Half go each way.', at: 'Ant', act: 'reset' },
        { x: 'An ant carrying **food** home leaves a trail of scent behind it.', at: 'Food' },
      ] },
      { t: 'Short wins', cam: [4, 44, 8.5], set: { fade: 0.5, block: 0 }, say: [
        { x: 'Ants on the **short way** are back first. So its smell is topped up sooner, and more often.', at: 'Short way' },
        { x: 'The next ants follow the stronger smell, and add their **own**. Soon nearly all of them go that way.', at: 'Ant' },
      ], ex: { q: 'How quickly does a small lead grow?', a: ['Say the short path gets 3 trips while the long one gets 2.', 'If ants just matched the smell, 3 in 5 would pick it: 60%.', 'But real ants prefer the stronger trail more than that. Square both: 9 against 4, which is 69%.', 'Next round 69 to 31. Squared, that’s 83%. Then 96%.'], so: 'A lead of 60:40 becomes 96:4 in just a few rounds. That’s positive feedback.' } },
      { t: 'Forgetting is useful', cam: [0, 46, 9], set: { fade: 0.9, block: 0 }, say: [
        { x: 'The scent **fades** all the time. An old path that nobody uses disappears.', at: 'Long way', to: { fade: 0.9 } },
        { x: 'If it never faded, the ants could be stuck with an early, **bad** choice for ever.', at: 'Long way', to: { fade: 0.05 } },
      ] },
      { t: 'When things change', cam: [-4, 42, 9], set: { fade: 0.6, block: 1 }, say: [
        { x: 'Drop a **stone** on the short way. Ants turn back, and the scent there dries up.', at: 'Stone', to: { fade: 0.6, block: 1 } },
        { x: 'In a while, they’ve all **switched**. Nobody called a meeting.', at: 'Long way', to: { fade: 0.6, block: 1 } },
      ] },
      { t: 'Borrowed by computers', cam: [6, 44, 9.5], set: { fade: 0.5, block: 0 }, say: [
        { x: 'Programmers copied this to plan **delivery routes** and phone networks: lots of simple agents, and a trail that fades.', at: 'Ant' },
        { x: 'It can go wrong. Army ants sometimes lose the trail and follow **each other** in a circle until they die.', at: 'Ant' },
      ] },
    ],
    points: ['Each ant follows a simple rule: prefer the stronger smell', 'Ants add smell as they go', 'The short path is walked more often, so it gets stronger', 'Smell fades, so bad or blocked paths are dropped', 'The smart result comes from the group, not any ant'],
    quiz: { q: 'You add a new, even shorter path after the ants have settled on one. What’s likely?', a: ['They switch at once', 'They may keep using the old one', 'They split evenly', 'They stop'], right: 1, why: 'The old trail smells strong, and the new one smells of nothing. In experiments, many colonies stayed stuck. Good early choices can block better ones later. It happens to people, too.' },
    build: 'Where at school do people follow each other without thinking, like queues or exits? Design a small “scent” that would lead them somewhere better.',
    more: ['How do birds flock without a leader?', 'How does Google Maps find routes?', 'How do ants carry so much?'],
    fine: 'Ants of different species do this differently. Some leave scent both ways, and use sight and memory too.',
  },
  {
    id: 'eclipse', area: 'living', name: 'Eclipses', ask: 'why there isn’t an eclipse every month',
    hook: 'The Sun is 400 times wider than the Moon, and 400 times further away. That’s pure luck.',
    nudge: 'The Moon goes round us every month. So why are eclipses rare?',
    gist: 'An eclipse needs the Sun, Moon and Earth in a straight line. The Moon’s path is tilted by 5°, so most months its shadow passes above or below us.',
    steps: [
      { t: 'A small shadow', cam: [0, 16, 11], set: { day: 0, tilt: 0, node: 0 }, say: [
        { x: 'When the **Moon** passes between us and the Sun, its shadow touches Earth.', at: 'Moon’s shadow', from: { day: 0.9 }, to: { day: 1 } },
        { x: 'That spot is only about **100 to 250 km** wide. Inside it, day turns to night for a few minutes.', at: 'Earth' },
        { x: 'Just outside it, you see a **bite** taken out of the Sun.', at: 'What you’d see', from: { day: 0 }, to: { day: 0.02 } },
      ], ex: { q: 'Why does the Moon fit over the Sun so well?', a: ['The Moon is 3,474 km wide and about 384,000 km away: 3,474 ÷ 384,000 = 0.0090.', 'The Sun is 1,391,000 km wide and about 149,600,000 km away: 1,391,000 ÷ 149,600,000 = 0.0093.'], so: 'Almost the same size in the sky, about half a degree. When the Moon is a bit further away than usual, it’s too small to cover it, and you get a ring of fire.' } },
      { t: 'The other kind', cam: [0, 18, 11, 0.5, 0, 0], set: { day: 0.5, tilt: 0, node: 0 }, say: [
        { x: 'Half a month later, the Moon is **behind** us, in Earth’s shadow.', at: 'Earth’s shadow', from: { day: 0.3 }, to: { day: 0.5 } },
        { x: 'It doesn’t go black. It turns **red**. Light bent through the edge of our air reaches it: every sunset on Earth at once.', at: 'What you’d see', to: { day: 0.5 } },
        { x: 'Half the world can see it, and it’s safe to **look at**.', at: 'Moon', to: { day: 0.5 } },
      ] },
      { t: 'So why not monthly?', cam: [20, 10, 10, 0.5, 0, 0], set: { day: 0, tilt: 1, node: 0.25 }, say: [
        { x: 'The Moon’s path is **tilted** about 5° to ours. It’s drawn steeper here.', at: 'Moon’s path', to: { tilt: 1, node: 0.25 } },
        { x: 'So at most new moons, its shadow passes **above or below** the Earth.', at: 'Moon’s shadow', to: { tilt: 1, node: 0.25, day: 0 } },
        { x: 'And at most full moons, it passes above or below **our** shadow.', at: 'Moon', to: { tilt: 1, node: 0.25, day: 0.5 } },
      ] },
      { t: 'Eclipse season', cam: [10, 20, 11, 0.5, 0, 0], set: { day: 0, tilt: 1, node: 0.25 }, say: [
        { x: 'The tilt stays pointing the same way as we go round the Sun. So **twice a year**, the crossing points line up.', at: 'Moon’s path', from: { node: 0.25, day: 0 }, to: { node: 0, day: 0 } },
        { x: 'Only then can eclipses happen. Somewhere on Earth gets a **total** one about every 18 months, but any one place waits about 375 years on average.', at: 'Moon’s shadow', to: { node: 0, day: 0 } },
      ] },
      { t: 'Look safely', cam: [0, 14, 10.5], set: { day: 0, tilt: 0, node: 0 }, say: [
        { x: 'Never look at the Sun without **proper eclipse glasses**. Your eye can be burned without feeling a thing, because the retina has no pain sensors.', at: 'Sun' },
        { x: 'Same for a **camera**: without a solar filter, the lens focuses the Sun onto your sensor, and your eye.', at: 'What you’d see' },
      ] },
    ],
    points: ['A solar eclipse is the Moon’s shadow touching Earth', 'A lunar eclipse is the Moon in Earth’s shadow', 'Moon and Sun look the same size by chance', 'The Moon’s path is tilted about 5°', 'So they only line up in two seasons a year'],
    quiz: { q: 'Someone says they saw a solar eclipse during a full moon. Could they have?', a: ['Yes, if they were lucky', 'No: at full moon, the Moon is on the other side of us from the Sun', 'Yes, but only at the poles', 'Only in winter'], right: 1, why: 'A solar eclipse needs the Moon between us and the Sun, and that only happens at new moon. At full moon you can only get a lunar one.' },
    build: 'Plan a photo of the next eclipse you could see: what gear, what settings to test first, and what could go wrong?',
    more: ['When is the next eclipse in Singapore?', 'Why do animals act strangely in an eclipse?', 'How did people predict eclipses 2,000 years ago?'],
    fine: 'Nothing here is to scale. If Earth were a basketball, the Moon would be a tennis ball 7 metres away.',
  },
  {
    id: 'stars', area: 'living', name: 'Stars', ask: 'what keeps a star shining',
    hook: 'The iron in your blood was made inside a star that has since died.',
    nudge: 'What’s burning? Why doesn’t it explode, or collapse?',
    gist: 'Gravity squeezes a star until hydrogen joins into helium, which gives out energy. The heat pushes out, gravity pulls in, and they balance until the fuel runs low.',
    steps: [
      { t: 'Falling together', cam: [0, 6, 11], set: { age: 0, mass: 0.2 }, say: [
        { x: 'A star starts as a huge, cold cloud. **Gravity** pulls it in.', at: 'Gravity', from: { age: 0 }, to: { age: 0.08 } },
        { x: 'Squeezing gas heats it, like a bike pump. The **core** gets hotter, for millions of years.', at: 'Core', from: { age: 0.04 }, to: { age: 0.16 } },
      ] },
      { t: 'It lights up', cam: [4, 6, 6.5], set: { age: 0.3, mass: 0.2 }, say: [
        { x: '**Hydrogen** centres all push each other away. But at about 15 million °C, some hit hard enough to **stick**.', at: 'Hydrogen' },
        { x: 'In steps, four of them make one **helium**. It weighs 0.7% less than they did.', at: 'Helium' },
        { x: 'The missing weight has become **energy**. That’s E = mc².', at: 'Energy' },
      ], ex: { q: 'How much weight does the Sun lose each second?', a: ['It gives out about 3.8 × 10²⁶ joules a second.', 'E = mc², so m = E ÷ c².', 'c² = (3 × 10⁸)² = 9 × 10¹⁶.', '3.8 × 10²⁶ ÷ 9 × 10¹⁶ ≈ 4.2 × 10⁹ kg.'], so: 'About 4 million tonnes every second. Even so, in its whole life it’ll lose less than 0.1% of its weight.' } },
      { t: 'A balance', cam: [0, 6, 9.5], set: { age: 0.4, mass: 0.2 }, say: [
        { x: '**Gravity** pulls in, and the **heat** pushes out. They match.', at: 'Push from the heat' },
        { x: 'It fixes itself. If the core slows down, it cools and shrinks, and that heats it up **again**.', at: 'Gravity' },
        { x: 'That’s why the Sun has been steady for **4.6 billion years**, with about 5 billion to go.', at: 'Outer layers', from: { age: 0.3 }, to: { age: 0.6 } },
      ] },
      { t: 'Running low', cam: [0, 6, 11.5], set: { age: 0.7, mass: 0.2 }, say: [
        { x: 'When the core’s hydrogen runs out, it shrinks and gets **even hotter**. The outside puffs up into a red giant.', at: 'Outer layers', from: { age: 0.64 }, to: { age: 0.86 } },
        { x: 'Our Sun will shed its outside and leave a **white dwarf**: half a Sun in a ball the size of Earth.', at: 'Core', from: { age: 0.86 }, to: { age: 1 } },
      ] },
      { t: 'The big ones', cam: [0, 6, 11.5], set: { age: 0.4, mass: 1 }, say: [
        { x: 'Heavy stars squeeze harder, so they burn **much** faster. They last only millions of years.', at: 'Outer layers', from: { mass: 0.2 }, to: { mass: 1 } },
        { x: 'They go on to make heavier things: carbon, oxygen, and finally **iron**. Joining iron gives nothing back, so the push stops.', at: 'Core', from: { age: 0.6, mass: 1 }, to: { age: 0.88, mass: 1 } },
        { x: 'The core collapses in under a second, and the rest is blown into space. Later, some of it became **you**.', at: 'Outer layers', from: { age: 0.88, mass: 1 }, to: { age: 1, mass: 1 } },
      ] },
    ],
    points: ['Gravity squeezes gas until the core is hot enough', 'Hydrogen joins into helium', 'The small loss of weight becomes energy', 'Heat pushing out balances gravity', 'When fuel runs out, small stars fade and big ones explode'],
    quiz: { q: 'A star has ten times as much fuel as the Sun. Does it last ten times as long?', a: ['Yes', 'No, much shorter: it burns thousands of times faster', 'The same', 'Longer still'], right: 1, why: 'It’s squeezed so hard that it burns thousands of times brighter. Ten times the fuel, used thousands of times faster, lasts around 20 million years, not 10 billion.' },
    build: 'People have tried for 70 years to do this on Earth for clean power. What’s so hard about it, without the star’s gravity? Explain it to a ten-year-old.',
    more: ['What is a black hole?', 'How close are we to fusion power?', 'How do we know what stars are made of?'],
    fine: 'Sizes are squashed: a red giant would be a hundred times wider than the Sun. Hydrogen joins in several steps, not four at once.',
  },
];
