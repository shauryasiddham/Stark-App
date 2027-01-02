import type { Topic } from './types';

export const SOCIETY2: Topic[] = [
  {
    id: 'inflation', area: 'society', name: 'Inflation', ask: 'why prices keep going up',
    hook: 'Printing money for everyone makes nobody richer.',
    nudge: 'If everyone suddenly had twice the money, what would happen in the shops?',
    gist: 'Prices depend on how much money is chasing how many things. If spending grows faster than what’s made, each thing costs more, so the same note buys less.',
    steps: [
      { t: 'Money and things', cam: [0, 24, 9.5], set: { money: 0, goods: 1, years: 0 }, say: [
        { x: 'Picture a tiny economy. Here’s **all the money**.', at: 'All the money' },
        { x: 'And here’s **everything** there is to buy.', at: 'All the things to buy' },
        { x: 'You can’t eat money. What you’re really after is the **loaves**.', at: 'What $100 buys' },
      ] },
      { t: 'Double the money', cam: [4, 22, 9.5], set: { money: 0, goods: 1, years: 0 }, say: [
        { x: 'Now everybody gets twice the cash. But nobody baked any **more bread**.', at: 'All the money', from: { money: 0 }, to: { money: 0.5 } },
        { x: 'People offer more for the same loaves, so the price **doubles**. Your note buys half.', at: 'What $100 buys', to: { money: 0.5 } },
      ], ex: { q: 'Prices rise 3% a year. How long until your savings buy half as much?', a: ['A handy shortcut: divide 72 by the percentage.', '72 ÷ 3 = 24 years.', 'Check: 1.03 multiplied by itself 24 times is 2.03.'], so: 'About 24 years. At 6%, it’s just 12. So money under a mattress shrinks.' } },
      { t: 'Or fewer things', cam: [-4, 22, 9.5], set: { money: 0, goods: 1, years: 0 }, say: [
        { x: 'Keep the money the same, but lose half the **goods**: a war, a bad harvest, closed factories.', at: 'All the things to buy', from: { goods: 1 }, to: { goods: 0.4 } },
        { x: 'Prices rise too. In **2022** it was both: spending bounced back while energy and food ran short.', at: 'What $100 buys', to: { goods: 0.4 } },
      ] },
      { t: 'A little, every year', cam: [0, 22, 9.5], set: { money: 0, goods: 1, years: 0 }, say: [
        { x: 'Most countries aim for about **2%** a year, and not zero.', at: 'One $100 note', from: { years: 0 }, to: { years: 20 } },
        { x: 'If prices **fell**, you’d wait to buy. Then shops sell less, people lose jobs, and prices fall again.', to: { years: 20 } },
        { x: 'And it’s gentler to give a 1% rise when prices go up 2% than to **cut** someone’s pay by 1%. It’s the same loss, but people hate the second.', to: { years: 20 } },
      ] },
      { t: 'When it runs away', cam: [6, 24, 10], set: { money: 1, goods: 0.4, years: 0 }, say: [
        { x: 'If a government prints to pay its bills, people spend fast **before** prices rise. That makes prices rise faster.', at: 'All the money', from: { money: 0, goods: 1 }, to: { money: 1, goods: 0.4 } },
        { x: 'In Zimbabwe in 2008, there was a **100 trillion** dollar note. It barely bought a bus ticket.', at: 'One $100 note', to: { money: 1, goods: 0.4 } },
      ] },
    ],
    points: ['Money only matters for what it buys', 'More money for the same goods pushes prices up', 'Fewer goods for the same money does too', 'Savings lose value unless they grow as fast', 'Most countries aim for a small, steady rise'],
    quiz: { q: 'Your pay goes up 3% and prices go up 5%. Are you better off?', a: ['Yes, by 3%', 'No: you can buy about 2% less', 'Yes, by 8%', 'It’s exactly the same'], right: 1, why: 'Your pay buys 1.03 ÷ 1.05 = 0.98 of what it did. The number went up, but what it gets you went down.' },
    build: 'Track the price of five things you buy, like bubble tea, for a year. Which five would tell you the most, and how would you work out your own inflation?',
    more: ['How does a government measure inflation?', 'What is shrinkflation?', 'Who wins when prices rise?'],
    fine: 'Real economies are messier: new money can sit in banks, and it can also get more bread baked.',
  },
  {
    id: 'prices', area: 'society', name: 'Supply and demand', ask: 'who decides what things cost',
    hook: 'Nobody sets the price of fish at the market. Everybody does.',
    nudge: 'What happens if a price is too low? Too high? Who changes it?',
    gist: 'Each buyer has a most they’ll pay, and each seller has a least they’ll take. The price moves until the number who want to buy matches the number who want to sell.',
    steps: [
      { t: 'Two lines of people', cam: [0, 8, 9.5], set: { price: 0.45, short: 0, hype: 0, auto: 0 }, say: [
        { x: 'Blue bars show the **most** each buyer would pay. Some want it badly, and some hardly care.', at: 'Buyers' },
        { x: 'Yellow bars show the **least** each seller would accept. Some can make it cheaply.', at: 'Sellers' },
        { x: 'A buyer taller than the **price** will buy. A seller shorter than it will sell.', at: 'Price' },
      ] },
      { t: 'Too cheap', cam: [-4, 8, 9.5], set: { price: 0.45, short: 0, hype: 0, auto: 0 }, say: [
        { x: 'Drop the price to about $3. Lots want it, but few will **make** it.', at: 'Price', from: { price: 0.45 }, to: { price: 0.2 } },
        { x: 'Shelves are empty and there’s a queue. Sellers see that they could ask for **more**.', at: 'Buyers', to: { price: 0.2 } },
      ] },
      { t: 'Too dear', cam: [4, 8, 9.5], set: { price: 0.45, short: 0, hype: 0, auto: 0 }, say: [
        { x: 'Put it up to about $9. Now stock **piles up**.', at: 'Sellers', from: { price: 0.45 }, to: { price: 0.8 } },
        { x: 'Someone blinks and has a **sale**.', at: 'Price', to: { price: 0.8 } },
      ] },
      { t: 'It finds its own level', cam: [0, 8, 9.5], set: { price: 0.9, short: 0, hype: 0, auto: 1 }, say: [
        { x: 'Let go, and it slides to where the numbers **match**. Nobody had to work it out.', at: 'Price', from: { price: 0.9, auto: 0 }, to: { price: 0.9, auto: 1 } },
        { x: 'The price carries a message: **how scarce is this?** Everyone reacts to it without knowing why.', at: 'Price', to: { price: 0.9, auto: 1 } },
      ], ex: { q: 'Five friends would pay $10, $8, $6, $4 and $2 for a cake. Bakers could make one each for $3, $5, $7 and $9. What’s the price?', a: ['At $4: 4 want one ($10, $8, $6, $4), but only 1 baker would bake ($3). Too low.', 'At $7.50: 2 want one, and 3 would bake. Too high.', 'At $5.50: 3 want one ($10, $8, $6), and 2 would bake. Still a bit low.', 'At $6.50: 2 want one, and 2 would bake.'], so: 'Anywhere between $6 and $7. Two cakes get sold, to the people who value them most.' } },
      { t: 'When the world changes', cam: [0, 10, 10], set: { price: 0.45, short: 0, hype: 0, auto: 1 }, say: [
        { x: 'A flood wrecks the farms, so supplying costs **more**. The price climbs and fewer are sold.', at: 'Sellers', from: { short: 0, auto: 1 }, to: { short: 1, auto: 1 } },
        { x: 'Or it goes viral, and **more people** want it. The price climbs, but more are sold.', at: 'Buyers', from: { short: 0, hype: 0, auto: 1 }, to: { short: 0, hype: 1, auto: 1 } },
        { x: 'It isn’t always **fair**. “Will pay more” can just mean “has more”. That’s why some things, like water or vaccines, aren’t left to price alone.', to: { hype: 0, auto: 1 } },
      ] },
    ],
    points: ['Buyers differ in the most they’ll pay', 'Sellers differ in the least they’ll take', 'Too low a price causes shortages', 'Too high a price leaves unsold stock', 'The price settles where the two match'],
    quiz: { q: 'A city bans rents above $500, well below what they were. What’s likely after a few years?', a: ['More flats to rent', 'Fewer flats offered, and long waiting lists', 'No change', 'Landlords build more'], right: 1, why: 'At the lower price more people want flats, but fewer owners bother to rent them out. Those who get one do well. Those who can’t find one don’t.' },
    build: 'Your canteen always runs out of one dish. Fix it without changing the price. What else can carry the “this is scarce” message?',
    more: ['Why do concert tickets get resold for so much?', 'Why are diamonds dearer than water?', 'How does surge pricing work?'],
    fine: 'It assumes many buyers and sellers who know the price. With only one seller, things go differently.',
  },
  {
    id: 'tax', area: 'society', name: 'Tax brackets', ask: 'how tax brackets work',
    hook: 'A pay rise can’t push you into a higher bracket and leave you with less.',
    nudge: 'If you move into the 15% bracket, what exactly is taxed at 15%?',
    gist: 'Your pay is poured through a row of buckets. Each bucket has its own rate, and a higher rate only touches the money in that bucket.',
    steps: [
      { t: 'A row of buckets', cam: [0, 12, 10], set: { pay: 0, wrong: 0 }, say: [
        { x: 'Each **bucket** holds one slice of a year’s pay. These are Singapore’s first six.', at: 'Buckets' },
        { x: 'The first **$20,000** is taxed at 0%. Pour your pay in, and it fills from the left.', at: 'What you keep', from: { pay: 0 }, to: { pay: 0.125 } },
      ] },
      { t: 'Only the new money', cam: [4, 12, 10], set: { pay: 0.5, wrong: 0 }, say: [
        { x: 'Earn more, and it spills into the **next** bucket, with a slightly higher rate.', at: 'Tax', from: { pay: 0.125 }, to: { pay: 0.5 } },
        { x: 'The money already in the earlier buckets is **not touched**.', at: 'What you keep', to: { pay: 0.5 } },
      ], ex: { q: 'How much tax is there on $80,000?', a: ['First $20,000 at 0% = $0.', 'Next $10,000 at 2% = $200.', 'Next $10,000 at 3.5% = $350.', 'Next $40,000 at 7% = $2,800.', 'Total: $3,350.'], so: '$3,350 ÷ $80,000 = 4.2%. You’re “in the 7% bracket”, but you pay about 4%.' } },
      { t: 'The myth', cam: [-4, 12, 10], set: { pay: 0.5, wrong: 1 }, say: [
        { x: 'Many people think **all** your pay gets the top rate. Switch it on to see.', at: 'Tax', from: { pay: 0.5, wrong: 0 }, to: { pay: 0.5, wrong: 1 } },
        { x: 'If that were true, going from $80,000 to $80,001 would cost you **thousands**. Some people have turned down a raise because of it.', at: 'Tax', from: { pay: 0.5, wrong: 1 }, to: { pay: 0.51, wrong: 1 } },
        { x: 'The real way, that extra dollar costs about **11 cents**.', at: 'What you keep', to: { pay: 0.51, wrong: 0 } },
      ] },
      { t: 'Why do it like this?', cam: [0, 14, 10], set: { pay: 1, wrong: 0 }, say: [
        { x: 'The idea is that $1,000 means **more** to someone on $20,000 than to someone on $200,000.', at: 'Buckets', from: { pay: 0.1 }, to: { pay: 1 } },
        { x: 'How steep it should be is an **argument**, not a fact. Too steep, and some work less or move. Too flat, and someone else has to pay, or there’s less for schools and hospitals.' },
      ] },
    ],
    points: ['Pay is split into slices, each with its own rate', 'The first slice is taxed least, or not at all', 'A higher rate only applies to money in that slice', 'So a raise always leaves you with more', 'Your average rate is lower than your top rate'],
    quiz: { q: 'Your top rate is 11.5%. You get a $1,000 bonus that stays in that bracket. How much extra tax?', a: ['11.5% of your whole pay', '$115', 'Nothing', '$1,150'], right: 1, why: 'Only the new $1,000 is taxed at 11.5%. You keep $885.' },
    build: 'Some help, like subsidies, stops suddenly above a certain income. That one really can punish a raise. Redesign it using buckets.',
    more: ['What is GST, and who really pays it?', 'What can lower your tax?', 'Why do some countries have no income tax?'],
    fine: 'These are Singapore’s resident rates from 2024, without reliefs, which would lower the bill. CPF isn’t tax and isn’t shown. Higher buckets go up to 24%.',
  },
  {
    id: 'shares', area: 'society', name: 'Shares', ask: 'what you actually own when you buy a share',
    hook: 'When you buy a share in a company, the company usually gets none of your money.',
    nudge: 'What do you get? Who sold it to you? Why does the price change every second?',
    gist: 'A share is a slice of a company. It entitles you to that slice of whatever it ever pays out. The price is what people today will pay for that future.',
    steps: [
      { t: 'Slices of a business', cam: [0, 30, 8.5], set: { own: 1, profit: 0.4, hope: 0.4, split: 0 }, say: [
        { x: 'Cut a **company** into equal slices. Each slice is a share.', at: 'Slices of the company' },
        { x: 'Own one of ten, and you own **10%** of everything: the ovens, the name, and the profit.', at: 'Slices of the company', from: { own: 0 }, to: { own: 1 } },
        { x: 'You also get a say, one **vote** per share. Own over half, and you’re in charge.', at: 'Slices of the company', from: { own: 1 }, to: { own: 6 } },
      ] },
      { t: 'Where does your money go?', cam: [10, 24, 8.5], set: { own: 1, profit: 0.4, hope: 0.4, split: 0 }, say: [
        { x: 'A company sells new slices **once**, to raise money to grow. After that, people trade them with each other.', at: 'The company' },
        { x: 'So on most days you’re buying from **another person** who wants out. It’s like a used book: the author gets nothing.', at: 'Slices of the company' },
      ] },
      { t: 'What’s a slice worth?', cam: [-6, 22, 8.5, 0.4, 0, 0], set: { own: 1, profit: 0.4, hope: 0.4, split: 0 }, say: [
        { x: 'You’re paying for a share of **profits**, this year and every year after.', at: 'Yearly profit', from: { profit: 0.2 }, to: { profit: 0.7 } },
        { x: 'So it depends on what people **expect**. Same profit, more hope: a higher price.', at: 'Price of one slice', from: { profit: 0.4, hope: 0.2 }, to: { profit: 0.4, hope: 1 } },
        { x: 'That’s why a company can report record profits and the price still **falls**. People had expected even more.', at: 'Price of one slice', from: { profit: 0.5, hope: 0.9 }, to: { profit: 0.6, hope: 0.4 } },
      ], ex: { q: 'A bakery makes $40,000 profit a year, split into 10 shares. Is $60,000 a share cheap?', a: ['All ten shares cost 10 × $60,000 = $600,000.', '$600,000 ÷ $40,000 = 15.', 'So you’d pay 15 years of today’s profit.'], so: 'That number is the price-to-earnings ratio. Around 15 to 20 is ordinary. It’s cheap if profits will grow, and dear if they’ll shrink.' } },
      { t: 'A trick of the eye', cam: [0, 34, 8.5], set: { own: 1, profit: 0.4, hope: 0.4, split: 0 }, say: [
        { x: 'Cut every slice **in two**. Each is now half the price. You own twice as many, and nothing has changed.', at: 'Slices of the company', from: { split: 0 }, to: { split: 1 } },
        { x: 'So a $5 share isn’t “cheaper” than a $500 one. You need to know **how many** slices there are.', at: 'Price of one slice', to: { split: 1 } },
      ] },
      { t: 'What can go wrong', cam: [6, 24, 9], set: { own: 1, profit: 0.05, hope: 0.1, split: 0 }, say: [
        { x: 'If the business fails, lenders are paid **first**. Shareholders get what’s left, which is usually nothing.', at: 'Price of one slice', from: { profit: 0.5, hope: 0.5 }, to: { profit: 0.02, hope: 0 } },
        { x: 'But you can only lose what you **paid**. Nobody can come after your home. That rule made big companies possible.', at: 'The company' },
      ] },
    ],
    points: ['A share is a slice of a company', 'You usually buy it from another person', 'It entitles you to a slice of future profits', 'The price follows what people expect', 'You can lose all you put in, but no more'],
    quiz: { q: 'Company A’s shares cost $10 and B’s cost $200. Which company is bigger?', a: ['B', 'You can’t tell without the number of shares', 'A', 'They’re the same'], right: 1, why: 'Size is price × number of shares. A with a billion shares is worth $10 billion. B with a million is worth $200 million.' },
    build: 'Imagine starting a company with a friend. How would you split the slices, and what if one of you stops working after a month?',
    more: ['What does short selling mean?', 'Why do companies go public?', 'How old do I need to be to buy shares in Singapore?'],
    fine: 'This is how shares work, not advice on buying any.',
  },
  {
    id: 'trade', area: 'society', name: 'Trade', ask: 'why it pays to trade even if you’re better at everything',
    hook: 'You can be worse than someone at every single job, and they’d still be better off trading with you.',
    nudge: 'Ana is faster than Ben at everything. Why would she bother with him?',
    gist: 'What matters isn’t who’s faster. It’s what each gives up. If both do what costs them least and swap, there’s more of everything for both.',
    steps: [
      { t: 'Ana beats Ben at both', cam: [0, 20, 9.5], set: { spec: 0, swap: 0 }, say: [
        { x: '**Ana** can make 16 loaves or catch 16 fish in a day.', at: 'Ana’s island' },
        { x: '**Ben** manages 12 loaves or only 4 fish.', at: 'Ben’s island' },
        { x: 'Alone, each spends half the day on each job. Together that’s **14 bread and 10 fish**.', at: 'Bread' },
      ] },
      { t: 'What does a fish cost?', cam: [-4, 18, 9], set: { spec: 0, swap: 0 }, say: [
        { x: 'While Ana catches a fish, she could have baked **1** loaf. So a fish costs her one loaf.', at: 'Ana’s island' },
        { x: 'While Ben catches one, he could have baked **3**. Fish cost him a lot.', at: 'Ben’s island' },
        { x: 'And bread? A loaf costs Ana 1 fish, but Ben only a **third** of one. He’s the cheap baker.', at: 'Bread' },
      ] },
      { t: 'Do what’s cheap for you', cam: [0, 20, 9.5], set: { spec: 0, swap: 0 }, say: [
        { x: 'Ben only **bakes**. Ana mostly **fishes**.', at: 'Fish', from: { spec: 0 }, to: { spec: 1 } },
        { x: 'Look at the total: **16 bread and 12 fish**. Nobody worked longer or got any better.', at: 'Bread', to: { spec: 1 } },
      ] },
      { t: 'Then swap', cam: [4, 20, 9.5], set: { spec: 1, swap: 0 }, say: [
        { x: 'Ben gives 5 loaves for **3 fish**.', at: 'Bread', from: { spec: 1, swap: 0 }, to: { spec: 1, swap: 1 } },
        { x: 'Ana has 9 and 9. Ben has 7 and 3. **Each** has one more of both than before.', at: 'Fish', to: { spec: 1, swap: 1 } },
      ], ex: { q: 'How do they agree on a price?', a: ['Ana won’t take less than 1 loaf for a fish. She could bake that herself.', 'Ben won’t pay more than 3 loaves for a fish. He could catch it himself.', 'They agreed on 5 loaves for 3 fish: about 1.7 loaves each.'], so: 'Anything between 1 and 3 helps both. Where it lands depends on who bargains better.' } },
      { t: 'The catch', cam: [0, 22, 10], set: { spec: 1, swap: 1 }, say: [
        { x: 'Singapore grows very little food and buys over **90%** of it. Its people do other work and trade.', to: { spec: 1, swap: 1 } },
        { x: 'But the gains aren’t shared **evenly**. Ana’s old bakers lose their jobs, and can’t always become fishers.', at: 'Ana’s island', to: { spec: 1, swap: 1 } },
        { x: 'And relying on others is **risky**. That’s why there are food stockpiles and local farms, even when they cost more.', at: 'Ben’s island', to: { spec: 1, swap: 1 } },
      ] },
    ],
    points: ['Making one thing means giving up another', 'Compare what each gives up, not who’s faster', 'Each does what costs them least', 'The total grows, with no extra work', 'A fair swap leaves both better off, but not everyone inside each country'],
    quiz: { q: 'A surgeon types twice as fast as their assistant. Who should type the notes?', a: ['The surgeon, being faster', 'The assistant', 'Half each', 'Whoever’s less tired'], right: 1, why: 'An hour typing costs the surgeon an hour of surgery. It costs the assistant far less. What you give up is what counts.' },
    build: 'Look at your next group project this way. For each person, what do they give up by doing each job? Who should do what?',
    more: ['Why do countries put taxes on imports?', 'Does trade with poor countries help them?', 'What should Singapore make for itself?'],
    fine: 'It ignores transport, and assumes each hour is as productive as the last. The idea is David Ricardo’s, from 1817.',
  },
  {
    id: 'rivals', area: 'society', name: 'Price wars', ask: 'why rivals end up hurting themselves',
    hook: 'Two smart people can both do the sensible thing and both end up worse off.',
    nudge: 'You’d both be fine if nobody cut prices. So why does someone always cut?',
    gist: 'Whatever your rival does, cutting your price earns you more. The same is true for them. So you both cut, and both earn less than if neither had.',
    steps: [
      { t: 'Two shops, one street', cam: [0, 24, 9], set: { you: 0, them: 0, months: 1 }, say: [
        { x: 'You and a rival each sell lunch for $10 and share the **customers**.', at: 'Customers' },
        { x: 'You each make **$10,000** a month. All good.', at: 'Profit' },
      ] },
      { t: 'The temptation', cam: [-6, 22, 9], set: { you: 0, them: 0, months: 1 }, say: [
        { x: 'What if only **you** drop to $6? Nearly everyone comes to you. You make $14,000, and they make $2,000.', at: 'Your shop', from: { you: 0 }, to: { you: 1 } },
        { x: 'And if **they** cut, and you don’t? You get $2,000. So you’d better cut too, and get $5,000.', at: 'Their shop', from: { you: 0, them: 0 }, to: { you: 0, them: 1 } },
      ], ex: { q: 'Work it out as if you were the shop.', a: ['If they keep their price: keep = $10k, cut = $14k. Cutting is better.', 'If they cut: keep = $2k, cut = $5k. Cutting is better.'], so: 'Cutting wins whatever they do. They do the same sums. So you both cut, and both get $5k when you could have had $10k.' } },
      { t: 'The trap', cam: [0, 24, 9], set: { you: 1, them: 1, months: 1 }, say: [
        { x: 'Now you’re both at $6. Customers are split as before, and you earn **half** as much.', at: 'Profit', from: { you: 1, them: 0 }, to: { you: 1, them: 1 } },
        { x: 'Nobody can fix it **alone**. Go back to $10 by yourself, and you get $2,000.', at: 'Your shop', from: { you: 1, them: 1 }, to: { you: 0, them: 1 } },
        { x: 'It’s called the **prisoner’s dilemma**. Arms races, doping in sport and showing off online work the same way.', to: { you: 1, them: 1 } },
      ] },
      { t: 'The way out: tomorrow', cam: [4, 26, 9.5], set: { you: 0, them: 0, months: 6 }, say: [
        { x: 'You’ll meet again next month. Cheat now, and they can **pay you back**.', at: 'Their shop', from: { months: 1 }, to: { months: 6 } },
        { x: 'In a famous computer contest, a simple rule won: **be nice first, then copy** what the other did last.', at: 'Profit', to: { months: 6 } },
      ] },
      { t: 'Is the trap bad?', cam: [0, 24, 9.5], set: { you: 1, them: 1, months: 1 }, say: [
        { x: 'For the shops, yes. For **customers**, it’s great: lunch for $6.', at: 'Customers', to: { you: 1, them: 1 } },
        { x: 'So if rivals secretly agree to keep prices high, that’s **illegal**. In 2018, Singapore fined 13 chicken distributors about $27 million for it.', at: 'Their shop', to: { you: 0, them: 0 } },
      ] },
    ],
    points: ['Each does best by cutting, whatever the other does', 'So both cut', 'Both end up worse than if neither had', 'Nobody can escape it alone', 'Meeting again and again makes cooperation possible'],
    quiz: { q: 'Everyone at a concert stands up to see better. What’s the result?', a: ['Everyone sees better', 'Nobody sees better, and everyone’s tired', 'Only tall people lose', 'The band plays louder'], right: 1, why: 'Standing helps you whatever others do. But when everyone does it, the view is the same as sitting. It takes a rule to get out.' },
    build: 'Group projects are a trap like this: why work hard if others might not? Change the rules so that doing your share is the best move.',
    more: ['What is a Nash equilibrium?', 'How do countries manage to cut weapons together?', 'Why do animals cooperate?'],
    fine: 'The amounts are made up. What matters is their order, and that’s what makes it a trap.',
  },
  {
    id: 'commons', area: 'society', name: 'Overfishing', ask: 'why shared things get used up',
    hook: 'Every boat can be sensible, and the lake can still end up empty.',
    nudge: 'Everyone knows the fish are running out. Why doesn’t anyone stop?',
    gist: 'Taking one more gives you all the gain, but the damage is shared by everybody. So each person takes too much, and the shared thing collapses.',
    steps: [
      { t: 'A lake that refills itself', cam: [0, 26, 10], set: { boats: 2, limit: 0 }, say: [
        { x: '**Fish** breed. Take a few, and there are soon as many as before.', at: 'Fish', act: 'reset' },
        { x: 'They grow fastest when the lake is about **half** full: enough parents, and enough room.', at: 'The lake' },
      ], ex: { q: 'How much can you catch for ever?', a: ['Say the lake holds 1,000 tonnes at most.', 'Growth = 0.4 × fish × (1 − fish ÷ 1,000).', 'At 900 tonnes: 0.4 × 900 × 0.1 = 36 a year.', 'At 500 tonnes: 0.4 × 500 × 0.5 = 100 a year.', 'At 100 tonnes: 0.4 × 100 × 0.9 = 36 a year.'], so: '100 tonnes a year, for ever, if you keep it half full. Take 110 and it shrinks, slowly at first, then all at once.' } },
      { t: 'One more boat', cam: [6, 24, 9.5], set: { boats: 3, limit: 0 }, say: [
        { x: 'You’re thinking of adding a **boat**. You’d get its whole catch.', at: 'Boat', from: { boats: 2 }, to: { boats: 3 } },
        { x: 'The harm, slightly fewer fish next year, is spread over **everyone**. So for you, it’s worth it.', at: 'Fish', to: { boats: 3 } },
      ] },
      { t: 'Everyone thinks so', cam: [0, 24, 10], set: { boats: 6, limit: 0 }, say: [
        { x: 'Every owner does the same sum. Now there are six **boats**.', at: 'Boat', from: { boats: 3 }, to: { boats: 6 }, act: 'reset' },
        { x: 'Catches look fine for a while. Then the line **falls off a cliff**.', at: 'Fish over the years', to: { boats: 6 } },
        { x: 'It’s real: Canada’s cod had fed people for 500 years. In **1992** it collapsed, and around 30,000 people lost their work.', to: { boats: 6 } },
      ] },
      { t: 'What works', cam: [-4, 26, 10], set: { boats: 6, limit: 1 }, say: [
        { x: 'Agree on a **limit**, and the lake recovers, even with many boats.', at: 'Fish', to: { boats: 6, limit: 1 }, act: 'reset' },
        { x: 'Elinor Ostrom studied villages that had shared lakes and forests for **centuries** without ruin. They made their own rules, watched each other, and had small fines. She won a Nobel Prize for it.', at: 'Boat', to: { boats: 6, limit: 1 } },
      ] },
      { t: 'It’s everywhere', cam: [0, 28, 10.5], set: { boats: 5, limit: 1 }, say: [
        { x: 'Traffic, antibiotics, clean air and the **climate** have the same shape: my gain, our cost.' },
        { x: 'So “people are greedy” isn’t the explanation. The **rules** are. Change who pays, and the same people act differently.', at: 'The lake', to: { boats: 5, limit: 1 } },
      ] },
    ],
    points: ['The gain from taking more is yours', 'The cost is shared by everyone', 'So each person takes too much', 'Shared things can collapse suddenly', 'Agreed limits, watched by the users, can save them'],
    quiz: { q: 'A table of ten agrees to split the bill equally. What tends to happen?', a: ['People order less', 'People order more', 'Nothing changes', 'They leave early'], right: 1, why: 'That extra $20 dessert costs you only $2. Everyone thinks so, and everyone pays more. It’s been tested in real restaurants.' },
    build: 'Pick something shared at home or school that always ends up messy or empty. Write one rule that would fix it. Who checks?',
    more: ['How do fishing quotas work?', 'Why is the open ocean so hard to protect?', 'Is Wikipedia the opposite of this?'],
    fine: 'The fish grow by a simple formula. Real lakes have bad years, which makes going near the edge riskier still.',
  },
  {
    id: 'auction', area: 'society', name: 'Auctions', ask: 'how auctions set a price',
    hook: 'In an auction, the winner is often the person who made the biggest mistake.',
    nudge: 'Who decides what the winner pays? Is it the winner?',
    gist: 'The price rises until only one person is left. So the winner pays just more than the second-highest bidder would, not the most they’d have paid.',
    steps: [
      { t: 'A secret limit', cam: [0, 10, 10], set: { price: 0, jar: 0 }, say: [
        { x: 'Five people want this camera. Each has a **most** they’d pay, and keeps it secret.', at: 'The most each would pay' },
        { x: 'The seller doesn’t know those numbers. An auction is a way to **find out**.', at: 'The prize' },
      ] },
      { t: 'Up it goes', cam: [-4, 10, 9.5], set: { price: 0, jar: 0 }, say: [
        { x: 'The **price** rises. When it passes your limit, you drop out.', at: 'Price', from: { price: 0 }, to: { price: 0.65 } },
        { x: 'It stops when the **second-to-last** person gives up, at just over $80.', at: 'Bidders', from: { price: 0.65 }, to: { price: 1 } },
        { x: 'The winner would have paid $95. They saved **$14**, and the seller never knew.', at: 'The most each would pay', to: { price: 1 } },
      ] },
      { t: 'eBay’s trick', cam: [4, 10, 10], set: { price: 1, jar: 0 }, say: [
        { x: 'On eBay you type in your **maximum**. If you win, you pay one step above the next person’s.', at: 'Price', to: { price: 1 } },
        { x: 'So just bid the truth. Your number decides **whether** you win, and somebody else’s decides what you pay.', at: 'Bidders', to: { price: 1 } },
      ], ex: { q: 'It’s worth $50 to you. Could bidding $40 or $60 be better?', a: ['If the next highest is $30: you win and pay $30, whether you bid $40, $50 or $60.', 'If it’s $45: bidding $40 loses something you’d have got for $45. Bad.', 'If it’s $55: bidding $60 wins, but you pay $55 for something worth $50. Bad.'], so: 'Lying never helps, and sometimes hurts. Bid exactly $50. This is called a second-price auction.' } },
      { t: 'The winner’s curse', cam: [0, 10, 10], set: { price: 0, jar: 1 }, say: [
        { x: 'Now sell a **jar of coins**. It’s worth the same to everyone: $70. But they can only guess.', at: 'A jar of coins', from: { price: 0, jar: 0 }, to: { price: 0, jar: 1 } },
        { x: 'Some guess low and some high. On average they’re **right**.', at: 'The most each would pay', to: { price: 0, jar: 1 } },
        { x: 'But the average person doesn’t win. The one who guessed **highest** does, and pays too much.', at: 'What it’s really worth', from: { price: 0.3, jar: 1 }, to: { price: 1, jar: 1 } },
      ] },
      { t: 'Where it bites', cam: [4, 12, 10.5], set: { price: 1, jar: 1 }, say: [
        { x: 'Companies bidding for oil fields lost money this way for years, before they learned to bid **below** their guess.', at: 'What it’s really worth', to: { price: 1, jar: 1 } },
        { x: 'In Singapore, a car’s **COE** is sold by auction. There, every winner pays the same price: the highest losing bid, plus a dollar.', to: { price: 1, jar: 0 } },
      ] },
    ],
    points: ['Bidders have secret limits', 'The price rises until one is left', 'The winner pays just above the second-highest limit', 'If you pay the next person’s price, honesty is the best bid', 'If nobody knows the true value, the winner has probably guessed too high'],
    quiz: { q: 'You and 50 others bid on a storage box without seeing inside. You win. What should you suspect?', a: ['You’re lucky', 'You valued it more than 50 others did, so you may have overpaid', 'The box is empty', 'The seller cheated'], right: 1, why: 'Winning is a clue that your guess was the highest of all. The more bidders, the more you should hold back.' },
    build: 'Your class has five good seats and 20 people who want them. Design an auction with no money. What do people bid with?',
    more: ['How do COE prices get so high?', 'How are online ads sold in a split second?', 'What is a Dutch auction?'],
    fine: 'The camera and the limits are made up.',
  },
  {
    id: 'fx', area: 'society', name: 'Exchange rates', ask: 'why one currency is worth more than another',
    hook: 'The yen isn’t “weak” because one yen is small. That’s like saying a cent is weaker than a metre.',
    nudge: 'Why would someone want Singapore dollars? What changes how many do?',
    gist: 'Money has a price like anything else, told in another money. When more people want Singapore dollars, for trade, savings or trips, each one costs more.',
    steps: [
      { t: 'Money has a price', cam: [0, 10, 10], set: { want: 0.5, mas: 0 }, say: [
        { x: 'To buy from Singapore, people need **Singapore dollars**. They swap their own money to get some.', at: 'People who want S$' },
        { x: 'To buy from abroad, people here need **US dollars**.', at: 'People who want US$' },
        { x: 'The rate is where the two sides **balance**.', at: 'Singapore dollar' },
      ] },
      { t: 'Tip the balance', cam: [-4, 10, 9.5], set: { want: 0.5, mas: 0 }, say: [
        { x: 'More tourists, or better interest in our banks? More want **S$**, so each one costs more.', at: 'People who want S$', from: { want: 0.5 }, to: { want: 1 } },
        { x: 'If investors get scared and leave, it goes the **other way**.', at: 'People who want US$', from: { want: 1 }, to: { want: 0 } },
      ], ex: { q: 'A game costs US$60. What is it in S$ at two different rates?', a: ['If S$1 buys US$0.77: 60 ÷ 0.77 = S$77.92.', 'If S$1 buys US$0.70: 60 ÷ 0.70 = S$85.71.'], so: 'The game didn’t change, but it costs you almost S$8 more. Check by dividing back: 77.92 × 0.77 = 60.' } },
      { t: 'Strong isn’t always good', cam: [0, 8, 9.5], set: { want: 1, mas: 0 }, say: [
        { x: 'A strong S$ makes **imports and trips** cheaper.', at: 'A US$100 game', from: { want: 0.5 }, to: { want: 1 } },
        { x: 'But it makes us **dearer** for visitors and buyers, so hotels and exporters suffer.', at: 'A S$100 hotel night', to: { want: 1 } },
      ] },
      { t: 'The size of one unit means nothing', cam: [4, 10, 10], set: { want: 0.5, mas: 0 }, say: [
        { x: 'S$1 is over 100 yen. But a meal in Japan is priced in **hundreds** of yen. It’s only a smaller unit.', at: 'Singapore dollar' },
        { x: 'What matters is **change**, and what it buys. People compare the price of a Big Mac in each country to see which money is cheap.', at: 'US dollar' },
      ] },
      { t: 'Singapore’s odd choice', cam: [0, 12, 10], set: { want: 0.9, mas: 1 }, say: [
        { x: 'Most central banks steer **interest rates**. Singapore’s steers the **exchange rate**, since we buy nearly everything from abroad.', at: 'The central bank', to: { want: 0.9, mas: 1 } },
        { x: 'It buys or sells S$ to keep it inside a band that it doesn’t publish. Let it rise slowly, and imports stay cheaper. That **fights inflation**.', at: 'Singapore dollar', from: { want: 0, mas: 1 }, to: { want: 1, mas: 1 } },
      ] },
    ],
    points: ['A currency’s price is set by who wants it', 'Trade, travel and investment create that demand', 'A stronger currency makes imports cheaper', 'But it makes exports and visits dearer', 'One unit being small doesn’t mean it’s weak'],
    quiz: { q: 'The yen drops sharply against the S$. Who’s happy?', a: ['Japanese tourists coming to Singapore', 'Singaporeans booking a trip to Japan', 'Japanese shops that import food', 'Nobody'], right: 1, why: 'Each S$ now buys more yen, so hotels and ramen cost you less. For Japanese people going abroad, it’s the reverse.' },
    build: 'You’re saving for an A6700, which is made by a Japanese company and sold worldwide. Make a tracker that tells you where and when it’s cheapest. What could go wrong with buying abroad?',
    more: ['Why are so many things priced in US dollars?', 'How do money changers make money?', 'Could Singapore use the US dollar?'],
    fine: 'The rate is an example. Over $9 trillion of currencies is traded a day, and most of it has nothing to do with trips or goods.',
  },
  {
    id: 'rates', area: 'society', name: 'Interest rates', ask: 'why raising interest rates slows prices down',
    hook: 'A few people in a meeting can make your family’s home loan cost $1,000 more a month.',
    nudge: 'How does one number reach the price of bread?',
    gist: 'An interest rate is the price of borrowing. Put it up, and people borrow less and save more. With less spending around, shops can’t raise prices so fast.',
    steps: [
      { t: 'The price of money', cam: [0, 12, 10], set: { rate: 0.3 }, say: [
        { x: 'Borrowing means using someone else’s money now. **Interest** is the rent you pay for it.', at: 'Interest rate' },
        { x: 'A **central bank** sets the rate for banks. Other rates follow it.', at: 'Central bank' },
      ] },
      { t: 'Turn it up', cam: [-4, 12, 9.5], set: { rate: 0.3 }, say: [
        { x: 'Loans get dearer, so fewer people **borrow**. Less money flows.', at: 'Lending', from: { rate: 0.1 }, to: { rate: 0.9 } },
        { x: 'People with a **home loan** pay more each month, and have less left.', at: 'Monthly home loan', from: { rate: 0.2 }, to: { rate: 0.9 } },
        { x: 'And **saving** pays better, so more people wait.', at: 'Saving', to: { rate: 0.9 } },
      ], ex: { q: 'How much does 2% more cost a family with a $500,000 loan?', a: ['In the first year, interest is about the loan × the rate.', 'At 2%: 500,000 × 0.02 = $10,000, or about $830 a month.', 'At 4%: 500,000 × 0.04 = $20,000, or about $1,670 a month.', 'Spread over 25 years with repayments: $2,120 a month becomes $2,640.'], so: 'About $520 more every month. That’s money not spent in shops.' } },
      { t: 'It reaches the shops', cam: [4, 12, 9.5], set: { rate: 0.9 }, say: [
        { x: 'With everyone **spending** less, shops have trouble selling. They stop raising prices, or hold sales.', at: 'Spending', from: { rate: 0.2 }, to: { rate: 0.9 } },
        { x: 'So **price rises** slow down. But it takes one to two **years**.', at: 'Price rises', from: { rate: 0.1 }, to: { rate: 0.9 } },
      ] },
      { t: 'The cost', cam: [0, 12, 10], set: { rate: 0.9 }, say: [
        { x: 'Less spending is also someone’s lost **job**. Too much, and the economy shrinks.', at: 'Spending', to: { rate: 1 } },
        { x: 'In a slump they do the opposite: **cut** rates so that people borrow and build.', at: 'Lending', from: { rate: 0.9 }, to: { rate: 0.05 } },
        { x: 'With a two-year delay, it’s like steering a ship with the wheel in the **back**. Mistakes are normal.', at: 'Interest rate', to: { rate: 0.35 } },
      ] },
      { t: 'Why it reaches you here', cam: [2, 14, 10.5], set: { rate: 0.35 }, say: [
        { x: 'Singapore doesn’t set its own rate. Money moves freely, so ours mostly **follows America’s**.', at: 'Central bank' },
        { x: 'So a decision in Washington shows up in a **flat in Singapore**.', at: 'Monthly home loan', from: { rate: 0.2 }, to: { rate: 0.6 } },
      ] },
    ],
    points: ['Interest is the price of borrowing', 'A higher rate means less borrowing and more saving', 'So people and companies spend less', 'With fewer buyers, prices rise more slowly', 'It takes one to two years, and can cost jobs'],
    quiz: { q: 'Prices are rising because a war cut the oil supply. Will higher interest rates bring back the oil?', a: ['Yes', 'No: they can only cut spending, so it hurts more', 'Yes, but slowly', 'They’d lower the price of oil to zero'], right: 1, why: 'Rates act on buyers, not on supply. They can stop the price rise from spreading, but they can’t make oil.' },
    build: 'Explain this to someone in Primary 5 using only a canteen stall and pocket money. What stands for the central bank?',
    more: ['Who decides the rate in America?', 'Can interest rates be negative?', 'Why do house prices fall when rates go up?'],
    fine: 'The price-rise bar is a rough picture, not a forecast. The home loan is worked out properly.',
  },
  {
    id: 'network', area: 'society', name: 'Network effects', ask: 'why everyone uses the same app',
    hook: 'The best app doesn’t win. The one your friends are on does.',
    nudge: 'What’s the first telephone in the world worth? And the second?',
    gist: 'Each new person makes the app more useful to everyone already on it. So the biggest gets bigger, and a better rival can lose just because it’s empty.',
    steps: [
      { t: 'The first phone is useless', cam: [0, 34, 10], set: { people: 2, rival: 0, move: 0 }, say: [
        { x: 'One phone: nobody to call. Two phones: **one** possible call.', at: 'Possible chats', to: { people: 2 } },
        { x: 'Add a **person**, and they can talk to everyone already there.', at: 'People', from: { people: 2 }, to: { people: 5 } },
      ] },
      { t: 'It grows faster than you', cam: [6, 36, 10], set: { people: 5, rival: 0, move: 0 }, say: [
        { x: 'Keep going. People go up steadily, but the **pairs** shoot up.', at: 'Possible chats', from: { people: 3 }, to: { people: 20 } },
        { x: 'Each newcomer adds one person, but a possible chat with **everyone** already there.', at: 'Possible chats' },
      ], ex: { q: 'How many pairs are there among 20 people?', a: ['Each of the 20 can talk to 19 others: 20 × 19 = 380.', 'But that counts each pair twice, once from each end.', '380 ÷ 2 = 190.', 'For 10 people: 10 × 9 ÷ 2 = 45.'], so: 'Twice the people, but over four times the pairs. Most pairs never chat, so the real value grows less than this, but still faster than the number of people.' } },
      { t: 'A better app arrives', cam: [0, 36, 11, 0.2, 0, 0], set: { people: 16, rival: 1, move: 0 }, say: [
        { x: 'A rival launches. It’s nicer and has no ads. And it’s **empty**.', at: 'A better new app', from: { people: 16, rival: 0 }, to: { people: 16, rival: 1 } },
        { x: 'A few try it. Nobody’s there, so they **go back**.', at: 'A better new app', from: { people: 16, rival: 1, move: 0 }, to: { people: 16, rival: 1, move: 0.15 } },
      ] },
      { t: 'The tipping point', cam: [0, 38, 11, 0.2, 0, 0], set: { people: 16, rival: 1, move: 0.15 }, say: [
        { x: 'But if enough people go **together**, it flips. Now staying is the lonely choice.', at: 'The app everyone’s on', from: { people: 16, rival: 1, move: 0.3 }, to: { people: 16, rival: 1, move: 0.9 } },
        { x: 'That’s how Facebook beat MySpace: it started with **one university**, where everybody knew each other.', at: 'A better new app', to: { people: 16, rival: 1, move: 0.9 } },
      ] },
      { t: 'So what?', cam: [4, 34, 11], set: { people: 20, rival: 0, move: 0 }, say: [
        { x: 'The same goes for languages, plug sockets, and **keyboards**. Early luck can lock in.', at: 'The app everyone’s on', to: { people: 20 } },
        { x: 'It lets a company get **worse** without losing you. That’s why Europe now makes big chat apps open up to smaller ones.', to: { people: 20 } },
      ] },
    ],
    points: ['Each new user helps all the others', 'Possible pairs grow much faster than people', 'So the biggest tends to get bigger', 'A better rival can fail because it’s empty', 'If enough switch together, it can flip'],
    quiz: { q: 'Which of these has the strongest network effect?', a: ['A calculator app', 'A group chat app', 'A torch app', 'A camera'], right: 1, why: 'A calculator works just as well if you’re the only person using it. A chat app alone is useless.' },
    build: 'You’ll launch your app to nobody. What makes it useful for the very first user? And which small group would you fill up first?',
    more: ['Why do start-ups give things away for free?', 'How did WhatsApp win in Singapore?', 'Can governments break a network effect?'],
    fine: 'Counting pairs is known as Metcalfe’s law. It overstates the value, since you only talk to a few people.',
  },
  {
    id: 'monopoly', area: 'society', name: 'Monopolies', ask: 'why having only one seller costs everyone',
    hook: 'A company with no rivals makes more money by selling less.',
    nudge: 'If you’re the only seller, why not charge a million dollars? So what would you charge?',
    gist: 'A single seller picks the price with the most profit. It’s high enough to lose some customers, who’d gladly have paid more than it costs to make. Rivals push it down.',
    steps: [
      { t: 'The only drink in the desert', cam: [0, 8, 10], set: { price: 0.5, rivals: 0 }, say: [
        { x: 'There are ten **customers**. The thirstiest would pay $10, and the least thirsty $1.', at: 'Customers' },
        { x: 'Each drink **costs** $2 to make. You’re the only seller, so you choose the price.', at: 'Cost' },
      ] },
      { t: 'Greedy, but not stupid', cam: [-4, 8, 9.5], set: { price: 0.9, rivals: 0 }, say: [
        { x: 'At $10, only **one** person buys.', at: 'Price', to: { price: 0.9 } },
        { x: 'At $3, lots buy, but you make just **$1** on each.', at: 'Profit', from: { price: 0.9 }, to: { price: 0.2 } },
        { x: 'In the middle is the **most profit**.', at: 'Profit', from: { price: 0.2 }, to: { price: 0.5 } },
      ], ex: { q: 'Which price makes the most?', a: ['$10: 1 sale × $8 = $8.', '$8: 3 sales × $6 = $18.', '$6: 5 sales × $4 = $20.', '$4: 7 sales × $2 = $14.', '$3: 8 sales × $1 = $8.'], so: '$6, with half the people going without. ($7 also gives $20.) To find it, always test both sides.' } },
      { t: 'Look at the red', cam: [6, 8, 9.5], set: { price: 0.5, rivals: 0 }, say: [
        { x: 'These people would pay **more than it costs** to make one. But not $6.', at: 'Lost sales' },
        { x: 'So they go thirsty, and you earn nothing from them. It’s pure **waste**. That’s the real harm of a monopoly, not just the high price.', at: 'Lost sales' },
      ] },
      { t: 'Rivals arrive', cam: [0, 10, 10.5], set: { price: 0.5, rivals: 0 }, say: [
        { x: 'Someone opens next door at $5.90 and takes **everyone**. So you go to $5.80.', at: 'Rival seller', from: { rivals: 0 }, to: { rivals: 1 } },
        { x: 'With more rivals, it falls to just above **cost**. Nearly everyone gets a drink.', at: 'Price', from: { rivals: 1 }, to: { rivals: 3 } },
        { x: 'The green part is what customers **gain**: what they’d have paid, minus what they did.', at: 'Customer’s gain', to: { rivals: 3 } },
      ] },
      { t: 'So are they always bad?', cam: [0, 10, 10.5], set: { price: 0.5, rivals: 0 }, say: [
        { x: 'Some make sense. Two sets of **water pipes** to every home would be silly. So there’s one, and the price is watched.', at: 'The only seller' },
        { x: 'And **patents** give a monopoly for about 20 years, on purpose. Without one, who’d spend a billion on a new medicine?', at: 'Profit' },
      ] },
    ],
    points: ['A single seller chooses its own price', 'It picks the one with the most profit, not the highest', 'Some people who’d pay more than the cost go without', 'Rivals undercut each other until price is near cost', 'Some monopolies are allowed, but with rules'],
    quiz: { q: 'A bus company is the only one in town. It doubles fares and loses a third of its riders. Good for its profit?', a: ['No, it lost riders', 'Probably yes', 'It makes no difference', 'Only if it buys more buses'], right: 1, why: 'Twice the fare times two thirds of the riders is a third more money, and fewer buses to run. The people left walking are the lost sales.' },
    build: 'You’ll sell your first app. Ask ten people the most they’d pay, make this chart, and find your price. What would you do about the people it leaves out?',
    more: ['Is Google a monopoly?', 'Why is popcorn so expensive at the cinema?', 'What does the competition watchdog in Singapore do?'],
    fine: 'It assumes one price for everyone. Student discounts are a way for a seller to win back some of the red.',
  },
];
