import type { Topic } from './types';

export const LIVING: Topic[] = [
  {
    id: 'heart', area: 'living', name: 'Heart', ask: 'how your heart pumps blood',
    hook: 'That “lub-dub” isn’t your heart muscle. What makes the sound?',
    nudge: 'How many chambers are there? What stops blood going backwards?',
    gist: 'Your heart is two pumps side by side. Blood itself pushes the one-way valves open and shut, so it can only go forwards.',
    steps: [
      { t: 'Two pumps, stuck together', cam: [0, 8, 10.5], set: { bpm: 60, slow: 0.35 }, say: [
        { x: 'The **blue** side takes used blood from your body and sends it to your lungs.', at: 'To the lungs' },
        { x: 'The **red** side takes fresh blood from your lungs and sends it everywhere else.', at: 'Aorta, to the body' },
        { x: 'A wall keeps them apart. They squeeze at the same moment, but their blood never mixes.', at: 'The wall between' },
      ] },
      { t: 'Fill from the top', cam: [12, 18, 8, 0, 0.5, 0], set: { bpm: 50, slow: 0.25 }, say: [
        { x: 'The two top chambers, the **atria**, are waiting rooms. Blood collects there.', at: 'Left atrium' },
        { x: 'While the heart relaxes, blood pours down into the **ventricles** by itself. A small squeeze from the top adds the last bit.', at: 'Left ventricle' },
      ] },
      { t: 'Doors that only open one way', cam: [-14, 14, 6.5, 0, 0.2, 0.2], set: { bpm: 45, slow: 0.2 }, say: [
        { x: 'The ventricles squeeze. Blood tries to go back up, and slams the **inlet valves** shut. That’s the **lub**.', at: 'Inlet valve' },
        { x: 'The only way left is out, so the blood pushes the **outlet valves** open.', at: 'Outlet valve' },
        { x: 'The squeeze ends. Blood tries to fall back, and slams the outlets shut. That’s the **dub**.', at: 'Outlet valve' },
        { x: 'No muscle or nerve tells the valves when to move. The **blood** does it all.' },
      ] },
      { t: 'The left side works harder', cam: [24, -4, 8, 0.4, -0.6, 0], set: { bpm: 60, slow: 0.35 }, say: [
        { x: 'The right ventricle only has to reach the lungs, a few centimetres away.', at: 'Right ventricle' },
        { x: 'The left has to push blood to your toes and up to your brain. So its muscle is about **three times thicker**.', at: 'Left ventricle' },
      ] },
      { t: 'What getting fit changes', cam: [0, 8, 10.5], set: { bpm: 75, slow: 0.6 }, say: [
        { x: 'Training makes the heart fill more and push out **more blood per beat**.', at: 'Left ventricle', to: { bpm: 60 } },
        { x: 'So at rest it can beat **slower** and still deliver the same amount.', from: { bpm: 75 }, to: { bpm: 50 } },
        { x: 'In exercise, both hearts speed up. The fit one simply has more to give with each beat.', from: { bpm: 60 }, to: { bpm: 160 } },
      ], ex: { q: 'Same blood, fewer beats', a: ['Blood per minute = blood per beat × beats per minute.', 'Unfit: 70 mL × 72 beats ≈ 5 litres a minute.', 'Fit: 100 mL × 50 beats = 5 litres a minute.'], so: 'Both get 5 litres, but the fit heart does it with 22 fewer beats a minute. Over a day, that’s about 32,000 beats saved.' } },
    ],
    points: ['It’s two pumps: one to the lungs, one to the body', 'Upper chambers collect blood; lower ones pump it out', 'One-way valves stop blood going backwards', 'Valves are opened and closed by the blood itself', 'The left side is stronger because it pumps to the whole body'],
    quiz: { q: 'A fit person’s resting heart rate is often lower. Why?', a: ['Their blood is thinner', 'Their body needs no oxygen at rest', 'Each beat pumps more blood', 'Their heart is smaller'], right: 2, why: 'Blood per minute = blood per beat × beats per minute. If each beat moves more, fewer beats are needed.' },
    build: 'Your watch guesses your heart rate by shining green light into your wrist. What would make that go wrong, and how would you fix it?',
    more: ['How does a watch measure heart rate?', 'Why does my heart speed up when I’m nervous?', 'What should a beginner’s heart rate be when jogging?'],
  },
  {
    id: 'sky', area: 'living', name: 'Blue sky, red sunset', ask: 'why the sky is blue and sunsets are red',
    hook: 'One effect explains both the blue sky and the red sunset.',
    nudge: 'Where does the blue come from? What’s different about sunlight in the evening?',
    gist: 'Air knocks blue light around far more than red. So blue comes from all over the sky, and light that crosses a lot of air has lost its blue.',
    steps: [
      { t: 'White light is every colour', cam: [0, 14, 12.5, 0, 0.6, 0], set: { el: 65, mars: 0 }, say: [
        { x: 'Sunlight looks white, but it’s **all the colours mixed**. A rainbow is that mix pulled apart.', at: 'The Sun' },
        { x: 'The dots show three of them, blue, yellow and red, setting off together.', at: 'Light' },
      ] },
      { t: 'Air bounces blue around', cam: [14, 6, 9, 0, 0.5, 0], set: { el: 60, mars: 0 }, say: [
        { x: 'Air molecules are tiny. They hardly affect long **red** waves, but they knock short **blue** waves off course.', at: 'The air' },
        { x: 'So red and yellow mostly come straight down, and blue gets thrown in every direction.', at: 'Light' },
        { x: 'Look up anywhere, and some of that bounced blue is coming towards you. **That glow is the sky.**', at: 'You', cam: [10, 2, 6, 0, -0.4, 0] },
      ], ex: { q: 'How much more does blue scatter?', a: ['Blue waves are about 450 nanometres long, and red about 650. Red is 650 ÷ 450 ≈ 1.44 times longer.', 'Scattering changes with the fourth power of length: 1.44 × 1.44 × 1.44 × 1.44 ≈ 4.4.'], so: 'Blue is scattered over four times as much as red. A small difference in size becomes a big one in the sky.' } },
      { t: 'At sunset, light takes the long way', cam: [-8, 8, 12.5, -0.5, 0.6, 0], set: { el: 30, mars: 0 }, say: [
        { x: 'At noon, sunlight comes straight down through the air. That’s the **shortest** way.', at: 'The air', from: { el: 40 }, to: { el: 85 } },
        { x: 'At sunset it comes in sideways, through up to **40 times more air**.', at: 'The Sun', from: { el: 60 }, to: { el: 2 } },
        { x: 'By the time it reaches you, nearly all the blue has been bounced away to somewhere else. What’s left is **orange and red**.', at: 'Light', to: { el: 2 } },
      ] },
      { t: 'Take the air away', cam: [0, 14, 12.5, 0, 0.6, 0], set: { el: 60, mars: 0 }, say: [
        { x: 'Remove the air. Nothing bounces the light, so none of it comes from the sides.', at: 'Light', from: { mars: 0 }, to: { mars: 1 } },
        { x: 'The sky goes **black**, even at noon. That’s exactly what astronauts saw from the Moon.', to: { mars: 1 } },
      ] },
    ],
    points: ['Sunlight is a mix of all colours', 'Air molecules scatter blue light much more than red', 'Scattered blue reaches you from all over the sky', 'At sunset, light passes through much more air', 'Most blue is scattered away on that path, leaving red and orange'],
    quiz: { q: 'Violet scatters even more than blue. Why isn’t the sky violet?', a: ['There is no violet in sunlight', 'The Sun gives off less violet and our eyes are less sensitive to it', 'Violet can’t pass through air', 'Clouds absorb it'], right: 1, why: 'There’s less violet to begin with, some is absorbed high up, and your eyes respond to blue much more strongly.' },
    build: 'Golden hour is so short. Knowing exactly what makes that light, how could you fake it for a portrait at noon without buying a flash?',
    more: ['Why are clouds white?', 'What makes some sunsets better than others?', 'What colour is a sunset on Mars?'],
    fine: 'The air here is far too thick compared to the ground. In reality it’s thinner than the skin on an apple.',
  },
  {
    id: 'seasons', area: 'living', name: 'Seasons', ask: 'why we have summer and winter',
    hook: 'Earth is closest to the Sun in January. So why isn’t January hot everywhere?',
    nudge: 'If distance isn’t the reason, what is? Why doesn’t Singapore have seasons?',
    gist: 'Earth leans, and it keeps leaning the same way all year. The half leaning towards the Sun gets higher sunlight and longer days.',
    steps: [
      { t: 'It’s not the distance', cam: [0, 26, 12.3], set: { day: 4, ob: 23.4 }, say: [
        { x: 'Most people say summer is when Earth is **closer** to the Sun. It sounds right, and it’s wrong.', at: 'Earth’s path' },
        { x: 'Earth is closest in **early January**, in the middle of winter in London.', at: 'Earth', to: { day: 4 } },
        { x: 'And when London has winter, Sydney has summer. Both are the same distance from the Sun, so **distance can’t be the reason**.' },
      ] },
      { t: 'It’s the tilt', cam: [0, 14, 9.0, 2, 0, 0], set: { day: 172, ob: 23.4 }, say: [
        { x: 'Earth doesn’t spin upright. It leans by **23.4°**.', at: 'Earth', from: { ob: 0 }, to: { ob: 23.4 } },
        { x: 'It leans in the **same direction all year**, like a spinning top that never wobbles.', from: { day: 60 }, to: { day: 172 }, cam: [0, 26, 12.3] },
        { x: 'In June, that means the north leans **towards** the Sun. It’s summer in London.', at: 'London', to: { day: 172 } },
      ] },
      { t: 'Six months later', cam: [0, 14, 9.0, -2, 0, 0], set: { day: 355, ob: 23.4 }, say: [
        { x: 'The tilt hasn’t changed. Earth has just moved to the **other side** of the Sun.', at: 'Earth', from: { day: 172 }, to: { day: 355 }, cam: [0, 26, 12.3] },
        { x: 'So now the same lean points the north **away**. It’s winter in London, and it spends most of the day in the dark.', at: 'London', to: { day: 355 } },
      ] },
      { t: 'Why leaning makes heat', cam: [24, 22, 12.3], set: { day: 172, ob: 23.4 }, say: [
        { x: 'First reason: the Sun is **higher** in the sky, so its light is packed into a smaller patch of ground. Low light is spread out and weak.', at: 'London' },
        { x: 'Second reason: the **day is longer**. London gets about 8 hours of daylight in December and 16.5 in June.', at: 'London', from: { day: 355 }, to: { day: 172 } },
      ], ex: { q: 'The same sunbeam in London, in June and December', a: ['At noon in June the Sun is about 62° up. A beam 1 m wide covers about 1.1 m of ground.', 'At noon in December it’s only about 15° up. The same beam is smeared over about 3.9 m.', '3.9 ÷ 1.1 ≈ 3.5'], so: 'Each patch of ground gets about 3.5 times more sunlight at a June noon. You can see it with a torch: tilt it, and the spot gets longer and dimmer.' } },
      { t: 'Now delete the seasons', cam: [0, 22, 12.3], set: { day: 172, ob: 23.4 }, say: [
        { x: 'Set the tilt to zero. Every day is the same length, everywhere, all year.', at: 'Earth', from: { ob: 23.4 }, to: { ob: 0 } },
        { x: 'Singapore sits almost on the equator. The lean barely changes its sunlight, so it’s **already** nearly like that.', at: 'Singapore', from: { ob: 23.4, day: 1 }, to: { day: 355 } },
      ] },
    ],
    points: ['It isn’t caused by distance from the Sun', 'Earth’s axis is tilted', 'The tilt points the same way all year', 'The half leaning towards the Sun gets more direct light', 'It also gets longer days'],
    quiz: { q: 'It’s summer in London. In Sydney, it’s…', a: ['Also summer', 'Winter', 'Spring', 'It has no seasons'], right: 1, why: 'When the north leans towards the Sun, the south leans away. If distance were the cause, both would have summer together. That alone kills the distance theory.' },
    build: 'Singapore’s Sun is strong all year. Solar panels here are usually nearly flat. What angle would you pick in London, and would you change it during the year?',
    more: ['Why is Singapore hot all year but wet in December?', 'What caused ice ages?', 'Why aren’t the longest day and the hottest day the same?'],
    fine: 'Sizes and distances aren’t to scale.',
  },
  {
    id: 'moon', area: 'living', name: 'Moon phases', ask: 'why the Moon changes shape',
    hook: 'It’s not Earth’s shadow. Most people get this one wrong.',
    nudge: 'What’s lighting the Moon? What changes during the month?',
    gist: 'The Sun always lights half the Moon. As the Moon goes around us, we see more or less of that lit half.',
    steps: [
      { t: 'Half is always lit', cam: [0, 42, 11.1, 0, 0.4, 0], set: { d: 7.4 }, say: [
        { x: 'The Moon makes no light. It’s a grey rock, lit by the **Sun** from the left.', at: 'Sunlight' },
        { x: 'The Sun always lights the half that faces it. So **exactly half** the Moon is bright, all the time.', at: 'The Moon' },
        { x: 'The Moon goes around us in about a month. Its bright half keeps facing the Sun, wherever it is.', at: 'The Moon', from: { d: 0 }, to: { d: 29 } },
      ] },
      { t: 'New moon', cam: [0, 48, 11.1, 0, 0.3, 0], set: { d: 0 }, say: [
        { x: 'Here the Moon is **between** us and the Sun.', at: 'Your line of sight', from: { d: 5 }, to: { d: 0 } },
        { x: 'Its bright half faces the Sun, so it faces **away** from you. You’re looking at its night side, and you see nothing.', at: 'The Moon', to: { d: 0 } },
      ] },
      { t: 'Full moon', cam: [0, 42, 11.1, 0, 0.4, 0], set: { d: 14.77 }, say: [
        { x: 'Two weeks later, it’s on the **opposite side** of us from the Sun.', at: 'The Moon', from: { d: 2 }, to: { d: 14.77 } },
        { x: 'Now you look straight at the whole bright half. That’s a full moon.', at: 'Your line of sight', to: { d: 14.77 } },
        { x: 'So why doesn’t Earth’s shadow cover it? Its orbit is **tilted by 5°**, so it usually passes above or below the shadow. When it doesn’t, you get an eclipse.', at: 'Earth', to: { d: 14.77 } },
      ] },
      { t: 'Everything in between', cam: [0, 46, 11.1, 0, 0.3, 0], set: { d: 3 }, say: [
        { x: 'From new to full you see **more of the bright half** each night: a thin crescent, then half, then nearly all.', from: { d: 1 }, to: { d: 14 } },
        { x: 'From full back to new, you see less each night.', from: { d: 15 }, to: { d: 28.5 } },
        { x: 'The Moon never changes shape. Only **your angle** changes. Follow the orange line.', at: 'Your line of sight', to: { d: 18.5 } },
      ], ex: { q: 'It’s a full moon tonight. When will it rise in three days?', a: ['A full moon rises around sunset, so about 7pm in Singapore.', 'It takes 29.5 days to come back around, so it’s late by 24 hours ÷ 29.5 ≈ 49 minutes each day.', '3 × 49 minutes ≈ 2 and a half hours.'], so: 'Around 9:30pm. That’s why the evening sky is suddenly moonless a week after a full moon.' } },
    ],
    points: ['The Moon is lit by the Sun', 'Half of it is always lit', 'The Moon goes around Earth in about a month', 'We see different amounts of the lit half', 'It isn’t Earth’s shadow (that’s a lunar eclipse)'],
    quiz: { q: 'You see a full moon. Roughly when did it rise?', a: ['Around sunrise', 'Around noon', 'Around sunset', 'At midnight'], right: 2, why: 'A full moon is opposite the Sun, so it rises as the Sun sets. If someone paints a full moon high up at sunset, it’s wrong.' },
    build: 'Moon photos on a phone come out as a white blob. Using what you know about how it’s lit, when should you shoot it and how should you set the camera?',
    more: ['Why do we only ever see one side of the Moon?', 'How does the Moon cause tides?', 'What settings should I use to photograph the Moon?'],
    fine: 'Shown the way textbooks do, from the northern half of the world. From Singapore, the Moon often looks tipped on its side, like a bowl.',
  },
  {
    id: 'sleep', area: 'living', name: 'Sleepiness', ask: 'what makes you feel sleepy',
    hook: 'Two separate systems decide when you’re tired. They often disagree.',
    nudge: 'Why can you feel more awake at 9pm than at 3pm? What does caffeine do?',
    gist: 'A pressure to sleep builds up all day, and a body clock pushes against it. You feel sleepy when the pressure wins.',
    steps: [
      { t: 'A pressure that builds', cam: [-14, 16, 11.1], set: { t: 20, wake: 6, bed: 22.5, nap: 0, caf: 0 }, say: [
        { x: 'While you’re awake, a chemical called **adenosine** builds up in your brain. The more there is, the sleepier you get.', at: 'Sleep pressure', from: { t: 6 }, to: { t: 22 } },
        { x: 'Sleep clears it away. That’s why you wake up fresh.', at: 'Sleep pressure', from: { t: 22.5 }, to: { t: 30 } },
      ] },
      { t: 'A clock that fights it', cam: [160, 18, 11.1], set: { t: 20, wake: 6, bed: 22.5, nap: 0, caf: 0 }, say: [
        { x: 'Separately, a **body clock** pushes you to stay awake. It follows light and dark, not how tired you are.', at: 'Body clock' },
        { x: 'It pushes hardest in the **evening**. That holds the pressure back, so you don’t fall asleep at dinner.', at: 'Body clock', from: { t: 10 }, to: { t: 20 } },
        { x: 'Late at night it lets go. The full pressure hits you, and you sleep.', at: 'Now', from: { t: 20 }, to: { t: 24 } },
      ] },
      { t: 'The 3pm slump', cam: [-10, 14, 10.6], set: { t: 14.5, wake: 5.5, bed: 22.5, nap: 0, caf: 0 }, say: [
        { x: 'By early afternoon, the pressure is already high. But the clock’s evening push **hasn’t started yet**.', at: 'Now', from: { t: 9 }, to: { t: 14.5 } },
        { x: 'That gap is the slump. It’s **normal**, and it happens even if you skip lunch.', at: 'Sleep pressure', to: { t: 14.5 } },
        { x: 'A short nap takes some pressure away. A long or late one leaves **too little** for bedtime.', from: { nap: 0 }, to: { nap: 1, t: 19 } },
      ] },
      { t: 'Caffeine hides it', cam: [-14, 16, 11.1], set: { t: 17, wake: 6, bed: 22.5, nap: 0, caf: 0 }, say: [
        { x: 'Caffeine doesn’t remove adenosine. It sits in the **sensors** that detect it, like a cover over a smoke alarm.', at: 'Sleep pressure', from: { caf: 0 }, to: { caf: 1, t: 18 } },
        { x: 'The pressure keeps building underneath. When the caffeine wears off, you feel **all of it**.', at: 'Sleep pressure', to: { caf: 1, t: 22.5 } },
      ], ex: { q: 'A coffee at 5pm with 100 mg of caffeine', a: ['About half is left after roughly 5 hours. It varies a lot between people.', '10pm: 50 mg is still in you, as much as a cup of tea.', '3am: 25 mg.'], so: 'Going to bed at 10:30pm after that coffee is like drinking a cup of tea in bed.' } },
      { t: 'Late weekends', cam: [-14, 18, 11.1], set: { t: 22.5, wake: 6, bed: 22.5, nap: 0, caf: 0 }, say: [
        { x: 'Sleep in until 11, and the pressure starts building **five hours later**.', at: 'Sleep pressure', from: { wake: 6 }, to: { wake: 11, bed: 26 } },
        { x: 'By 10:30pm on Sunday there isn’t enough to put you to sleep. Then Monday’s alarm comes anyway.', at: 'Now', to: { wake: 11, bed: 26, t: 22.5 } },
        { x: 'So the most useful habit is a **steady wake-up time**, even on weekends. An hour’s difference is fine. Five isn’t.', from: { wake: 11, bed: 26 }, to: { wake: 7, bed: 22.5 } },
      ] },
    ],
    points: ['Sleep pressure builds up the longer you’re awake', 'Adenosine builds up and sleep clears it', 'A separate body clock pushes you to be awake at certain times', 'You feel sleepy when pressure beats the clock', 'Caffeine blocks the signal; it doesn’t remove the tiredness'],
    quiz: { q: 'You stay up all night. Why do you often feel a bit better at 10am?', a: ['Your adenosine ran out', 'You got used to it', 'Your body clock is pushing you awake again', 'Your brain slept without you noticing'], right: 2, why: 'The pressure is still huge, but the clock is rising and partly hides it. You feel better, but tests show you still perform badly.' },
    build: 'You’re often exhausted after school. Using both systems, design a week that fixes it. What would you change first, and how would you know if it worked?',
    more: ['How much sleep does a teenager need?', 'Why do teenagers get sleepy later?', 'Does screen light really ruin sleep?'],
    fine: 'This uses a well-known scientific model (two-process sleep), with typical numbers. Yours will be different.',
  },
  {
    id: 'muscle', area: 'living', name: 'Muscle', ask: 'how a muscle gets shorter',
    hook: 'When you flex, nothing inside your muscle shrinks. So how does it shorten?',
    nudge: 'What’s inside a muscle? What does energy get used for?',
    gist: 'Nothing in a muscle shrinks. Thin and thick ropes slide past each other, pulled by millions of tiny heads, so the whole thing gets shorter.',
    steps: [
      { t: 'Two kinds of rope', cam: [12, 14, 10], set: { c: 0.05, atp: 1 }, say: [
        { x: 'Zoom into a muscle and you find tiny units like this one, end to end. Each is about **two thousandths of a millimetre** long.', at: 'End wall' },
        { x: '**Thin ropes** are fixed to the walls at each end.', at: 'Thin ropes (actin)' },
        { x: '**Thick ropes** float in the middle, between the thin ones.', at: 'Thick ropes (myosin)' },
      ] },
      { t: 'They slide past each other', cam: [0, 6, 9.5], set: { c: 0.05, atp: 1 }, say: [
        { x: 'Contract it. Watch the **lengths**: neither rope gets any shorter.', at: 'Thin ropes (actin)', from: { c: 0 }, to: { c: 1 } },
        { x: 'They only **overlap more**, like a telescope closing. That pulls the two end walls closer.', at: 'End wall', from: { c: 0.1 }, to: { c: 1 } },
      ], ex: { q: 'From invisible to visible', a: ['One unit goes from 2.4 to 2.0 thousandths of a millimetre. That’s about 17% shorter.', 'Every unit along the muscle does the same, so the whole fibre is 17% shorter.', 'In a 15 cm fibre: 0.17 × 15 ≈ 2.5 cm.'], so: 'Movements far too small to see add up to 2.5 cm. Your biceps joins close to your elbow, so that swings your hand a long way.' } },
      { t: 'Tiny heads do the pulling', cam: [8, 8, 5, 0.9, 0.2, 0], set: { c: 0.3, atp: 1 }, say: [
        { x: 'Each thick rope has hundreds of small **heads**. A head grabs the thin rope and pulls.', at: 'Thick ropes (myosin)', from: { c: 0.2 }, to: { c: 0.5 } },
        { x: 'Then it lets go, reaches forward and grabs again. It’s like pulling in a rope **hand over hand**.', at: 'Thick ropes (myosin)', from: { c: 0.4 }, to: { c: 0.8 } },
        { x: 'They don’t all let go at once. Some are always holding, so the rope never slips back.' },
      ] },
      { t: 'Calcium says go', cam: [-16, 12, 8.5], set: { c: 0.05, atp: 1 }, say: [
        { x: 'At rest, the places where heads could grab are **covered up**.', at: 'Thin ropes (actin)', to: { c: 0 } },
        { x: 'A nerve signal releases **calcium** (green). It uncovers them, and the pulling starts.', at: 'Calcium', from: { c: 0 }, to: { c: 0.8 } },
        { x: 'To relax, the muscle pumps the calcium away again.', at: 'Calcium', from: { c: 0.8 }, to: { c: 0.05 } },
      ] },
      { t: 'Energy is for letting go', cam: [10, 10, 6, 0.6, 0, 0], set: { c: 0.7, atp: 1 }, say: [
        { x: 'Your muscles’ fuel is a molecule called **ATP**. You’d expect it to power the grab.' },
        { x: 'But it’s needed for the head to **let go** and get ready to pull again.', at: 'Thick ropes (myosin)', from: { c: 0.4 }, to: { c: 0.7 } },
        { x: 'Take the ATP away, and every head stays locked on. That’s why bodies go **stiff** after death.', at: 'Thick ropes (myosin)', from: { atp: 1 }, to: { atp: 0 } },
      ] },
    ],
    points: ['Muscle has thick and thin filaments (ropes)', 'The ropes slide past each other; they don’t shrink', 'Small heads on the thick ropes grab and pull the thin ones', 'A nerve signal releases calcium, which starts it', 'ATP gives the energy and lets the heads release'],
    quiz: { q: 'A muscle can only pull. So how do you straighten your arm after bending it?', a: ['The biceps pushes', 'A different muscle on the other side pulls', 'Gravity always does it', 'The bone springs back'], right: 1, why: 'Muscles come in opposing pairs. Your triceps pulls the arm straight. That’s why training only one side leads to imbalance.' },
    build: 'Design the smallest workout that would still make you stronger and that you’d truly do on a tired school day. Which muscles get the most for the least time?',
    more: ['How does a muscle actually grow?', 'What causes soreness two days later?', 'How often should a beginner train?'],
  },
  {
    id: 'lightning', area: 'living', name: 'Lightning', ask: 'what causes lightning',
    hook: 'Singapore is one of the most lightning-struck places on Earth. Where does all that electricity come from?',
    nudge: 'How does a cloud get charged? Which way does the flash go?',
    gist: 'Ice and hail crash inside a cloud and separate electric charge. When there’s too much, the air between cloud and ground stops blocking it.',
    steps: [
      { t: 'A cloud full of collisions', cam: [10, 4, 11.5], set: { q: 0.1 }, say: [
        { x: 'Warm air rushes **up** inside a storm cloud and carries tiny ice crystals with it.', at: 'Light ice crystals' },
        { x: 'Heavier, slushy **hail** falls through them.', at: 'Heavy, slushy hail' },
        { x: 'They crash into each other billions of times. Each crash moves a little **electric charge** from one to the other.', from: { q: 0.05 }, to: { q: 0.4 } },
      ] },
      { t: 'It sorts itself out', cam: [-10, 2, 8.5, 0, 1, 0], set: { q: 0.3 }, say: [
        { x: 'The light crystals end up **positive**, and the wind carries them to the top.', at: 'Light ice crystals', from: { q: 0.2 }, to: { q: 0.65 } },
        { x: 'The heavy hail ends up **negative** and sinks to the bottom.', at: 'Heavy, slushy hail', to: { q: 0.65 } },
        { x: 'Plus at one end and minus at the other: the cloud is now like a **giant battery**.', at: 'Storm cloud', to: { q: 0.7 } },
      ] },
      { t: 'The ground reacts', cam: [12, 14, 9.5, 0, -1.2, 0], set: { q: 0.5 }, say: [
        { x: 'The negative cloud base **pushes electrons away** in the ground below it. That leaves the surface positive.', at: 'Positive ground', from: { q: 0.3 }, to: { q: 0.8 } },
        { x: 'Tall things bring that positive charge **closer** to the cloud, so they’re hit more often. A lightning rod uses this on purpose.', at: 'Lightning rod', to: { q: 0.8 } },
      ] },
      { t: 'The air gives up', cam: [10, 2, 11.5], set: { q: 0.8 }, say: [
        { x: 'Air normally **blocks** electricity. But the pull between cloud and ground keeps growing.', from: { q: 0.6 }, to: { q: 0.93 } },
        { x: 'Past a limit, the air breaks down. A faint, zigzag channel feels its way down in steps.', from: { q: 0.9 }, to: { q: 1 } },
        { x: 'When it connects, a huge current flows, and the **bright flash races back up** the channel.', act: 'go' },
      ] },
      { t: 'Thunder is the air exploding', cam: [-6, 0, 11.5], set: { q: 0.15 }, say: [
        { x: 'The channel can peak near **30,000 °C**, about five times hotter than the Sun’s surface.', act: 'go' },
        { x: 'The air in it expands so fast that it makes a shock wave. That’s **thunder**.' },
        { x: 'Flash and thunder happen together. You see the light at once, and the sound takes its time.' },
      ], ex: { q: 'You count 12 seconds between the flash and the thunder', a: ['Sound travels about 340 metres a second, so about 1 km every 3 seconds.', '12 ÷ 3 = 4'], so: 'It struck about 4 km away. Lightning can hit 10 km or more from the storm, so that’s close enough to go indoors.' } },
    ],
    points: ['Ice and hail collide inside the cloud', 'The collisions separate charge', 'The bottom of the cloud becomes negative and the top positive', 'The ground below becomes positive', 'When the air breaks down, current flows through a channel'],
    quiz: { q: 'You’re in an open field and hear thunder 15 seconds after a flash. What’s right?', a: ['It’s 15 km away, so it’s safe', 'It’s about 5 km away, so get indoors', 'It’s moving away', 'Lie flat on the ground'], right: 1, why: 'Sound goes about 1 km every 3 seconds. Lightning can strike 10 km or more from the storm, so if you can hear it, you’re in range.' },
    build: 'Schools sound a lightning alarm, and everyone stops outdoor sport. How would you predict strikes earlier, with cheap sensors?',
    more: ['Why does Singapore get so much lightning?', 'Why is a car safe in lightning?', 'Can we capture energy from lightning?'],
    fine: 'How exactly the collisions move charge is still being researched. This is the leading explanation.',
  },
];
