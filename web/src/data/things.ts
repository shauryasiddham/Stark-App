import type { Topic } from './types';

export const THINGS: Topic[] = [
  {
    id: 'zip', area: 'things', name: 'Zip', ask: 'how a zip works',
    hook: 'You’ve used one thousands of times. What does the slider actually do?',
    nudge: 'What holds the two sides together? What does the slider do going up, and going down?',
    gist: 'Each tooth has a bump that fits into a hollow in the tooth above. The slider bends the cloth so they can slot in one at a time, and a wedge inside it splits them again.',
    steps: [
      { t: 'What a tooth looks like', cam: [0, 6, 3.8, 0, -1.2, 0], set: { pull: 0.72, xray: 0, tug: 0 }, say: [
        { x: 'There are two rows of teeth. The **gold** ones are sewn to the left cloth, and the **silver** ones to the right.', at: 'Left teeth', cam: [0, 6, 6.5, 0, -0.6, 0] },
        { x: 'Look at one tooth. It has a round **bump** on top, and a round **hollow** cut into its underside. The bumps are orange here.', at: 'Bumps', cam: [18, 12, 2.6, 0, -1.2, 0] },
        { x: 'The silver row sits **half a step higher** than the gold row. So the teeth alternate: gold, silver, gold, silver.', at: 'Right teeth' },
        { x: 'That puts each bump right under the hollow of the next tooth up, and it fits inside. Gold’s bump goes into silver, and silver’s bump goes into the next gold.', at: 'Bumps', cam: [0, 2, 2.3, 0, -1.2, 0] },
      ], ex: { q: 'Feel it with your hands', a: ['Make two fists and put one on top of the other. Slide the top one sideways: easy.', 'Now push a knuckle of the lower fist up into a gap in the upper one.', 'Try to slide it again. The knuckle blocks it.'], so: 'A bump in a hollow stops sideways movement. A zip does that about 20 times over.' } },
      { t: 'Why you can’t pull it open', cam: [0, 4, 4.2, 0, -1.2, 0], set: { pull: 0.75, xray: 0, tug: 0 }, say: [
        { x: 'Pull the two sides apart. Each bump is pushed against the **wall** of its hollow, and it stops there.', at: 'Bumps', from: { tug: 0 }, to: { tug: 1 } },
        { x: 'To get free, a tooth would have to **tip up** so its bump drops out of the hollow.', at: 'Left teeth', to: { tug: 0 }, cam: [0, 2, 2.4, 0, -1.2, 0] },
        { x: 'But there’s a tooth right above it and another right below. There’s **no room to tip**, so it stays locked.', at: 'Right teeth', to: { tug: 0.6 }, cam: [0, 2, 2.4, 0, -1.2, 0] },
        { x: 'The top tooth is different. Nothing sits above it, so it’s the only one that can move. **A zip only ever opens from the end.**', to: { tug: 0, xray: 1, pull: 0.55 }, cam: [0, 6, 4.2, 0, 0.5, 0] },
      ] },
      { t: 'Going up: the slider closes it', cam: [0, 6, 4.8, 0, 0.1, 0], set: { pull: 0.5, xray: 1, tug: 0 }, say: [
        { x: 'The slider is a **Y-shaped tunnel**. There are two lanes at the top and only one at the bottom. Nothing inside it moves.', at: 'Slider' },
        { x: 'Its two lanes hold the cloth in a **curve**. On a curve, teeth fan out like fingers, so there’s space between them.', at: 'Cloth tape', cam: [0, 8, 4, 0, 0.6, 0] },
        { x: 'Slide it up, and the walls push the two curves together. Each tooth swings in **at an angle**, one at a time, and drops over the bump below it.', from: { pull: 0.3 }, to: { pull: 0.62 }, cam: [0, 4, 5.4, 0, 0, 0] },
        { x: 'Once the cloth is straight again, the gaps have closed and that tooth is trapped like the rest.', at: 'Left teeth', to: { pull: 0.7 }, cam: [0, 4, 4, 0, -0.4, 0] },
      ] },
      { t: 'Going down: the wedge opens it', cam: [-8, 14, 4.2, 0, 0.3, 0], set: { pull: 0.6, xray: 1, tug: 0 }, say: [
        { x: 'Between the two lanes there’s a small post with a **point** facing down. This is the wedge.', at: 'The wedge', cam: [-14, 14, 3, 0, 0.9, 0] },
        { x: 'Pull the slider down. The point goes between the **top two** teeth, the only pair with room to tip.', at: 'The wedge', from: { pull: 0.7 }, to: { pull: 0.5 } },
        { x: 'The wedge gets wider, so it pushes them sideways. They tip, unhook, and the next pair becomes the top one.', from: { pull: 0.5 }, to: { pull: 0.25 }, cam: [0, 6, 5.6, 0, -0.2, 0] },
        { x: 'That’s why it feels so easy. You never fight the whole zip. You undo **one pair at a time**.', from: { pull: 0.9 }, to: { pull: 0.1 }, cam: [0, 6, 9.5] },
      ] },
    ],
    points: ['Teeth have a bump and a hollow that fit into each other', 'The two rows are offset, so each tooth sits between two others', 'Teeth can only join or separate at an angle, one at a time', 'The slider is a Y-shaped channel that bends the rows together', 'A wedge inside the slider pushes the rows apart when you unzip'],
    quiz: { q: 'A zip closes, but splits open behind the slider. What’s the most likely cause?', a: ['The teeth have worn smooth', 'The slider has been stretched slightly open', 'The cloth has shrunk', 'The pull tab is loose'], right: 1, why: 'A worn slider has a wider channel, so it no longer presses the teeth fully together. Squeezing it gently with pliers often fixes it.' },
    build: 'Zips jam when cloth gets caught, and one broken tooth ruins the whole thing. How would you design one that keeps working?',
    more: ['Why do zips get stuck on fabric?', 'How are waterproof zips different?', 'How do you fix a zip that splits open?'],
  },
  {
    id: 'lock', area: 'things', name: 'Door lock', ask: 'how a key opens a lock',
    hook: 'A key is just a bumpy piece of metal. How does the lock know it’s yours?',
    nudge: 'What stops the lock turning without a key? What do the bumps on the key do?',
    gist: 'Split pins block the lock from turning. The right key lifts every split to the same height, and then nothing is in the way.',
    steps: [
      { t: 'Five pins are in the way', cam: [12, 10, 13, 1.5, 0.3, 0], set: { key: 0, turn: 0, wrong: 0 }, say: [
        { x: 'The round part in the middle is the **plug**. It’s the part that turns, and turning it opens the door.', at: 'Plug' },
        { x: 'The **body** around it is fixed to the door and never moves.', at: 'Lock body' },
        { x: 'Five small pins stick down from the body into the plug, pushed by **springs**. They’re like bolts through both layers, so the plug can’t turn.', at: 'Spring', cam: [10, 6, 7, -0.2, 0.7, 0] },
      ] },
      { t: 'Every pin is cut in two', cam: [14, 6, 6.5, -0.2, 0.5, 0], set: { key: 0, turn: 0, wrong: 0 }, say: [
        { x: 'The top piece of each stack is the **driver pin**. All the drivers work the same way.', at: 'Driver pin' },
        { x: 'The bottom piece is the **key pin**, and each one is a **different length**.', at: 'Key pin' },
        { x: 'So the cut between the two pieces sits at a different height in each stack. That pattern of heights is the lock’s secret.', at: 'Shear line' },
      ], ex: { q: 'How many different keys can there be?', a: ['Say each of the 5 pins can have one of 6 lengths.', 'The first pin has 6 choices. For each of those, the second has 6, and so on.', '6 × 6 × 6 × 6 × 6 = 7,776'], so: 'About 7,800 different keys. That’s a lot, but not enough for every door in Singapore, so strangers’ keys do sometimes match.' } },
      { t: 'The key lifts each pin the right amount', cam: [0, 4, 6.5, 0, 0.4, 0], set: { key: 0, turn: 0, wrong: 0 }, say: [
        { x: 'Push the key in. The pins ride up and down over its bumps, like a car on a bumpy road.', at: 'The right key', from: { key: 0 }, to: { key: 1 } },
        { x: 'The bumps match the pins. A **long** key pin sits in a deep cut, and a **short** one sits on a high bump.', at: 'Key pin', to: { key: 1 } },
        { x: 'Now all five cuts are level with the edge of the plug. That edge is called the **shear line**.', at: 'Shear line', to: { key: 1 }, cam: [0, 2, 4.8, 0, 0.5, 0] },
      ] },
      { t: 'Now nothing is in the way', cam: [38, 14, 8.5], set: { key: 1, turn: 0, wrong: 0 }, say: [
        { x: 'The drivers are fully inside the body. The key pins are fully inside the plug. **No pin crosses the line.**', at: 'Driver pin' },
        { x: 'So the plug turns, and it carries the key pins around with it.', at: 'Plug', from: { turn: 0 }, to: { turn: 1 } },
      ] },
      { t: 'A wrong key fits but fails', cam: [0, 4, 6.5, 0, 0.4, 0], set: { key: 0, turn: 0, wrong: 1 }, say: [
        { x: 'A wrong key can still slide in, if the keyhole has the same shape.', at: 'A wrong key', from: { key: 0 }, to: { key: 1 } },
        { x: 'But it lifts some pins **too high** and leaves others **too low**. Look for pins that cross the orange line.', at: 'Shear line', to: { key: 1 }, cam: [0, 2, 4.8, 0, 0.5, 0] },
        { x: 'Try to turn it. **Just one** pin across the line is enough to jam it.', from: { key: 1, turn: 0 }, to: { turn: 0.6 } },
      ] },
    ],
    points: ['Spring-loaded pins stop the plug from turning', 'Each pin stack is split into two pieces', 'The splits are at different heights in each stack', 'The key’s bumps lift every split to the same line (the shear line)', 'If even one pin is across that line, it won’t turn'],
    quiz: { q: 'Lock picking works without the right key. What flaw does it use?', a: ['The springs get tired', 'The pins melt with friction', 'Pins are never perfectly lined up, so they can be set one at a time', 'The plug can be pulled out'], right: 2, why: 'Tiny manufacturing differences mean one pin always binds first. Lift it until it sets, then the next one binds. A perfect lock would bind all its pins at once.' },
    build: 'Keys get lost and can be copied from a photo. What would a better everyday lock look like, without needing a battery?',
    more: ['How many different keys can a 5-pin lock have?', 'How do fingerprint locks decide it’s you?', 'What makes a high-security lock harder to pick?'],
    fine: 'The pins here are bigger and looser than real ones, so you can see them. Real gaps are a few hundredths of a millimetre.',
  },
  {
    id: 'toilet', area: 'things', name: 'Flush toilet', ask: 'how a toilet flushes',
    hook: 'There’s no pump and no electricity. So what pulls everything away?',
    nudge: 'Why does pouring in a lot of water make the bowl empty? Why does it stop?',
    gist: 'A fast rush of water fills a bent pipe behind the bowl. The water falling down the far side then drags the rest out after it.',
    steps: [
      { t: 'Nothing is holding the water', cam: [0, 8, 10.5], set: { f: 0 }, say: [
        { x: 'There’s no plug or valve at the bottom of the bowl. So why doesn’t the water drain away?', at: 'Bowl water' },
        { x: 'Because the pipe behind it goes **up** before it goes down. The water would have to climb over that hump.', at: 'The bend (trapway)', cam: [0, 2, 7, 0.6, -0.8, 0] },
        { x: 'The water always left in the bend also **blocks the smell** from the sewer.', at: 'The bend (trapway)' },
      ] },
      { t: 'Dump it in fast', cam: [10, 14, 9.5, 0.5, 0.5, 0], set: { f: 0 }, say: [
        { x: 'The handle lifts a rubber **flap** at the bottom of the tank.', at: 'Flapper', from: { f: 0 }, to: { f: 0.06 } },
        { x: 'Several litres drop into the bowl in a few seconds.', at: 'Tank water', from: { f: 0.04 }, to: { f: 0.2 } },
        { x: '**Speed** is what matters. A slow trickle would just spill over the hump as fast as it arrived.', at: 'Bowl water', to: { f: 0.22 } },
      ], ex: { q: 'A cup against a bucket', a: ['Pour a cup in slowly. The level rises a tiny bit, and that much spills over the hump. Nothing else happens.', 'Tip a 5-litre bucket in over 2 seconds. That’s 2.5 litres a second, more than can spill over.', 'So the water rises and the whole pipe fills.'], so: 'Same water, same bowl. Only the fast one flushes.' } },
      { t: 'The pipe fills completely', cam: [-8, 2, 7.5, 0.6, -0.8, 0], set: { f: 0.3 }, say: [
        { x: 'The rush fills the bend from side to side and pushes **all the air out**.', at: 'Flowing water', from: { f: 0.2 }, to: { f: 0.36 } },
        { x: 'On the far side, water is now falling. It’s heavy, and it’s joined to the water behind it.', at: 'Flowing water', to: { f: 0.42 } },
        { x: 'So it **drags** the rest up over the hump. It’s like a chain sliding off a table: once enough hangs over the edge, the rest follows.', at: 'The bend (trapway)', from: { f: 0.36 }, to: { f: 0.5 } },
      ] },
      { t: 'The gulp', cam: [0, 4, 8, 0.4, -0.6, 0], set: { f: 0.45 }, say: [
        { x: 'This is called a **siphon**. It keeps pulling until the bowl is nearly empty.', at: 'Bowl water', from: { f: 0.42 }, to: { f: 0.57 } },
        { x: 'Then air slips into the pipe. The chain of water breaks, and the pulling stops. That’s the **gurgle** you hear.', at: 'The bend (trapway)', from: { f: 0.55 }, to: { f: 0.64 } },
      ] },
      { t: 'Reset', cam: [14, 14, 10, 0.5, 0.2, 0], set: { f: 0.66 }, say: [
        { x: 'The flap drops, so the tank can fill up again.', at: 'Flapper', from: { f: 0.62 }, to: { f: 0.75 } },
        { x: 'A **float** rises with the water. When it’s high enough, it shuts the tap.', at: 'Float', from: { f: 0.7 }, to: { f: 1 } },
        { x: 'A little water also runs into the bowl, so the bend is full and the smell is blocked again.', at: 'Bowl water', to: { f: 1 } },
      ] },
    ],
    points: ['The pipe behind the bowl goes up over a hump, then down', 'A lot of water is released quickly', 'The bend fills completely, with no air', 'Falling water on the far side pulls the rest over (a siphon)', 'Air getting in breaks the siphon and stops the flush'],
    quiz: { q: 'You pour a bucket of water into a toilet with an empty tank. What happens?', a: ['Nothing, it needs the tank', 'It overflows', 'It flushes normally if you pour fast', 'It only flushes if you press the handle'], right: 2, why: 'The tank is just a handy bucket. Any fast rush of water fills the bend and starts the siphon.' },
    build: 'A flush uses litres of drinking-quality water. How could a flat in Singapore do the same job with much less, or with water it already used?',
    more: ['How does a plane toilet work?', 'Why do some toilets have two buttons?', 'What does NEWater have to do with my toilet?'],
    fine: 'This is a siphon toilet. Many toilets, including lots in Singapore, are “wash-down” types. They have a wider pipe and rely more on the push of the water than on suction.',
  },
  {
    id: 'fridge', area: 'things', name: 'Fridge', ask: 'how a fridge makes things cold',
    hook: 'Your fridge doesn’t make cold. So what is it really doing?',
    nudge: 'Where does the heat from your food go? What’s the humming thing for?',
    gist: 'A fridge doesn’t make cold. A liquid boils inside it and soaks up heat, and then the compressor pumps that heat out at the back.',
    steps: [
      { t: 'Cold isn’t a thing', cam: [-28, 12, 11.5], set: { power: 0.6, door: 0 }, say: [
        { x: 'You can’t add cold to something. You can only **take heat away** from it.', at: 'Your food' },
        { x: 'So a fridge is a heat mover. It picks up heat inside and drops it in your kitchen.', at: 'Heat' },
        { x: 'It does this with one sealed loop of pipe. The same fluid goes round and round and never gets used up.', at: 'One sealed loop' },
      ] },
      { t: 'Boiling takes heat', cam: [-20, 24, 7.5, -0.3, 1.2, 0], set: { power: 0.6, door: 0 }, say: [
        { x: 'The fluid in this pipe boils at around **−20 °C**. Next to it, even cold food counts as hot.', at: 'Evaporator (cold side)' },
        { x: 'Boiling needs energy, and it takes that energy as **heat** from the air and your food.', at: 'Heat' },
        { x: 'You’ve felt this. When sweat turns into vapour, it takes heat from your skin, and you cool down.' },
      ], ex: { q: 'Cooling a 1-litre bottle from 30 °C to 4 °C', a: ['Water holds about 4.2 kJ for each litre and each degree.', 'It has to drop 26 degrees: 4.2 × 26 ≈ 109 kJ of heat to move.', 'A fridge moves roughly 2.5 units of heat for each unit of electricity: 109 ÷ 2.5 ≈ 44 kJ.', 'Your kitchen gets both: 109 + 44 = 153 kJ.'], so: 'The bottle gets colder, and your kitchen gets more heat than the bottle lost.' } },
      { t: 'Squeeze it to make it hot', cam: [-40, -4, 7, 0.1, -1.4, -0.4], set: { power: 0.5, door: 0 }, say: [
        { x: 'The gas now holds your food’s heat, but it’s still cold. And heat won’t flow from something cold into a warm kitchen.', at: 'One sealed loop' },
        { x: 'So the **compressor** squashes it. Squashed gas gets hotter, which is why a bike pump warms up. This is the humming you hear.', at: 'Compressor', from: { power: 0.2 }, to: { power: 1 } },
        { x: 'Now it’s **hotter than the kitchen**, so the heat can leave.', at: 'Compressor', to: { power: 0.8 } },
      ] },
      { t: 'Dump the heat out of the back', cam: [155, 10, 10.5], set: { power: 0.7, door: 0 }, say: [
        { x: 'The hot gas runs through long pipes at the back or in the sides.', at: 'Condenser (hot side)' },
        { x: 'It warms the room, cools down, and turns **back into liquid**. That’s why the outside of a fridge feels warm.', at: 'Heat' },
      ] },
      { t: 'Spray it cold, and repeat', cam: [-28, 14, 11], set: { power: 0.7, door: 0 }, say: [
        { x: 'The liquid squirts through a **tiny hole** into a part with low pressure. Some of it boils straight away, and that makes it very cold.', at: 'Expansion valve', cam: [-20, 10, 7] },
        { x: 'It flows back into the cold pipe, and the loop starts again.', at: 'Evaporator (cold side)' },
        { x: 'Now open the door and watch. Warm air pours in, so it has to work harder to move the same heat again and again.', from: { door: 0 }, to: { door: 1, power: 1 } },
      ] },
    ],
    points: ['It moves heat out instead of making cold', 'A liquid boils inside the fridge, which absorbs heat', 'A compressor squeezes the gas, which makes it hot', 'The hot gas releases its heat outside, at the back', 'Expanding through a small hole makes it cold again'],
    quiz: { q: 'You leave the fridge door open in a sealed room on a hot day. After a few hours, the room is…', a: ['Cooler', 'Warmer', 'The same', 'Cooler at first, then the same forever'], right: 1, why: 'It takes heat from the room and puts it back in the same room, plus extra heat from the motor’s electricity. Overall, it warms up.' },
    build: 'Your fridge throws heat into your kitchen while a water heater burns power nearby. What could you do with that free heat?',
    more: ['How is an air conditioner different from a fridge?', 'Why are old fridge gases bad for the climate?', 'How can heat flow from cold to hot?'],
    fine: 'Temperatures are typical values. They vary between fridges.',
  },
  {
    id: 'touch', area: 'things', name: 'Touchscreen', ask: 'how a touchscreen feels your finger',
    hook: 'It works with a finger but not a fingernail. Why?',
    nudge: 'Is it pressure, heat, or something else? How does it know where you touched?',
    gist: 'A grid of see-through wires holds a tiny bit of electric charge. Your finger takes some away, and the phone works out where.',
    steps: [
      { t: 'It doesn’t feel pressure', cam: [28, 26, 9.5], set: { x: 0.35, y: 0.4, gap: 0.2, glove: 0 }, say: [
        { x: 'The **glass** on top doesn’t bend or press anything. It’s just protection.', at: 'Cover glass', from: { gap: 0.1 }, to: { gap: 0.9 } },
        { x: 'Under it is a set of see-through wires running one way.', at: 'Drive lines', to: { gap: 0.9 } },
        { x: 'Below those, a second set runs **across** them. The two sets never touch. Together they make a grid.', at: 'Sense lines', to: { gap: 0.9 } },
      ] },
      { t: 'Charge at every crossing', cam: [20, 14, 8], set: { x: 0.5, y: 0.5, gap: 0.8, glove: 0 }, say: [
        { x: 'The phone sends quick pulses down the first set of wires.', at: 'Drive lines' },
        { x: 'Wherever two wires cross, a little **electric charge** is held in the gap between them. The posts show how much.', at: 'Charge at each crossing' },
        { x: 'The phone measures every crossing, often more than 100 times a second.', at: 'Sense lines' },
      ] },
      { t: 'Your finger steals some', cam: [34, 16, 7, 0.3, 0, 0.3], set: { x: 0.2, y: 0.6, gap: 0.7, glove: 0 }, say: [
        { x: 'Your body is mostly salty water, so it **conducts** electricity.', at: 'Your finger', cam: [30, 12, 11, 0, 0.9, 0] },
        { x: 'When your finger is near a crossing, it **takes some of the charge** for itself. Watch the posts under it shrink.', at: 'Charge at each crossing', from: { x: 0.1 }, to: { x: 0.8 } },
      ] },
      { t: 'Finding the exact spot', cam: [5, 62, 9], set: { x: 0.44, y: 0.33, gap: 0.5, glove: 0 }, say: [
        { x: 'The wires are about **4 mm** apart. That’s far too wide to tell two letters on a keyboard apart.', at: 'Sense lines' },
        { x: 'But a finger affects several crossings at once, some more than others.', at: 'Charge at each crossing' },
        { x: 'So the phone **compares how much each one lost** and works out where the middle must be.', from: { x: 0.3, y: 0.3 }, to: { x: 0.62, y: 0.55 } },
      ], ex: { q: 'Find the finger from three crossings', a: ['The crossings are at 0 mm, 4 mm and 8 mm. They lost 10, 30 and 20 units of charge.', 'Multiply each place by its loss: 0×10 + 4×30 + 8×20 = 280.', 'Divide by the total loss: 280 ÷ 60 ≈ 4.7.'], so: 'The finger is at 4.7 mm, between two wires. It’s pulled past 4 because the crossing at 8 lost more than the one at 0.' } },
      { t: 'Why gloves fail', cam: [28, 14, 11, 0, 0.9, 0], set: { x: 0.5, y: 0.5, gap: 0.6, glove: 0 }, say: [
        { x: 'Put on a thick glove. The fabric doesn’t conduct, and it keeps your finger **too far away** to take enough charge.', at: 'Your finger', from: { glove: 0 }, to: { glove: 1 } },
        { x: 'A fingernail fails too, because it barely conducts. “Touchscreen gloves” work because their fingertips have **conductive thread** in them.', to: { glove: 1 } },
      ] },
    ],
    points: ['It senses electricity, not pressure', 'There’s a grid of transparent wires under the glass', 'Each crossing holds a small electric charge', 'Your finger conducts and takes some of that charge', 'It compares many crossings to work out the exact position'],
    quiz: { q: 'Which of these would a phone screen respond to?', a: ['A plastic pen', 'A fresh sausage', 'A dry wooden stick', 'A rubber (eraser)'], right: 1, why: 'Sausages are salty and wet, so they conduct like a finger. People in South Korea really did use snack sausages on their phones in winter.' },
    build: 'Rain makes touchscreens go mad, because water conducts too. How could a phone tell a raindrop from a finger?',
    more: ['How does a stylus work on a phone?', 'How does the phone ignore my palm?', 'What’s under-screen fingerprint reading?'],
  },
  {
    id: 'gps', area: 'things', name: 'GPS', ask: 'how your phone knows where it is',
    hook: 'The satellites have no idea you exist. So how do they find you?',
    nudge: 'What do the satellites send? Why does it take more than one?',
    gist: 'Satellites broadcast the time. How late each signal arrives tells your phone how far away that satellite is, and only one place fits all the distances.',
    steps: [
      { t: 'They only shout the time', cam: [15, 12, 13], set: { n: 1, err: 0 }, say: [
        { x: 'A GPS satellite keeps sending the same kind of message: “**I’m here, and it’s exactly this time.**”', at: 'Satellite 1' },
        { x: 'Your phone only **listens**. It sends nothing back, so the satellite never knows you exist.', at: 'You' },
        { x: 'The message arrives slightly late, because it had to travel. Late × the speed of light = **how far away it is**.' },
      ], ex: { q: 'How far is a satellite?', a: ['The message says it was sent at exactly 12:00:00.', 'Your phone hears it 0.07 seconds later.', 'Light travels 300,000 km each second: 300,000 × 0.07 = 21,000 km.'], so: 'That satellite is about 21,000 km away. That’s real: they orbit roughly 20,000 km up.' } },
      { t: 'One distance gives a sphere', cam: [40, 15, 14], set: { n: 1, err: 0 }, say: [
        { x: 'Knowing one distance isn’t enough. You could be **anywhere** on a giant bubble that far from the satellite.', at: 'Satellite 1', to: { n: 1 } },
        { x: 'Add a second satellite. You’re on both bubbles, so you must be on the **circle** where they cross.', at: 'Satellite 2', from: { n: 1 }, to: { n: 2 } },
      ] },
      { t: 'Three gives a point', cam: [0, 8, 13], set: { n: 2, err: 0 }, say: [
        { x: 'A third bubble cuts that circle at just **two** points.', at: 'Satellite 3', from: { n: 2 }, to: { n: 3 } },
        { x: 'One of them is usually far out in space or deep underground. So the other one is **you**.', at: 'You', to: { n: 3 } },
      ] },
      { t: 'But your phone’s clock is bad', cam: [10, 10, 9, 0.3, 0.3, 0.6], set: { n: 3, err: 0 }, say: [
        { x: 'Satellites carry **atomic clocks**. Your phone has a cheap one.', at: 'You' },
        { x: 'Light covers 300 metres in a **millionth of a second**. So even a tiny clock error gives badly wrong distances.' },
        { x: 'Watch what happens when the clock drifts. The bubbles grow, and they no longer meet in the right place.', at: 'Where the phone thinks you are', from: { err: 0 }, to: { err: 0.8 } },
      ] },
      { t: 'The fourth fixes the clock', cam: [15, 14, 13.5], set: { n: 3, err: 0.7 }, say: [
        { x: 'The clock error is the **same** for every satellite. So all the bubbles are too big by the same amount.' },
        { x: 'Add a fourth one. Only **one** clock correction makes all four meet at a single point.', at: 'Satellite 4', from: { n: 3 }, to: { n: 4 } },
        { x: 'The phone finds that correction. Now it knows where you are **and** the exact time.', at: 'You', to: { n: 4 } },
      ] },
    ],
    points: ['Satellites broadcast their position and the exact time', 'The phone only listens; it doesn’t send anything to them', 'The signal’s delay gives the distance', 'Several distances cross at only one point', 'A fourth satellite corrects the phone’s own clock'],
    quiz: { q: 'In flight mode, with no internet, can your phone still work out where it is?', a: ['No, GPS needs mobile data', 'No, satellites can’t see it', 'Yes, but only in cities', 'Yes, if it has a view of the sky'], right: 3, why: 'GPS is receive-only, so it costs no data. What’s missing offline is the map picture, and the quick start that internet help gives.' },
    build: 'GPS fails indoors and in MRT tunnels. What else could a phone use to know where it is underground?',
    more: ['Why does GPS need Einstein’s relativity?', 'How does Google Maps know about traffic?', 'What happens if someone jams GPS?'],
    fine: 'Distances aren’t to scale, but the error is real: a clock that’s 1 millisecond out puts you about 300 km away.',
  },
  {
    id: 'anc', area: 'things', name: 'Noise-cancelling headphones', ask: 'how headphones cancel noise',
    hook: 'Your headphones fight noise by making more noise.',
    nudge: 'What does the microphone do? What does the speaker play?',
    gist: 'Headphones listen to the noise, then play its exact opposite. Push plus pull leaves the air at your ear almost still.',
    steps: [
      { t: 'Sound is a push and a pull', cam: [14, 8, 13.2], set: { on: 0, pitch: 0.15, late: 0.06 }, say: [
        { x: 'Noise is air being **squeezed** and then **stretched**, over and over. High dots are squeezed air, and low dots are stretched air.', at: 'Outside noise' },
        { x: 'Low sounds wiggle slowly. High sounds wiggle fast.', from: { pitch: 0.1 }, to: { pitch: 0.7 } },
        { x: 'Your eardrum gets pushed and pulled by this. That’s what hearing is.', at: 'What reaches your ear', to: { pitch: 0.15 } },
      ] },
      { t: 'Hear it early, play its opposite', cam: [-14, 8, 10.5, 0, 0.6, 0], set: { on: 0, pitch: 0.15, late: 0.06 }, say: [
        { x: 'A **microphone** on the outside hears the noise just before you do.', at: 'Microphone' },
        { x: 'A chip flips it upside down. The speaker plays a **pull** wherever the noise is a push.', at: 'Anti-noise', from: { on: 0 }, to: { on: 1 } },
      ] },
      { t: 'Opposites add up to almost nothing', cam: [14, 4, 9.4, 0.4, -0.9, 0], set: { on: 0, pitch: 0.15, late: 0.03 }, say: [
        { x: 'At your ear, both waves arrive together. One squeezes the air while the other stretches it.', at: 'Outside noise', cam: [14, 8, 13.2], to: { on: 1 } },
        { x: 'The result is air that barely moves. **Nothing moving means nothing to hear.**', at: 'What reaches your ear', from: { on: 0 }, to: { on: 1 } },
      ] },
      { t: 'Why voices still get through', cam: [14, 8, 13.2], set: { on: 1, pitch: 0.15, late: 0.06 }, say: [
        { x: 'The chip takes a tiny moment to work, so the opposite wave is always slightly **late**.', at: 'Anti-noise', from: { late: 0 }, to: { late: 0.5 } },
        { x: 'For a slow rumble, slightly late is fine. The two waves still nearly line up.', at: 'What reaches your ear', from: { pitch: 0.1 }, to: { pitch: 0.1, late: 0.3 } },
        { x: 'A high sound changes so fast that the same delay can be **half a wave**. Then push meets push, and it gets **louder**.', at: 'What reaches your ear', from: { pitch: 0.2, late: 0.5 }, to: { pitch: 0.82, late: 0.55 } },
        { x: 'So headphones only cancel the low sounds. The **padding** blocks the high ones.', at: 'Ear cup' },
      ], ex: { q: 'Is a delay of 0.1 milliseconds a problem?', a: ['Plane rumble, 100 waves a second: each wave lasts 10 ms. 0.1 ÷ 10 = 1% of a wave late.', 'A hiss at 5,000 waves a second: each wave lasts 0.2 ms. 0.1 ÷ 0.2 = 50% of a wave late.'], so: 'The same delay is nothing for the rumble, and exactly the wrong half-wave for the hiss.' } },
    ],
    points: ['Sound is air pressure going up and down', 'A microphone picks up the outside noise', 'The speaker plays the exact opposite wave', 'The two waves cancel out at your ear', 'It works best on low, steady sounds because timing matters'],
    quiz: { q: 'Which would noise cancelling remove best?', a: ['A baby crying', 'A plate smashing', 'The hum of a plane', 'Someone calling your name'], right: 2, why: 'It’s low and steady, so it’s slow and predictable. A smash is sudden and a cry is high, so the opposite wave can’t be made accurately in time.' },
    build: 'If you can cancel noise at one ear, could you cancel it for a whole bedroom next to a main road? What makes that so much harder?',
    more: ['Why can noise cancelling feel like pressure in my ears?', 'What is transparency mode?', 'Does noise cancelling protect my hearing?'],
  },
  {
    id: 'dslr', area: 'things', name: 'DSLR camera', ask: 'what happens when you press the shutter button',
    hook: 'You’ve heard your Nikon go clack. What actually moved?',
    nudge: 'How does light reach your eye? What has to move before the sensor can see?',
    gist: 'A mirror sends the view up to your eye. Press the button and it flips away, and two curtains let light onto the sensor for a set time.',
    steps: [
      { t: 'You’re looking through the lens', cam: [0, 8, 10], set: { shot: 0, ap: 0.75 }, say: [
        { x: 'Light comes in through the **lens**.', at: 'Lens' },
        { x: 'It hits a **mirror** tilted at 45° and bounces upwards.', at: 'Mirror' },
        { x: 'It forms a picture on a frosted **screen**, and more mirrors in the hump send that to your eye, the right way up.', at: 'Pentamirror' },
        { x: 'The **sensor** is behind all this, in the dark. It hasn’t seen anything yet.', at: 'Sensor' },
      ] },
      { t: 'The mirror gets out of the way', cam: [-12, 6, 7.5, 0.5, 0.2, 0], set: { shot: 0, ap: 0.75 }, say: [
        { x: 'Press the button. The mirror **slaps upwards** to clear the path. That’s the clack you hear.', at: 'Mirror', from: { shot: 0 }, to: { shot: 0.28 } },
        { x: 'No light reaches your eye now. So the viewfinder goes black at the **exact moment** of the photo.', at: 'Focusing screen', to: { shot: 0.28 } },
      ] },
      { t: 'Two curtains, not one door', cam: [20, 6, 7, 0.9, -0.1, 0], set: { shot: 0.28, ap: 0.75 }, say: [
        { x: 'The **first curtain** drops and uncovers the sensor. The photo has started.', at: 'First curtain', from: { shot: 0.28 }, to: { shot: 0.45 } },
        { x: 'The **second curtain** follows it and covers the sensor. The photo is over.', at: 'Second curtain', from: { shot: 0.45 }, to: { shot: 0.66 } },
        { x: 'The **time between them** is your shutter speed. At very fast speeds the second one sets off before the first has finished, so only a moving slit is open.', from: { shot: 0.3 }, to: { shot: 0.66 } },
      ] },
      { t: 'The hole that controls light and focus', cam: [-62, 8, 7, -1.5, 0, 0], set: { shot: 0.45, ap: 0.75 }, say: [
        { x: 'Blades in the lens make a hole called the **aperture**. A bigger hole lets in more light.', at: 'Aperture blades', from: { ap: 0.1 }, to: { ap: 1 } },
        { x: 'The f-number is upside down: **f/1.8 is a big hole**, and f/16 is a tiny one.', at: 'Aperture blades', from: { ap: 1 }, to: { ap: 0 } },
        { x: 'A narrow beam spreads out less when it’s out of focus. So a **small hole keeps more of the scene sharp**, and a big one blurs the background.', at: 'Light', to: { ap: 0.15 } },
      ], ex: { q: 'You’re at f/8 and 1/60 s, and your subject is blurry from moving', a: ['Open up to f/4. Half the number means twice the width, so 2 × 2 = 4 times the area and 4 times the light.', 'To keep the same brightness, use a quarter of the time: 1/60 ÷ 4 = 1/240.'], so: 'Set f/4 and 1/250 s. The brightness is the same and movement is frozen, but less of the scene is in focus.' } },
      { t: 'And back again', cam: [0, 10, 10], set: { shot: 0.66, ap: 0.75 }, say: [
        { x: 'The mirror drops, the curtains reset, and you can see again.', at: 'Mirror', from: { shot: 0.66 }, to: { shot: 1 } },
        { x: 'A **mirrorless** camera, like the A6700, has no mirror. Its sensor is always on, and it feeds a little screen in the eyepiece.', at: 'Sensor', to: { shot: 1 } },
      ] },
    ],
    points: ['A mirror sends light up to the viewfinder', 'The mirror flips up when you take the photo', 'One curtain opens and a second one closes', 'The time between the curtains is the shutter speed', 'The aperture changes how wide the beam is, which changes what’s in focus'],
    quiz: { q: 'You photograph a spinning fan very fast, and the blades look bent. Why?', a: ['The lens bends the edges', 'The slit crosses the sensor while the blades keep moving', 'The mirror was still moving', 'The sensor got too hot'], right: 1, why: 'Different parts of the sensor are exposed at slightly different times. By the time the slit reaches the far side, the blade has moved.' },
    build: 'You want an A6700 for what it does better than your D5200. Which limits of the mirror design could you work around with technique instead of money?',
    more: ['Why does a small aperture put more in focus?', 'What does ISO really change?', 'DSLR or mirrorless: what actually matters for photos?'],
    fine: 'Simplified: there’s also a smaller second mirror that sends light down to the autofocus sensor.',
  },
  {
    id: 'battery', area: 'things', name: 'Lithium battery', ask: 'how a rechargeable battery stores energy',
    hook: 'A full battery has nothing extra in it. So what does “full” mean?',
    nudge: 'What moves when it charges? What goes through your phone?',
    gist: 'Charging pushes lithium to the side where it doesn’t want to be. When it goes back, its electrons have to travel through your phone.',
    steps: [
      { t: 'Full and empty hold the same stuff', cam: [18, 16, 10.5], set: { q: 1, age: 0 }, say: [
        { x: 'Nothing gets poured into a battery. A full one and an empty one hold the **same** lithium.', at: 'Lithium ions' },
        { x: 'Full means the lithium is parked in the **graphite**, on the left.', at: 'Graphite side', to: { q: 1 } },
        { x: 'Empty means it has moved over to the **metal oxide**, on the right.', at: 'Metal oxide side', from: { q: 1 }, to: { q: 0 } },
      ] },
      { t: 'They want to go home', cam: [-12, 10, 9.5], set: { q: 0.9, age: 0 }, say: [
        { x: 'Lithium is more stable on the right. Keeping it on the left is like holding a ball at the **top of a hill**.', at: 'Lithium ions' },
        { x: 'That pull to go back **is** the stored energy. Nothing else is stored.', from: { q: 0.9 }, to: { q: 0.3 } },
      ] },
      { t: 'Two different roads', cam: [10, 22, 9, 0, 0.8, 0], set: { q: 0.8, age: 0 }, say: [
        { x: 'Each lithium atom splits into an **ion** and an **electron**. They have to take different roads.', at: 'Lithium ions' },
        { x: 'Ions swim through the **liquid** in the middle. Electrons can’t get through it.', at: 'Electrolyte', from: { q: 0.8 }, to: { q: 0.5 } },
        { x: 'So electrons must go the long way, through the **outside wire**. On the way, they run your phone.', at: 'Electrons', from: { q: 0.6 }, to: { q: 0.1 } },
        { x: 'If the wire is cut, the electrons stop. Then the ions stop too, and that’s why an unused battery keeps its charge.', at: 'Outside wire' },
      ] },
      { t: 'Charging pushes them uphill', cam: [-32, 14, 8.5, -1, 0, 0], set: { q: 0.2, age: 0 }, say: [
        { x: 'The charger forces everything **backwards**, and the ions squeeze in between sheets of carbon.', at: 'Graphite side', from: { q: 0.1 }, to: { q: 0.95 } },
        { x: 'When the sheets are nearly full, it’s hard to find a space. Push too fast and lithium builds up as **metal on the surface**, which is dangerous.', at: 'Graphite side', to: { q: 0.95 } },
        { x: 'That’s why charging **slows down near full**.', from: { q: 0.8 }, to: { q: 1 } },
      ], ex: { q: 'How often can a 26,000 mAh power bank fill a 5,800 mAh phone?', a: ['26,000 ÷ 5,800 ≈ 4.5. But that’s too good to be true.', 'Energy is what counts. Power bank: 26 Ah × 3.7 V ≈ 96 Wh. Phone: 5.8 Ah × 3.8 V ≈ 22 Wh.', 'About 15% is lost as heat when changing voltage: 96 × 0.85 ≈ 82 Wh.', '82 ÷ 22 ≈ 3.7'], so: 'Roughly 3 to 4 full charges, not 4.5. The number on the box isn’t a lie, but it leaves that out.' } },
      { t: 'Why it gets worse', cam: [18, 16, 10.5], set: { q: 0.5, age: 0 }, say: [
        { x: 'Each cycle, a few ions get **stuck for good**. They’re the grey ones.', at: 'Lithium ions', from: { age: 0 }, to: { age: 4.5 } },
        { x: 'Fewer moving ions means less energy. The battery still says 100%, but 100% is now **smaller**.', to: { age: 4.5 } },
        { x: '**Heat** and sitting at **100%** make this happen faster.', to: { q: 1, age: 4.5 } },
      ] },
    ],
    points: ['Lithium ions move from one side to the other', 'Charging pushes them to the side where they don’t “want” to be', 'Ions go through the liquid inside; electrons can’t', 'Electrons go through the outside wire and power the device', 'Over time some lithium gets stuck, so capacity drops'],
    quiz: { q: 'Which habit is kindest to your power bank over the years?', a: ['Always drain it to 0% first', 'Keep it at 100% in a hot car', 'Keep it cool and mostly between 20% and 80%', 'Leave it unused at 0%'], right: 2, why: 'Extremes stress it: high charge plus heat causes side reactions, and staying at 0% can damage it permanently. Draining fully first is old advice for a different battery type.' },
    build: 'Your 26,000 mAh power bank is heavy, and most of that weight isn’t lithium. What would you remove or change first, and what would it cost in safety?',
    more: ['Why do lithium batteries catch fire?', 'What are solid-state batteries?', 'Why does fast charging slow down after 80%?'],
  },
  {
    id: 'qr', area: 'things', name: 'QR code', ask: 'how a QR code still works when it’s dirty',
    hook: 'Cover part of a QR code and it still scans. Where is the missing part stored?',
    nudge: 'What are the three big squares for? How could it recover squares it can’t see?',
    gist: 'A QR code carries extra repair data, worked out from the message. If some squares are damaged, maths can work out what they were.',
    steps: [
      { t: 'It’s a grid of yes and no', cam: [0, 10, 9.5], set: { mud: 0, map: 0 }, say: [
        { x: 'Each dark square is a **1**, and each light square is a **0**. That’s all a camera reads.', cam: [0, 4, 6] },
        { x: 'Eight of them together make one **chunk**, which is enough for one letter.' },
        { x: 'This code is real. The line under it comes from an actual decoder looking at these blocks.' },
      ] },
      { t: 'The corners say “this way up”', cam: [20, 14, 9], set: { mud: 0, map: 0 }, say: [
        { x: 'Turn on the map. The three big squares (**orange**) tell the camera where the code is.', from: { map: 0 }, to: { map: 1 } },
        { x: 'There are three, **not four**. The corner without one shows which way the code is turned, so it works upside down.', to: { map: 1 }, cam: [0, 8, 9] },
        { x: 'The small **blue** square helps if the code is bent or photographed from the side.', to: { map: 1 }, cam: [24, 6, 7] },
      ] },
      { t: 'Extra squares, just in case', cam: [-20, 12, 9], set: { mud: 0, map: 0 }, say: [
        { x: 'Only part of the code is your message. The rest is **repair data**, calculated from it.' },
        { x: 'Cover some of it in mud. The message is still readable, because the repair data fills in the gaps.', from: { mud: 0 }, to: { mud: 0.3 } },
      ], ex: { q: 'The same idea with three numbers', a: ['You send 4, 7 and 2. You also send a repair number, their total: 13.', 'One gets smudged, so they receive 4, ?, 2 and 13.', '13 − 4 − 2 = 7'], so: 'The missing 7 was never stored anywhere. It was worked out. A QR code does this with cleverer maths, so it can fix many chunks, and even find which ones are wrong.' } },
      { t: 'Break it yourself', cam: [0, 10, 9], set: { mud: 0, map: 0 }, say: [
        { x: 'Add mud slowly and watch the line under the model. It survives a surprising amount.', from: { mud: 0 }, to: { mud: 0.4 } },
        { x: 'Then it fails **all at once**. There’s no “nearly read”: either the maths has enough to work with, or it doesn’t.', from: { mud: 0.4 }, to: { mud: 1 } },
        { x: 'Clean it, then **tap squares** to flip them one by one. How many does it take?', to: { mud: 0 }, act: 'fix' },
      ] },
    ],
    points: ['Dark and light squares are ones and zeros', 'Three corner squares show position and rotation', 'It contains extra repair data, not just the message', 'Maths uses the repair data to fix missing or wrong squares', 'Past a limit it fails completely'],
    quiz: { q: 'Some QR codes have a logo in the middle. How do they still scan?', a: ['The middle is always empty', 'The logo is printed in invisible ink', 'The scanner knows the logo', 'The logo is treated as damage and repaired'], right: 3, why: 'The designer simply spends some of the repair allowance on the logo. It also means that code can survive less real damage.' },
    build: 'Scammers paste fake QR codes over real ones, because people can’t read them. How would you let someone check a code before trusting it?',
    more: ['How does the repair maths (Reed–Solomon) work?', 'How much can one QR code hold?', 'How do I spot a fake QR code?'],
  },
  {
    id: 'lift', area: 'things', name: 'Lift', ask: 'why a lift can’t just fall',
    hook: 'Cut every rope on a lift and it still won’t drop. What catches it?',
    nudge: 'What’s the big weight for? What would stop the car if the ropes were gone?',
    gist: 'A counterweight balances the car, so the motor does little work. If it ever falls too fast, a spinning governor jams wedges into the rails.',
    steps: [
      { t: 'It’s a balance, not a crane', cam: [16, 6, 14.5, 0, 0.45, 0], set: { floor: 0.35, cut: 0 }, say: [
        { x: 'Ropes run from the **car**, up over a wheel, and down to a **counterweight**.', at: 'Steel ropes' },
        { x: 'The counterweight is as heavy as the car when it’s about **half full**. The two nearly balance, like a seesaw.', at: 'Counterweight' },
        { x: 'So the motor never lifts the whole car. It only moves the **difference**.', at: 'Drive wheel', from: { floor: 0.2 }, to: { floor: 0.7 } },
      ], ex: { q: 'How much does the motor really lift?', a: ['An empty car weighs 1,000 kg and can carry 1,000 kg. The counterweight is 1,500 kg.', 'Full car going up: 2,000 − 1,500 = 500 kg to lift.', 'Empty car going up: 1,000 − 1,500 = −500 kg. The counterweight pulls it up by itself.'], so: 'The motor handles 500 kg at most, not 2,000. And an empty lift going up has to be held back.' } },
      { t: 'Watch them trade places', cam: [-12, 8, 14.5, 0, 0.45, 0], set: { floor: 0.2, cut: 0 }, say: [
        { x: 'When the car goes up, the weight comes down.', at: 'Counterweight', from: { floor: 0.05 }, to: { floor: 0.95 } },
        { x: 'When the heavier side is going down, the motor acts as a brake. Many modern lifts turn that into **electricity** for the building.', at: 'Drive wheel', from: { floor: 0.95 }, to: { floor: 0.2 } },
      ] },
      { t: 'The ropes only grip', cam: [20, 18, 8, 0.5, 2.3, 0], set: { floor: 0.6, cut: 0 }, say: [
        { x: 'The ropes aren’t tied to the wheel. They sit in its grooves and hold by **friction**.', at: 'Drive wheel', from: { floor: 0.4 }, to: { floor: 0.7 } },
        { x: 'There are several ropes, and **each one** could hold a full car by itself. They almost never all break.', at: 'Steel ropes' },
      ] },
      { t: 'The governor is always watching', cam: [-22, 10, 7.5, -1.4, 2, 0], set: { floor: 0.5, cut: 0 }, say: [
        { x: 'A separate small wheel, the **governor**, spins as the lift moves.', at: 'Speed governor', from: { floor: 0.3 }, to: { floor: 0.7 } },
        { x: 'It has weights on it. The faster it spins, the further they **fly outwards**, like your arms when you twirl.', at: 'Speed governor' },
        { x: 'Too fast, and the weights catch and pull the brake. It’s purely **mechanical**, so a power cut can’t stop it.', at: 'Speed governor' },
      ] },
      { t: 'Cut everything', cam: [12, 2, 11, -0.2, -0.3, 0], set: { floor: 0.6, cut: 0 }, say: [
        { x: 'Cut every rope. The car starts to fall, and the governor trips.', at: 'Lift car', from: { cut: 0 }, to: { cut: 1 } },
        { x: '**Wedges** slide up between the car and the steel rails. The harder the car pulls down, the tighter they bite.', at: 'Safety wedge', to: { cut: 1 }, cam: [14, 0, 6, -0.2, -0.6, 0] },
        { x: 'Elisha Otis showed this to a crowd in New York in the 1850s. He stood on a platform and had the rope cut.', to: { cut: 1 } },
      ] },
    ],
    points: ['A counterweight balances the car', 'The motor turns a wheel that grips the ropes by friction', 'There are several ropes, each strong enough alone', 'A governor detects when it’s moving too fast', 'Wedges grip the guide rails and stop it without power'],
    quiz: { q: 'Which trip needs the most energy from the motor?', a: ['Full car going up', 'Empty car going up', 'Full car going down', 'Half-full car going either way'], right: 0, why: 'A full car outweighs the counterweight, so it has to be lifted. An empty car going up is pulled up by the heavier counterweight.' },
    build: 'At 8am everyone in a block wants to go down at once. How would you run the lifts so nobody waits long? You’re allowed to change the rules, not the building.',
    more: ['How do lifts decide which floor to go to first?', 'Would jumping help in a falling lift?', 'How do ropeless maglev lifts work?'],
    fine: 'Real drops are caught within a short distance. This one is slowed down so you can see it.',
  },
];
