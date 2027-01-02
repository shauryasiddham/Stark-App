import type { Topic } from './types';

export const SOCIETY3: Topic[] = [
  {
    id: 'herd', area: 'society', name: 'Herd immunity', ask: 'how vaccines protect people who aren’t vaccinated',
    hook: 'A newborn baby can’t have the measles vaccine yet. What protects it is you.',
    nudge: 'If a disease can’t reach you, do you need to be immune? How would it get blocked?',
    gist: 'A disease has to jump from person to person. If enough people along the way are protected, each case leads to less than one more, and it dies out.',
    steps: [
      { t: 'One person gets ill', cam: [0, 42, 9], set: { vax: 0, r0: 2 }, say: [
        { x: 'With nobody protected, one **red** person passes it on, and so do they.', at: 'People', act: 'go' },
        { x: 'What matters is how many people **each one** infects. If it’s 2, then 1 becomes 2, 4, 8, 16…', at: 'People' },
      ] },
      { t: 'Put up some walls', cam: [6, 40, 9], set: { vax: 0.4, r0: 2 }, say: [
        { x: 'Protect 4 in 10. Many chains hit someone **green** and stop.', at: 'People', from: { vax: 0 }, to: { vax: 0.4 }, act: 'go' },
        { x: 'Look at who was spared. Plenty of them are **blue**: never vaccinated, but the disease never reached them.', at: 'People' },
      ] },
      { t: 'The magic number', cam: [0, 42, 9], set: { vax: 0.6, r0: 2 }, say: [
        { x: 'Past a certain point, each case leads to **less than one** more. Then it fizzles out.', at: 'People', from: { vax: 0.4 }, to: { vax: 0.6 }, act: 'go' },
        { x: 'You don’t need everyone. You need **enough**, and how many depends on how catchy it is.', at: 'People' },
      ], ex: { q: 'What share of people must be protected?', a: ['Say each person would infect 4 others.', 'You want that to be 1 or less.', 'So 3 of those 4 must be protected: 3 ÷ 4 = 75%.', 'In general: 1 − 1 ÷ R.'], so: 'For measles, where one person infects about 15: 1 − 1/15 = 93%. That’s why even a small drop in vaccination brings it back.' } },
      { t: 'A very catchy one', cam: [-6, 40, 9], set: { vax: 0.6, r0: 15 }, say: [
        { x: 'Now make it as catchy as **measles**. The same 60% isn’t nearly enough.', at: 'People', from: { r0: 4 }, to: { r0: 15 }, act: 'go' },
        { x: 'At about **95%**, it can’t get going.', at: 'People', to: { vax: 0.95, r0: 15 }, act: 'go' },
      ] },
      { t: 'Who needs it', cam: [0, 44, 9.5], set: { vax: 0.9, r0: 8 }, say: [
        { x: 'Babies, people having chemotherapy, and those with weak immune systems **can’t** always be vaccinated.' },
        { x: 'It doesn’t work for everything. Tetanus comes from **soil**, not people, so only your own jab protects you. And some vaccines stop you getting ill but not passing it on.' },
      ] },
    ],
    points: ['Diseases spread in chains from person to person', 'What counts is how many people each case infects', 'Protected people break the chains', 'If each case causes less than one more, it dies out', 'The catchier the disease, the more must be protected'],
    quiz: { q: 'Two towns both have 90% vaccinated. In one, the other 10% are spread out. In the other, they all go to the same school. Which is safer?', a: ['They’re equal', 'The one where they’re spread out', 'The one where they’re together', 'Neither'], right: 1, why: 'The average hides it. In that school almost nobody is protected, so the disease can run through it. Real outbreaks usually start in clusters like that.' },
    build: 'Use the same idea on something else that spreads, like rumours or scam messages. What’s the “vaccine”, and what share of people would need it?',
    more: ['How was smallpox wiped out?', 'Why does flu come back every year?', 'How do scientists measure how catchy a disease is?'],
    fine: 'In this small crowd people share the same neighbours, so it dies out a bit sooner than the formula says.',
  },
  {
    id: 'epidemic', area: 'society', name: 'Epidemics', ask: 'why epidemics seem to come from nowhere',
    hook: 'If a pond’s lilies double every day and fill it on day 30, when is it half full? Day 29.',
    nudge: 'Why does it look like nothing, then suddenly overwhelm hospitals?',
    gist: 'Each ill person infects several more, so cases multiply instead of adding up. Cutting contact a little makes the peak much smaller, and that can keep hospitals from overflowing.',
    steps: [
      { t: 'Multiplying, not adding', cam: [0, 8, 9.5], set: { cut: 0, day: 0.15 }, say: [
        { x: 'Each person infects about **3** more. Then each of those infects 3.', at: 'Spread from one person' },
        { x: 'For weeks the chart looks **flat**. It’s tripling all along, but from tiny numbers.', at: 'People ill at once', from: { day: 0 }, to: { day: 0.18 } },
      ], ex: { q: 'How long from 1 case to 10,000?', a: ['Count rounds of tripling: 3, 9, 27, 81, 243, 729, 2,187, 6,561, 19,683.', 'That’s 9 rounds to pass 10,000.', 'At about 6 days a round: 9 × 6 = 54 days.'], so: 'Under 8 weeks. And half of those cases come in the last 4 days.' } },
      { t: 'Then a wall', cam: [4, 8, 9.5], set: { cut: 0, day: 1 }, say: [
        { x: 'Suddenly it shoots up. Nothing about the disease **changed**.', at: 'People ill at once', from: { day: 0.15 }, to: { day: 0.45 } },
        { x: 'The blue line is how many **hospital beds** there are. Above it, people die who could have been saved.', at: 'Hospital beds', to: { day: 0.5 } },
        { x: 'It falls by itself when it runs out of **new people** to infect.', at: 'People ill at once', from: { day: 0.45 }, to: { day: 1 } },
      ] },
      { t: 'Flatten it', cam: [-4, 8, 9.5], set: { cut: 0, day: 1 }, say: [
        { x: 'Meet fewer people, and each case infects **fewer**.', at: 'Spread from one person', from: { cut: 0 }, to: { cut: 0.4 } },
        { x: 'The wave is lower and **longer**. Cut contact by 40% and the peak drops from 31% to 12%.', at: 'People ill at once', to: { cut: 0.4 } },
        { x: 'Get each case below **one** more, and it dies out.', at: 'Spread from one person', from: { cut: 0.4 }, to: { cut: 0.72 } },
      ] },
      { t: 'Why it’s so hard', cam: [0, 10, 10], set: { cut: 0.5, day: 0.5 }, say: [
        { x: 'You have to act when it still looks like **nothing**. If it works, people say you overreacted.', at: 'If nobody did anything' },
        { x: 'And we’re bad at multiplying in our heads. We expect tomorrow to be like **today**, plus a bit.', at: 'People ill at once', from: { cut: 0, day: 0.1 }, to: { cut: 0, day: 0.5 } },
      ] },
    ],
    points: ['Each case causes several more, so cases multiply', 'It looks flat for a long time, then shoots up', 'It ends when there are few people left to infect', 'Less contact makes the peak lower and later', 'Acting early matters most, when it looks least needed'],
    quiz: { q: 'Cases double every 3 days. Hospitals will be full in 12 days. If you wait 3 days before acting, what share of your time is gone, and how much worse is it?', a: ['A quarter of the time, and it’s twice as bad', 'A quarter of the time, and a quarter worse', 'None yet', 'Half the time, and 3 times as bad'], right: 0, why: 'Every 3 days of waiting doubles the number of cases. Time passes steadily, but the problem doesn’t.' },
    build: 'Something good can spread like this too. Design a habit or a tool where each person naturally brings in more than one other. What’s your number?',
    more: ['How did Singapore trace contacts in 2020?', 'What’s the difference between an epidemic and a pandemic?', 'How do computer viruses spread?'],
    fine: 'This is the simplest model (S-I-R): everyone mixes equally, and nobody changes their behaviour when they see the news.',
  },
  {
    id: 'bubble', area: 'society', name: 'Bubbles', ask: 'why market bubbles grow and burst',
    hook: 'You can know it’s a bubble, buy anyway, and be acting sensibly. That’s the problem.',
    nudge: 'Why would anyone pay more than something’s worth? What makes it stop?',
    gist: 'When a price rises, people buy because it’s rising, and that pushes it up more. It lasts only as long as new buyers keep coming. When they run out, everyone sells at once.',
    steps: [
      { t: 'It starts with something real', cam: [0, 8, 9.5], set: { time: 0.1 }, say: [
        { x: 'Railways, the internet, AI: a **new thing** that really might change the world.', at: 'What it’s really worth', from: { time: 0 }, to: { time: 0.25 } },
        { x: 'Nobody knows what it’s worth. So the price is mostly a **story**.', at: 'Price' },
      ] },
      { t: 'Up because it’s up', cam: [-6, 8, 9], set: { time: 0.4 }, say: [
        { x: 'Early buyers get rich. Their friends see it and **buy**. That lifts the price.', at: 'Buyers', from: { time: 0.25 }, to: { time: 0.5 } },
        { x: 'Now people buy without even asking what it does. They plan to **sell it on** to someone else for more.', at: 'The bubble', from: { time: 0.5 }, to: { time: 0.65 } },
      ] },
      { t: 'You’re not stupid', cam: [4, 8, 9.5], set: { time: 0.6 }, say: [
        { x: 'Say you know it’s too high. If you think it’ll rise for another month, buying is still **profitable**.', at: 'Price' },
        { x: 'Everyone thinks they’ll leave **just before** the end. They can’t all be right.', at: 'Buyers' },
      ] },
      { t: 'No one left', cam: [0, 8, 9.5], set: { time: 0.72 }, say: [
        { x: 'In the end, everyone who might buy already **has**. The price stops rising.', at: 'Buyers', from: { time: 0.6 }, to: { time: 0.7 } },
        { x: 'And it was only worth holding because it was rising. So people **sell**, it drops, and more people sell.', at: 'The bubble', from: { time: 0.7 }, to: { time: 0.85 } },
      ], ex: { q: 'It’s lost 80%. How much must it rise to get back to where it was?', a: ['Start with $100. After losing 80%, you have $20.', 'You need to gain $80 on $20.', '80 ÷ 20 = 4.'], so: '400%. That’s why falls hurt more than they sound: lose 50%, and you need 100% to recover.' } },
      { t: 'What’s left', cam: [6, 10, 10], set: { time: 1 }, say: [
        { x: 'The thing itself may still be **great**. Railways and the internet did change everything.', at: 'What it’s really worth', to: { time: 1 } },
        { x: 'A test: would you still want it if you could **never sell it**? If not, you’re betting on other people.', at: 'Real worth', to: { time: 1 } },
      ] },
    ],
    points: ['A new thing makes its worth hard to judge', 'Rising prices attract buyers, and that raises prices', 'People buy to sell on, not to keep', 'When new buyers run out, it stops rising', 'Then everyone sells at once'],
    quiz: { q: 'A friend says, “It’s gone up every month for a year, so it’s safe.” What’s wrong with that?', a: ['Nothing', 'A rising price is the thing that brings in buyers, and it says nothing about what it’s worth', 'A year is too short', 'They should wait for month 13'], right: 1, why: 'Every bubble in history looked like that right up to the top. Ask what it earns, or what it’s used for.' },
    build: 'Some say AI is a bubble. Suppose they’re right: what kind of business would survive the crash?',
    more: ['What really happened with Dutch tulips?', 'What caused the 2008 crash?', 'What is a pump and dump?'],
    fine: 'The curve is a typical shape, not real data. And it’s only easy to call something a bubble afterwards.',
  },
  {
    id: 'casino', area: 'society', name: 'Casinos', ask: 'how a casino always wins',
    hook: 'A casino doesn’t need to cheat, or even to be lucky. It needs one green pocket.',
    nudge: 'You can win tonight. So why can’t the casino lose over a year?',
    gist: 'Every bet pays slightly less than is fair. On one spin it’s hidden by luck. Over thousands, luck cancels out and only that small edge is left.',
    steps: [
      { t: 'It looks fair', cam: [0, 14, 9.5], set: { spins: 0 }, say: [
        { x: 'Bet $1 on red. If it’s red, you win $1. Half the pockets are red, **aren’t they**?', at: 'Roulette wheel', act: 'spin' },
        { x: 'Count: 18 red, 18 black, and one green **zero**. So red is 18 out of 37.', at: 'Zero' },
      ], ex: { q: 'What does a $1 bet on red cost you, on average?', a: ['Win $1, 18 times in 37: +18/37.', 'Lose $1, 19 times in 37: −19/37.', 'Add: −1/37 = −0.027.'], so: 'You lose 2.7 cents a bet. It doesn’t sound like much. That’s the whole business.' } },
      { t: 'A few spins: luck', cam: [-4, 8, 9], set: { spins: 50 }, say: [
        { x: 'Here are twelve **players**. After 50 spins, it’s chaos, and some are ahead.', at: 'One player', from: { spins: 0 }, to: { spins: 50 } },
        { x: 'The ones who won tell everyone. The others **keep quiet**.', at: 'One player' },
      ] },
      { t: 'Many spins: certainty', cam: [0, 8, 9.5], set: { spins: 1000 }, say: [
        { x: 'Keep going. Luck grows slowly, but the loss grows **steadily**.', at: 'The average', from: { spins: 50 }, to: { spins: 1000 } },
        { x: 'After 1,000 spins, only **2 of 12** are ahead here. After 10,000, hardly anyone would be.', at: 'One player', to: { spins: 1000 } },
        { x: 'The casino plays everyone’s spins **together**: millions a year. For it, there’s no luck left.', at: 'The average', to: { spins: 1000 } },
      ] },
      { t: 'No system works', cam: [6, 10, 9.5], set: { spins: 200 }, say: [
        { x: '“Double after every loss” feels clever. But start at $1, lose 10 in a row, and the next bet is **$1,024**, just to win $1.', at: 'Roulette wheel', act: 'spin' },
        { x: 'And ten losses in a row isn’t rare. It happens about once in **every 800 tries**. Tables have limits for this reason.' },
        { x: 'You can’t add up losing bets and get a **winning** one.', at: 'The average', to: { spins: 1000 } },
      ] },
      { t: 'The same trick, elsewhere', cam: [0, 12, 10], set: { spins: 500 }, say: [
        { x: 'In **4D**, you get back about 66 cents for each dollar. Lotteries are far worse than roulette.' },
        { x: 'Loot boxes in **games** use the same near-misses and flashing lights, and some don’t tell you the odds. If gambling ever stops being fun for you or a friend, the national helpline is 1800-6-668-668.' },
      ] },
    ],
    points: ['Each bet pays a little less than is fair', 'On roulette, the zero makes the difference', 'In the short run, luck hides it', 'Over many bets, luck cancels and the edge remains', 'No betting system can turn losing bets into winning ones'],
    quiz: { q: 'You must turn $100 into $200 at roulette. Which gives you the better chance?', a: ['100 bets of $1, slowly', 'One bet of $100 on red', 'They’re the same', 'Bet on your birthday'], right: 1, why: 'One bet gives you 48.6%. Slowly, the edge bites again and again, and your chance is about 6%. Of course, the best plan is not to play.' },
    build: 'Flip it: what could you do where the small edge is on your side, if you repeat it thousands of times? What’s your “2.7%” for getting better at maths?',
    more: ['How did students beat casinos at blackjack?', 'Why are slot machines so addictive?', 'How do betting companies set odds?'],
    fine: 'This is a European wheel. American ones have two zeros, and nearly double the edge. The twelve players are simulated.',
  },
  {
    id: 'matching', area: 'society', name: 'School posting', ask: 'how students get matched to schools',
    hook: 'Putting a school you don’t want first, to be “safe”, can only hurt you.',
    nudge: 'More people want some schools than there are places. Who gets in, and does your order matter?',
    gist: 'Students are taken in order of score. Each gets the highest choice on their list that still has room. So your list only ever decides what happens on your turn.',
    steps: [
      { t: 'Too many want A', cam: [0, 34, 10], set: { turn: 0, sneaky: 0 }, say: [
        { x: 'Twelve **students** and twelve places. The letters show each one’s choices, in order.', at: 'Students' },
        { x: 'Eight want **School A** first. It has four places.', at: 'School A' },
      ] },
      { t: 'One at a time', cam: [4, 34, 10], set: { turn: 0, sneaky: 0 }, say: [
        { x: 'Start with the highest score. They get their **first choice**, since everything’s empty.', at: 'Students', from: { turn: 0 }, to: { turn: 1 } },
        { x: 'Keep going. When a school is full, the computer looks at the **next** choice on your list.', at: 'School A', from: { turn: 1 }, to: { turn: 7 } },
        { x: 'By the end, everyone has a place.', at: 'School C', from: { turn: 7 }, to: { turn: 12 } },
      ] },
      { t: 'Does putting it first help?', cam: [-4, 34, 9.5], set: { turn: 9, sneaky: 0 }, say: [
        { x: 'People worry: “If I put A first and don’t get in, have I **wasted** my first choice?” No.', at: 'School A', to: { turn: 9 } },
        { x: 'When your turn comes, all that matters is which schools **have room**. If A is full, B is checked next, just as if you’d put it first.', at: 'Students', from: { turn: 9 }, to: { turn: 10 } },
      ] },
      { t: 'Playing it safe backfires', cam: [0, 34, 10], set: { turn: 10, sneaky: 1 }, say: [
        { x: 'Number 10 likes A, then C. They think A is hopeless, so they list **C first**. They get C.', at: 'School C', from: { turn: 9, sneaky: 1 }, to: { turn: 10, sneaky: 1 } },
        { x: 'And with an honest list? They’d get **C too**. Lying gained nothing. If A had had room, it would have cost them A.', at: 'Students', from: { turn: 10, sneaky: 1 }, to: { turn: 10, sneaky: 0 } },
      ], ex: { q: 'Prove that lying never helps.', a: ['When your turn comes, some schools have room. That was decided by people before you, so your list can’t change it.', 'The computer gives you the first one on your list that has room.', 'If your list is honest, that’s the best one you could have got.'], so: 'So an honest list always gets you the best you can have. Economists call that “strategy-proof”.' } },
      { t: 'The fine print', cam: [6, 36, 10.5], set: { turn: 12, sneaky: 0 }, say: [
        { x: 'In Singapore’s Secondary 1 posting, when two students have the **same score**, ties are broken by citizenship, then by who ranked the school higher, then by a ballot.' },
        { x: 'So there your order does matter a **little**, only for ties. The advice is still to put what you truly want first, and include schools you’re likely to get.' },
      ] },
    ],
    points: ['Students are placed one at a time, by score', 'Each gets their highest choice that still has room', 'A full school doesn’t use up your turn', 'So listing your true order is best', 'Ties need an extra rule'],
    quiz: { q: 'In another system, schools first take everyone who listed them first, and only then look at second choices. Is honesty still best?', a: ['Yes, it’s the same', 'No: aiming too high can lose you your second choice as well', 'Yes, even more so', 'Only for top students'], right: 1, why: 'By the time your second choice is looked at, it may be full of people who listed it first. Boston used this until 2005, and dropped it because it punished honest families.' },
    build: 'Use this to assign CCAs, project groups or hall duties. What replaces the exam score so that it’s fair?',
    more: ['How are kidneys matched to patients?', 'How do dating apps match people?', 'Should schools use a lottery instead?'],
    fine: 'The names, scores and sizes are made up. Real posting also has affiliated schools and direct admission.',
  },
  {
    id: 'container', area: 'society', name: 'Shipping containers', ask: 'how a metal box changed the world',
    hook: 'Sending a T-shirt from Asia to Europe by ship costs a few cents.',
    nudge: 'Ships aren’t much faster than 60 years ago. So what got so much cheaper?',
    gist: 'The slow, costly part was never the sea. It was loading thousands of odd-shaped things by hand. One standard box, moved by crane, truck and train, got rid of that.',
    steps: [
      { t: 'The old way', cam: [-6, 22, 10.5], set: { load: 0.4, box: 0 }, say: [
        { x: 'Before 1956, **everything** went in loose: sacks, barrels, crates of oranges.', at: 'Loose cargo', from: { load: 0.05, box: 0 }, to: { load: 0.5, box: 0 } },
        { x: 'Gangs of **workers** carried it on and packed it like a puzzle. A ship could spend as long in port as at sea.', at: 'Dock workers' },
        { x: 'And things **disappeared**. Whisky was known to.', at: 'Dock' },
      ] },
      { t: 'One box', cam: [4, 20, 10.5], set: { load: 0.3, box: 1 }, say: [
        { x: 'A truck driver, Malcom McLean, was tired of waiting. Why not lift the **whole box** off the truck?', at: 'Containers', from: { load: 0.1, box: 0 }, to: { load: 0.1, box: 1 } },
        { x: 'Now a **crane** moves 20 tonnes in a couple of minutes, and nobody touches what’s inside.', at: 'Crane', from: { load: 0.1, box: 1 }, to: { load: 1, box: 1 } },
      ], ex: { q: 'How much cheaper was it?', a: ['In 1956, loading loose cargo cost $5.83 a ton.', 'McLean’s first container ship did it for 15.8 cents.', '5.83 ÷ 0.158 = 37.'], so: 'About 37 times cheaper, overnight. Few inventions have ever managed that.' } },
      { t: 'The boring bit that mattered', cam: [0, 20, 9], set: { load: 0.7, box: 1 }, say: [
        { x: 'At first each company had its **own size**. So boxes only fitted their own ships and cranes.', at: 'Containers' },
        { x: 'In the 1960s, everybody agreed: same width, same **corners**. McLean gave away his corner design so that they’d use it.', at: 'Containers' },
        { x: 'Now any box fits any ship, truck, train or crane on **Earth**.', at: 'Ship' },
      ] },
      { t: 'What it did', cam: [6, 22, 10.5], set: { load: 1, box: 1 }, say: [
        { x: 'When shipping costs almost nothing, it stops mattering **where** things are made. A phone’s parts cross oceans several times.', at: 'Sea' },
        { x: 'Old docks in London and New York **died**. Their workers lost a way of life in about ten years.', at: 'Dock' },
        { x: 'Singapore **gambled**. It opened a container port in 1972, before many container ships came this way. It’s now one of the three busiest in the world.', at: 'Crane' },
      ] },
      { t: 'The weak spot', cam: [0, 24, 11], set: { load: 1, box: 1 }, say: [
        { x: 'In 2021 one ship, the Ever Given, got **stuck** in the Suez Canal for six days and held up about 12% of world trade.', at: 'Ship' },
        { x: 'Cheap and smooth also means everyone **depends** on it, with little to spare.', at: 'Containers' },
      ] },
    ],
    points: ['Loading loose cargo by hand was the expensive part', 'A standard box can be lifted whole', 'Everyone agreeing on one size made it work everywhere', 'Shipping became so cheap that distance hardly matters', 'Old ports lost out, and new ones like Singapore grew'],
    quiz: { q: 'What’s the closest match to the shipping container?', a: ['A faster ship', 'USB-C: one shape that fits everything', 'A bigger truck', 'A robot worker'], right: 1, why: 'The box itself is simple. The power came from everybody using the same one, so nothing needs to be repacked or converted along the way.' },
    build: 'What at school gets “repacked by hand” every time: notes, homework, club sign-ups? Design the standard box for it.',
    more: ['How does a port keep track of millions of boxes?', 'How big can ships get?', 'Why did Singapore build a new port at Tuas?'],
    fine: 'The costs are for loading and unloading, from Marc Levinson’s book The Box.',
  },
  {
    id: 'bullwhip', area: 'society', name: 'The bullwhip effect', ask: 'why shops swing between empty shelves and too much stock',
    hook: 'Customers buy a few more noodles. Two months later, a factory has gone mad.',
    nudge: 'If people buy only a little more, why would a factory get a huge order, and then none?',
    gist: 'Each company only sees orders from the next one along. Each adds a bit extra to be safe. Those extras pile on top of each other, so a small change grows into a huge swing.',
    steps: [
      { t: 'A chain of guesses', cam: [0, 4, 9.5], set: { week: 6, share: 0 }, say: [
        { x: 'The **shop** sees real customers.', at: 'Shop' },
        { x: 'The **wholesaler** sees only what the shop orders. And the **factory**, three steps back, sees only rumours of rumours.', at: 'Factory' },
      ] },
      { t: 'A tiny bump', cam: [-3, 4, 9], set: { week: 10, share: 0 }, say: [
        { x: 'In week 8, people start buying **12** a week, up from 10. They keep doing that for ever. Nothing else happens.', at: 'Shop’s orders', from: { week: 6 }, to: { week: 12 } },
        { x: 'The shop thinks “it’s growing!” and orders a few **extra**, to be safe.', at: 'Shop’s orders', to: { week: 12 } },
      ], ex: { q: 'How does safe become silly? Say each adds half the rise it sees.', a: ['Customers: 10 → 12. A rise of 2.', 'The shop orders 12 + 1 = 13. A rise of 3.', 'The wholesaler orders 13 + 1.5 = 14.5. A rise of 4.5.', 'The distributor orders 14.5 + 2.25 = 16.75. A rise of 6.75.', 'The factory plans for 16.75 + 3.4 ≈ 20.'], so: 'Customers want 2 more. The factory thinks it’s 10. Each was only a little careful.' } },
      { t: 'Crack!', cam: [3, 4, 9.5], set: { week: 16, share: 0 }, say: [
        { x: 'It grows at every step. Here the factory goes from 10 to **40**.', at: 'Factory’s orders', from: { week: 12 }, to: { week: 16 } },
        { x: 'Then everyone has too much, so they order **nothing**. The factory sends people home.', at: 'Factory’s orders', from: { week: 16 }, to: { week: 19 } },
        { x: 'Like a whip: a small flick of the **hand**, and a crack at the tip.', at: 'Distributor’s orders', from: { week: 19 }, to: { week: 40 } },
      ] },
      { t: 'The fix', cam: [0, 4, 9.5], set: { week: 40, share: 1 }, say: [
        { x: 'Let **everyone** see what customers actually buy. The swings nearly vanish.', at: 'Factory’s orders', from: { week: 40, share: 0 }, to: { week: 40, share: 1 } },
        { x: 'Nobody had to be smarter, or work harder. They needed better **information**.', at: 'Orders', to: { share: 1 } },
      ] },
      { t: 'You’ve lived it', cam: [0, 6, 10], set: { week: 30, share: 0 }, say: [
        { x: 'Toilet paper in **2020**. Then computer chips, which ran so short that car factories stopped, followed by far too many.', at: 'Shop' },
        { x: 'You do it too: a shower that’s slow to respond. Too cold, so you turn it up, and up, and then **it scalds you**. Delay plus reacting hard means swings.', at: 'Factory' },
      ] },
    ],
    points: ['Each company only sees the next one’s orders', 'Each orders a bit extra, to be safe', 'The extras pile up along the chain', 'Delays make everyone react too late, then too much', 'Sharing real sales calms it down'],
    quiz: { q: 'A shop holds a big one-week sale. What does the factory see?', a: ['A steady week', 'A huge order, and then weeks of almost none', 'Slightly more orders for a year', 'Nothing'], right: 1, why: 'Customers stock up and then stop buying. Each step makes it larger. Some supermarkets switched to “low prices every day” partly to avoid this.' },
    build: 'In a group project, messages get passed along and grow: “maybe due Friday” becomes “due tomorrow!”. Design a way for everyone to see the original.',
    more: ['What is just-in-time delivery?', 'Why did chips run out in 2021?', 'What is the beer game?'],
    fine: 'Each company here follows one simple rule. Real ones have managers and stock, but the pattern has been found in many industries.',
  },
  {
    id: 'segregate', area: 'society', name: 'Segregation', ask: 'how mild preferences can split a city',
    hook: 'A city can end up completely divided even if nobody in it wants that.',
    nudge: 'If everyone’s happy in a mixed area, as long as they’re not badly outnumbered, will it stay mixed?',
    gist: 'If people only want about a third of their neighbours to be like them, each small move makes someone else’s area less mixed. They move too, and the groups separate.',
    steps: [
      { t: 'A mixed city', cam: [0, 50, 9.5], set: { want: 0.35, run: 0 }, say: [
        { x: 'Two groups, orange and blue, in random **homes**. Around half of each person’s neighbours match them.', at: 'Homes', act: 'reset' },
        { x: 'Nobody here hates anyone. Each just wants **35%** of the neighbours to be like them. They’re happy to be in the minority.', at: 'Homes' },
      ] },
      { t: 'Let them move', cam: [6, 48, 9.5], set: { want: 0.35, run: 1 }, say: [
        { x: 'Anyone with too few moves to a **random** empty home. That’s the only rule.', at: 'Homes', from: { run: 0 }, to: { run: 1 } },
        { x: 'Watch. Within a minute, the city has **split**.', at: 'Homes', to: { run: 1 } },
        { x: 'They asked for 35%, and ended up with about **80%**.', at: 'Homes', to: { run: 1 } },
      ] },
      { t: 'Why it snowballs', cam: [-6, 48, 8.5], set: { want: 0.35, run: 1 }, say: [
        { x: 'When an orange person leaves, the orange people they lived beside have one **fewer** neighbour like them.', at: 'Homes' },
        { x: 'That may tip them under their limit, so **they** go too. And each arrival somewhere else makes that place less mixed.', at: 'Homes' },
      ], ex: { q: 'How does one move set off another?', a: ['You have 8 neighbours, and 3 are like you: 3 ÷ 8 = 37.5%. You’re fine with 35%.', 'One of those 3 moves away. Now it’s 2 ÷ 7 = 29%.', 'You’re below 35%, so you move too.', 'Now somebody else loses you.'], so: 'You did nothing wrong, and neither did they. But it spreads like dominoes.' } },
      { t: 'Where it tips', cam: [0, 50, 9.5], set: { want: 0.2, run: 1 }, say: [
        { x: 'If people only need **20%**, the city stays fairly mixed.', at: 'Homes', to: { want: 0.2, run: 1 }, act: 'reset' },
        { x: 'A bit over **30%**, and it splits. A small change in what people want makes a huge change in the city.', at: 'Homes', from: { want: 0.2, run: 1 }, to: { want: 0.4, run: 1 } },
      ] },
      { t: 'Careful what you conclude', cam: [4, 48, 10], set: { want: 0.35, run: 0 }, say: [
        { x: 'So you can’t look at a divided city and **prove** that its people are racist. Nor that they aren’t. History, money and unfair laws divided many real cities **on purpose**.' },
        { x: 'Singapore knew it can happen quietly. Since 1989, each HDB block has had **limits** on the share of each ethnic group. It works, and it has a cost: some owners find it harder to sell.' },
      ] },
    ],
    points: ['Each person wants only some neighbours like them', 'If they have too few, they move', 'Each move changes other people’s neighbourhoods', 'So moves set off more moves', 'The result is far more divided than anyone asked for'],
    quiz: { q: 'At lunch, friends of the same year sit together, though most say they’d like to mix. What’s the lesson here?', a: ['They’re lying', 'A small wish not to be the only one can be enough to cause it', 'Mixing is impossible', 'The tables are too small'], right: 1, why: '“I don’t want to be the only Sec 2 at the table” is a mild wish. When everyone has it, you get separate tables.' },
    build: 'Imagine a club where the year groups never mix. Change the situation, without telling anyone to mix. What’s your 20%?',
    more: ['Who was Thomas Schelling?', 'Do social networks split people the same way?', 'How do HDB ethnic quotas work?'],
    fine: 'Based on Thomas Schelling’s 1971 model. It shows what can happen, not why any real place looks the way it does.',
  },
  {
    id: 'feeds', area: 'society', name: 'Your feed', ask: 'how an app decides what to show you next',
    hook: 'It doesn’t know what you like. It knows what you can’t look away from.',
    nudge: 'You never pressed “like”. So how does it know? And why is it so hard to stop?',
    gist: 'The app guesses what will hold you longest, shows it, and measures how long you stay. Each pause changes the next guess. So it learns what keeps you, not what’s good for you.',
    steps: [
      { t: 'It starts with no idea', cam: [0, 4, 9], set: { linger: 0.2, explore: 0.1 }, say: [
        { x: 'A new account. It shows a bit of **everything**.', at: 'Posts', act: 'reset' },
        { x: 'The bars are its **guess** about you. At first they’re all the same.', at: 'Its guess about you' },
      ] },
      { t: 'It watches you stop', cam: [6, 4, 8.5], set: { linger: 0.8, explore: 0.1 }, say: [
        { x: 'You pause on a cat for two seconds. You didn’t tap anything. It **noticed**.', at: 'You stopped here', from: { linger: 0.2 }, to: { linger: 0.8 } },
        { x: 'The cat bar goes up, so you get more cats, so you pause **more often**.', at: 'Its guess about you', to: { linger: 0.8 } },
      ], ex: { q: 'How does a small habit take over?', a: ['Say you watch cats twice as long as anything else.', 'Start: 1 post in 5 is a cat. Cats get 2 parts of your time and the others 4: that’s 33%.', 'Show them in that share next time: 2 × 33 against 67 gives 50%.', 'Again: 2 × 50 against 50 gives 67%. Then 80%.'], so: 'Four rounds take you from 20% to 80%. You like cats twice as much as the rest, and they’ve nearly pushed everything else out.' } },
      { t: 'It isn’t asking what you want', cam: [-4, 4, 9], set: { linger: 1, explore: 0 }, say: [
        { x: 'You also slow down for a **crash**, or for something that makes you angry. It can’t tell why you stopped.', at: 'Your phone' },
        { x: 'So it can fill up with things you’d never **choose** if it asked you.', at: 'Its guess about you', to: { linger: 1, explore: 0 } },
        { x: 'This isn’t evil. It’s a machine told to raise **one number**: time. That number pays for the ads.', at: 'Your phone' },
      ] },
      { t: 'Why you can’t stop', cam: [4, 4, 9], set: { linger: 0.8, explore: 0.2 }, say: [
        { x: 'Most posts are dull, and now and then one is brilliant. **Unpredictable** rewards hold us best, as in slot machines.', at: 'Posts' },
        { x: 'And there’s no **bottom**. A book has chapters. A feed never gives you a place to put it down.', at: 'Posts' },
      ] },
      { t: 'Take the wheel', cam: [0, 6, 9.5], set: { linger: 0.8, explore: 0.6 }, say: [
        { x: 'Scroll past **fast**, or press “not interested”. That’s a vote too.', at: 'Posts', from: { linger: 0.8 }, to: { linger: 0.05 } },
        { x: 'Mix in variety, and no topic takes over. Apps could do that. It would cost them **watch time**.', at: 'Its guess about you', from: { linger: 0.8, explore: 0 }, to: { linger: 0.8, explore: 0.7 } },
        { x: 'The strongest move is **before** you open it: a timer, or moving the app off your home screen.', at: 'Your phone' },
      ] },
    ],
    points: ['It tracks how long you stop, not just likes', 'It shows more of what held you', 'That loop makes small tastes take over', 'It aims for time spent, not for what you’d choose', 'Scrolling past quickly is a vote as well'],
    quiz: { q: 'You keep watching videos that annoy you so you can complain about them to friends. What will the app do?', a: ['Show you fewer', 'Show you more', 'Nothing', 'Ask why'], right: 1, why: 'Watching is watching. It can’t see your face or read your reasons. To get fewer, leave quickly.' },
    build: 'Design a feed you’d want: what number would it try to raise instead of watch time, and how would you measure it?',
    more: ['How does YouTube rank Shorts?', 'What is a filter bubble, and is it real?', 'How do apps make money from attention?'],
    fine: 'Real systems use thousands of clues and several steps. Companies don’t publish the details. The loop shown here is the core of it.',
  },
  {
    id: 'crypto', area: 'society', name: 'Encryption', ask: 'how you can send a secret to someone you’ve never met',
    hook: 'You and a website can agree on a secret while a spy listens to every word, and the spy still won’t know it.',
    nudge: 'To lock a message you need a key. How do you send the key without the spy copying it?',
    gist: 'The shop hands out open padlocks that only it can unlock. Anyone can snap one onto a box. You never have to send a key, so there’s nothing to steal.',
    steps: [
      { t: 'The old problem', cam: [0, 14, 10], set: { go: 0, spy: 1 }, say: [
        { x: 'You want to send your **card number**. A **spy** can see everything that goes past.', at: 'Spy', to: { go: 0, spy: 1 } },
        { x: 'You could lock it. But then the shop needs the **key**, and if you send it, the spy copies it.', at: 'Your card number', to: { go: 0, spy: 1 } },
      ] },
      { t: 'Send a padlock instead', cam: [6, 14, 9.5], set: { go: 0, spy: 1 }, say: [
        { x: 'The shop makes a padlock and a key. It keeps the **key**, always.', at: 'Private key' },
        { x: 'It sends you the padlock, **open**. The spy can copy it, and that’s fine. It can only lock things.', at: 'Open padlock', from: { go: 0, spy: 1 }, to: { go: 0.25, spy: 1 } },
      ] },
      { t: 'Snap', cam: [0, 14, 9.5], set: { go: 0.5, spy: 1 }, say: [
        { x: 'You put your secret in and **snap** it shut. Now even you can’t open it.', at: 'Locked box', from: { go: 0.25, spy: 1 }, to: { go: 0.5, spy: 1 } },
        { x: 'It travels right past the spy. They hold the box, and the padlock, and still can’t **open** it.', at: 'Spy', from: { go: 0.5, spy: 1 }, to: { go: 0.75, spy: 1 } },
        { x: 'Only the shop’s key works.', at: 'Private key', from: { go: 0.75, spy: 1 }, to: { go: 1, spy: 1 } },
      ] },
      { t: 'A padlock made of numbers', cam: [-4, 14, 10], set: { go: 0.5, spy: 0 }, say: [
        { x: 'You need sums that are easy **one way** and very hard to undo.', at: 'Open padlock' },
        { x: 'Multiplying is easy. Finding what was multiplied is **hard**.', at: 'Private key' },
      ], ex: { q: 'Try it: 53 × 61 is quick. Now, which two primes make 3,599?', a: ['53 × 61 = 3,233. A few seconds.', 'For 3,599 you have to hunt: 7? 11? 13? …', 'A trick: 3,599 is 60² − 1, so it’s (60 − 1) × (60 + 1) = 59 × 61.'], so: 'That one was easy because the two were close together. Real ones have over 300 digits each, and all the computers on Earth couldn’t split the result in your lifetime.' } },
      { t: 'The little padlock in your browser', cam: [0, 14, 10.5], set: { go: 1, spy: 0 }, say: [
        { x: 'It means nobody in between can read it. It does **not** mean the shop is honest. Scam sites have padlocks too.', at: 'Open padlock' },
        { x: 'A big **quantum computer** could break this kind of lock. None is big enough yet, and browsers are already switching to new ones.', at: 'Locked box' },
      ] },
    ],
    points: ['A shared key can be stolen on the way', 'So the shop gives out open padlocks instead', 'Anyone can lock, but only the shop can unlock', 'The lock is a sum that’s easy one way and hard to undo', 'It keeps out listeners, but doesn’t prove the site is honest'],
    quiz: { q: 'The spy swaps the shop’s padlock for their own before it reaches you. What happens?', a: ['Nothing, you’re safe', 'You lock your secret for the spy, without knowing', 'The box won’t shut', 'The shop gets it anyway'], right: 1, why: 'That’s a real attack. It’s why browsers check a certificate: a signed note from someone trusted that says “this padlock really belongs to that shop”.' },
    build: 'Explain this with real padlocks to a younger class. How would you show the spy’s swap trick, and the fix?',
    more: ['How does WhatsApp keep chats private?', 'What is a digital signature?', 'Should governments have a spare key?'],
    fine: 'In practice the padlock protects only a short shared key, since it’s slow. That key then locks everything else.',
  },
  {
    id: 'index', area: 'society', name: 'Index funds', ask: 'why buying everything beats picking winners',
    hook: 'Most professional investors do worse than a fund that doesn’t try.',
    nudge: 'If experts study companies all day, why don’t they beat the average?',
    gist: 'Over many years, a few companies grow hugely and lift the average, and most do worse than it. You can’t tell which in advance, so owning all of them makes sure you have the winners.',
    steps: [
      { t: 'Everyone starts equal', cam: [0, 8, 9.5], set: { years: 0, own: 1, fee: 0 }, say: [
        { x: 'Here are 30 made-up **companies**, with $1,000 in each. Green is the one you picked.', at: 'Companies', from: { years: 0 }, to: { years: 3 } },
        { x: 'At first they wander about. It looks like **skill** if yours goes up.', at: 'Companies', to: { years: 5 } },
      ] },
      { t: 'A few giants', cam: [4, 8, 9.5], set: { years: 30, own: 1, fee: 0 }, say: [
        { x: 'After 30 years, a few have become **enormous**. Many are nearly nothing.', at: 'Companies', from: { years: 5 }, to: { years: 30 } },
        { x: 'The **average** is pulled up by those few. Here, 23 of the 30 are below it.', at: 'The average of all', to: { years: 30 } },
        { x: 'So one random pick will probably **lose** to the average. Try a few.', at: 'Companies', to: { years: 30 }, act: 'pick' },
      ] },
      { t: 'So own all of them', cam: [0, 8, 9.5], set: { years: 30, own: 1, fee: 0 }, say: [
        { x: 'Buy a little of each. You’re sure to hold the **giants**, and the failures can only cost you a little.', at: 'Companies', from: { years: 30, own: 1 }, to: { years: 30, own: 30 } },
        { x: 'That’s an **index fund**: one purchase, hundreds of companies, and nobody choosing.', at: 'The average of all', to: { years: 30, own: 30 } },
      ] },
      { t: 'Why don’t experts win?', cam: [-4, 8, 9.5], set: { years: 30, own: 30, fee: 0 }, say: [
        { x: 'All investors together **are** the market. So on average, they must get the average.', at: 'The average of all' },
        { x: 'Then take away their **fees**. Watch what 1.5% a year does.', at: 'What you put in', from: { years: 30, own: 30, fee: 0 }, to: { years: 30, own: 30, fee: 0.015 } },
      ], ex: { q: 'You put in $1,000 for 30 years at 7%. What does a 1.5% fee cost?', a: ['No fee: 1,000 × 1.07³⁰ = about $7,600.', 'With it, you grow at about 5.5%: 1,000 × 1.055³⁰ = about $5,000.'], so: '$2,600, over a third of it. “Only 1.5%” is taken every year, from everything.' } },
      { t: 'What it can’t do', cam: [0, 10, 10], set: { years: 15, own: 30, fee: 0 }, say: [
        { x: 'It falls when everything falls. In 2008, world markets dropped by about **half**. Only put in money that you won’t need for many years.', at: 'The average of all', from: { years: 10, own: 30 }, to: { years: 15, own: 30 } },
        { x: 'And if everyone did this, **nobody** would be checking what companies are worth. It works because some people still do.', at: 'Companies' },
      ] },
    ],
    points: ['A few companies grow hugely, and most don’t', 'So most single picks end up below average', 'You can’t know the winners in advance', 'Owning everything guarantees you have them', 'Low fees matter, because they’re taken every year'],
    quiz: { q: 'A fund beat the market five years in a row. Out of 1,000 funds that flip coins, how many would manage that?', a: ['None', 'About 31', 'About 5', '500'], right: 1, why: 'Half win each year: 1,000 → 500 → 250 → 125 → 62 → 31. So five good years doesn’t prove skill. The 31 get magazine covers.' },
    build: 'Could you use this idea for something that isn’t money? If you can’t tell which of your projects will take off, how should you spend your time?',
    more: ['Who invented the index fund?', 'What is an ETF?', 'At what age could I open an account?'],
    fine: 'The companies are simulated, with an average growth of 7% a year before prices rise. It’s how the idea works, not advice, and markets can do worse.',
  },
  {
    id: 'condorcet', area: 'society', name: 'The voting paradox', ask: 'why a group can want three things in a circle',
    hook: 'Pizza beats sushi. Sushi beats burgers. Burgers beat pizza. Everyone voted honestly.',
    nudge: 'If each person has a clear favourite order, must the group have one too?',
    gist: 'Each person can rank three things clearly, while the majority goes round in a circle. Then there’s no “what the group wants”, and whoever sets the order of votes decides the winner.',
    steps: [
      { t: 'Three clear minds', cam: [0, 8, 9.5], set: { pair: 0, order: 0, run: 0 }, say: [
        { x: 'Three friends are choosing dinner. **Each** knows exactly what they want, top to bottom.', at: 'Three friends' },
        { x: 'Every dish is someone’s first, someone’s second and someone’s **last**.', at: 'Pizza' },
      ] },
      { t: 'Vote two at a time', cam: [0, 8, 9], set: { pair: 1, order: 0, run: 0 }, say: [
        { x: '**Pizza or sushi?** Pizza wins 2 to 1.', at: 'Pizza', to: { pair: 1 } },
        { x: '**Sushi or burgers?** Sushi wins 2 to 1.', at: 'Sushi', to: { pair: 2 } },
        { x: 'So pizza must beat burgers, right? Vote. **Burgers win**, 2 to 1.', at: 'Burgers', to: { pair: 3 } },
      ] },
      { t: 'Round and round', cam: [4, 6, 8.5, 0, 0.5, 0], set: { pair: 0, order: 0, run: 0 }, say: [
        { x: 'Follow the arrows. It’s rock, paper, **scissors**.', at: 'Beats', to: { pair: 0 } },
        { x: 'Nobody’s being silly. The **group** just doesn’t have a favourite, even though every person in it does.', at: 'Three friends', to: { pair: 0 } },
      ], ex: { q: 'How often does this happen by chance?', a: ['With 3 options, each person has 3 × 2 × 1 = 6 possible orders.', 'Three people: 6 × 6 × 6 = 216 combinations.', 'Going one way round needs the three matching orders, one each: 3 × 2 × 1 = 6 ways. The other way round: 6 more.', '12 ÷ 216 = 5.6%.'], so: 'About 1 in 18 for three friends. With more voters and more options, it gets more common.' } },
      { t: 'Who holds the pen wins', cam: [-4, 8, 9.5], set: { pair: 0, order: 0, run: 1 }, say: [
        { x: 'Now vote in two rounds. Pizza beats sushi first. Then pizza meets burgers, and **burgers** win.', at: 'Burgers', from: { order: 0, run: 1 }, to: { order: 0, run: 2 } },
        { x: 'Start with sushi and burgers instead. Now **pizza** wins.', at: 'Pizza', from: { order: 1, run: 1 }, to: { order: 1, run: 2 } },
        { x: 'Same people, same wishes. Whatever comes in **last** wins. So the person who sets the order picks the dinner.', at: 'Sushi', from: { order: 2, run: 1 }, to: { order: 2, run: 2 } },
      ] },
      { t: 'No perfect system', cam: [0, 8, 10], set: { pair: 0, order: 0, run: 0 }, say: [
        { x: 'Kenneth Arrow proved in 1951 that **no** way of combining rankings is always fair, by a short list of reasonable rules. He won a Nobel Prize.', at: 'Three friends' },
        { x: 'That doesn’t make voting pointless. It means the **rules** matter, and “the people have spoken” deserves a second look.', at: 'Beats' },
      ] },
    ],
    points: ['Each person can rank all the options clearly', 'Yet the majority can go in a circle', 'Then no option beats all the others', 'The order of votes decides the winner', 'No voting system avoids every problem'],
    quiz: { q: 'You’re chairing a meeting and want option C. Two votes will be held, with the loser dropped each time. There’s a circle like this one. What do you do?', a: ['Put C in the first vote', 'Bring C in last', 'It doesn’t matter', 'Ask for a show of hands'], right: 1, why: 'In a circle, whatever C beats will win the first round if you set it up properly, and then C beats it. Watch for other people doing this.' },
    build: 'A club has to choose between three ideas. Write the voting rules before anyone knows the options. How will you deal with a circle?',
    more: ['What is ranked-choice voting?', 'How does Singapore’s system pick a winner?', 'Is there a sport where teams beat each other in a circle?'],
    fine: 'Spotted by the Marquis de Condorcet in 1785.',
  },
];
