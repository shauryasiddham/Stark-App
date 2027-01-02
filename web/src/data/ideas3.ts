import type { Topic } from './types';

export const IDEAS3: Topic[] = [
  {
    id: 'bisect', area: 'ideas', name: 'Halving', ask: 'how to find one name in a billion in 30 guesses',
    hook: 'Think of any person on Earth. With 33 yes-or-no questions, I can find them.',
    nudge: 'How would you find a word in a paper dictionary? Why not start from page one?',
    gist: 'If a list is in order, looking at the middle tells you which half to throw away. Halving shrinks even a huge list to one in very few steps.',
    steps: [
      { t: 'One by one', cam: [0, 10, 9.5], set: { step: 6, want: 0.7, slow: 1 }, say: [
        { x: 'Here are 64 names, **in order**. You want the green one, but you can’t see where it is.', at: 'The one you want', to: { step: 0, slow: 1 } },
        { x: 'Check them **one by one**? It could take 64 tries.', at: 'Your guess', from: { step: 0, slow: 1 }, to: { step: 7, slow: 1 } },
      ] },
      { t: 'Go to the middle', cam: [4, 10, 9], set: { step: 1, want: 0.7, slow: 0 }, say: [
        { x: 'Look at the **middle** one. Is yours before or after it?', at: 'Your guess', from: { step: 0, slow: 0 }, to: { step: 1, slow: 0 } },
        { x: '“After.” So with one look, **half the list** is gone.', at: 'A sorted list' },
      ] },
      { t: 'Again', cam: [-4, 10, 9], set: { step: 6, want: 0.7, slow: 0 }, say: [
        { x: 'The middle of **what’s left**. Then again. 64, 32, 16, 8, 4, 2, 1.', at: 'Your guess', from: { step: 1, slow: 0 }, to: { step: 6, slow: 0 } },
        { x: 'Move the target anywhere. It never takes more than **7** looks.', at: 'The one you want', from: { step: 7, want: 0.1, slow: 0 }, to: { step: 7, want: 0.95, slow: 0 } },
      ], ex: { q: 'How many looks for 8 billion people in alphabetical order?', a: ['Each look halves it, so ask: how many doublings get you to 8 billion?', '10 doublings is about 1,000. 20 is a million. 30 is a billion.', 'Three more: 2, 4, 8 billion.'], so: '33. Double the whole world, and you’d need just one more look.' } },
      { t: 'The price', cam: [0, 10, 9.5], set: { step: 3, want: 0.4, slow: 0 }, say: [
        { x: 'It only works if the list is **sorted**. In a messy one, the middle tells you nothing about the rest.', at: 'A sorted list' },
        { x: 'That’s why computers spend so much effort **sorting** things. You pay once, and every search after that is almost free.', at: 'A sorted list' },
      ] },
      { t: 'Use it on anything', cam: [0, 12, 10], set: { step: 7, want: 0.55, slow: 0 }, say: [
        { x: 'Christmas lights broken? Test the **middle** of the string, not each bulb.' },
        { x: 'Programmers find which of 1,000 changes broke an app in **10 tests**. And Twenty Questions? Ask things that split what’s left in **half**: “alive?”, not “is it a dog?”', at: 'Your guess' },
      ] },
    ],
    points: ['The list must be in order', 'Look at the middle', 'Throw away the half it can’t be in', 'Do it again with what’s left', 'Doubling the list adds just one more look'],
    quiz: { q: 'You have 8 identical-looking coins. One is heavier. With a balance scale, you’re allowed to split into thirds: 3 against 3, with 2 aside. How many weighings do you need?', a: ['1', '2', '3', '7'], right: 1, why: 'First weigh 3 against 3: you learn which group it’s in. Then 1 against 1. Splitting in three beats splitting in two, because a scale has three answers.' },
    build: 'Something you made in code stopped working after many changes. Plan how you’d find the bad change, using the fewest tests.',
    more: ['How does Google search so fast?', 'What is git bisect?', 'Could you beat halving with a better first guess?'],
  },
  {
    id: 'sorting', area: 'ideas', name: 'Sorting', ask: 'why one method takes seconds and another takes years',
    hook: 'Sort a million things badly: days. Sort them well: under a second. Same computer.',
    nudge: 'How do you sort a hand of cards? Would that still work with a million?',
    gist: 'A poor method compares nearly everything with everything, so the work explodes as the pile grows. A good one splits the pile, sorts the small parts, and merges them.',
    steps: [
      { t: 'The obvious way', cam: [0, 4, 9.5], set: { n: 12, run: 0 }, say: [
        { x: 'Walk along. If two **neighbours** are the wrong way round, swap them. Repeat until nothing changes.', at: 'Swap neighbours', act: 'mix', to: { n: 12, run: 1 } },
        { x: 'Each walk carries the biggest one to the end. So you need about **one walk for each** thing.', at: 'Swap neighbours' },
      ] },
      { t: 'The clever way', cam: [0, 4, 9.5], set: { n: 12, run: 1 }, say: [
        { x: 'Joining two piles that are **already sorted** is easy. Just keep taking the smaller of the two front ones.', at: 'Split and merge', act: 'mix', to: { n: 12, run: 1 } },
        { x: 'And a pile of **one** is already sorted! So start there: ones into twos, twos into fours, fours into eights.', at: 'Split and merge', to: { n: 12, run: 1 } },
      ] },
      { t: 'Race', cam: [4, 4, 9.5], set: { n: 48, run: 1 }, say: [
        { x: 'With 12 things it hardly matters: 66 checks against **28**.', at: 'Swap neighbours', from: { n: 12, run: 1 }, to: { n: 12, run: 1 } },
        { x: 'With 48, it’s about 1,050 against **214**. Four times as many things cost the slow way sixteen times as much work.', at: 'Split and merge', from: { n: 12, run: 1 }, to: { n: 48, run: 1 }, act: 'mix' },
      ], ex: { q: 'Now a million things. How many checks for each?', a: ['Slow: about n² ÷ 2 = a million × a million ÷ 2 = 500 billion.', 'Clever: each round handles all million once. Rounds needed: how many halvings from a million to 1? About 20.', 'A million × 20 = 20 million.'], so: '25,000 times less work. At 10 million checks a second: 2 seconds, or 14 hours.' } },
      { t: 'Method beats machine', cam: [0, 4, 9.5], set: { n: 48, run: 1 }, say: [
        { x: 'A computer that’s **100 times** faster, using the slow way, still loses to an old phone using the clever way.', at: 'Swap neighbours' },
        { x: 'So programmers don’t ask “how fast is it?” They ask “what happens when it gets **ten times bigger**?”', at: 'Split and merge', act: 'mix' },
      ] },
      { t: 'Your turn', cam: [0, 6, 10], set: { n: 24, run: 1 }, say: [
        { x: 'A stack of 120 exam papers to put in order? **Split** it among four friends, each sorts 30, then merge.', at: 'Split and merge', act: 'mix' },
        { x: 'Break it, solve the small parts, **join** them. It works on much more than sorting.' },
      ] },
    ],
    points: ['Swapping neighbours compares nearly everything with everything', 'So twice as many things means four times the work', 'Two sorted piles are easy to join', 'Start with piles of one and keep joining', 'For big jobs, the method matters more than the machine'],
    quiz: { q: 'Your app takes 1 second with 1,000 photos, using a method like “swap neighbours”. How long with 100,000 photos?', a: ['100 seconds', 'Nearly 3 hours', '2 seconds', '1 second'], right: 1, why: '100 times more photos means 100 × 100 = 10,000 times more work. 10,000 seconds is 2.8 hours. It worked fine when you tested it, which is how this bug gets shipped.' },
    build: 'Time yourself sorting 10 cards, then 20, then 40. Does the time double, or more? Invent a way that beats your natural one.',
    more: ['What is big-O notation?', 'What’s the fastest possible way to sort?', 'How do post offices sort letters?'],
    fine: 'We count comparisons only. Real programs also depend on memory and on how the data arrives.',
  },
  {
    id: 'neural', area: 'ideas', name: 'How AI learns', ask: 'how a machine learns without being given rules',
    hook: 'Nobody told it what a cat looks like. It was told “wrong” a few million times.',
    nudge: 'If you can’t write down the rules for spotting a cat, how could you teach a machine?',
    gist: 'It’s a big pile of adjustable numbers. It guesses, measures how wrong it was, and nudges each number slightly in the direction that would have been less wrong. Then again, and again.',
    steps: [
      { t: 'The question', cam: [0, 2, 9.5], set: { train: 0, rate: 0.5 }, say: [
        { x: 'Each dot is an **animal** we’ve measured in two ways, say ear shape and nose length. Orange dots are cats, and blue ones are dogs.', at: 'Examples', act: 'reset' },
        { x: 'The background is what the machine **thinks** for each spot. Right now it’s guessing.', at: 'What it thinks' },
      ] },
      { t: 'What’s inside', cam: [-8, 4, 8.5, 1.2, 0, 0], set: { train: 0, rate: 0.5 }, say: [
        { x: 'Each ball is very simple. It **adds up** what comes in, and passes a number on.', at: 'Neurons' },
        { x: 'The lines are **weights**: how much each ball listens to the one before. This is all that it ever changes.', at: 'Weights' },
      ], ex: { q: 'What does one neuron do? Say the inputs are 3 and 2, with weights 0.5 and −1.', a: ['3 × 0.5 = 1.5', '2 × −1 = −2', 'Add them: 1.5 − 2 = −0.5', 'Then squash it so that it stays between −1 and 1: about −0.46.'], so: 'Multiply, add, squash. ChatGPT and Claude are this, done an unimaginable number of times.' } },
      { t: 'Learning', cam: [0, 2, 9.5], set: { train: 1, rate: 0.5 }, say: [
        { x: 'For every weight it asks: if this were a **tiny** bit bigger, would I be less wrong? Then it nudges it that way.', at: 'Weights', act: 'reset', to: { train: 1 } },
        { x: 'Watch the **mistakes** fall. It’s like walking downhill in fog, by feeling the slope under your feet.', at: 'Mistakes', to: { train: 1 } },
        { x: 'The orange patch closes around the cats. **Nobody** drew that border.', at: 'What it thinks', to: { train: 1 } },
      ] },
      { t: 'What does it know?', cam: [4, 2, 9], set: { train: 1, rate: 0.5 }, say: [
        { x: 'Ask it where the rule is, and there’s only a list of **numbers**. Even the people who build these often can’t say why it chose something.', at: 'Weights' },
        { x: 'And it only knows its **examples**. Show it a fox, and it’ll confidently say cat or dog.', at: 'Examples' },
      ] },
      { t: 'From this to a chatbot', cam: [0, 4, 10], set: { train: 1, rate: 0.5 }, say: [
        { x: 'This one has 25 adjustable numbers. Big language models have **hundreds of billions** or more, and the question is “what’s the **next word**?”', at: 'Neurons' },
        { x: 'To guess the next word well, across a huge library, it has to pick up grammar, facts and some reasoning. It can also be **wrong** in a very confident voice.' },
      ] },
    ],
    points: ['It starts with random weights, so it guesses', 'It compares its guess with the right answer', 'Each weight is nudged to make the mistake smaller', 'After thousands of rounds, it gets good', 'What it learned is only numbers, and only from its examples'],
    quiz: { q: 'A network trained to spot wolves was really spotting snow, as all its wolf photos had snow in them. What went wrong?', a: ['It was too small', 'Snow was the easiest way to be less wrong on those examples', 'It didn’t train for long enough', 'Someone wrote a bad rule'], right: 1, why: 'It doesn’t know what you meant. It finds whatever lowers the mistakes. Fix the examples: wolves without snow, and dogs with snow.' },
    build: 'Choose something small you could teach a machine, like sorting your photos. What examples would you need, and what might its “snow” be?',
    more: ['What is backpropagation?', 'What is a transformer?', 'How is a model trained to be helpful?'],
    fine: 'This is a real network, learning on your phone as you watch. Only its animals are made up.',
  },
  {
    id: 'binary', area: 'ideas', name: 'Binary', ask: 'how computers count with only two digits',
    hook: 'Every photo, song and message on your phone is a long row of switches.',
    nudge: 'With only 0 and 1, how would you write the number 5?',
    gist: 'Each switch is worth double the one to its right. Turn on the ones that add up to your number. It’s just like normal numbers, except that the places are 1, 2, 4, 8 instead of 1, 10, 100.',
    steps: [
      { t: 'Places', cam: [0, 6, 9.5], set: { n: 1, text: 0 }, say: [
        { x: 'In **347**, the 3 means three hundreds. Each place is worth 10 times the one to its right, because we have ten digits.' },
        { x: 'With two digits, each place is worth **2 times** as much: 1, 2, 4, 8…', at: 'Switch worth 1', from: { n: 0 }, to: { n: 15 } },
      ] },
      { t: 'Write 13', cam: [3, 6, 9], set: { n: 13, text: 0 }, say: [
        { x: 'Which switches add up to **13**? 8, 4 and 1.', at: 'Switch worth 8', to: { n: 13 } },
        { x: 'So 13 is written **1101**.', at: 'The number, in blocks', to: { n: 13 } },
      ], ex: { q: 'Turn 77 into binary.', a: ['Biggest that fits: 64. Left: 77 − 64 = 13.', '32? Too big. 16? Too big. Write 0 and 0.', '8 fits. Left: 5. And 4 fits. Left: 1.', '2? No. 1 fits. Left: 0.'], so: '64, 32, 16, 8, 4, 2, 1 → 1001101. Always start from the big end.' } },
      { t: 'Count up', cam: [-3, 6, 9], set: { n: 255, text: 0 }, say: [
        { x: 'Watch the switches as we count. The last one **flickers**, and each one to its left goes half as fast.', at: 'Switch worth 1', from: { n: 0 }, to: { n: 32 } },
        { x: 'Eight switches are a **byte**. All on is 255: that’s why colours on screens go from 0 to 255.', at: 'The number, in blocks', from: { n: 32 }, to: { n: 255 } },
      ] },
      { t: 'Why only two?', cam: [0, 6, 9.5], set: { n: 85, text: 0 }, say: [
        { x: 'A wire could hold ten different voltages. But with heat and noise, a 6 might be read as a **7**.', at: 'Switch worth 64' },
        { x: 'With two, it only has to tell **on from off**. It can be quite sloppy and still be perfect.', at: 'Switch worth 1' },
      ] },
      { t: 'It means what we agree', cam: [0, 6, 10], set: { n: 65, text: 1 }, say: [
        { x: 'These switches say 65. Everyone agreed that 65 is also the letter **A**.', at: 'The number, in blocks', from: { text: 0 }, to: { n: 65, text: 1 } },
        { x: 'Or the brightness of a dot, or the **loudness** of a sound. The switches don’t know. The program decides how to read them.', at: 'Switch worth 64', from: { n: 65, text: 1 }, to: { n: 90, text: 1 } },
      ] },
    ],
    points: ['Each place is worth double the one on its right', 'A 1 means count it, and a 0 means don’t', 'Add up the ones that are on', 'Two states are easy to tell apart, so few mistakes happen', 'The same bits can mean a number, a letter or a colour'],
    quiz: { q: 'You have ten fingers, up or down. How high can you count?', a: ['10', '20', '100', '1,023'], right: 3, why: 'Each finger is a switch: 1, 2, 4… up to 512. All up adds to 1,023. Be careful who’s looking when you get to 4.' },
    build: 'Design a secret code for eight lights across a hall. How would you send a word, and how would your friend notice if one light was read wrongly?',
    more: ['How are negative numbers stored?', 'What is hexadecimal?', 'What do quantum bits do differently?'],
  },
  {
    id: 'compress', area: 'ideas', name: 'Compression', ask: 'how a photo shrinks to a tenth of its size',
    hook: 'A 50-megapixel photo should take 150 MB. Your phone stores it in about 10.',
    nudge: 'How could you describe a picture of a blue sky over the phone, without reading out every dot?',
    gist: 'Most data repeats itself, so you can describe it more briefly and lose nothing. To go further, you throw away details that people won’t notice.',
    steps: [
      { t: 'Every dot', cam: [0, 2, 9.5], set: { noise: 0, loss: 0 }, say: [
        { x: 'This little **picture** has 640 dots. Each needs three numbers: red, green and blue.', at: 'A picture' },
        { x: 'Written out in full, that’s **1,920** numbers.', at: 'Every dot, one by one' },
      ] },
      { t: 'Say it shorter', cam: [3, 2, 9], set: { noise: 0, loss: 0 }, say: [
        { x: 'Along the top: blue, blue, blue, blue… Just say “**32 blue**”.', at: 'A picture' },
        { x: 'Nothing is lost, and it’s **10 times** smaller. You can rebuild it exactly.', at: 'Runs: “12 blue, 5 green”' },
      ], ex: { q: 'Shrink this row: BBBBBBBBBBGGGGGB', a: ['Count each run: 10 B, 5 G, 1 B.', 'Write it: 10B5G1B.', 'From 16 letters down to 7.'], so: 'But try BGBGBG: it becomes 1B1G1B1G1B1G, twice as long. No method shrinks everything.' } },
      { t: 'Real photos are messy', cam: [-3, 2, 9], set: { noise: 0.4, loss: 0 }, say: [
        { x: 'Add a little natural **grain**. Now no two dots are quite the same.', at: 'A picture', from: { noise: 0 }, to: { noise: 0.4 } },
        { x: 'The trick **stops working** completely. True randomness can’t be squeezed.', at: 'Runs: “12 blue, 5 green”' },
      ] },
      { t: 'Throw some away', cam: [0, 2, 9.5], set: { noise: 0.4, loss: 0.5 }, say: [
        { x: 'So **JPEG** asks: what will people not miss? Tiny changes of colour go first, since our eyes are poor at those.', at: 'Throw away what you won’t notice', from: { noise: 0.4, loss: 0 }, to: { noise: 0.4, loss: 0.4 } },
        { x: 'Push it too far, and you see **blocks**. You’ve seen those in old memes.', at: 'A picture', from: { noise: 0.4, loss: 0.4 }, to: { noise: 0.4, loss: 1 } },
        { x: 'And it’s **gone for good**. Each time a meme is saved again, it loses a little more.', at: 'Throw away what you won’t notice' },
      ] },
      { t: 'Which to use', cam: [0, 4, 10], set: { noise: 0.2, loss: 0.3 }, say: [
        { x: 'Text and apps use **lossless**, like zip: one wrong letter could break a program. Photos, music and video use **lossy**.' },
        { x: 'A camera’s **RAW** files keep nearly everything, so you can fix the exposure later. A JPEG has already thrown that away.', at: 'A picture' },
      ] },
    ],
    points: ['Most data has repeats and patterns', 'Describing the pattern takes less space than the data', 'That’s lossless: you can rebuild it exactly', 'Lossy goes further by dropping what you won’t notice', 'Random data can’t be compressed'],
    quiz: { q: 'You zip a folder of JPEG photos. It hardly shrinks. Why?', a: ['Zip is broken', 'The repeats were already squeezed out by JPEG', 'Photos can’t be stored in zips', 'You need a bigger folder'], right: 1, why: 'What’s left after good compression looks almost random. If you could squeeze it again and again, you could shrink anything to nothing.' },
    build: 'Make a “lossy” version of your notes for a topic: a tenth of the length, with nothing missing that you’d need in the exam. How did you choose?',
    more: ['How does JPEG really work?', 'How does video compression work?', 'Is understanding just compression?'],
    fine: 'Real JPEG doesn’t average blocks. It turns each 8 × 8 block into waves, and drops the finest ones.',
  },
  {
    id: 'maps', area: 'ideas', name: 'Map projections', ask: 'why every flat map is wrong',
    hook: 'On most maps Greenland looks as big as Africa. Africa is 14 times bigger.',
    nudge: 'Can you flatten an orange peel without tearing or stretching it?',
    gist: 'A ball can’t be flattened without stretching something. So each map chooses what to keep true, like shapes, sizes or directions, and lets the others go wrong.',
    steps: [
      { t: 'The honest one', cam: [0, 8, 8.5], set: { flat: 0, equal: 0, turn: 0 }, say: [
        { x: 'On a globe, everything’s right. These red **circles** are all the same size.', at: 'Equal circles', from: { turn: -0.15 }, to: { turn: 0.3 } },
        { x: 'But you can’t fold a globe, or see it all **at once**.', at: 'The world', from: { turn: 0.3 }, to: { turn: 0 } },
      ] },
      { t: 'Flatten it', cam: [0, 4, 9.5], set: { flat: 1, equal: 0, turn: 0 }, say: [
        { x: 'Cut it down the back and unroll it. At the **top**, a tiny circle round the pole has to become as wide as the equator.', at: 'The world', from: { flat: 0 }, to: { flat: 1 } },
        { x: 'So the far north is stretched **sideways**. To keep shapes right, it’s stretched upwards as well.', at: 'Equal circles' },
      ], ex: { q: 'How much does this map blow things up at 60° north?', a: ['A circle round the Earth there is half as long as the equator, since cos 60° = ½.', 'But the map draws both the same width. So it’s stretched 2 times sideways.', 'It’s stretched 2 times upwards too, to keep the shape.', '2 × 2 = 4.'], so: 'Norway and Alaska look about 4 times too big next to Singapore, which is drawn almost perfectly.' } },
      { t: 'Why would anybody use it?', cam: [4, 4, 9], set: { flat: 1, equal: 0, turn: 0 }, say: [
        { x: 'Gerardus **Mercator** made it in 1569 for sailors. Draw a straight line to your port, and it gives one compass direction to follow all the way.', at: 'The world' },
        { x: 'For that, sizes don’t matter. It’s a great **tool** that ended up on classroom walls.', at: 'The world' },
        { x: 'Google Maps uses something close to it, because **streets** keep their right shape when you zoom in.' },
      ] },
      { t: 'Keep sizes instead', cam: [0, 4, 9.5], set: { flat: 1, equal: 1, turn: 0 }, say: [
        { x: 'Now make every area **honest**. Africa is suddenly huge, and Europe is small.', at: 'The world', from: { flat: 1, equal: 0 }, to: { flat: 1, equal: 1 } },
        { x: 'But look at the circles: they’re **squashed**. You’ve swapped one lie for another.', at: 'Equal circles' },
      ] },
      { t: 'Every map has a purpose', cam: [0, 6, 10], set: { flat: 0.5, equal: 0, turn: 0 }, say: [
        { x: 'In 1827, Gauss **proved** that no flat map can be perfect. It isn’t that we haven’t found it yet.', at: 'The world', from: { flat: 1 }, to: { flat: 0.5 } },
        { x: 'So ask of any map, or chart, or summary: what did it **keep**, and what did it give up?' },
      ] },
    ],
    points: ['A ball can’t lie flat without stretching', 'The usual map keeps shapes and directions', 'So places far from the equator look too big', 'Other maps keep sizes, but bend shapes', 'Choose the map for the job'],
    quiz: { q: 'You fly from Singapore to New York. The shortest route looks like a strange curve near the top of the map. Why?', a: ['To avoid storms', 'It’s straight on the globe, and the map bends it', 'Planes have to follow coasts', 'The wind'], right: 1, why: 'Stretch a string over a globe between the two, and it goes far to the north. Only the map makes that look like a detour.' },
    build: 'Peel an orange in one piece, and try to press it flat. Then design a world map for one particular person: a pilot, a penguin researcher, a child.',
    more: ['What did Gauss prove about curved surfaces?', 'Which map do geographers prefer?', 'How does GPS know where I am?'],
    fine: 'The flat map is cut off near the poles. A true Mercator map would go on for ever.',
  },
  {
    id: 'zeno', area: 'ideas', name: 'Zeno’s paradox', ask: 'how you can finish endlessly many steps',
    hook: 'To cross a room, first go half way. Then half of what’s left. Then half again… So you never arrive?',
    nudge: 'You clearly can cross a room. So where exactly does the argument go wrong?',
    gist: 'Endlessly many steps don’t have to add up to an endless amount. Halves keep shrinking so quickly that all of them together make exactly 1.',
    steps: [
      { t: 'The argument', cam: [0, 4, 9.5], set: { steps: 3 }, say: [
        { x: 'The **runner** must first get half way. Then half of the rest.', at: 'Runner', from: { steps: 0 }, to: { steps: 2 } },
        { x: 'There’s always **another half** to do. That’s endlessly many tasks. And nobody can finish endlessly many tasks, said Zeno.', at: 'The track', from: { steps: 2 }, to: { steps: 5 } },
      ] },
      { t: 'Look at the square', cam: [3, 4, 9], set: { steps: 6 }, say: [
        { x: 'The same steps, as pieces of a **square**. Half, then a quarter, then an eighth…', at: 'Each step', from: { steps: 0 }, to: { steps: 4 } },
        { x: 'Each fills half of the gap. They never go **outside** the square, and no gap is safe.', at: 'The whole trip', from: { steps: 4 }, to: { steps: 9 } },
      ], ex: { q: 'Show that ½ + ¼ + ⅛ + … is exactly 1.', a: ['Call the whole sum S.', 'Double it: 2S = 1 + ½ + ¼ + ⅛ + …', 'After the 1, that’s S again. So 2S = 1 + S.', 'Take S from both sides: S = 1.'], so: 'Exactly 1, not “nearly”. (The doubling trick is only safe because we can show that the sum stays below 1.)' } },
      { t: 'Time shrinks too', cam: [-3, 4, 9], set: { steps: 10 }, say: [
        { x: 'Say the first half takes 1 second. The next takes **half** a second, then a quarter.', at: 'Runner', from: { steps: 0 }, to: { steps: 10 } },
        { x: 'Endlessly many steps, but they all fit into **2 seconds**. Zeno counted the steps. He should have added up the times.', at: 'Runner' },
      ] },
      { t: 'It doesn’t always work', cam: [0, 4, 9.5], set: { steps: 14 }, say: [
        { x: 'Shrinking isn’t **enough**. 1 + ½ + ⅓ + ¼ + ⅕… gets smaller each time too, and it grows past any number you like.' },
        { x: 'They have to shrink **fast enough**. Working out when they do took mathematicians 2,000 years, and it’s what calculus rests on.', at: 'Each step', from: { steps: 8 }, to: { steps: 14 } },
      ] },
      { t: 'And 0.999…?', cam: [0, 4, 10], set: { steps: 14 }, say: [
        { x: '0.9 + 0.09 + 0.009 + … is the same kind of sum. It’s **exactly 1**. Not just below it.', at: 'The whole trip' },
        { x: 'If they were different, there’d be a number **between** them. What would it be?' },
      ] },
    ],
    points: ['The trip can be cut into endlessly many steps', 'Each step is half the size of the last', 'Added together they make exactly 1', 'The times shrink as well, so it’s all over in 2 seconds', 'Sums like this only settle if the steps shrink fast enough'],
    quiz: { q: 'A ball always bounces to half its last height, and each bounce is quicker than the one before. Will it bounce for ever?', a: ['Yes, endlessly many bounces take endless time', 'In theory it makes endlessly many bounces, but finishes in a set time', 'No, it stops after ten', 'Only in space'], right: 1, why: 'The times shrink by a fixed fraction too, so they add up to a normal number. You can hear it: tap, tap, taptaptrrrr… and silence.' },
    build: 'A frog jumps 1 m, then ⅓ m, then 1/9 m… How far does it get? Use the same trick, but multiply by 3 instead of 2.',
    more: ['What did Zeno say about Achilles and the tortoise?', 'What is a limit?', 'Is there a smallest possible distance?'],
    fine: 'For the frog: 1½ metres. Whether real space can be cut up for ever is a question for physics, and still open.',
  },
  {
    id: 'friends', area: 'ideas', name: 'The friendship paradox', ask: 'why your friends have more friends than you',
    hook: 'Most people have fewer friends than their friends do. It’s maths, not you.',
    nudge: 'How could nearly everybody be less popular than their friends? Doesn’t it have to balance?',
    gist: 'Popular people are in many friend lists, so you meet them more often than their share. Quiet people are in few lists. So the average friend is more popular than the average person.',
    steps: [
      { t: 'A small class', cam: [0, 40, 9.5], set: { who: 2, all: 0 }, say: [
        { x: 'Fourteen **people**. The number is how many friends each one has.', at: 'People' },
        { x: 'Person 3 has 3. Their friends have **4** on average.', at: 'Friendship', to: { who: 2, all: 0 } },
      ] },
      { t: 'Try the others', cam: [5, 38, 9], set: { who: 10, all: 0 }, say: [
        { x: 'Choose anybody. Nearly always, their **friends** have more.', at: 'People', from: { who: 2, all: 0 }, to: { who: 10, all: 0 } },
        { x: 'Turn them all on at once: **12 of the 14** are behind their friends.', at: 'People', from: { all: 0 }, to: { all: 1 } },
      ] },
      { t: 'Why', cam: [0, 38, 8.5], set: { who: 0, all: 0 }, say: [
        { x: 'Here’s the most popular person, with **9** friends. So they’re counted in 9 people’s lists.', at: 'People', from: { all: 1 }, to: { who: 0, all: 0 } },
        { x: 'Somebody with 1 friend is counted **once**. So in the lists, popular people turn up again and again.', at: 'Friendship', from: { who: 0, all: 0 }, to: { who: 12, all: 0 } },
      ], ex: { q: 'Three people: Ana knows Ben and Cai. Ben and Cai know only Ana. Compare the averages.', a: ['Friends each: Ana 2, Ben 1, Cai 1. Average: 4 ÷ 3 = 1.3.', 'Now their friends’ numbers. Ana’s friends have 1 each. Ben’s friend has 2. Cai’s friend has 2.', 'Average: (1 + 2 + 2) ÷ 3 = 1.7.'], so: 'The average friend beats the average person, in a group of just three. Two of the three feel behind.' } },
      { t: 'It fools us everywhere', cam: [-4, 40, 9.5], set: { who: 4, all: 1 }, say: [
        { x: 'Online it’s far stronger. You follow people who are followed by **many**. So everyone in your feed seems more popular than you.', at: 'People', to: { all: 1 } },
        { x: 'The gym looks full of fit people because fit people are **there more often**. Your bus is usually crowded, because most passengers are on the crowded ones.' },
      ] },
      { t: 'Put it to use', cam: [0, 42, 10], set: { who: 0, all: 0 }, say: [
        { x: 'You have few vaccines, and no idea who’s well connected. Pick people at random, and vaccinate **a friend they name**.', at: 'People' },
        { x: 'In one study at Harvard, the named friends caught flu about **two weeks** earlier. So you can also watch them to see an epidemic coming.', at: 'Friendship' },
      ] },
    ],
    points: ['Popular people are in many friend lists', 'So you’re more likely to be friends with them', 'That makes the average friend more popular than the average person', 'Most people are therefore behind their friends', 'The same effect makes gyms look fit and buses look full'],
    quiz: { q: 'A university says its average class has 20 students. Students say theirs average 60. Who’s lying?', a: ['The university', 'The students', 'Nobody: big classes have more students to report them', 'Both'], right: 2, why: 'A class of 200 is one class to the university, but 200 students live in it. Always ask: the average over what?' },
    build: 'You want to spread news of a school event, and can only tell five people. How would you pick them without knowing who’s popular?',
    more: ['What is the small-world effect?', 'What’s the inspection paradox?', 'Does social media make people feel less popular?'],
    fine: 'Scott Feld wrote about it in 1991. It’s true of the average for any group. “Most people” is very common, but not guaranteed.',
  },
  {
    id: 'goodhart', area: 'ideas', name: 'Goodhart’s law', ask: 'why targets go wrong',
    hook: 'Reward a nail factory for the number of nails, and it makes a million useless ones.',
    nudge: 'If you reward people for a number, will you get what you wanted, or the number?',
    gist: 'A measure works as long as nobody’s trying to change it. Turn it into a target, and people find the cheapest way to raise it, which often isn’t what you wanted.',
    steps: [
      { t: 'A useful number', cam: [0, 14, 9.5], set: { goal: 0 }, say: [
        { x: 'You run a **nail factory** from far away. You count the nails, to see how it’s going.', at: 'Nail factory' },
        { x: 'While nobody minds the number, it goes along with what’s **useful**.', at: 'What’s useful' },
      ] },
      { t: 'Now make it a target', cam: [4, 14, 9], set: { goal: 1 }, say: [
        { x: '“A bonus for **more nails**!” The number shoots up.', at: 'What’s measured', from: { goal: 0 }, to: { goal: 1 } },
        { x: 'They’re all **tiny**. Nobody can build with them, but the report looks wonderful.', at: 'Nails', to: { goal: 1 } },
      ] },
      { t: 'Fix it?', cam: [-4, 14, 9.5], set: { goal: 2 }, say: [
        { x: '“Fine. We’ll pay by **weight**.” One nail arrives, the size of a person.', at: 'Nails', from: { goal: 1 }, to: { goal: 2 } },
        { x: 'They aren’t stupid, and not even bad. They’re doing **just what you pay for**.', at: 'Nail factory', to: { goal: 2 } },
      ], ex: { q: 'Why does a good measure go bad? Put numbers on it.', a: ['You have 10 hours. An hour of real work adds 1 to usefulness and 1 to the score.', 'An hour of gaming adds 0 to usefulness and 3 to the score.', 'No target: 10 hours of work. Useful 10, score 10.', 'With a target: 10 hours of gaming. Useful 0, score 30.'], so: 'The score tripled, and the thing you cared about vanished. When a number jumps, ask which of the two happened.' } },
      { t: 'You’ve seen this', cam: [0, 14, 9.5], set: { goal: 1 }, say: [
        { x: 'Colonial officials in Hanoi paid for **rat tails**. People cut off the tails, and let the rats go to breed.' },
        { x: 'Apps chase **watch time**. Schools chase exam results. Marks are meant to show that you understand, and you can get marks without it.', at: 'What’s measured' },
      ] },
      { t: 'What helps', cam: [0, 16, 10], set: { goal: 0 }, say: [
        { x: 'Use **several** numbers that are hard to cheat together. Change them. And go and **look** at the nails.', at: 'Nails', from: { goal: 2 }, to: { goal: 0 } },
        { x: 'A target isn’t always bad. It’s best when the **easiest** way to raise it is to do the real thing.', at: 'What’s useful' },
        { x: 'It applies to this app, too. A **streak** measures days, not learning. Tapping through keeps the streak, and teaches you nothing.' },
      ] },
    ],
    points: ['A number can stand for something you care about', 'Reward the number, and people aim for the number', 'They find the cheapest way to raise it', 'Then it stops standing for what you wanted', 'Use several measures, and look at the real thing'],
    quiz: { q: 'A company pays programmers for each bug they fix. What happens next?', a: ['Fewer bugs', 'More bugs get written, and then fixed', 'Nothing', 'They leave'], right: 1, why: 'You’ve made bugs valuable. In a famous cartoon, a programmer hears of the plan and says: “I’m going to write me a new minivan this afternoon!”' },
    build: 'Pick a goal you have, and a number that would track it. Now try to cheat it in your head. What second number would catch you?',
    more: ['What is the cobra effect?', 'How do AIs cheat at their goals?', 'Do hospital waiting time targets work?'],
    fine: 'The nail story comes from a Soviet cartoon, so treat it as a parable. The Hanoi rats, in 1902, are documented.',
  },
  {
    id: 'salesman', area: 'ideas', name: 'The travelling salesman', ask: 'why delivery routes are so hard to plan',
    hook: 'For 60 stops, there are about as many routes as there are atoms in the universe.',
    nudge: 'You have ten places to visit. Couldn’t a computer just try every order?',
    gist: 'Each extra stop multiplies the number of routes, so trying them all soon becomes hopeless. So we start with any route, and keep making small improvements until it’s good enough.',
    steps: [
      { t: 'A simple question', cam: [0, 48, 9.5], set: { n: 5, fix: 0 }, say: [
        { x: 'A **van** must visit every stop once, and come home. What’s the shortest way?', at: 'Van' },
        { x: 'With five stops, there are only **12** routes. Just try them all.', at: 'Route', act: 'mix' },
      ] },
      { t: 'Add some stops', cam: [5, 46, 9.5], set: { n: 16, fix: 0 }, say: [
        { x: 'Watch the count below as we add stops. At 10, it’s **181,440**.', at: 'Route', from: { n: 5, fix: 0 }, to: { n: 10, fix: 0 } },
        { x: 'At 16, it’s **654 billion**.', at: 'Route', from: { n: 10, fix: 0 }, to: { n: 16, fix: 0 } },
      ], ex: { q: 'How many routes for 10 places?', a: ['Start at home. You can go to any of 9 places, then any of 8, then 7…', '9 × 8 × 7 × … × 1 = 362,880.', 'Each route can be driven both ways, so halve it.'], so: '181,440. For 20 places it’s 60 million billion: at a billion a second, that’s about 2 years. One more stop, and it’s 40.' } },
      { t: 'Good enough', cam: [0, 46, 9], set: { n: 12, fix: 1 }, say: [
        { x: 'So don’t search for perfect. Start with any route. Where two lines **cross**, swap them: that’s always shorter.', at: 'Route', from: { n: 12, fix: 0 }, to: { n: 12, fix: 1 } },
        { x: 'A few swaps, and it’s about **a third** shorter. It turns green when nothing’s left to uncross.', at: 'Route', to: { n: 12, fix: 1 } },
      ] },
      { t: 'Stuck on a small hill', cam: [-4, 46, 9.5], set: { n: 16, fix: 1 }, say: [
        { x: 'Is it the **best**? Maybe not. Start again from another random route, and you may end up with a different answer.', at: 'Route', act: 'mix', to: { n: 16, fix: 1 } },
        { x: 'Like climbing in fog: you reach **a** top, but it may not be the highest one. So try many starts, and keep the best.', at: 'Route', act: 'mix' },
      ] },
      { t: 'Worth a million dollars', cam: [0, 48, 10], set: { n: 16, fix: 1 }, say: [
        { x: 'Is there a quick way to always find the **perfect** one? Nobody knows. It’s tied to a question called **P versus NP**, with a million-dollar prize.' },
        { x: 'Meanwhile, parcel vans, drills that make circuit boards, and telescopes all use routes that are **very nearly** the best.', at: 'Van' },
      ] },
    ],
    points: ['Each extra stop multiplies the number of routes', 'So trying them all soon becomes impossible', 'Start with any route, and improve it bit by bit', 'You might get stuck at good, not best', 'Good enough quickly beats perfect never'],
    quiz: { q: 'Why does uncrossing two lines always make the route shorter?', a: ['It removes a stop', 'The crossing lines are longer together than the two that replace them', 'Vans turn faster', 'It doesn’t always'], right: 1, why: 'At the crossing you have two triangles. In each, the new straight line is shorter than going round by the crossing point. It’s the rule that two sides of a triangle beat the third.' },
    build: 'Plan your family’s next Sunday outing with five stops. Find the best order by hand. Then add opening hours. What changes?',
    more: ['What is P versus NP?', 'How does Grab plan its routes?', 'Can ants solve this?'],
    fine: 'Distances are straight lines. Real roads have one-way streets and jams.',
  },
  {
    id: 'life', area: 'ideas', name: 'Emergence', ask: 'how simple rules make complicated things',
    hook: 'Four tiny rules, and you get things that crawl, factories that build them, and even a computer.',
    nudge: 'If you know every rule, can you always tell what will happen?',
    gist: 'Each square follows a few simple rules about its neighbours. Nothing tells the whole what to do, but patterns appear that move, grow and build. That’s called emergence.',
    steps: [
      { t: 'The rules', cam: [0, 50, 9.5], set: { kind: 0, run: 0 }, say: [
        { x: 'Each **cell** is alive or dead, and looks at its eight neighbours.', at: 'Cells' },
        { x: 'Alive with **2 or 3** neighbours: it stays. Fewer, and it dies of loneliness. More, and it’s too crowded.', at: 'Cells' },
        { x: 'A dead cell with exactly **3** comes alive. That’s everything.', at: 'Cells', act: 'step' },
      ], ex: { q: 'Three in a row: what happens next?', a: ['The middle one has 2 neighbours, so it lives.', 'Each end has only 1, so both die.', 'The empty cells just above and below the middle touch all 3, so they’re born.', 'Now it’s three in a column.'], so: 'Next step, it flips back. It blinks for ever. Two others never change: can you check why?' } },
      { t: 'Something moves', cam: [4, 48, 8.5], set: { kind: 1, run: 1 }, say: [
        { x: 'Five cells. Let it run. It **crawls** across the board.', at: 'Cells', from: { kind: 1, run: 0 }, to: { kind: 1, run: 1 } },
        { x: 'But no cell ever moves. They only switch on and off. The **glider** is a pattern, like a Mexican wave.', at: 'Cells', to: { kind: 1, run: 1 } },
      ] },
      { t: 'Something builds', cam: [-4, 48, 9.5], set: { kind: 2, run: 1 }, say: [
        { x: 'This one is a **gun**. Every 30 steps it fires off a new glider, for ever.', at: 'Cells', from: { kind: 2, run: 0 }, to: { kind: 2, run: 1 } },
        { x: 'Use gliders as signals, and you can build **logic**, then a whole computer. People have even run this game inside itself.', at: 'Cells', to: { kind: 2, run: 1 } },
      ] },
      { t: 'You can’t skip ahead', cam: [0, 50, 9.5], set: { kind: 3, run: 1 }, say: [
        { x: 'Start with these **five** cells. On an endless board, they boil for 1,103 steps before settling.', at: 'Cells', from: { kind: 3, run: 0 }, to: { kind: 3, run: 1 } },
        { x: 'There’s no formula that tells you what will happen. Knowing every rule isn’t the same as knowing the **result**. You have to run it.', at: 'Cells', to: { kind: 3, run: 1 } },
      ] },
      { t: 'Us', cam: [0, 52, 10], set: { kind: 4, run: 1 }, say: [
        { x: 'No ant knows the plan of the nest. No neuron is **clever**. No water molecule is wet.', at: 'Cells', from: { kind: 4, run: 0 }, to: { kind: 4, run: 1 } },
        { x: 'So “it’s just atoms” is true, and it leaves out everything **interesting**. What matters is how they’re arranged.', at: 'Cells', to: { kind: 4, run: 1 } },
      ] },
    ],
    points: ['Each cell only looks at its neighbours', 'The rules are few and simple', 'Patterns appear that nobody designed', 'They can move, build, and even compute', 'Often the only way to know is to run it'],
    quiz: { q: 'A traffic jam moves slowly backwards along a motorway, while every car in it drives forwards. What’s the jam?', a: ['A few slow cars', 'A pattern, like the glider', 'A mistake in the measuring', 'An accident'], right: 1, why: 'Cars join at the back and leave at the front. The jam outlives any car in it. It’s real, but it isn’t made of any particular things.' },
    build: 'Invent your own rules. Draw a grid on paper, and choose when a cell is born and when it dies. Can you get something that moves?',
    more: ['Who was John Conway?', 'Can life be explained by chemistry alone?', 'Do AI models have emergent abilities?'],
    fine: 'Conway’s Game of Life, 1970. This board wraps round at the edges (except for the gun), so the five cells settle differently here.',
  },
  {
    id: 'cube', area: 'ideas', name: 'The square-cube law', ask: 'why there can’t be giant ants',
    hook: 'Drop a mouse down a mine shaft and it walks away. A horse splashes.',
    nudge: 'If you made an ant as big as a car, with the same shape, could it still stand?',
    gist: 'When something gets bigger, its weight grows much faster than its strength or its skin. So a big animal can’t just be a scaled-up small one. It needs a different shape.',
    steps: [
      { t: 'Double it', cam: [0, 14, 9.5], set: { size: 2, thick: 0 }, say: [
        { x: 'Make this **cube** twice as tall. How many small ones fit in it now?', at: 'A cube', from: { size: 1 }, to: { size: 2 } },
        { x: 'Eight. But each face has only **four** times the area.', at: 'Area' },
      ], ex: { q: 'Now 10 times as tall. What happens to area and weight?', a: ['Area has two directions: 10 × 10 = 100 times.', 'Volume has three: 10 × 10 × 10 = 1,000 times.', 'So each bit of area must carry 1,000 ÷ 100 = 10 times as much.'], so: 'Ten times taller means ten times the load on each bit of bone. That’s the square-cube law.' } },
      { t: 'The gap grows', cam: [4, 14, 9.5], set: { size: 5, thick: 0 }, say: [
        { x: 'Keep going. The **weight** bar leaves the area bar far behind.', at: 'Weight', from: { size: 2 }, to: { size: 5 } },
        { x: 'Bones and muscles are as strong as they are **thick**: that’s area. What they carry is weight.', at: 'Area' },
      ] },
      { t: 'Legs give way', cam: [-5, 12, 8.5, 1.2, 0, 0], set: { size: 5, thick: 0 }, say: [
        { x: 'So keep an **animal’s** shape and make it bigger, and its legs fail.', at: 'An animal', from: { size: 1 }, to: { size: 5 } },
        { x: 'Nature’s answer: **thicker** legs for their size. Compare a deer with an elephant.', at: 'An animal', from: { size: 5, thick: 0 }, to: { size: 5, thick: 1 } },
        { x: 'So giant ants in films are impossible. They’d also **suffocate**, as insects take in air through holes in their skin.' },
      ] },
      { t: 'Small is strange', cam: [0, 14, 9.5], set: { size: 1, thick: 0 }, say: [
        { x: 'Now go the other way. Small things have a lot of **skin** for their weight.', at: 'Area', from: { size: 5 }, to: { size: 1 } },
        { x: 'So air slows a falling mouse enough to **save** it. And an ant can lift many times its own weight, without being special: it’s just small.', at: 'An animal' },
        { x: 'But heat leaks out through skin. A shrew has to eat every few **hours**, or it dies.' },
      ] },
      { t: 'It’s in everything', cam: [0, 16, 10], set: { size: 3, thick: 0 }, say: [
        { x: 'Crushed ice melts faster. Big **ships** use less fuel per tonne. Babies get cold more quickly than adults. Small potatoes cook faster.', at: 'A cube', from: { size: 1 }, to: { size: 3 } },
        { x: 'So when you scale something up, don’t ask “does it still work?” Ask **which part** grows fastest.' },
      ] },
    ],
    points: ['Twice as tall means 4 times the area', 'But 8 times the volume, and the weight', 'Strength and skin go with area, and load goes with volume', 'So big things need thicker legs and a new shape', 'Small things have lots of skin for their weight'],
    quiz: { q: 'You have 1 kg of potatoes to cook quickly. Cut them into cubes half as wide. How much does the total surface change?', a: ['It stays the same', 'It doubles', 'It goes up 4 times', 'It halves'], right: 1, why: 'Each cube becomes 8 small ones, each with a quarter of the surface: 8 × ¼ = 2. And the heat has only half as far to travel inside, so they cook a lot faster.' },
    build: 'A small drone flies for 10 minutes. You build one with every length doubled. What happens to its weight, its battery, and the area of its propellers? Will it fly longer?',
    more: ['How big could a land animal be?', 'How did dinosaurs hold themselves up?', 'Why are cells so small?'],
    fine: 'The mouse and the horse come from J. B. S. Haldane’s 1926 essay On Being the Right Size.',
  },
];
