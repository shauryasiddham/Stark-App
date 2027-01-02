import type { Topic } from './types';

export const SOCIETY: Topic[] = [
  {
    id: 'bank', area: 'society', name: 'Banks', ask: 'where the money in a bank loan comes from',
    hook: 'When a bank lends you money, it doesn’t take it from anyone.',
    nudge: 'If you borrow $10,000, whose account goes down? What if everyone wants cash at once?',
    gist: 'A bank doesn’t lend out someone else’s savings. It types a new deposit into your account, and that new deposit is new money.',
    steps: [
      { t: 'Your balance is a promise', cam: [0, 14, 11, 0, 0.6, 0], set: { lend: 0.05, run: 0 }, say: [
        { x: 'Put $100 in a bank, and it isn’t kept in a box with your name on it. The number in your app means “**the bank owes you $100**”.', at: 'Deposits (your money)' },
        { x: 'The bank keeps only some **cash and reserves** ready. The gold pile is smaller than the blue one.', at: 'Cash and reserves' },
      ] },
      { t: 'A loan is two entries', cam: [-16, 14, 10.5, 0, 0.6, 0], set: { lend: 0.05, run: 0 }, say: [
        { x: 'You borrow $10,000. The bank **types $10,000** into your account. That’s something it owes you.', at: 'Deposits (your money)', from: { lend: 0.05 }, to: { lend: 0.4 } },
        { x: 'At the same moment, it writes down that **you owe it** $10,000. That’s the loan.', at: 'Loans', to: { lend: 0.55 } },
        { x: 'Both piles grow together, so they still balance. Nobody else’s account went down.', at: 'The bank', from: { lend: 0.2 }, to: { lend: 0.7 } },
      ], ex: { q: 'Follow one car loan', a: ['Before: the bank owes its customers $100,000.', 'Amy borrows $10,000 for a car. The bank now owes customers $110,000, and Amy owes the bank $10,000.', 'Amy pays Ben for the car. Her balance drops by $10,000, and Ben’s goes up by $10,000.', 'Ben can spend it. It’s as real as any other money.'], so: 'There’s $10,000 more money around than before. It exists until Amy pays it back.' } },
      { t: 'New money, just like that', cam: [16, 16, 10.5, 0, 0.7, 0], set: { lend: 0.5, run: 0 }, say: [
        { x: 'You can pay for things with that typed-in number, so it **is** money.', at: 'Deposits (your money)' },
        { x: 'Most money in modern economies was made this way, by ordinary banks. Notes and coins are only a small part.', at: 'Loans', from: { lend: 0.3 }, to: { lend: 1 } },
        { x: 'Repay the loan, and both entries are crossed out. That money **disappears**.', at: 'Loans', from: { lend: 1 }, to: { lend: 0.3 } },
      ] },
      { t: 'So why not infinite?', cam: [0, 10, 10, 0, 0.6, 0], set: { lend: 0.6, run: 0 }, say: [
        { x: 'If a borrower doesn’t pay back, the bank takes the loss itself. So rules make it keep a **safety cushion**.', at: 'Loans' },
        { x: 'When you pay someone at another bank, your bank must send **real reserves** across. Lend too much, and it runs short.', at: 'Cash and reserves', from: { run: 0 }, to: { run: 0.25 } },
        { x: 'And people only borrow if the **interest rate** is worth it. Central banks use that to speed up or slow down lending.', to: { run: 0 } },
      ] },
      { t: 'The bank run', cam: [12, 14, 10.5, 0.4, 0.5, 0], set: { lend: 0.6, run: 0 }, say: [
        { x: 'One person taking out cash is no problem. But if **everyone** asks at once, the cash runs out.', at: 'People who want their cash', from: { run: 0 }, to: { run: 0.9 } },
        { x: 'The bank’s loans may be perfectly good, but it can’t turn them into cash **today**. So even a healthy bank can fail.', at: 'Loans', to: { run: 0.9 } },
        { x: 'That’s why governments insure deposits. If you know you’ll be paid, you don’t need to run. In Singapore it’s covered up to a set limit per person, per bank.', to: { run: 0.1 } },
      ] },
    ],
    points: ['A deposit is a promise the bank owes you', 'When a bank lends, it creates a new deposit', 'So lending creates new money', 'Repaying a loan makes that money disappear', 'Banks hold only a little cash, so a run can break them'],
    quiz: { q: 'Everyone pays back every bank loan at once. What happens to the amount of money around?', a: ['It rises', 'It collapses', 'It stays the same', 'It moves to the government'], right: 1, why: 'Since most money exists because of loans, repaying them all would remove most of it. That’s one reason sudden mass repayment makes recessions worse.' },
    build: 'People can panic over a rumour and break a healthy bank in hours, using phones. What would you build to stop that, without lying to anyone?',
    more: ['What does a central bank do?', 'What happened to Silicon Valley Bank?', 'Is Bitcoin different from this?'],
    fine: 'Numbers are made up, and the bank’s own capital is left out to keep it readable.',
  },
  {
    id: 'queues', area: 'society', name: 'Queues', ask: 'why queues suddenly get huge',
    hook: 'A counter that’s 90% busy has nine times the queue wait of one that’s 50% busy.',
    nudge: 'If a counter can keep up on average, why is there a queue at all?',
    gist: 'People arrive at random, and idle time can’t be saved for later. So as a counter gets close to fully busy, the wait shoots up.',
    steps: [
      { t: 'It can keep up, so why wait?', cam: [14, 26, 10.5], set: { busy: 0.6, two: 0 }, say: [
        { x: 'This counter is busy 60% of the time. On average it’s **fast enough** for everyone.', at: 'Counter' },
        { x: 'But people don’t arrive evenly. Sometimes nobody comes, and sometimes three come together. So a queue forms anyway.', at: 'People waiting' },
      ] },
      { t: 'Lost time can’t be saved', cam: [0, 18, 8, 0, 0, -0.8], set: { busy: 0.6, two: 0 }, say: [
        { x: 'When nobody’s there, the server just stands still. That minute is **gone**.', at: 'Counter', to: { busy: 0.4 } },
        { x: 'They can’t serve people who haven’t arrived yet. So a quiet spell **never makes up** for a rush.', at: 'People waiting', to: { busy: 0.75 } },
      ] },
      { t: 'Then it explodes', cam: [8, 20, 11, 0, 0.5, -0.5], set: { busy: 0.5, two: 0 }, say: [
        { x: 'The bars at the back show the average wait. At **50%** busy it’s short.', at: 'Average wait', to: { busy: 0.5 } },
        { x: 'From 50% to 80%, it gets four times longer.', at: 'Average wait', from: { busy: 0.5 }, to: { busy: 0.8 } },
        { x: 'From 80% to 95%, it gets nearly **five times longer again**. With almost no quiet spells left, a queue never gets the chance to clear.', at: 'Average wait', from: { busy: 0.8 }, to: { busy: 0.95 } },
      ], ex: { q: 'Serving one person takes 2 minutes on average. How long is the wait?', a: ['The rule is: wait = busy ÷ (1 − busy) × time for one person.', '50% busy: 0.5 ÷ 0.5 = 1, so 2 minutes.', '80% busy: 0.8 ÷ 0.2 = 4, so 8 minutes.', '95% busy: 0.95 ÷ 0.05 = 19, so 38 minutes.'], so: 'The counter is doing a bit less than twice the work it did at 50%. The wait is 19 times longer.' } },
      { t: 'One more counter', cam: [14, 24, 10.5], set: { busy: 0.95, two: 0 }, say: [
        { x: 'Open a second counter. You might expect the wait to halve.', at: 'Counter', from: { two: 0 }, to: { two: 1 } },
        { x: 'It nearly **vanishes** instead. In the example, 38 minutes becomes about 35 seconds, because each counter is now only half busy.', at: 'Average wait', to: { two: 1 } },
        { x: 'That’s why hospitals, roads and even your own timetable need some **empty space**. It looks like waste, but it’s what stops the jam.', to: { two: 1 } },
      ] },
    ],
    points: ['People arrive at random, not evenly', 'Service times vary too', 'Idle time can’t be saved for later', 'Waiting shoots up as it gets close to 100% busy', 'A little spare capacity cuts waits massively'],
    quiz: { q: 'A shop has 4 counters. Which layout is fairer and calmer?', a: ['Four separate queues', 'One queue feeding all four', 'Both are identical', 'Four queues, but you may switch'], right: 1, why: 'With one queue, one slow customer can’t trap the people behind them, and no counter sits idle while someone waits. The average improves, and so does the worst case.' },
    build: 'Think of your canteen at recess. Measure how long serving takes, then change one thing. What would you change, and what would you predict?',
    more: ['Why do hospitals get overloaded so suddenly?', 'Why should I not plan my day to be 100% full?', 'How do theme parks manage queues?'],
    fine: 'Uses the standard simple queue model, with random arrivals and random service times.',
  },
  {
    id: 'votes', area: 'society', name: 'Election maps', ask: 'how the same votes can give different winners',
    hook: '50 voters. Nobody changes their mind. Move a few lines and the other side wins.',
    nudge: 'How can a side with fewer votes win more seats?',
    gist: 'Seats are won one district at a time, and winning by a lot earns nothing extra. So whoever draws the lines can decide who wins.',
    steps: [
      { t: '20 red, 30 blue', cam: [0, 46, 11.6], set: { map: 0 }, say: [
        { x: 'Here are 50 voters: 20 red and 30 blue. They **never move** and never change their minds.', at: '50 voters' },
        { x: 'Lines split them into five **districts** of ten. In each one, whoever has more people wins one seat.', at: 'Districts' },
        { x: 'These lines give red 2 seats and blue 3. That’s a **fair match** for 40% and 60%.', at: 'A seat' },
      ] },
      { t: 'Same people, new lines', cam: [10, 48, 11.6], set: { map: 1 }, say: [
        { x: 'Now cut the other way. Every district has 4 red and 6 blue.', at: 'Districts', from: { map: 0 }, to: { map: 1 } },
        { x: 'Blue wins **all five** seats. Red has 40% of the votes, and nothing to show for it.', at: 'A seat', to: { map: 1 } },
      ] },
      { t: 'And red can win', cam: [-10, 50, 11.4], set: { map: 2 }, say: [
        { x: 'Draw the lines carefully, and red takes **3 of the 5** seats with only 20 of the 50 votes.', at: 'Districts', from: { map: 1 }, to: { map: 2 } },
        { x: 'Nobody moved, and nobody changed their vote. Only the lines did.', at: '50 voters', to: { map: 2 } },
      ] },
      { t: 'The trick: pack and crack', cam: [0, 58, 11.8], set: { map: 2 }, say: [
        { x: '**Pack** your rivals into a few districts. They win those by miles, and every extra vote there is wasted.', at: 'Districts' },
        { x: '**Crack** the rest of them across the other districts, so they just lose each one.', at: 'Districts' },
        { x: 'This is called **gerrymandering**, after a US governor named Gerry, who approved a district in 1812 that looked like a salamander.' },
      ], ex: { q: 'How can 20 votes beat 30?', a: ['You need 6 of 10 to win a district. Red has 20, so give it 6 + 6 + 6 in three districts, and 1 + 1 in the others.', 'Blue gets what’s left: 4 + 4 + 4 in those three, and 9 + 9 in the others. That’s 30.', 'Red wins three districts 6–4. Blue wins two districts 9–1.'], so: 'Red wins 3–2. Blue wasted its votes winning 9–1, when 6–4 would have been enough.' } },
    ],
    points: ['Seats are won district by district', 'Only who wins each district counts, not by how much', 'Packing wastes votes in a few big wins', 'Cracking spreads votes so they just lose', 'So whoever draws the lines can change the result'],
    quiz: { q: 'Which change would most directly stop this trick?', a: ['Making districts square', 'Giving seats in proportion to total votes', 'Having more voters', 'Voting online'], right: 1, why: 'If seats match total votes, the lines stop mattering. Square districts can still be unfair: Map B here is made of perfect rectangles.' },
    build: 'Write a rule for drawing districts that a computer could follow and that both sides would accept. How would someone try to cheat it?',
    more: ['Which voting systems avoid this problem?', 'How do GRCs in Singapore work?', 'Is any voting system perfectly fair?'],
    fine: 'Made-up voters and colours. They don’t stand for real parties.',
  },
  {
    id: 'traffic', area: 'society', name: 'Phantom jams', ask: 'how a traffic jam forms with no accident',
    hook: 'You crawl for ten minutes, then it clears, and there was nothing there.',
    nudge: 'If nobody crashed, what started it? Which way does the jam move?',
    gist: 'When cars are packed together, each driver reacts a little late and brakes a little harder than the one in front. A small slowdown grows into a stop.',
    steps: [
      { t: 'Nothing is wrong with this road', cam: [0, 44, 11], set: { cars: 14, calm: 0 }, say: [
        { x: 'There are no lights, no junctions and no crash. Cars just go round a ring.', at: 'A ring road' },
        { x: 'Each driver watches **only the car in front**. With few cars there’s plenty of space, so small mistakes don’t matter.', at: 'Cars', to: { cars: 14 } },
      ] },
      { t: 'Add a few more', cam: [0, 44, 11], set: { cars: 23, calm: 0 }, say: [
        { x: 'Now the gaps are small. Someone slows down **slightly**.', at: 'Cars', to: { cars: 23 }, act: 'brake' },
        { x: 'The driver behind notices a moment later. By then the gap has shrunk, so they have to brake **harder**.', at: 'Cars' },
        { x: 'The next one brakes harder still. A few cars back, somebody has to **stop**.', at: 'Cars', act: 'brake' },
      ], ex: { q: 'Why does the second driver brake harder?', a: ['Both cars drive at 60 km/h, which is about 17 metres every second, and they’re 20 m apart.', 'The front car brakes. The driver behind takes 1 second to react and covers 17 m in that time.', 'Meanwhile the front car, which is slowing down, covers only about 14 m.'], so: 'The gap is now 3 m shorter, and the driver is still at full speed. To avoid closing in, they must brake harder than the first car did. Then it repeats.' } },
      { t: 'The jam moves backwards', cam: [18, 54, 10.5], set: { cars: 24, calm: 0 }, say: [
        { x: 'At the front of the jam, cars drive away. At the back, new ones arrive and stop.', at: 'Cars' },
        { x: 'So each car moves forwards, but the **jam moves backwards**, like a wave through a crowd.', at: 'A ring road' },
        { x: 'By the time you reach it, whoever started it may be **kilometres away**. That’s why you never see a cause.' },
      ] },
      { t: 'It really happens', cam: [-20, 30, 10.5], set: { cars: 22, calm: 0 }, say: [
        { x: 'In 2008, researchers in Japan published a test with **22 cars** on a ring road. The drivers were asked to keep a steady speed.', at: 'Cars', to: { cars: 22 } },
        { x: 'For a while it worked. Then a jam appeared **from nothing** and rolled backwards around the ring.', at: 'A ring road' },
      ] },
      { t: 'Smooth drivers dissolve it', cam: [0, 44, 11], set: { cars: 24, calm: 0 }, say: [
        { x: 'Now drivers keep a gap and react early. Each one brakes a little **less** than the car in front.', at: 'Cars', from: { calm: 0 }, to: { calm: 1 } },
        { x: 'So the ripple **shrinks** as it travels, and dies out. It’s the same number of cars on the same road.', to: { calm: 1 }, act: 'brake' },
      ] },
    ],
    points: ['Above a certain number of cars, flow becomes unstable', 'One driver slows a little', 'Each driver behind reacts late and brakes harder', 'The slowdown grows into a stop', 'The jam travels backwards through the traffic'],
    quiz: { q: 'You’re in stop-and-go traffic. What helps everyone most?', a: ['Stay as close as possible', 'Change lanes often', 'Go slowly and keep a gap, so you rarely stop', 'Flash your lights'], right: 2, why: 'A gap soaks up the ripple. You arrive at about the same time, and the people behind you don’t have to stop.' },
    build: 'Crowds in an MRT station at 6pm do the same thing. What could you change about doors, floors or signs to keep people flowing?',
    more: ['Would self-driving cars end traffic jams?', 'How does ERP pricing reduce jams?', 'Why can adding a road make traffic worse?'],
    fine: 'The cars follow a real traffic model used in research, with simplified numbers.',
  },
  {
    id: 'compound', area: 'society', name: 'Compound growth', ask: 'why small growth becomes huge over time',
    hook: '7% a year sounds boring. In 40 years it turns $1,000 into nearly $15,000.',
    nudge: 'What’s different about year 30 compared with year 1, if the rate is the same?',
    gist: 'Growth is a percentage of what you have now. So last year’s growth grows too, and each year adds more than the one before.',
    steps: [
      { t: 'The boring beginning', cam: [-18, 16, 11, 0, 0.3, 0], set: { y: 1, r: 7 }, say: [
        { x: 'Put in $1,000 at 7% a year. After one year you have **$1,070**.', at: 'What you put in', to: { y: 1 } },
        { x: 'After five years, compounding is only about $50 ahead of simple interest. It looks like **nothing special**.', at: 'Interest on the original only', from: { y: 1 }, to: { y: 5 } },
      ] },
      { t: 'Interest on interest', cam: [-24, 14, 10.5, 0, 0.3, 0], set: { y: 2, r: 7 }, say: [
        { x: 'In year two, you don’t earn 7% of $1,000. You earn 7% of **$1,070**.', at: 'With compounding', to: { y: 2 } },
        { x: 'The extra is tiny. But next year that extra **earns as well**, and so does everything it earns.', at: 'With compounding', from: { y: 2 }, to: { y: 15 } },
      ], ex: { q: '$1,000 at 7%, year by year', a: ['Year 1: 1,000 × 1.07 = $1,070.00', 'Year 2: 1,070 × 1.07 = $1,144.90. Simple interest would give $1,140.', 'Year 3: 1,144.90 × 1.07 = $1,225.04. Simple interest would give $1,210.', 'Year 40: 1,000 × 1.07⁴⁰ ≈ $14,974. Simple interest would give $3,800.'], so: 'The gap goes from $4.90 to over $11,000, and the only thing that changed was time.' } },
      { t: 'The curve bends up', cam: [-16, 12, 11, 0, 0.3, 0], set: { y: 10, r: 7 }, say: [
        { x: 'At 7%, your money doubles about every **10 years**.', at: 'This year', from: { y: 0 }, to: { y: 10 } },
        { x: 'So it goes 2×, 4×, 8×, and after 40 years about 15×.', at: 'With compounding', from: { y: 10 }, to: { y: 40 } },
        { x: 'About **half** of the final amount arrives in the last 10 years. So starting early beats starting with more.', at: 'This year', from: { y: 30 }, to: { y: 40 } },
      ] },
      { t: 'The rule of 72', cam: [-20, 16, 11, 0, 0.3, 0], set: { y: 12, r: 6 }, say: [
        { x: 'A shortcut: **72 ÷ the growth rate** = the years it takes to double.', to: { y: 12, r: 6 } },
        { x: '6% takes about 12 years.', at: 'This year', to: { y: 12, r: 6 } },
        { x: '12% takes about 6. Twice the rate, half the wait.', at: 'This year', to: { y: 6, r: 12 } },
      ] },
      { t: 'It works against you too', cam: [-18, 14, 11, 0, 0.3, 0], set: { y: 30, r: 12 }, say: [
        { x: 'If you owe money, the same curve is pointed **at you**. Credit card debt at about 26% doubles in around 3 years.', at: 'With compounding', from: { y: 0 }, to: { y: 30, r: 12 } },
        { x: '**Inflation** compounds as well. At 3% a year, cash under your bed loses about half its value in 24 years.', to: { y: 24, r: 3 } },
      ] },
    ],
    points: ['Growth is a percentage of the current total', 'So you earn growth on earlier growth', 'Each year’s increase is bigger than the last', 'Time matters more than the starting amount', 'Debt and inflation compound too'],
    quiz: { q: 'Lily pads double every day and cover a pond on day 30. When was it half covered?', a: ['Day 15', 'Day 20', 'Day 25', 'Day 29'], right: 3, why: 'One day before full. This is why exponential problems look harmless until just before they’re not.' },
    build: 'What could you do for 10 minutes a day that compounds, where each day makes the next one easier? What would make it stop compounding?',
    more: ['What is an index fund?', 'Why doesn’t everyone do this?', 'How does inflation eat my savings?'],
    fine: 'Real investments don’t grow by the same amount every year, and some years they fall. This isn’t financial advice.',
  },
  {
    id: 'insurance', area: 'society', name: 'Insurance', ask: 'how insurance can pay out more than you put in',
    hook: 'Nobody can predict whose home will burn. Insurers don’t need to.',
    nudge: 'How can you price something that’s random?',
    gist: 'Nobody knows whose home will burn, but in a big group it’s easy to guess how many. So everyone pays the average, and the unlucky few get paid.',
    steps: [
      { t: 'Alone, it’s a gamble', cam: [14, 30, 11], set: { n: 10 }, say: [
        { x: 'Each home has a **2% chance** of a $100,000 disaster this year.', at: 'Homes' },
        { x: 'With only 10 homes sharing, most years cost nothing. Then one year, a single fire costs each of them **$10,000**.', at: 'Cost per home, each year', act: 'go' },
      ] },
      { t: 'Share it with more people', cam: [-14, 28, 11], set: { n: 10 }, say: [
        { x: 'Now **100 homes** split every loss.', at: 'Homes', from: { n: 10 }, to: { n: 100 } },
        { x: 'The bars show the cost per home each year. They’re still bumpy, but the **spikes are smaller**.', at: 'Cost per home, each year', to: { n: 100 } },
      ] },
      { t: 'Randomness averages out', cam: [0, 24, 11.5, 0, 0.3, 0], set: { n: 100 }, say: [
        { x: 'With **400 homes**, it settles down around the same amount every year.', at: 'Cost per home, each year', from: { n: 100 }, to: { n: 400 } },
        { x: 'You still can’t say **who** will be hit. But you can say roughly **how many**. That’s all an insurer needs.', at: 'This year’s losses', to: { n: 400 } },
      ], ex: { q: 'What’s a fair price for 400 homes?', a: ['Expected disasters: 2% of 400 = 8.', 'Expected cost: 8 × $100,000 = $800,000.', 'Shared between 400 homes: $800,000 ÷ 400 = $2,000 each.', 'In most years it’s between 5 and 11 disasters, so $1,250 to $2,750 each.'], so: 'About $2,000, which is just 2% of $100,000. With a million homes, it would hardly change from year to year.' } },
      { t: 'So you swap a disaster for a bill', cam: [18, 34, 11], set: { n: 400 }, say: [
        { x: 'You pay a bit **more** than $2,000, because the insurer has staff to pay and wants a profit. On average, you lose money.' },
        { x: 'You’re paying so that the **worst case can’t ruin you**. That’s worth it for a house, but usually not for a pair of earphones.', at: 'Homes' },
        { x: 'It only works if disasters are **independent**. If one flood hits every home at once, there’s nobody left to share with.', at: 'This year’s losses' },
      ] },
    ],
    points: ['Each person’s loss is unpredictable', 'In a big group, the total is predictable', 'Everyone pays around the average cost, plus a bit', 'The unlucky few are paid from everyone’s money', 'It breaks if disasters hit everyone at once'],
    quiz: { q: 'Which is the hardest for an insurer to cover?', a: ['Phones being dropped', 'House fires across Singapore', 'One earthquake hitting one city', 'People getting flu at different times'], right: 2, why: 'Sharing risk only works when losses are independent. One earthquake hits everybody at once, so there’s nobody left to share with.' },
    build: 'Phone insurance often costs more than it’s worth. Could your class insure its own phones? Work out a fair price, and how you’d stop people cheating.',
    more: ['When is insurance worth buying?', 'Why do insurers ask so many questions?', 'How does MediShield Life work?'],
    fine: 'The homes, chances and costs are invented for the example.',
  },
];
