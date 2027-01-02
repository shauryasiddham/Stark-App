import type { Topic } from './types';

export const IDEAS: Topic[] = [
  {
    id: 'monty', area: 'ideas', name: 'The three doors', ask: 'why you should switch doors in the Monty Hall game',
    hook: 'Three doors, one car. When this was published, thousands wrote in to say the right answer was wrong.',
    nudge: 'After one goat is shown, two doors are left. Is it 50–50?',
    gist: 'Your first pick is right 1 time in 3. The host always removes a goat, so the other door has the car the remaining 2 times in 3.',
    steps: [
      { t: 'Play it first', cam: [0, 6, 11, 0, 0.9, 0], set: {}, say: [
        { x: 'There’s a car behind one door, and goats behind the other two. **Tap a door** in the model to pick it.', at: 'Door 2', act: 'again' },
        { x: 'The host **knows** where the car is. He opens a different door, and it’s always a goat.' },
        { x: 'Two doors are left. You may **stay** or **switch**. Most people say it makes no difference. Try both a few times.' },
      ] },
      { t: 'Your first pick is usually wrong', cam: [-14, 8, 10.5, 0, 0.9, 0], set: {}, say: [
        { x: 'You picked one door out of three. So you had a **1 in 3** chance of the car.', at: 'Door 1' },
        { x: 'That means there’s a **2 in 3** chance that the car is behind one of the other two.', at: 'Door 3' },
        { x: 'Opening a door afterwards can’t change what was behind **yours**.' },
      ] },
      { t: 'The host isn’t random', cam: [14, 8, 10.5, 0, 0.9, 0], set: {}, say: [
        { x: 'The host has two rules. He can’t open **your** door, and he can’t open the door with the **car**.' },
        { x: 'If your pick was wrong, he has **only one** door he’s allowed to open. He’s forced to leave the car behind the other.' },
        { x: 'So that 2 in 3 chance, which covered two doors, now sits on the **one** he left closed.' },
      ], ex: { q: 'Say you always pick door 1, then switch. List every case', a: ['Car behind 1: the host opens 2 or 3. You switch away from it and lose.', 'Car behind 2: he must open 3. You switch to 2 and win.', 'Car behind 3: he must open 2. You switch to 3 and win.'], so: 'Switching wins 2 of the 3 equally likely cases. Staying wins only the first one.' } },
      { t: 'So switching wins 2 in 3', cam: [0, 6, 11, 0, 0.9, 0], set: {}, say: [
        { x: 'Still not sure? Play 1,000 games at once, and compare staying with switching.', act: 'many' },
        { x: 'Or picture **100 doors**. You pick one, and the host opens 98 goats, leaving just one other door. Would you really stay?' },
      ] },
    ],
    points: ['Your first choice has a 1 in 3 chance', 'The host knows where the car is', 'The host always shows a goat, never the car', 'So the other door holds the remaining 2 in 3', 'Switching wins about 67% of the time'],
    quiz: { q: 'What if the host forgot where the car is, opens a door at random, and it happens to be a goat?', a: ['Switching still wins 2 in 3', 'Now it’s 50–50', 'Staying wins 2 in 3', 'You can’t know'], right: 1, why: 'The host’s knowledge was the whole trick. Without it, seeing a goat tells you about both doors equally. The same view, but different information.' },
    build: 'Design a simple game for a school fair that feels like 50–50 but isn’t. How would you keep it honest?',
    more: ['Explain Monty Hall with 100 doors', 'What is conditional probability?', 'Where does this mistake happen in real life?'],
  },
  {
    id: 'birthday', area: 'ideas', name: 'Shared birthdays', ask: 'why two people in a class often share a birthday',
    hook: 'You need only 23 people for a 50–50 chance of a shared birthday. Not 183.',
    nudge: 'There are 365 days. Why wouldn’t you need about half that many people?',
    gist: 'Any two people can match, so what counts is the number of pairs, and 23 people already make 253 of them.',
    steps: [
      { t: 'You’re counting the wrong thing', cam: [0, 52, 10.5], set: { n: 5 }, say: [
        { x: 'You’re probably imagining someone who shares **your** birthday. That really is rare.', at: 'People in the room' },
        { x: 'But the question is whether **any two** people match. You don’t have to be one of them.' },
        { x: 'Each blue line is one **pair**, so each line is one chance of a match.', from: { n: 2 }, to: { n: 5 } },
      ] },
      { t: 'Pairs grow much faster than people', cam: [12, 48, 10.5], set: { n: 5 }, say: [
        { x: '5 people make **10** pairs.', to: { n: 5 } },
        { x: '10 people make **45**. That’s twice the people and over four times the pairs.', to: { n: 10 } },
        { x: '23 people make **253**.', to: { n: 23 } },
      ], ex: { q: 'Where does 253 come from?', a: ['Each of the 23 people can pair with 22 others: 23 × 22 = 506.', 'That counts every pair twice, once from each side: 506 ÷ 2 = 253.'], so: '253 pairs. The same sum gives you the number of handshakes if everybody shakes hands once.' } },
      { t: 'The flip point', cam: [0, 56, 10], set: { n: 23 }, say: [
        { x: 'It’s easier to work out the chance that **nobody** matches. One pair has different birthdays 364 times out of 365.' },
        { x: 'For all 253 pairs to be different, that has to happen **253 times in a row**: roughly (364 ÷ 365)²⁵³ ≈ 50%.', to: { n: 23 } },
        { x: 'So at 23 people, a match is a **coin flip**. Get different people a few times, and count how often a line lights up.', to: { n: 23 }, act: 'new' },
      ] },
      { t: 'Nearly certain', cam: [-12, 44, 10.5], set: { n: 30 }, say: [
        { x: 'At 40 people, about the size of a class, the chance is **89%**.', from: { n: 23 }, to: { n: 40 } },
        { x: 'At 50 it’s 97%. It would be strange **not** to have a match.', to: { n: 50 } },
      ] },
    ],
    points: ['It’s about any two people matching, not matching you', 'So you count pairs, not people', 'Pairs grow much faster than people (23 people, 253 pairs)', 'Each pair is a small chance, and they add up', 'At 23 people it passes 50%'],
    quiz: { q: 'You keep noticing “amazing coincidences”. What does this topic suggest?', a: ['They must mean something', 'There are huge numbers of possible coincidences, so some will happen', 'Your memory is broken', 'Maths can’t explain coincidences'], right: 1, why: 'You never count the billions of pairs of events that didn’t match. Something surprising is nearly guaranteed. It’s just that you can’t say which.' },
    build: 'Two files can accidentally get the same short ID for this exact reason. If you built an app with a million users, how long would your IDs need to be?',
    more: ['How do hackers use the birthday problem?', 'What are the chances three people share a birthday?', 'Are birthdays really spread evenly?'],
    fine: 'Assumes birthdays are spread evenly and ignores 29 February. Real birthdays cluster a little, which makes matches slightly more likely.',
  },
  {
    id: 'plane', area: 'ideas', name: 'The missing planes', ask: 'what survivorship bias is',
    hook: 'The planes came back full of holes in the wings. So where should the armour go?',
    nudge: 'Which planes did they get to look at? Which didn’t they?',
    gist: 'The analysts could only look at planes that made it home. The places with no holes were the places that brought a plane down.',
    steps: [
      { t: 'Where would you put armour?', cam: [28, 46, 10.5], set: { back: 1, lost: 0 }, say: [
        { x: 'In World War 2, analysts studied bombers that came back from missions. Each **dot** is a place where one was hit.', at: 'Holes in planes that came back' },
        { x: 'The holes are mostly in the **wings**, body and tail.', at: 'Wings' },
        { x: 'Armour is heavy, so you can’t cover everything. Choose **one place** before you go on.' },
      ] },
      { t: 'Look at where there’s nothing', cam: [150, 30, 8, 0, 0, -0.7], set: { back: 1, lost: 0 }, say: [
        { x: 'There are almost no holes in the **engines**.', at: 'Engine' },
        { x: 'There are hardly any in the **cockpit** either.', at: 'Cockpit' },
        { x: 'Did the enemy avoid those parts? No. Guns aren’t that accurate, so hits should be spread **all over**.' },
      ] },
      { t: 'The planes you can’t see', cam: [155, 40, 9], set: { back: 1, lost: 0 }, say: [
        { x: 'The statistician Abraham Wald asked: where are the **missing** holes?' },
        { x: 'They’re on the planes that **didn’t come back**. Those were hit in the engine, and they’re at the bottom of the sea.', at: 'Hits on planes that didn’t', from: { lost: 0 }, to: { lost: 1 } },
      ], ex: { q: 'Count what the analysts could see', a: ['20 planes are hit in the wing, and 18 get home.', '20 planes are hit in the engine, and only 5 get home.', 'At the airfield you count 18 planes with wing holes, and 5 with engine holes.'], so: 'It looks as if wings get hit over three times as often. In fact they were hit equally, and the engine hits were the deadly ones.' } },
      { t: 'So armour the empty spots', cam: [200, 44, 10], set: { back: 0, lost: 1 }, say: [
        { x: 'A hole in the wing of a plane that’s home proves it can be hit there and **still fly**.', at: 'Holes in planes that came back', from: { back: 0 }, to: { back: 1, lost: 0 } },
        { x: 'So put the armour where you see **no holes**.', at: 'Engine', to: { back: 0, lost: 1 } },
        { x: 'This mistake is called **survivorship bias**: you judge from the ones that made it, and forget you can’t see the rest.' },
      ] },
    ],
    points: ['The data only included planes that returned', 'Hits seen on them were survivable hits', 'Planes hit in the engines didn’t come back', 'So the places with no holes were the most dangerous', 'You have to ask what’s missing from the data'],
    quiz: { q: '“This billionaire dropped out of school, so school doesn’t matter.” What’s missing?', a: ['How much they earn', 'What they studied', 'Everyone who dropped out and didn’t succeed', 'Nothing, it’s a fair point'], right: 2, why: 'You hear about the one who made it. The thousands who dropped out and struggled don’t give interviews. They’re the planes that didn’t return.' },
    build: 'Say you’re starting a YouTube channel, so you’re watching tips from big YouTubers. What would you look at instead to find out what really works?',
    more: ['Give me five everyday examples of survivorship bias', 'How do scientists avoid this mistake?', 'Did Wald really say this?'],
    fine: 'Wald’s wartime work is real. The dots here are simulated to show the idea, and the famous dotted-plane picture is a modern illustration too.',
  },
  {
    id: 'llm', area: 'ideas', name: 'How AI writes', ask: 'how ChatGPT or Claude comes up with its answers',
    hook: 'It doesn’t look up an answer. It picks the next word. Then the next.',
    nudge: 'Does it look things up? How does it pick what to say? Why can it be confidently wrong?',
    gist: 'It doesn’t look up an answer. It scores every possible next word, picks a likely one with a bit of luck, and repeats.',
    steps: [
      { t: 'One question, over and over', cam: [0, 10, 10.5, 0, 0.55, 0], set: { temp: 0.8 }, say: [
        { x: 'A language model has one job: given the text so far, **score every possible next word**.', act: 'again' },
        { x: 'Here there are five choices. A real one scores around 100,000 word-pieces **at once**.', at: 'One possible next word' },
      ] },
      { t: 'Then it rolls dice', cam: [-12, 10, 10, 0, 0.55, 0], set: { temp: 0.8 }, say: [
        { x: 'The scores become chances. A taller bar is **more likely**, but it isn’t certain.', at: 'One possible next word' },
        { x: 'It picks one at random, using those chances.', at: 'The dice roll', act: 'next' },
        { x: 'That word joins the text, and the **whole thing runs again** for the next word. A long answer is this, hundreds of times.', act: 'next' },
      ] },
      { t: 'Temperature', cam: [12, 12, 10.5, 0, 0.55, 0], set: { temp: 0.8 }, say: [
        { x: '**Low** temperature makes the tallest bar win nearly every time. That’s safe, and a bit repetitive.', from: { temp: 0.8 }, to: { temp: 0.2 } },
        { x: '**High** temperature flattens the bars. Odd words get a real chance, which can be creative or nonsense.', from: { temp: 0.8 }, to: { temp: 2.8 } },
      ], ex: { q: 'Two words have an 80% and a 20% chance. What does temperature do?', a: ['At temperature 1, the first is 80 ÷ 20 = 4 times as likely.', 'At 2, take the square root of 4. It’s only 2 times as likely: 67% and 33%.', 'At 0.5, square it. It’s 16 times as likely: 94% and 6%.'], so: 'Temperature doesn’t teach the model anything. It only changes how strongly it prefers its favourite.' } },
      { t: 'Where do the scores come from?', cam: [0, 14, 10.5, 0, 0.55, 0], set: { temp: 0.4 }, say: [
        { x: 'From training. It guessed the next word in an **enormous** amount of text, and was nudged each time it was wrong.' },
        { x: 'To guess well, it had to pick up grammar, facts and some reasoning. Try finishing “The capital of Japan is …” **without** knowing any geography.' },
        { x: 'After training, the scores are fixed. Chatting with it **doesn’t** teach it anything new.' },
      ] },
      { t: 'Why it can be wrong so smoothly', cam: [-8, 8, 10, 0, 0.55, 0], set: { temp: 1.2 }, say: [
        { x: 'The bars measure what’s **likely to be written**, not what’s true. Usually the two match.', at: 'One possible next word' },
        { x: 'When it doesn’t know, some word still gets the top score. So it can write something false, just as **confidently**.', act: 'next' },
        { x: 'So check anything that matters: names, numbers, quotes and sources.' },
      ] },
    ],
    points: ['It predicts the next word (or piece of a word) each time', 'It gives every option a probability', 'It picks one with some randomness, then repeats', 'It learned this by predicting huge amounts of text', 'It aims for likely text, so it can be confidently wrong'],
    quiz: { q: 'You ask the same question twice and get two different answers. What’s the main reason?', a: ['It learned something in between', 'It’s choosing randomly between likely words', 'Someone else answered', 'It was lying the first time'], right: 1, why: 'The dice land differently, and one different early word changes everything after it. Chatting doesn’t retrain the model on the spot.' },
    build: 'You want to run an AI business one day. Name one job where “likely but sometimes wrong” is fine, and one where it’s dangerous. What would you build around the dangerous one?',
    more: ['What is attention in a transformer?', 'Do AI models actually reason?', 'How can I tell when you’re making something up?'],
    fine: 'The five words and their scores are hand-made. Chat models also get extra training to be helpful, and research shows they can plan a few words ahead inside.',
  },
  {
    id: 'galton', area: 'ideas', name: 'The bell curve', ask: 'why so many things follow a bell curve',
    hook: 'Every ball bounces at random. Together they draw the same shape, every time.',
    nudge: 'If each ball is random, why don’t they spread out evenly?',
    gist: 'Each ball makes ten random choices. There are many ways to end up in the middle and almost none to reach the edge, so a bell shape appears.',
    steps: [
      { t: 'Ten coin flips', cam: [0, 4, 12, 0, -0.2, 0], set: { bias: 0.5, rate: 0.15 }, say: [
        { x: 'At each **peg**, a ball goes left or right. It’s a coin flip, ten times in a row.', at: 'Pegs', act: 'clear' },
        { x: 'Follow one ball. You can’t predict where **that one** will land.', at: 'Balls', to: { rate: 0.05 } },
      ] },
      { t: 'Pour in hundreds', cam: [-10, 6, 11.5, 0, -0.4, 0], set: { bias: 0.5, rate: 0.5 }, say: [
        { x: 'Now pour them in. A shape appears by itself: **tall in the middle**, thin at the edges.', at: 'Balls', to: { rate: 1 } },
        { x: 'Empty it and try again. The balls take different paths, and you get the **same shape**.', act: 'clear', to: { rate: 1 } },
      ] },
      { t: 'The middle has more ways in', cam: [0, -2, 8.5, 0, -1.5, 0], set: { bias: 0.5, rate: 1 }, say: [
        { x: 'To reach the **far left**, a ball must go left ten times in a row. There’s only **1 way** to do that.' },
        { x: 'To reach the **middle**, it needs five lefts and five rights, in any order. There are **252 ways**.' },
        { x: 'Every path is equally likely. The middle just has more of them. **That’s the whole secret.**', at: 'Balls' },
      ], ex: { q: 'How many of 1,000 balls land where?', a: ['Each ball makes 10 choices of 2: 2¹⁰ = 1,024 possible paths.', 'Middle: 252 ÷ 1,024 ≈ 25%, so about 250 balls.', 'Far left: 1 ÷ 1,024 ≈ 0.1%, so about 1 ball.'], so: 'You can’t predict one ball, but you can predict 1,000 of them quite well.' } },
      { t: 'It’s everywhere', cam: [12, 6, 11.5, 0, -0.3, 0], set: { bias: 0.5, rate: 1 }, say: [
        { x: 'Your height is the **sum of many small pushes**: lots of genes, food, sleep. So heights make a bell curve too.' },
        { x: 'So do measuring errors, and your marks around your true level.' },
        { x: 'Make right more likely. The bell **moves**, but it’s still a bell.', from: { bias: 0.5 }, to: { bias: 0.72 }, act: 'clear' },
      ] },
    ],
    points: ['Each ball makes many small random choices', 'The final place is the sum of those choices', 'There are many more paths to the middle than to the edges', 'So a predictable shape comes out of randomness', 'Anything made of many small independent effects tends to do this'],
    quiz: { q: 'Which is the worst fit for a bell curve?', a: ['Heights of Sec 1 students', 'Errors when weighing the same apple', 'How much money people own', 'Number of heads in 100 flips'], right: 2, why: 'Money multiplies: having more helps you get more. So a few people have vastly more than average. Bell curves come from adding, not multiplying.' },
    build: 'One bad test doesn’t mean you got worse: marks wobble too. How many maths tests would you need to see before believing you’ve really improved?',
    more: ['What is standard deviation, simply?', 'Why is the Central Limit Theorem a big deal?', 'What is a fat-tailed distribution?'],
  },
  {
    id: 'simpson', area: 'ideas', name: 'When data flips', ask: 'how the same data can show opposite things',
    hook: 'The data says exercise raises cholesterol. Turn it sideways and it says the reverse.',
    nudge: 'How could every group show one thing and the total show the opposite?',
    gist: 'A trend for everyone together can be the opposite of the trend in every group, when something hidden affects both things you’re measuring.',
    steps: [
      { t: 'A worrying chart', cam: [0, 2, 12.5], set: { col: 0, all: 0, each: 0 }, say: [
        { x: 'Each dot is a person. Further **right** means more exercise. **Higher** means more cholesterol.', at: 'One person', to: { all: 0 } },
        { x: 'Draw the trend line. It goes **up**: more exercise, more cholesterol. Should you stop exercising?', at: 'Everyone together', from: { all: 0 }, to: { all: 1 } },
      ] },
      { t: 'There’s a hidden direction', cam: [48, 22, 13], set: { col: 0, all: 1, each: 0 }, say: [
        { x: '**Turn the chart.** The dots aren’t flat. They’re at different depths.', cam: [62, 20, 13] },
        { x: 'The depth is **age**. Colour them by age, and four groups appear.', from: { col: 0 }, to: { col: 1 } },
      ] },
      { t: 'Look inside each group', cam: [30, 12, 12.5], set: { col: 1, all: 0, each: 0 }, say: [
        { x: 'Compare only people of the **same age**. Draw a line for each group.', from: { each: 0 }, to: { each: 1 } },
        { x: 'Every line goes **down**. Among teens, those who exercise more have lower cholesterol.', at: 'Teens', to: { each: 1 } },
        { x: 'It’s the same for the oldest group, and for the two in between.', at: '60 plus', to: { each: 1 } },
      ] },
      { t: 'So what happened?', cam: [0, 4, 12.5], set: { col: 1, all: 1, each: 1 }, say: [
        { x: 'In this data, older people exercise **more**. They also have **higher** cholesterol, because of their age.' },
        { x: 'Age pushes both up. Mix all the ages, and it looks as if **exercise** did it.', at: 'Everyone together' },
        { x: 'This is called **Simpson’s paradox**. The cure is to compare like with like.' },
      ], ex: { q: 'See it with four people', a: ['Teen A: 1 hour of exercise, cholesterol 160. Teen B: 3 hours, 150.', 'Older C: 5 hours, 220. Older D: 7 hours, 210.', 'Within each age, 2 more hours means 10 less.', 'Across all four, going from 1 to 7 hours means 160 to 210.'], so: 'Both are true of the same four people. Only the comparison within an age tells you what exercise does.' } },
    ],
    points: ['The overall trend can be the opposite of every group’s trend', 'A hidden factor (here, age) affects both things', 'Mixing the groups hides that factor', 'You compare like with like to see it', 'So always ask what else differs between the groups'],
    quiz: { q: 'Hospital A has a higher death rate than Hospital B. What should you ask first?', a: ['Which is newer?', 'Does A treat sicker patients?', 'Which is more expensive?', 'How many beds are there?'], right: 1, why: 'The best hospital may get the hardest cases. A can be better for mild patients and for severe patients, yet look worse in total.' },
    build: 'Next time you see a shocking statistic, what three questions would you ask it? Write them so you could actually use them.',
    more: ['What was the Berkeley admissions case?', 'How do you prove something causes something else?', 'Give me a headline and let me find the flaw'],
    fine: 'These people are invented to show the trap clearly.',
  },
];
