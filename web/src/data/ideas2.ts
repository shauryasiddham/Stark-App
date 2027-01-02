import type { Topic } from './types';

export const IDEAS2: Topic[] = [
  {
    id: 'baserate', area: 'ideas', name: 'Base rates', ask: 'why a 91% accurate test can be wrong 9 times in 10',
    hook: 'A test is 91% accurate. It says you’re ill. The chance you really are? About 9%.',
    nudge: 'If the test is right 91% of the time, how could a positive result usually be wrong?',
    gist: 'When an illness is rare, nearly everyone tested is healthy. Even a few mistakes among so many healthy people add up to more than all the people who are really ill.',
    steps: [
      { t: 'Start with the crowd', cam: [0, 52, 9.5], set: { rate: 0.01, acc: 0.91, test: 0 }, say: [
        { x: 'Here are **1,000 people**. One in a hundred has the illness, so 10 are red.', at: '1,000 people', from: { rate: 0.1 }, to: { rate: 0.01 } },
        { x: 'Notice how many **grey** ones there are. That’s the part everybody forgets.', at: '1,000 people' },
      ] },
      { t: 'Test everyone', cam: [4, 50, 9], set: { rate: 0.01, acc: 0.91, test: 1 }, say: [
        { x: 'The test catches 9 of the 10 who are ill. **Well done**, test.', at: '1,000 people', from: { test: 0 }, to: { test: 1 } },
        { x: 'But it’s also wrong about 9% of the **healthy** ones. There are 990 of those, so 89 get a false alarm. They’re yellow.', at: '1,000 people' },
      ], ex: { q: 'You test positive. What’s the chance you’re ill?', a: ['Ill and positive: 91% of 10 ≈ 9.', 'Healthy but positive: 9% of 990 ≈ 89.', 'All positives: 9 + 89 = 98.', '9 ÷ 98 = 0.09.'], so: 'About 9%. It’s still worth a second test, since you went from 1% to 9%. But it’s no reason to panic.' } },
      { t: 'Two different questions', cam: [-4, 50, 9], set: { rate: 0.01, acc: 0.91, test: 1 }, say: [
        { x: '“If I’m **ill**, will it say so?” Yes, 91% of the time.' },
        { x: '“If it says so, am I **ill**?” Only 9%. They sound the same, and they’re not.' },
        { x: 'Compare: most professional basketball players are tall. Most tall people aren’t **basketball players**.' },
      ] },
      { t: 'Change how common it is', cam: [0, 52, 9.5], set: { rate: 0.3, acc: 0.91, test: 1 }, say: [
        { x: 'Same test, but now 3 in 10 people are ill. A positive is right about **80%** of the time.', at: '1,000 people', from: { rate: 0.01 }, to: { rate: 0.3 } },
        { x: 'The test didn’t get better. The **crowd** changed. So doctors ask about symptoms first: that puts you in a crowd where more people are ill.', at: '1,000 people' },
      ] },
      { t: 'It’s everywhere', cam: [0, 54, 10], set: { rate: 0.01, acc: 0.99, test: 1 }, say: [
        { x: 'Even at **99%** accurate, half of these alarms are false.', at: '1,000 people', from: { acc: 0.91 }, to: { acc: 0.99 } },
        { x: 'AI detectors for essays, face recognition in crowds, fraud alerts: when what you’re hunting is rare, most alarms are **innocent** people.' },
      ] },
    ],
    points: ['First ask how common it is', 'If it’s rare, nearly everyone tested is healthy', 'A small error rate on a big group makes many false alarms', 'They can outnumber the true ones', 'So a second test, or other clues, matter'],
    quiz: { q: 'A teacher’s AI detector is wrong about 5% of honest essays. In a year group of 200, 10 used AI and it catches them all. How many accused students are innocent?', a: ['None', 'About half', '5%', 'About 1 in 10'], right: 1, why: '5% of 190 honest students is about 10. So 20 are flagged, and half did nothing wrong. “Only 5% wrong” sounded so safe.' },
    build: 'Design a fair process for a school using an AI detector. What should happen after a flag, and what should never happen?',
    more: ['What is Bayes’ theorem?', 'Why don’t we screen everyone for everything?', 'How accurate are home test kits?'],
    fine: 'Real tests have two separate accuracies: one for ill people and one for healthy people. Here they’re the same, to keep it simple.',
  },
  {
    id: 'regress', area: 'ideas', name: 'Regression to the mean', ask: 'why great days are followed by ordinary ones',
    hook: 'Shouting after a bad performance seems to work. It would have improved anyway.',
    nudge: 'If you get your best score ever, is the next one more likely to be higher or lower? Why?',
    gist: 'An extreme result usually needs skill and luck together. Next time the skill is still there, but the luck is new. So extremes drift back towards normal by themselves.',
    steps: [
      { t: 'Skill plus luck', cam: [0, 8, 9.5], set: { test: 0, luck: 0.5 }, say: [
        { x: 'Twenty-four **students** take a test. Each score is part skill, and part luck: which questions came up, how they slept.', at: 'Students' },
        { x: 'Look at the **top five**. Are they the most skilled? Partly. They’re also the luckiest today.', at: 'Top five, on average' },
      ] },
      { t: 'Take it again', cam: [4, 8, 9], set: { test: 1, luck: 0.5 }, say: [
        { x: 'Same people, same skill, **new luck**.', at: 'Students', from: { test: 0 }, to: { test: 1 } },
        { x: 'The top five drop from 70 to **65**. Did they get lazy? No.', at: 'Top five, on average' },
        { x: 'The bottom five climb from 49 to **54**. Did they work harder? Also no.', at: 'Bottom five, on average' },
      ], ex: { q: 'You score 80 and the class average is 60. If scores are half luck, what should you expect next time?', a: ['You were 20 above average.', 'Half of that was skill, so it stays: 10.', 'Half was luck, and on average that’s 0 next time.', '60 + 10 = 70.'], so: 'About 70. That isn’t failure. It’s your real level, still well above average. And some of it can be changed by practice.' } },
      { t: 'The trap', cam: [-4, 8, 9], set: { test: 0, luck: 0.5 }, say: [
        { x: 'Flight instructors in Israel once swore that **shouting** works and praise doesn’t. After praise, pilots got worse. After shouting, they got better.' },
        { x: 'But they shouted after the **worst** landings and praised the best ones. Both were bound to drift back.', at: 'Bottom five, on average', from: { test: 0 }, to: { test: 1 } },
        { x: 'The world rewards you for punishing people, and it’s an **illusion**.', at: 'Top five, on average', to: { test: 1 } },
      ] },
      { t: 'How much is luck?', cam: [0, 8, 9.5], set: { test: 1, luck: 1 }, say: [
        { x: 'With **no luck**, nobody moves. The best stay the best.', at: 'Students', to: { test: 1, luck: 0 } },
        { x: 'With **all** luck, the top five fall right back to average.', at: 'Top five, on average', from: { luck: 0 }, to: { luck: 1 } },
      ] },
      { t: 'Spot it', cam: [0, 10, 10], set: { test: 1, luck: 0.5 }, say: [
        { x: 'You take a **cold remedy** when you feel worst. Then you feel better. You would have.' },
        { x: 'To know if something works, you need a second group that **didn’t** get it. If both improve the same, it did nothing.', at: 'Class average' },
      ] },
    ],
    points: ['Most results are part skill and part luck', 'Extreme results usually had extreme luck', 'Next time the luck is new, so they move back', 'This looks like cause and effect, but isn’t', 'You need a comparison group to tell'],
    quiz: { q: 'A town puts cameras at the five junctions that had the most accidents last year. This year there are fewer there. What do you know?', a: ['Cameras work', 'Not much: the worst five would probably have improved anyway', 'Cameras don’t work', 'Drivers moved elsewhere'], right: 1, why: 'They were chosen because they’d had an extreme year. Pick ten bad junctions, put cameras at five chosen at random, and compare.' },
    build: 'Someone tries a new way of revising after their worst test ever. How could they find out whether it works, without fooling themselves?',
    more: ['What is a control group?', 'Is the “hot hand” in basketball real?', 'How do scientists separate skill from luck?'],
    fine: 'The students are simulated. The flight instructor story is from Daniel Kahneman.',
  },
  {
    id: 'correlate', area: 'ideas', name: 'Correlation and cause', ask: 'why ice cream “causes” drowning',
    hook: 'On days when more ice cream is sold, more people drown. So should we ban ice cream?',
    nudge: 'When two things rise and fall together, what are all the possible reasons?',
    gist: 'Two things can move together because something else moves both. To find out, hold that other thing still and see if the link survives.',
    steps: [
      { t: 'A real pattern', cam: [0, 6, 9.5], set: { heat: 0, only: 0, temp: 0.8 }, say: [
        { x: 'Each dot is **one day**. Further right means more ice cream, and higher means more people in trouble in the water.', at: 'One day each' },
        { x: 'The line goes up. The link is **real**: it isn’t a mistake or a coincidence.', at: 'Trend' },
      ] },
      { t: 'Find what’s hiding', cam: [5, 6, 9], set: { heat: 1, only: 0, temp: 0.8 }, say: [
        { x: 'Colour each day by its **temperature**. Blue is cool, and red is hot.', at: 'One day each', from: { heat: 0 }, to: { heat: 1 } },
        { x: '**Heat** sells ice cream. Heat also sends people to the beach. Neither one causes the other.', at: 'Heat', to: { heat: 1 } },
      ] },
      { t: 'Hold it still', cam: [-4, 6, 9], set: { heat: 1, only: 1, temp: 0.8 }, say: [
        { x: 'Now look only at days that were **equally hot**.', at: 'One day each', from: { only: 0 }, to: { only: 1 } },
        { x: 'The line goes flat. On equally hot days, ice cream tells you **nothing** about drowning.', at: 'Trend', from: { temp: 0.8 }, to: { temp: 0.35 } },
      ], ex: { q: 'Two things, A and B, move together. What could be going on?', a: ['A causes B.', 'B causes A. (More firefighters at bigger fires: the fire came first.)', 'Something else causes both.', 'You only looked at a picked group.', 'Chance. If you compare enough things, some will match.'], so: 'Five explanations, and “A causes B” is only one. Run through the list before you believe a headline.' } },
      { t: 'So how do you prove a cause?', cam: [0, 8, 10], set: { heat: 1, only: 0, temp: 0.5 }, say: [
        { x: 'Best is an **experiment**. Flip a coin for each person: heads gets it, tails doesn’t. Then nothing hidden can differ between the groups, except by luck.' },
        { x: 'Sometimes you can’t. Nobody made people smoke. So scientists built the case from **many** kinds of evidence: dose, timing, animals, and how the harm happens.' },
        { x: 'So “correlation isn’t causation” isn’t the **end** of thinking. It’s where you start asking what else it could be.', at: 'Trend' },
      ] },
    ],
    points: ['Two things moving together is only a clue', 'A third thing may be moving both', 'Hold that thing still, and see if the link survives', 'It could also be backwards, or chance', 'An experiment with a coin flip is the strongest test'],
    quiz: { q: 'Students who eat breakfast get better grades. A school gives everyone breakfast. What might go wrong with that reasoning?', a: ['Nothing', 'Families who manage breakfast may differ in other ways, like sleep and money', 'Breakfast is unhealthy', 'Grades can’t be measured'], right: 1, why: 'Breakfast may be a sign of a calmer home rather than the cause. It might still help! To find out, give it to half the classes at random.' },
    build: 'Think of something that goes up and down, like how awake you feel. List three things that move with it. How would you test which one is the cause, for one week each?',
    more: ['How did we prove that smoking causes cancer?', 'What is a randomised trial?', 'What are spurious correlations?'],
    fine: 'The dots are made up to show the idea. The pattern itself is a well-known teaching example.',
  },
  {
    id: 'confirm', area: 'ideas', name: 'Confirmation bias', ask: 'why we only look for proof that we’re right',
    hook: 'The sequence 2-4-6 follows a secret rule. Most people get it wrong, and feel certain.',
    nudge: 'You think you know the rule. What would you try next: something that fits, or something that doesn’t?',
    gist: 'We test ideas by looking for a yes. But a yes fits many rules. Only trying to get a no can show that you’re wrong, so it’s the test that teaches you something.',
    steps: [
      { t: 'Guess the rule', cam: [0, 10, 9], set: { test: 0, rule: 0 }, say: [
        { x: '**2, 4, 6** fits my secret rule. You may try any three numbers, and I’ll say yes or no.', at: 'Three numbers' },
        { x: 'You probably have an idea already: “**add 2** each time”.', at: 'Yes or no' },
      ] },
      { t: 'Checking', cam: [4, 10, 8.5], set: { test: 2, rule: 0 }, say: [
        { x: 'So you try 8-10-12. **Yes!**', at: 'Yes or no', from: { test: 0 }, to: { test: 1 } },
        { x: '20-22-24. **Yes** again. Now you feel sure.', at: 'Yes or no', from: { test: 1 }, to: { test: 2 } },
        { x: 'You’re **wrong**. And nothing you tried could have shown you.', at: 'Three numbers', to: { test: 2 } },
      ] },
      { t: 'Try to break it', cam: [-4, 10, 8.5], set: { test: 4, rule: 0 }, say: [
        { x: 'Try something your idea says should **fail**: 3-7-20.', at: 'Three numbers', from: { test: 2 }, to: { test: 4 } },
        { x: '**Yes?!** So it isn’t “add 2”. One try taught you more than all the others.', at: 'Yes or no', to: { test: 4 } },
        { x: 'Now 6-4-2. **No.** You’ve found the edge.', at: 'Yes or no', from: { test: 4 }, to: { test: 5 } },
      ], ex: { q: 'How much did each try tell you?', a: ['Ideas on the table: “add 2”, “even numbers going up”, “any numbers going up”.', '8-10-12 gives a yes for all three. You’ve ruled out nothing.', '3-7-20 gives a yes only for the third. You’ve ruled out two.'], so: 'A good test is one where your ideas disagree about the answer.' } },
      { t: 'The rule', cam: [0, 10, 9], set: { test: 3, rule: 1 }, say: [
        { x: 'Each number is **bigger** than the last. That’s all.', at: 'Three numbers', from: { rule: 0 }, to: { rule: 1 } },
        { x: 'In the 1960 experiment, only about **1 in 5** people got it at their first attempt.', at: 'Yes or no' },
      ] },
      { t: 'In real life', cam: [0, 12, 10], set: { test: 4, rule: 1 }, say: [
        { x: 'You think a friend is annoyed with you. You notice each short reply, and **forget** the normal ones.' },
        { x: 'You search “is coffee **bad** for you”, and find that it is. Search “good for you”, and it’s that too.' },
        { x: 'The question to keep: **what would change my mind?** If nothing would, it isn’t a belief about the world.' },
      ] },
    ],
    points: ['We look for evidence that fits what we think', 'But a yes can fit many different ideas', 'A test that could fail tells you more', 'So try to prove yourself wrong', 'Ask what would change your mind'],
    quiz: { q: 'You think you understand a maths chapter. Which test would tell you most?', a: ['Redo the examples you got right', 'Try the hardest mixed questions without notes', 'Read the chapter again', 'Ask a friend if you seem ready'], right: 1, why: 'Only that one could show you’re wrong. Rereading feels like a yes every time, which is exactly why it feels so good and teaches so little.' },
    build: 'Take one thing you’re sure about: your phone choice, a study habit, a person. Write what you’d expect to see if you were wrong. Then go and look.',
    more: ['What did Karl Popper say about science?', 'Do AI chatbots just agree with you?', 'How do detectives avoid tunnel vision?'],
    fine: 'Peter Wason’s 2-4-6 task, from 1960.',
  },
  {
    id: 'sunk', area: 'ideas', name: 'Sunk costs', ask: 'why we finish films we hate',
    hook: '“I’ve come this far” is almost never a good reason.',
    nudge: 'You’ve paid for a film and it’s terrible. Does the money you paid matter to whether you stay?',
    gist: 'What you’ve already spent is gone, whichever way you choose. So only two things count: what it will still cost, and what you’ll get.',
    steps: [
      { t: 'The wall', cam: [0, 14, 9.5], set: { spent: 0.5, left: 0.5, worth: 0.3 }, say: [
        { x: 'You’re building something. You’ve spent **$50**, and it will take another $50.', at: 'Money' },
        { x: 'Finished, it’ll be worth only **$30** to you. Go on?', at: 'What you’d get', from: { worth: 0.9 }, to: { worth: 0.3 } },
        { x: 'You’re standing **here**. Behind you is the past, and you can’t reach it.', at: 'Now' },
      ] },
      { t: 'Do the sum', cam: [5, 14, 9], set: { spent: 0.5, left: 0.5, worth: 0.3 }, say: [
        { x: 'Look only to the right. Pay $50 to get $30? **No.**', at: 'What to do' },
        { x: 'The **grey** coins on the left don’t come into it. Check below if you don’t believe me.', at: 'Money' },
      ], ex: { q: 'Compare the two choices honestly.', a: ['Stop: you’ve lost 50.', 'Finish: you’ve lost 50, pay 50 more, and get 30. That’s −50 − 50 + 30 = −70.', 'The first −50 is in both. Cross it out.', 'What’s left: 0 against −20.'], so: 'Stopping is $20 better. And the $50 you’d spent cancelled out, so it never mattered.' } },
      { t: 'Spend as much as you like', cam: [-5, 14, 9.5], set: { spent: 1, left: 0.5, worth: 0.3 }, say: [
        { x: 'Change what you’ve **already spent**. Watch the arrow: nothing happens.', at: 'Money', from: { spent: 0 }, to: { spent: 1 } },
        { x: 'But it **feels** different, doesn’t it? Stopping after $100 feels like admitting you wasted it. You did, either way.', at: 'You, today' },
      ] },
      { t: 'When to carry on', cam: [4, 14, 9], set: { spent: 1, left: 0.1, worth: 0.6 }, say: [
        { x: 'This isn’t “always quit”. If only **$10** is left and it’s worth $60, finish it, even if the whole thing was a bad idea.', at: 'What to do', from: { left: 0.5, worth: 0.3 }, to: { left: 0.1, worth: 0.6 } },
        { x: 'And what you **learned** isn’t gone. That’s on the right-hand side.', at: 'What you’d get' },
      ] },
      { t: 'The big ones', cam: [0, 16, 10], set: { spent: 1, left: 0.8, worth: 0.3 }, say: [
        { x: 'Britain and France kept paying for **Concorde** long after they knew it would never make the money back.' },
        { x: 'A good test: “If I hadn’t started, would I **start today**, for what’s left to pay?”', at: 'Now' },
      ] },
    ],
    points: ['What’s spent is gone, whatever you decide', 'It’s in both choices, so it cancels out', 'Compare only what’s left to pay with what you’ll get', 'Stopping feels bad because it admits the loss', 'Ask: would I start this today?'],
    quiz: { q: 'You bought a $40 non-refundable concert ticket. On the day, you’re ill and would honestly rather stay home. What should decide it?', a: ['You paid $40, so go', 'Only whether tonight would be better there or at home', 'How much your friends paid', 'Half go and half stay'], right: 1, why: 'The $40 is gone in both cases. “But I paid for it” makes you pay twice: once in money, and once with a miserable evening.' },
    build: 'Look at your own list: games, subscriptions, half-built projects, a CCA task. Which one would you not start today? What would you do with that time?',
    more: ['Why do gamblers chase their losses?', 'When is it right to be stubborn?', 'How do companies decide to cancel projects?'],
    fine: 'Sometimes sticking with things has its own value, like keeping a promise. That goes on the right-hand side too.',
  },
  {
    id: 'gambler', area: 'ideas', name: 'The gambler’s fallacy', ask: 'why tails is never “due”',
    hook: 'In 1913, a roulette wheel landed on black 26 times in a row. People lost millions betting on red.',
    nudge: 'A coin lands on heads five times running. Is tails more likely next?',
    gist: 'A coin has no memory, so the next throw is always 50/50. Long-run balance doesn’t come from making up for the past. The past just gets drowned by new throws.',
    steps: [
      { t: 'What does the coin know?', cam: [0, 8, 9.5], set: { fast: 0 }, say: [
        { x: 'Throw it. Red is **heads**, and blue is tails.', at: 'Coin', act: 'flip' },
        { x: 'To make tails more likely, something inside the coin would have to **change**. Nothing does.', at: 'Coin', act: 'flip' },
      ] },
      { t: 'Check it', cam: [4, 6, 9], set: { fast: 1 }, say: [
        { x: 'Let’s throw thousands, and keep note of each time there were **three heads in a row**. What came next?', at: 'The last throws', from: { fast: 0 }, to: { fast: 1 } },
        { x: 'Heads and tails, **about equally**. Tails is never due.', at: 'What came after three heads', to: { fast: 1 } },
      ], ex: { q: 'What’s the chance of 5 heads in a row? And of a sixth?', a: ['Five in a row, before you start: ½ × ½ × ½ × ½ × ½ = 1/32.', 'But if you already have five, they’ve happened. Their chance is now 1.', 'The sixth: ½.'], so: 'Six in a row is rare (1 in 64). Six in a row, when you’re already at five, is a coin flip.' } },
      { t: 'Streaks are normal', cam: [-4, 6, 9], set: { fast: 0 }, say: [
        { x: 'Look along the row. There are **clumps**. Real luck is lumpier than we expect.', at: 'The last throws', act: 'flip' },
        { x: 'In 100 throws, a run of **5 or more** the same is almost certain: about 97%.', at: 'The last throws' },
        { x: 'Ask people to **fake** coin throws, and they switch too often. Teachers use this to catch them.', at: 'The last throws' },
      ] },
      { t: 'But doesn’t it even out?', cam: [0, 8, 9.5], set: { fast: 1 }, say: [
        { x: 'Yes, and that’s the clever bit. Say you’re **10 heads ahead** after 20 throws: 75%.' },
        { x: 'Throw 1,000 more, half and half. You’re still 10 ahead! But now that’s only **50.5%**.', at: 'What came after three heads', to: { fast: 1 } },
        { x: 'Luck doesn’t get paid back. It gets **watered down**.', at: 'The last throws', to: { fast: 1 } },
      ] },
      { t: 'When the past does matter', cam: [0, 10, 10], set: { fast: 0 }, say: [
        { x: 'Cards are different. Once an ace is dealt, there are **fewer** aces left. The deck remembers.' },
        { x: 'And after 26 blacks, a careful person suspects the **wheel** is broken. They’d bet on black.' },
      ] },
    ],
    points: ['Each throw starts fresh, since the coin has no memory', 'A streak doesn’t make the other side due', 'Streaks are more common than we expect', 'It evens out by being watered down, not by being paid back', 'With cards, the past does matter'],
    quiz: { q: 'A family has four daughters. They’re having another baby. What’s the chance that it’s a boy?', a: ['Much higher than half', 'About half', 'Much lower', '1 in 32'], right: 1, why: 'The baby doesn’t know about its sisters. It’s 51% for everyone, because slightly more boys are born.' },
    build: 'Multiple choice: the last four answers were all B. Does that change your guess for the next one? Hint: who put them in that order, a coin or a person?',
    more: ['How do computers make random numbers?', 'Why did Spotify make shuffle less random?', 'What is the law of large numbers?'],
    fine: 'The Monte Carlo casino, 18 August 1913.',
  },
  {
    id: 'rice', area: 'ideas', name: 'Exponential growth', ask: 'how doubling gets out of hand',
    hook: 'One grain of rice, doubled for each square of a chessboard, buries a country.',
    nudge: '1, 2, 4, 8… How much rice do you think is on square 64? A sack? A truck? A ship?',
    gist: 'Doubling starts small and hardly seems to move. But each step adds more than everything before it put together, so the end is far bigger than we can picture.',
    steps: [
      { t: 'A small request', cam: [0, 22, 10], set: { sq: 5 }, say: [
        { x: 'The story: the inventor of chess asked the king for **one grain** on the first square, two on the next, then four.', at: 'Chessboard', from: { sq: 1 }, to: { sq: 5 } },
        { x: 'The king **laughed**. That’s nothing!', at: 'All the rice so far' },
      ] },
      { t: 'The first row', cam: [5, 20, 9.5], set: { sq: 8 }, say: [
        { x: 'At the end of the first row: 255 grains. About **6 grams**, a big spoonful.', at: 'All the rice so far', from: { sq: 5 }, to: { sq: 8 } },
        { x: 'An eighth of the way, and it still looks **silly**.', at: 'Chessboard' },
      ] },
      { t: 'Half the board', cam: [-4, 20, 9.5], set: { sq: 32 }, say: [
        { x: 'Square 20: about **26 kg**. A big bag.', at: 'All the rice so far', from: { sq: 8 }, to: { sq: 20 } },
        { x: 'Square 32: over **100 tonnes**. A few trucks. The king’s worried, but it’s possible.', at: 'All the rice so far', from: { sq: 20 }, to: { sq: 32 } },
      ], ex: { q: 'Estimate 2 to the power of 32 in your head.', a: ['2¹⁰ = 1,024, so roughly a thousand.', '2³⁰ = 2¹⁰ × 2¹⁰ × 2¹⁰ ≈ a billion.', '2³² = 2³⁰ × 4 ≈ 4 billion.'], so: 'The real answer is 4.29 billion. “Ten doublings is about a thousand times” is the most useful shortcut for this.' } },
      { t: 'The other half', cam: [0, 20, 10], set: { sq: 64 }, say: [
        { x: 'The very next square holds **more than all** the ones before it. So does each one after.', at: 'Chessboard', from: { sq: 32 }, to: { sq: 40 } },
        { x: 'By 64, it’s 460 **billion** tonnes. The world grows about half a billion tonnes of rice a year.', at: 'All the rice so far', from: { sq: 40 }, to: { sq: 64 } },
        { x: 'So that’s close to a **thousand years** of rice.', at: 'All the rice so far' },
      ] },
      { t: 'Why we miss it', cam: [0, 24, 10.5], set: { sq: 40 }, say: [
        { x: 'Our brains expect tomorrow to **add**, not multiply. Diseases, debt and computer chips have all surprised us this way.' },
        { x: 'But nothing doubles **for ever**. Something always runs out. The question is when.', at: 'Chessboard' },
      ] },
    ],
    points: ['Doubling looks tiny for a long time', 'Each step adds more than all the earlier ones together', 'Ten doublings is about a thousand times', 'So almost everything happens at the end', 'In the real world, something always runs out'],
    quiz: { q: 'Would you rather have $1 million now, or 1 cent that doubles every day for 30 days?', a: ['The million', 'The cent', 'They’re about the same', 'Depends on the month'], right: 1, why: '2²⁹ cents is about $5.4 million on day 30 alone. On day 20, though, you’d have only about $5,000 and be feeling foolish.' },
    build: 'Which everyday skill could grow by multiplying instead of adding? For example, a skill that makes every later skill quicker to learn.',
    more: ['What is Moore’s law?', 'How does compound interest work?', 'How thick is paper folded 42 times?'],
    fine: 'Using 25 mg for a grain of rice, and world harvests of a bit over 500 million tonnes of milled rice.',
  },
  {
    id: 'pvalue', area: 'ideas', name: 'False discoveries', ask: 'how honest scientists find things that aren’t there',
    hook: 'Test 20 colours of jelly bean for causing spots. One will probably “work”.',
    nudge: 'If a result would happen by luck only 1 time in 20, is it real? What if you tried 20 times?',
    gist: 'Any single test has a small chance of a false alarm. Run enough tests, and a false alarm becomes likely. If you only report that one, it looks like a discovery.',
    steps: [
      { t: 'One test', cam: [0, 44, 9.5], set: { tries: 1, strict: 0 }, say: [
        { x: 'Do jelly beans cause spots? Give them to some people and not to others, and **compare**.', at: 'Jelly beans' },
        { x: 'Scientists usually call it a finding if luck alone would do that **less than 1 time in 20**. It sounds strict.' },
      ] },
      { t: 'Try the colours', cam: [5, 42, 9], set: { tries: 20, strict: 0 }, say: [
        { x: 'Nothing. But maybe it’s only the **purple** ones? Or the green?', at: 'Jelly beans', from: { tries: 1 }, to: { tries: 10 } },
        { x: 'Keep going, and there it is! One colour **passes**.', at: '“Discovery!”', from: { tries: 10 }, to: { tries: 20 } },
        { x: 'In this model, **no** jelly bean does anything. That ring is pure luck.', at: '“Discovery!”' },
      ], ex: { q: 'With 20 useless tests, how likely is at least one false alarm?', a: ['Chance that one test stays quiet: 95%.', 'Chance that all 20 do: 0.95 × 0.95 × … = 0.95²⁰ = 36%.', '100% − 36% = 64%.'], so: 'More likely than not. “Less than 1 in 20” only means something if you know how many times they tried.' } },
      { t: 'The headline', cam: [-4, 42, 9], set: { tries: 20, strict: 0 }, say: [
        { x: '“**Green jelly beans linked to spots!**” The other 19 tests aren’t mentioned.', at: '“Discovery!”' },
        { x: 'It needn’t be cheating. You try it on girls, on boys, on teens, without the odd results… Each is another **ticket**.', at: 'Jelly beans', act: 'again' },
        { x: 'And journals like to print **surprises**. The dull results stay in a drawer.' },
      ] },
      { t: 'How to fix it', cam: [0, 44, 9.5], set: { tries: 20, strict: 1 }, say: [
        { x: 'If you test 20 things, ask each for **20 times** stronger proof.', at: '“Discovery!”', from: { strict: 0 }, to: { strict: 1 } },
        { x: 'Say what you’ll test **before** you start. And do it again: luck rarely strikes the same colour twice.', at: 'Jelly beans', act: 'again' },
        { x: 'In 2015, a team repeated 100 psychology studies. Fewer than **half** held up.' },
      ] },
      { t: 'Protect yourself', cam: [0, 46, 10], set: { tries: 40, strict: 0 }, say: [
        { x: 'When you read “scientists find…”, ask: how many things did they **try**? Has anyone **repeated** it?', at: 'Jelly beans', from: { tries: 20 }, to: { tries: 40 } },
        { x: 'Share tips, sports “systems” and lucky shirts come from the same place: lots of tries, and we hear about the **winners**.' },
      ] },
    ],
    points: ['One test has a small chance of a false alarm', 'Many tests make a false alarm likely', 'If only the winner is reported, it looks real', 'Ask for stronger proof when you test more things', 'A result that’s been repeated is worth far more'],
    quiz: { q: 'An app company tests 40 button colours. Two do better, each with “1 in 20” proof. What’s the sensible next step?', a: ['Use both', 'Test those two again, on new people', 'Give up on colours', 'Test 40 more'], right: 1, why: 'With 40 useless colours, you’d expect 2 false alarms. That’s just what they got. If one wins again on fresh people, it’s worth believing.' },
    build: 'How would you find out what makes a photo or video do well online, without being fooled by one lucky post?',
    more: ['What is a p-value, exactly?', 'What is the replication crisis?', 'How did physicists prove the Higgs boson was real?'],
    fine: 'The jelly beans come from a well-known xkcd comic. A p-value isn’t “the chance it’s false”. It’s how often luck alone would give a result this strong.',
  },
  {
    id: 'sample', area: 'ideas', name: 'Sampling', ask: 'how asking 1,000 people can speak for millions',
    hook: 'To check a pot of soup, you need one spoon. It doesn’t matter how big the pot is.',
    nudge: 'How can 1,000 answers tell you about 6 million people? Wouldn’t you need far more for a bigger country?',
    gist: 'If everyone’s equally likely to be picked, a small sample looks like the whole. What matters is how many you ask and how well you stirred, not the size of the country.',
    steps: [
      { t: 'A spoonful', cam: [0, 20, 10], set: { n: 60, stir: 1 }, say: [
        { x: 'In **the pot** is a whole country. 40% are red, though you’re not supposed to know.', at: 'The pot' },
        { x: 'Take a **sample**, and count the reds.', at: 'Your sample', act: 'again' },
        { x: 'Near 40%, but not quite. Take another: it **wobbles**.', at: 'Your estimate', act: 'again' },
      ] },
      { t: 'More people, less wobble', cam: [5, 18, 9.5], set: { n: 400, stir: 1 }, say: [
        { x: 'Ask more, and the yellow **margin** shrinks.', at: 'Margin of error', from: { n: 20 }, to: { n: 400 } },
        { x: 'But slowly. To halve it, you have to ask **four times** as many.', at: 'Margin of error' },
      ], ex: { q: 'A poll asks 1,000 people. How far off might it be?', a: ['The quick rule: about 1 ÷ √n.', '√1,000 ≈ 32.', '1 ÷ 32 ≈ 3%.'], so: 'Within 3 points, 19 times in 20. To get within 1 point, you’d need 10,000 people. That’s why most polls stop near 1,000.' } },
      { t: 'The size of the pot', cam: [-5, 18, 9.5], set: { n: 200, stir: 1 }, say: [
        { x: 'Look at that sum again. The size of the **country** isn’t in it.', at: 'The pot' },
        { x: 'A spoonful tells you as much about a bath of soup as about a bowl, if it’s **well stirred**.', at: 'Your sample', act: 'again' },
      ] },
      { t: 'Forget to stir', cam: [0, 20, 9.5], set: { n: 400, stir: 0 }, say: [
        { x: 'Now all the blues have floated to the **top**, and you scoop from the top.', at: 'The pot', from: { stir: 1 }, to: { stir: 0 } },
        { x: 'Your answer is very precise, and **completely wrong**. Asking more people only makes you more sure of it.', at: 'Your estimate', from: { n: 50, stir: 0 }, to: { n: 400, stir: 0 } },
        { x: 'In 1936, a magazine got 2.4 **million** replies and called the US election wrong. It had asked people with cars and phones: the rich. George Gallup asked about 50,000, and got it right.', at: 'Your sample' },
      ] },
      { t: 'Stirring is the hard part', cam: [0, 22, 10.5], set: { n: 200, stir: 1 }, say: [
        { x: 'Online polls, reviews and comments are never stirred. You hear from people who **chose** to answer.' },
        { x: 'So with any survey, don’t first ask how many. Ask **who**, and how they were picked.', at: 'Your sample' },
      ] },
    ],
    points: ['Pick at random, and a small group looks like the whole', 'Bigger samples wobble less, but slowly', 'The size of the population hardly matters', 'A badly chosen sample is wrong however big it is', 'So ask who was asked, before how many'],
    quiz: { q: 'You want to know how much your school likes the canteen. Which is best?', a: ['A poll on Instagram with 500 votes', 'Asking everyone in the canteen queue', '60 students drawn at random from the register', 'Your whole class'], right: 2, why: 'Only the register gives everyone the same chance. In the canteen queue, you’d miss all the people who hate it: they’re not there.' },
    build: 'Plan a real survey for a club with just 30 people. How will you choose them, and what will you do about those who don’t answer?',
    more: ['Why were the 2016 election polls off?', 'How do sample counts work in Singapore’s elections?', 'How do they count fish in the sea?'],
    fine: 'The country’s size matters a little if you ask a large part of it, such as half a small school.',
  },
  {
    id: 'anchor', area: 'ideas', name: 'Anchoring', ask: 'why the first number you hear sticks',
    hook: 'People watched a wheel of fortune spin. Then the number it landed on changed their answer about Africa.',
    nudge: 'If you know that a number is random, can it still change what you think?',
    gist: 'When we’re unsure, we start from whatever number is nearby and move away from it. We nearly always stop too soon, so the first number pulls us.',
    steps: [
      { t: 'The wheel', cam: [0, 24, 10], set: { spin: 0.1, show: 0 }, say: [
        { x: 'In 1974, two psychologists spun a **wheel** in front of people. It was secretly fixed to stop at 10 or 65.', at: 'A random number' },
        { x: 'Then they asked: what percentage of UN countries are **African**?', at: 'Every possible answer' },
      ] },
      { t: 'Low number', cam: [-4, 24, 9.5], set: { spin: 0.1, show: 0 }, say: [
        { x: 'Those who saw **10** guessed about 25%.', at: 'People guessing', to: { spin: 0.1 } },
        { x: 'Hold on to that, because the next group is asked **exactly** the same thing.', at: 'Average guess' },
      ] },
      { t: 'High number', cam: [4, 24, 9.5], set: { spin: 0.65, show: 0 }, say: [
        { x: 'Those who saw **65** guessed about 45%.', at: 'People guessing', from: { spin: 0.1 }, to: { spin: 0.65 } },
        { x: 'Same question. They’d **watched** the wheel spin. They knew it was nonsense, and it still moved them by 20 points.', at: 'Average guess' },
      ], ex: { q: 'How strong is the pull?', a: ['The wheel moved by 65 − 10 = 55.', 'The guesses moved by 45 − 25 = 20.', '20 ÷ 55 = 0.36.'], so: 'Each point on a useless wheel moved the answer by over a third of a point.' } },
      { t: 'Where you’ll meet it', cam: [0, 24, 10], set: { spin: 0.9, show: 0 }, say: [
        { x: '“Was **$299**, now $149!” Nobody may ever have paid $299. It’s there to make $149 feel small.', at: 'A random number', from: { spin: 0.3 }, to: { spin: 0.9 } },
        { x: 'In a negotiation, whoever says the first number often **sets the field**.', at: 'Average guess' },
        { x: 'Judges, doctors and estate agents fall for it too. Being an **expert** doesn’t save you.', at: 'People guessing' },
      ] },
      { t: 'How to get loose', cam: [0, 26, 10.5], set: { spin: 0.65, show: 1 }, say: [
        { x: 'Knowing about it isn’t enough. Write down **your own number first**, before you look at theirs.', at: 'Every possible answer' },
        { x: 'Or ask on purpose: why might the true answer be far **away** from this? (It’s 28%, by the way.)', at: 'The right answer', from: { show: 0 }, to: { show: 1 } },
      ] },
    ],
    points: ['When unsure, we start from the nearest number', 'We move away from it, but stop too soon', 'It works even when the number is random', 'Shops and negotiators use it on purpose', 'Write down your own number first'],
    quiz: { q: 'You’re selling an old bike to a classmate. You’d be happy with $200. What does anchoring suggest?', a: ['Ask what they’d pay', 'Open with a fair but higher price, like $260', 'Say $200 right away', 'Say $5,000'], right: 1, why: 'The first believable number pulls the talk towards it. $5,000 isn’t believable, so they’d walk away. And be fair: you’ll see this person tomorrow.' },
    build: 'Next time you estimate how long homework will take, notice where the first number comes from. Design a way to get a better one.',
    more: ['Who were Kahneman and Tversky?', 'Why do prices end in .99?', 'Does anchoring affect AI models?'],
    fine: 'Between the two numbers tested, the model simply draws a straight line.',
  },
  {
    id: 'median', area: 'ideas', name: 'Mean and median', ask: 'why most people earn less than average',
    hook: 'A billionaire walks into a café. On average, everyone in it is now a millionaire.',
    nudge: 'Can nearly everybody be below average? How?',
    gist: 'The mean adds everything up and shares it equally, so one huge value drags it. The median is the person in the middle, and doesn’t care how far away the ends are.',
    steps: [
      { t: 'Two kinds of middle', cam: [0, 10, 9.5], set: { rich: 0 }, say: [
        { x: '**Nine people** stand on a plank, each at their own pay.', at: 'Nine people' },
        { x: 'The **median** is the fifth person. Four earn less, and four earn more.', at: 'Median' },
        { x: 'The **mean** is where the plank would balance.', at: 'Mean' },
      ], ex: { q: 'Work out both, in thousands: 20, 26, 32, 38, 44, 52, 60, 72, 86.', a: ['Median: the middle one of nine is the fifth: 44.', 'Mean: add them up: 430.', '430 ÷ 9 = 47.8.'], so: '44 and 48. They’re close, because nobody is far out on their own.' } },
      { t: 'One person gets rich', cam: [4, 10, 9.5], set: { rich: 1 }, say: [
        { x: 'Now make just **one** person richer.', at: 'Nine people', from: { rich: 0 }, to: { rich: 0.5 } },
        { x: 'The mean runs after them. Soon **8 out of 9** earn less than “average”.', at: 'Mean', from: { rich: 0.5 }, to: { rich: 1 } },
        { x: 'The **median** hasn’t moved. The person in the middle is still the person in the middle.', at: 'Median', to: { rich: 1 } },
      ] },
      { t: 'Which one is honest?', cam: [-4, 10, 9.5], set: { rich: 0.6 }, say: [
        { x: 'To know what’s **typical**, use the median. That’s why Singapore reports median pay.', at: 'Median' },
        { x: 'To know the **total**, use the mean. Planning food for 200 people? Mean appetite times 200.', at: 'Mean' },
        { x: 'They answer **different questions**. Neither is a lie, but picking one can be.' },
      ] },
      { t: 'The gap is a clue', cam: [0, 12, 10], set: { rich: 0.8 }, say: [
        { x: 'If the mean is far above the median, a few **huge** values are hiding there: pay, house prices, YouTube views.', at: 'Mean', from: { rich: 0 }, to: { rich: 0.8 } },
        { x: 'And a middle never tells you about the **spread**. Someone with their head in the oven and feet in the freezer is fine, on average.' },
      ] },
    ],
    points: ['The mean shares the total equally', 'The median is the one in the middle', 'One huge value drags the mean, but not the median', 'So most people can be below the mean', 'A big gap between them means that a few values are extreme'],
    quiz: { q: 'A channel says its videos get “20,000 views on average”. One went viral with 380,000, and the other 19 got about 1,000 each. What should you expect from the next one?', a: ['20,000', 'About 1,000', '380,000', 'Nothing'], right: 1, why: 'The mean is (380,000 + 19,000) ÷ 20 ≈ 20,000, but not one video ever got that. The median, 1,000, tells you what’s typical.' },
    build: 'A teacher gives the class average after a test. What one extra number would you ask for, and what would it tell you about your own score?',
    more: ['What is a standard deviation?', 'What’s the mode for?', 'How unequal is pay in Singapore?'],
    fine: 'These nine people are made up.',
  },
  {
    id: 'hilbert', area: 'ideas', name: 'Infinity', ask: 'how a full hotel can always fit one more',
    hook: 'A hotel has endless rooms, and all of them are full. A new guest arrives. No problem.',
    nudge: 'If every room’s taken, how could you make space without throwing anyone out?',
    gist: 'With endless rooms there’s no last one. So everyone can move up by one and nobody falls off the end. With infinity, “full” doesn’t mean “no room”.',
    steps: [
      { t: 'Full', cam: [0, 12, 9.5], set: { one: 0, all: 0 }, say: [
        { x: 'The **rooms** are numbered 1, 2, 3… for ever. Each has somebody in it.', at: 'Rooms' },
        { x: 'Someone walks in, tired, and asks for a **room**.', at: 'New guests', to: { one: 0.05 } },
      ] },
      { t: 'Everybody, move up', cam: [-4, 12, 9], set: { one: 1, all: 0 }, say: [
        { x: 'Room 1 goes to 2, 2 goes to 3, and so on, all **at once**.', at: 'Guests', from: { one: 0.05 }, to: { one: 0.75 } },
        { x: 'In a normal hotel, the last person ends up **outside**. Here there’s no last person.', at: 'Rooms' },
        { x: 'And room 1 is **free**.', at: 'New guests', from: { one: 0.75 }, to: { one: 1 } },
      ] },
      { t: 'An endless coach', cam: [4, 12, 9.5], set: { one: 0, all: 1 }, say: [
        { x: 'Now an **endless** coach arrives. “Move up by infinity” won’t work: which room would that be?', at: 'New guests', from: { one: 0, all: 0 }, to: { one: 0, all: 0.02 } },
        { x: 'Instead, everyone **doubles** their number. 1 goes to 2, 2 goes to 4, 3 goes to 6.', at: 'Guests', from: { one: 0, all: 0.02 }, to: { one: 0, all: 0.55 } },
        { x: 'All the **odd** rooms are empty now. There are endlessly many of those.', at: 'New guests', from: { one: 0, all: 0.55 }, to: { one: 0, all: 1 } },
      ], ex: { q: 'Are there as many even numbers as whole numbers?', a: ['Pair them up: 1 with 2, 2 with 4, 3 with 6…', 'Each whole number n gets one even number: 2n.', 'Each even number is used exactly once.', 'Nobody’s left over on either side.'], so: 'Yes, the same number, though one is “half” of the other. For endless things, matching up in pairs is the only fair way to count.' } },
      { t: 'Some infinities are bigger', cam: [0, 12, 10], set: { one: 0, all: 1 }, say: [
        { x: 'Could this hotel ever run out? Yes. Send a guest for every **decimal** between 0 and 1.' },
        { x: 'Georg Cantor proved that they can’t fit. Whatever list you make of them, he can build a decimal that **isn’t on it**: change its first digit from the first one, its second from the second, and so on.', at: 'Rooms' },
        { x: 'So there are **different sizes** of endless. People called him mad. He was right.', at: 'Guests' },
      ] },
    ],
    points: ['Endless rooms means there’s no last room', 'So everyone can shift, and nobody falls off', 'Doubling the numbers frees endlessly many rooms', 'Two endless sets are equal if you can pair them up', 'Some infinities are bigger than others'],
    quiz: { q: 'In the full hotel, 100 new guests arrive. What’s the neatest fix?', a: ['Build 100 rooms', 'Everyone moves up 100 rooms', 'Everyone doubles their number', 'It can’t be done'], right: 1, why: 'Room n goes to n + 100, and rooms 1 to 100 are free. Doubling works too, but it leaves endlessly many rooms empty.' },
    build: 'Now endlessly many coaches arrive, each with endlessly many people. Can you fit them all? Hint: think about powers of prime numbers, or a grid walked in zigzags.',
    more: ['What is Cantor’s diagonal argument?', 'Is space infinite?', 'Does 0.999… really equal 1?'],
    fine: 'David Hilbert’s thought experiment, from 1924. No such hotel could exist, and the model can only show the first few rooms.',
  },
];
