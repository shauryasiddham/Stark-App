import type { Topic } from './types';

export const LIVING2: Topic[] = [
  {
    id: 'eye', area: 'living', name: 'Your eye', ask: 'how your eye makes a sharp picture',
    hook: 'The picture at the back of your eye is upside down.',
    nudge: 'What bends the light? What changes when you look from far to near? Why do some people need glasses?',
    gist: 'The front of your eye bends light so that all the rays from one point meet again at one point on the retina. If they meet too early or too late, you see a blur.',
    steps: [
      { t: 'Light goes everywhere', cam: [6, 8, 10.5, -0.2, 0, 0], set: { near: 0, focus: 0.1, long: 0, specs: 0 }, say: [
        { x: 'Each point on an object sends light out in **every direction**.', at: 'What you’re looking at' },
        { x: 'Orange rays all come from the top, and blue ones from the bottom. To see clearly, each set must **meet again** at one spot.' },
        { x: 'They need to meet on the **retina**, a sheet of light sensors.', at: 'Retina' },
      ] },
      { t: 'Two things bend it', cam: [10, 8, 7.5, 0.6, 0, 0], set: { near: 0, focus: 0.1, long: 0, specs: 0 }, say: [
        { x: 'The **cornea** is the clear window at the front. It does about two thirds of the bending.', at: 'Cornea' },
        { x: 'The **lens** behind it does the rest. It’s soft, so it can change shape.', at: 'Lens' },
        { x: 'The rays cross over on the way, so the picture lands **upside down**. Your brain is used to it.', at: 'Picture on the retina' },
      ] },
      { t: 'Near and far', cam: [4, 8, 10, 0, 0, 0], set: { near: 0, focus: 0.1, long: 0, specs: 0 }, say: [
        { x: 'Bring the object close. Its rays are spreading out more, so they need **more** bending.', at: 'What you’re looking at', from: { near: 0 }, to: { near: 1 } },
        { x: 'A muscle squeezes the lens **fatter**, and the picture is sharp again.', at: 'Lens', from: { near: 1, focus: 0.1 }, to: { near: 1, focus: 0.85 } },
        { x: 'Holding that squeeze for hours is tiring. Looking into the distance lets it **relax**.', at: 'Lens', from: { near: 1, focus: 0.85 }, to: { near: 0, focus: 0.1 } },
      ] },
      { t: 'Short sight', cam: [4, 8, 9, 0.5, 0, 0], set: { near: 0, focus: 0.1, long: 1, specs: 0 }, say: [
        { x: 'If the eyeball grows a little **too long**, rays from far away meet before the retina. Distant things blur.', at: 'Eyeball', to: { long: 1 } },
        { x: '**Glasses** spread the light slightly first, so it meets further back.', at: 'Glasses', to: { long: 1, specs: 1 } },
        { x: 'In Singapore, about **8 in 10** young adults are short-sighted. Studies find that time in bright daylight as a child lowers the risk.', to: { long: 1, specs: 1 } },
      ], ex: { q: 'Your prescription says −2.00. How far can you see clearly without glasses?', a: ['The number is in dioptres. It means 1 ÷ distance in metres.', 'Distance = 1 ÷ 2 = 0.5 m.'], so: 'Things up to half a metre away are sharp, and beyond that they blur. At −4.00 it would be 25 cm.' } },
    ],
    points: ['Each point sends light in all directions', 'The cornea and lens bend it to meet on the retina', 'The picture on the retina is upside down', 'The lens gets fatter to focus on near things', 'In short sight the rays meet too early, often because the eye is too long'],
    quiz: { q: 'Why can’t you focus clearly underwater with bare eyes?', a: ['Salt closes the pupil', 'Water bends light almost as much as the cornea, so the cornea stops working', 'It’s too dark', 'The lens freezes'], right: 1, why: 'Light bends when it changes material. Going from water into your watery cornea is hardly a change. Goggles put air back in front.' },
    build: 'Most of your class is short-sighted. Design a change to the school day that gives eyes more daylight and distance, without losing lessons.',
    more: ['Why do older people need reading glasses?', 'How do we see colour?', 'How does an eye compare with a camera?'],
    fine: 'The bending is drawn as if it happens at one place. Really it happens at each surface.',
  },
  {
    id: 'ear', area: 'living', name: 'Your ear', ask: 'how your ear turns sound into something you hear',
    hook: 'You have a tiny spiral piano in your head, and loud music breaks its keys for good.',
    nudge: 'What moves inside your ear? How can you tell a high note from a low one?',
    gist: 'Sound wobbles your eardrum, three bones pass it on, and a wave runs through a spiral full of liquid. Each place in the spiral answers to one pitch.',
    steps: [
      { t: 'Air pushes a drum', cam: [0, 8, 9.5, -0.5, 0, 0], set: { pitch: 0.4, loud: 0.7, harm: 0 }, say: [
        { x: '**Sound** is air being squeezed and stretched. It travels down your ear canal.', at: 'Sound' },
        { x: 'It pushes your **eardrum** in and out. For a quiet sound, that’s less than the width of an atom.', at: 'Eardrum' },
      ] },
      { t: 'Three little levers', cam: [14, 10, 6, -0.7, 0.2, 0], set: { pitch: 0.4, loud: 0.8, harm: 0 }, say: [
        { x: 'Your inner ear is full of **liquid**. Air is bad at moving liquid: most sound would just bounce off.', at: 'Cochlea', cam: [6, 10, 8.5, 0.2, 0, 0] },
        { x: 'So **three tiny bones** take the push from a big drum and press it onto a small window. That makes it about **20 times** more concentrated.', at: 'Three tiny bones' },
      ] },
      { t: 'The spiral sorts notes', cam: [10, 8, 7.5, 1.1, 0, 0], set: { pitch: 0.5, loud: 0.8, harm: 0 }, say: [
        { x: 'Inside the spiral are rows of **hair cells**. Each bends most at its own pitch.', at: 'Hair cells' },
        { x: 'High notes bend the ones near the **start**.', at: 'Hair cells', from: { pitch: 0.5 }, to: { pitch: 1 } },
        { x: 'Low notes travel to the **far end**.', at: 'Hair cells', from: { pitch: 1 }, to: { pitch: 0.05 } },
        { x: 'A bent hair sends an **electric pulse**. Your brain knows the pitch from **where** it came.', at: 'Nerve signals', to: { pitch: 0.4 } },
      ] },
      { t: 'They don’t grow back', cam: [4, 8, 8, 1, 0, 0], set: { pitch: 0.8, loud: 0.8, harm: 0 }, say: [
        { x: 'Too much loud sound bends the hairs until they **die**. You get about 15,000 per ear, for life.', at: 'Hair cells', from: { harm: 0 }, to: { harm: 0.9 } },
        { x: 'The high-note ones go first, so you may not notice until speech sounds **muffled**.', at: 'Hair cells', to: { harm: 0.9, pitch: 0.9 } },
      ], ex: { q: 'How long is a loud concert safe?', a: ['A common workplace limit is 85 dB for 8 hours.', 'Every 3 dB more doubles the energy, so the safe time halves.', 'A concert at 100 dB is 15 dB more. 15 ÷ 3 = 5 halvings.', '8 hours → 4 → 2 → 1 → 30 minutes → 15 minutes.'], so: 'About 15 minutes. Earplugs that cut 15 dB give you the full 8 hours back.' } },
    ],
    points: ['Sound wobbles the eardrum', 'Three bones concentrate the push into liquid', 'A wave travels along a spiral tube', 'Each place has hair cells for one pitch', 'Hair cells send nerve signals, and never grow back'],
    quiz: { q: 'After years of loud headphones, what would someone usually lose first?', a: ['All sounds equally', 'High sounds, like “s” and birdsong', 'Low sounds, like drums', 'Only their own voice'], right: 1, why: 'The hair cells near the start of the spiral handle high notes and take the most wear. So voices are heard, but words get hard to tell apart.' },
    build: 'People can’t feel hearing damage happening. Design something for your headphones that makes it obvious, without being annoying.',
    more: ['Why do my ears ring after a concert?', 'How does a cochlear implant work?', 'How do I know which direction a sound comes from?'],
    fine: 'The spiral is enlarged and only 90 hair cells are shown.',
  },
  {
    id: 'lungs', area: 'living', name: 'Breathing', ask: 'how air gets into your lungs',
    hook: 'You don’t suck air in. You make room, and the air outside pushes its way in.',
    nudge: 'What muscle moves? Why does air rush in? What happens once it’s there?',
    gist: 'A muscle under your lungs pulls down and makes your chest bigger. Pressure inside drops, so outside air pushes in. Then oxygen drifts into your blood.',
    steps: [
      { t: 'Lungs can’t move themselves', cam: [0, 6, 9, -0.6, 0.1, 0], set: { air: 0.1, auto: 0 }, say: [
        { x: 'Your **lungs** are soft sponge. They have no muscle to pull air in.', at: 'Lungs' },
        { x: 'They stick to the inside of your chest. If the chest gets bigger, they have to get bigger **too**.', at: 'Ribs', from: { air: 0.1 }, to: { air: 0.9 } },
      ] },
      { t: 'Make room', cam: [6, 4, 8, -1.1, 0, 0], set: { air: 0.1, auto: 0 }, say: [
        { x: 'The **diaphragm** is a dome of muscle. When it tightens, it pulls **flat**.', at: 'Diaphragm', from: { air: 0 }, to: { air: 1 } },
        { x: 'The same air now has more space, so its pressure **drops**.', at: 'Lungs', to: { air: 0.9 } },
        { x: 'Outside pressure is higher, so air is **pushed** in until they’re equal.', at: 'Air', from: { air: 0.2 }, to: { air: 1 } },
        { x: 'To breathe out, just **relax**. Everything springs back and squeezes the air out.', at: 'Diaphragm', from: { air: 1 }, to: { air: 0.05 } },
      ] },
      { t: 'Hundreds of millions of bubbles', cam: [4, 8, 5.5, 2, 0.2, 0.5], set: { air: 0.5, auto: 1 }, say: [
        { x: 'The pipes branch about 23 times and end in tiny **air sacs**.', at: 'Air sac' },
        { x: 'Each is wrapped in blood vessels so thin that **red blood cells** squeeze through in single file.', at: 'Blood vessel' },
      ], ex: { q: 'Why so many tiny sacs, and not one big bag?', a: ['Gas can only cross at a surface, so you want lots of surface.', 'A cube 10 cm wide holds 1 litre. Its surface is 6 × 10 × 10 = 600 cm².', 'Cut it into 1 cm cubes: 1,000 cubes × 6 cm² = 6,000 cm².', 'Cut those into 1 mm cubes: 60,000 cm².'], so: 'Same volume, 100 times the surface. Your lungs reach something like 50 to 100 square metres this way.' } },
      { t: 'The swap', cam: [-4, 8, 5.2, 2, 0.1, 0.5], set: { air: 0.5, auto: 1 }, say: [
        { x: '**Oxygen** is crowded in the air and scarce in the blood, so it drifts across. Nothing pumps it.', at: 'Oxygen' },
        { x: '**Carbon dioxide** is crowded in the blood, so it drifts the other way.', at: 'Carbon dioxide' },
        { x: 'The blood turns **brighter red** as it loads up. It’s done in under a second.', at: 'Red blood cells' },
      ] },
      { t: 'What makes you gasp', cam: [0, 8, 10, 0, 0, 0], set: { air: 0.5, auto: 1 }, say: [
        { x: 'Hold your breath and the urge builds. It isn’t from low oxygen. It’s from too much **carbon dioxide**.', at: 'Carbon dioxide', to: { auto: 0 } },
        { x: 'That’s why breathing fast before diving is **dangerous**. It clears the carbon dioxide, so the alarm stays quiet while your oxygen runs out. People have blacked out and drowned.', to: { auto: 1 } },
      ] },
    ],
    points: ['The diaphragm pulls down and the chest gets bigger', 'Pressure inside drops, so air is pushed in', 'Air ends up in millions of tiny sacs', 'Oxygen drifts into the blood and carbon dioxide drifts out', 'Rising carbon dioxide is what makes you want to breathe'],
    quiz: { q: 'A stab wound lets air in between the chest wall and a lung. The lung itself is fine. What happens?', a: ['Nothing', 'The lung collapses, because it can’t hold itself open', 'The lung swells up', 'The heart stops pumping air'], right: 1, why: 'Lungs are only open because they’re stuck to the chest wall. Break that seal, and the sponge shrinks, and pulling the diaphragm no longer fills it.' },
    build: 'You get out of breath quickly when you start exercising. Design a two-week plan for someone unfit that they’d actually stick to. How would they see progress?',
    more: ['What does exercise change in my lungs?', 'What happens in an asthma attack?', 'How do fish breathe?'],
    fine: 'There are many branches and sacs; only a few are drawn.',
  },
  {
    id: 'vaccine', area: 'living', name: 'Vaccines', ask: 'how a vaccine protects you',
    hook: 'Your body can already make a weapon against almost any germ. It just takes too long.',
    nudge: 'What does your body make? Why is the second time different? What does the vaccine actually do?',
    gist: 'Your body has a few cells that happen to fit each germ, but it takes a week or more to multiply them. A vaccine gives them practice, so next time they’re ready.',
    steps: [
      { t: 'A race', cam: [0, 6, 11], set: { day: 1, vax: 0 }, say: [
        { x: 'A few **viruses** get in. They use your cells to copy themselves, and their numbers keep **doubling**.', at: 'Virus', from: { day: 0 }, to: { day: 6 } },
        { x: 'You have billions of **B cells**, each with a random shape on its surface. Just a few happen to fit this virus.', at: 'B cells that fit', to: { day: 1 } },
      ] },
      { t: 'Finding the fit', cam: [-10, 8, 10], set: { day: 5, vax: 0 }, say: [
        { x: 'When one **fits**, it starts to multiply. It’s copying itself as fast as it can, but it began with almost nothing.', at: 'B cells that fit', from: { day: 4 }, to: { day: 9 } },
        { x: 'Its copies pour out **antibodies**. They grip the virus so it can’t get into your cells, and mark it to be eaten.', at: 'Antibodies', from: { day: 7 }, to: { day: 11 } },
        { x: 'But that takes **one to two weeks**. You’re ill while you wait.', at: 'How much virus', to: { day: 10 } },
      ], ex: { q: 'How long until 10 cells become 10,000?', a: ['10,000 ÷ 10 = 1,000 times more.', 'Doubling 10 times gives 2¹⁰ = 1,024.', 'At about 12 hours per doubling: 10 × 12 = 120 hours.'], so: 'About 5 days just for the copying. Start with 1,000 cells, and it takes under 2 days.' } },
      { t: 'You remember', cam: [8, 8, 10.5], set: { day: 13, vax: 0 }, say: [
        { x: 'Afterwards most of those cells die. Some stay for years as **memory cells**.', at: 'B cells that fit' },
        { x: 'So if the same virus returns, you don’t begin from nothing.', at: 'How many antibodies' },
      ] },
      { t: 'Practice without the danger', cam: [0, 6, 11], set: { day: 0, vax: 1 }, say: [
        { x: 'A vaccine shows your body the virus’s **face**: a dead or weakened germ, one piece of it, or instructions to make that piece.', at: 'Virus', to: { day: 0, vax: 1 } },
        { x: 'You make memory cells **without** the illness. Play the infection again.', at: 'B cells that fit', from: { day: 0, vax: 1 }, to: { day: 8, vax: 1 } },
        { x: 'Now antibodies arrive in a couple of days. The virus hardly gets **started**.', at: 'How many antibodies', from: { day: 1, vax: 1 }, to: { day: 10, vax: 1 } },
      ] },
      { t: 'Why you still need boosters', cam: [6, 10, 10.5], set: { day: 6, vax: 1 }, say: [
        { x: 'Some viruses **change their face**. Flu changes so fast that there’s a new vaccine every year.', at: 'Virus' },
        { x: 'For some others, memory slowly **fades**, and a booster builds it up again.', at: 'B cells that fit' },
      ] },
    ],
    points: ['You have a few cells that happen to fit each germ', 'They multiply and make antibodies, but slowly', 'Afterwards, memory cells stay', 'A vaccine makes memory cells without the illness', 'Next time the response is much faster'],
    quiz: { q: 'You feel tired and sore the day after a vaccine. What does that usually mean?', a: ['You’ve caught the disease', 'Your immune system is responding', 'The vaccine failed', 'You’re allergic'], right: 1, why: 'The soreness and tiredness come from your own immune response. Feeling nothing doesn’t mean it failed, either: people vary.' },
    build: 'Some people skip vaccines because they’re busy or scared of needles. Design a fix for one of those, for your own school.',
    more: ['How do mRNA vaccines work?', 'Why can’t antibiotics cure a virus?', 'What is an allergy?'],
    fine: 'T cells, which kill infected cells and help B cells, are left out. Days and amounts are typical shapes, not one disease.',
  },
  {
    id: 'dna', area: 'living', name: 'DNA', ask: 'how DNA copies itself',
    hook: 'Each of your cells holds about 2 metres of DNA, and copies all of it before it splits.',
    nudge: 'What are the letters? How can one molecule make two exact copies?',
    gist: 'DNA is two strands that match letter by letter. Pull them apart, and each half shows exactly what’s missing, so you can build two whole copies.',
    steps: [
      { t: 'A ladder with four letters', cam: [10, 6, 9.5], set: { open: 0, copy: 0, slip: 0 }, say: [
        { x: 'The two **backbones** hold everything in order.', at: 'Backbone' },
        { x: 'The steps between them are **letters**. There are only four: A, T, G and C.', at: 'Letters' },
        { x: 'A only fits with **T**, and G only fits with **C**. It’s because of their shapes, like jigsaw pieces.', at: 'Letters' },
      ] },
      { t: 'What the letters say', cam: [-8, 6, 8.5], set: { open: 0, copy: 0, slip: 0 }, say: [
        { x: 'Cells read the letters **three at a time**. Each three means one building block of a protein.', at: 'Letters' },
        { x: 'Proteins then do nearly everything: muscle, hair, and the machines that copy DNA. A **gene** is the recipe for one or more of them.' },
      ], ex: { q: 'Why three letters, and not two?', a: ['Proteins use 20 different building blocks.', 'With 2 letters: 4 × 4 = 16 words. Not enough.', 'With 3 letters: 4 × 4 × 4 = 64 words. Plenty.'], so: 'Three is the smallest that works. The spare words mean the same as others, so some typing mistakes do no harm.' } },
      { t: 'Unzip', cam: [0, 4, 10], set: { open: 0, copy: 0, slip: 0 }, say: [
        { x: 'To copy it, a tiny **machine** runs along and pulls the strands apart.', at: 'Unzipper', from: { open: 0 }, to: { open: 0.7 } },
        { x: 'Look at one side alone. You can work out the other: wherever there’s an A, it **must** have been T.', at: 'Letters', from: { open: 0.6 }, to: { open: 1 } },
      ] },
      { t: 'Fill in the blanks', cam: [0, 4, 10.5], set: { open: 1, copy: 0, slip: 0 }, say: [
        { x: 'Loose letters float all around. Another machine clicks the right ones **into place**.', at: 'Letters', from: { copy: 0 }, to: { copy: 1 } },
        { x: 'Now there are **two** complete copies. Each is half old and half new.', at: 'Backbone', to: { copy: 1 } },
      ] },
      { t: 'When it goes wrong', cam: [-4, 4, 8.5, -1, -0.5, 0], set: { open: 1, copy: 1, slip: 0 }, say: [
        { x: 'Sometimes a **wrong letter** slips in. Look for the red one. That’s a mutation.', at: 'Backbone', to: { slip: 1 } },
        { x: 'After checking, only about **one in a billion** letters is wrong. Most do nothing. Some cause disease.', to: { slip: 1 } },
        { x: 'And now and then one **helps**. Without mistakes, nothing could evolve.', to: { slip: 1 } },
      ] },
    ],
    points: ['DNA is two strands joined by pairs of letters', 'A pairs only with T, and G only with C', 'Three letters code for one protein building block', 'The strands separate, and each is a template', 'Mistakes are rare, and are called mutations'],
    quiz: { q: 'One strand reads A-A-G-C-T. What does the other one read, letter for letter?', a: ['A-A-G-C-T', 'T-T-C-G-A', 'G-G-A-T-C', 'U-U-G-C-U'], right: 1, why: 'Swap each letter for its partner: A↔T and G↔C. That’s all the copying machine does.' },
    build: 'DNA can store data: all of YouTube could fit in a small box. What would you store in it, and what would stop it being useful today?',
    more: ['How does CRISPR edit DNA?', 'Why do identical twins differ?', 'How do DNA tests find relatives?'],
    fine: 'Real copying runs in opposite directions on the two strands, and one side is made in short pieces.',
  },
  {
    id: 'neuron', area: 'living', name: 'Nerve signals', ask: 'how a nerve cell sends a message',
    hook: 'A brain cell can’t shout louder. It can only say the same thing more often.',
    nudge: 'What travels along a nerve? How does it get to the next cell?',
    gist: 'A nerve cell adds up what it hears. Past a limit it fires, and a pulse runs down its wire like falling dominoes. At the end, chemicals cross a gap to the next cell.',
    steps: [
      { t: 'Listening', cam: [8, 10, 8.5, -1.2, 0.2, 0], set: { input: 0.1, wrap: 1 }, say: [
        { x: 'Each **cell** listens to thousands of others at once. Some say “go”, and some say “don’t”.', at: 'Cell body' },
        { x: 'It adds them up. Below a limit, **nothing** happens.', at: 'Cell body', from: { input: 0 }, to: { input: 0.45 } },
        { x: 'Above it, the cell **fires**. There’s no half-signal. Stronger input just makes it fire more often.', at: 'Cell body', from: { input: 0.3 }, to: { input: 1 } },
      ] },
      { t: 'Falling dominoes', cam: [0, 10, 8, -0.4, 0.1, 0], set: { input: 0.2, wrap: 1 }, say: [
        { x: 'The **axon** has millions of tiny gates in its skin, and more sodium outside than in.', at: 'Axon' },
        { x: 'When gates open, charged sodium **rushes in**. That makes the next gates open, and so on down the line.', at: 'Signal', act: 'fire' },
        { x: 'So nothing travels the whole way. Each patch sets off the **next**, and every domino falls just as hard as the first.', at: 'Signal', act: 'fire' },
      ] },
      { t: 'Insulation makes it jump', cam: [4, 8, 8, -0.4, 0.1, 0], set: { input: 0.2, wrap: 1 }, say: [
        { x: 'Many axons are wrapped in fat, called **myelin**. The signal jumps from gap to gap, at up to 120 metres a second.', at: 'Insulation', act: 'fire' },
        { x: 'Without it, it **crawls** at about 1 metre a second.', at: 'Axon', to: { wrap: 0 }, act: 'fire' },
      ], ex: { q: 'How much does it matter? Your toe is about 1.5 m from your brain.', a: ['Wrapped, at 100 m/s: 1.5 ÷ 100 = 0.015 seconds.', 'Bare, at 1 m/s: 1.5 ÷ 1 = 1.5 seconds.', 'Stub your toe: touch arrives on fast wires, and dull pain on slow ones.'], so: 'That’s why you feel the bump first, and have a moment to think “this is going to hurt”.' } },
      { t: 'Crossing the gap', cam: [14, 10, 5.8, 2.1, 0, 0], set: { input: 0.9, wrap: 1 }, say: [
        { x: 'Cells don’t quite touch. At the end are **bubbles** full of a chemical.', at: 'Bubbles' },
        { x: 'The signal makes some of them burst open, and the **chemical** drifts across.', at: 'Chemical messenger', to: { input: 0.9 } },
        { x: 'It fits into the **next cell** and adds one more “go” or “don’t” to its total.', at: 'Next cell' },
      ] },
      { t: 'Why this matters', cam: [6, 10, 10], set: { input: 0.9, wrap: 1 }, say: [
        { x: 'Many medicines and drugs work **in that gap**. Caffeine blocks a “slow down” signal. Painkillers quieten others.', at: 'Chemical messenger' },
        { x: 'And gaps that are used often get **stronger**. That’s most of what learning is.', at: 'End of the wire' },
      ] },
    ],
    points: ['A cell adds up signals from many others', 'Past a limit it fires, all or nothing', 'Gates open one after another along the axon', 'Insulation makes the signal much faster', 'Chemicals carry it across the gap to the next cell'],
    quiz: { q: 'A gentle touch and a hard press use the same nerve. How does your brain tell them apart?', a: ['The pulse is bigger', 'The pulses come more often', 'The pulse is faster', 'The pulse changes colour'], right: 1, why: 'Every pulse is the same size. A harder press makes the cell fire more often, and gets more cells to join in.' },
    build: 'Your reaction time is mostly nerves and thinking. Design a fair home test for it, using only a ruler. What would you change to improve your score?',
    more: ['How do painkillers work?', 'What is a brain zap or a migraine?', 'How is an AI “neuron” different?'],
    fine: 'Potassium, which resets the axon after each pulse, isn’t shown.',
  },
  {
    id: 'gut', area: 'living', name: 'Digestion', ask: 'what happens to food after you swallow',
    hook: 'Food inside your gut isn’t really inside you yet.',
    nudge: 'Where does food actually enter your body? What does each part do?',
    gist: 'Your gut is a long tube that breaks food into single molecules. Only then can they pass through the wall of the small intestine into your blood.',
    steps: [
      { t: 'Smash it up', cam: [6, 4, 9.5, 0, 0.6, 0], set: { go: 0.01 }, say: [
        { x: 'Your **teeth** break food into small pieces. More surface means chemicals can work faster.', at: 'Mouth' },
        { x: 'Muscles in the **food pipe** squeeze it down in a wave. It would work even if you stood on your head.', at: 'Food pipe', from: { go: 0.01 }, to: { go: 0.09 } },
      ] },
      { t: 'The acid bath', cam: [8, 6, 6.5, 0.2, 0.8, 0], set: { go: 0.13 }, say: [
        { x: 'The **stomach** churns food with acid strong enough to dissolve some metals. It kills germs and unfolds proteins.', at: 'Stomach' },
        { x: 'Why doesn’t it digest itself? A layer of **slime** protects it, and it replaces its lining every few days.', at: 'Stomach' },
        { x: 'After 2 to 4 hours, you have **soup**. Very little has been absorbed so far.', at: 'Food', from: { go: 0.11 }, to: { go: 0.18 } },
      ] },
      { t: 'The real work', cam: [4, 4, 7, 0, -0.5, 0.2], set: { go: 0.3 }, say: [
        { x: 'In the **small intestine**, scissor-like chemicals called enzymes cut food into single molecules.', at: 'Small intestine', from: { go: 0.2 }, to: { go: 0.35 } },
        { x: 'The **liver** sends bile, which breaks fat into tiny drops. It works like soap.', at: 'Liver' },
        { x: 'Now they’re small enough to go **through the wall** and into your blood. This is the moment food becomes part of you.', at: 'Nutrients', from: { go: 0.3 }, to: { go: 0.5 } },
      ], ex: { q: 'How big is the wall they pass through?', a: ['A plain tube 6 m long and 2.5 cm wide: 3.14 × 0.025 × 6 ≈ 0.5 m².', 'It has folds: about 3 times more.', 'The folds have tiny fingers: about 7 times more again.', 'The fingers have even tinier ones: about 10 to 20 times more.'], so: '0.5 × 3 × 7 × 10 ≈ 100 m². Newer measurements say closer to 30 m², which is still half a badminton court.' } },
      { t: 'Get the water back', cam: [0, 4, 8, 0, -0.8, 0], set: { go: 0.7 }, say: [
        { x: 'The **large intestine** takes back most of the water. Rush it, and you get diarrhoea.', at: 'Large intestine', from: { go: 0.62 }, to: { go: 0.85 } },
        { x: 'Trillions of **bacteria** live here. They eat the fibre you can’t digest, and make things your gut wall lives on.', at: 'Large intestine' },
        { x: 'What’s left is water, bacteria and fibre. It takes one to three **days** in all.', at: 'Food', from: { go: 0.85 }, to: { go: 1 } },
      ] },
    ],
    points: ['Chewing and churning break food into small pieces', 'Acid in the stomach kills germs and starts on protein', 'Enzymes cut food into single molecules', 'Those pass through the small intestine’s wall into blood', 'The large intestine takes back water, and bacteria eat fibre'],
    quiz: { q: 'You eat sugar and wholegrain bread with the same number of calories. Why does the bread keep you full longer?', a: ['Bread is heavier', 'It has to be cut up first, so sugar enters your blood slowly', 'Bread isn’t absorbed', 'Sugar skips the stomach'], right: 1, why: 'Sugar is nearly ready to absorb. Starch locked in whole grains takes time to cut apart, so it arrives as a trickle and not a flood.' },
    build: 'You’re often exhausted after school. Plan one snack that gives slow energy. What’s in it, and why would it be absorbed slowly?',
    more: ['Why does my stomach rumble?', 'What does gut bacteria do to my mood?', 'Why does spicy food burn twice?'],
    fine: 'The tube is shortened and untangled so you can follow it. Times vary a lot between people and meals.',
  },
  {
    id: 'kidney', area: 'living', name: 'Kidneys', ask: 'how your kidneys clean your blood',
    hook: 'Your kidneys throw almost everything away, then pick out what they want to keep.',
    nudge: 'How can something filter out poisons it has never seen before?',
    gist: 'They squeeze everything small out of your blood, then take back what’s useful. Anything they don’t recognise is left behind, and that becomes urine.',
    steps: [
      { t: 'Tip out the drawer', cam: [0, 6, 8, -1, 0.7, 0], set: { drink: 0.5 }, say: [
        { x: 'Blood goes into a knot of **leaky vessels**, under pressure.', at: 'Filter' },
        { x: 'Everything **small** is pushed out: water, sugar, salt and waste.', at: 'Cup' },
        { x: '**Blood cells** and big proteins don’t fit through the holes, so they stay.', at: 'Blood cells' },
      ], ex: { q: 'How often is all your blood plasma filtered?', a: ['Your kidneys filter about 180 litres a day.', 'You have about 3 litres of plasma, the liquid part of blood.', '180 ÷ 3 = 60.'], so: 'About 60 times a day. If none of it were taken back, you’d run dry in under half an hour.' } },
      { t: 'Put back what you want', cam: [6, 6, 8.5, 0.9, -0.2, 0], set: { drink: 0.5 }, say: [
        { x: 'The liquid flows down a **long tube**. Its walls have pumps that grab useful things.', at: 'Long tube' },
        { x: '**Sugar**: all of it goes back into the blood.', at: 'Sugar' },
        { x: '**Water**: about 99% goes back.', at: 'Water' },
        { x: '**Waste**: mostly left behind.', at: 'Waste (urea)' },
      ] },
      { t: 'Why it’s so clever', cam: [0, 8, 10], set: { drink: 0.5 }, say: [
        { x: 'Imagine cleaning a drawer by hunting for rubbish. You’d have to know every kind of rubbish there is.', at: 'Waste (urea)' },
        { x: 'It’s easier to **tip everything out** and put back only what you want. Then even a brand new poison gets thrown away.', at: 'Long tube' },
      ] },
      { t: 'Saving water', cam: [-4, 6, 9, 0.6, -0.3, 0], set: { drink: 0.5 }, say: [
        { x: 'Drink little, and a hormone tells the tube to take back **more** water. Urine is dark and there isn’t much.', at: 'Water', from: { drink: 0.5 }, to: { drink: 0 } },
        { x: 'Drink a lot, and the extra is let go. Urine is **pale**.', at: 'Water', from: { drink: 0 }, to: { drink: 1 } },
        { x: 'So colour is a free test. **Pale yellow** is about right. Very dark means drink.', to: { drink: 0.6 } },
      ] },
      { t: 'When they fail', cam: [4, 8, 10], set: { drink: 0.5 }, say: [
        { x: 'Too much sugar in the blood **overwhelms** the pumps, and some ends up in urine. That’s how doctors first spotted diabetes.', at: 'Sugar' },
        { x: 'Over years, high sugar and high blood pressure wear out the **filters**. They don’t grow back, and you may feel nothing until most are gone. Diabetes is the main cause of kidney failure in Singapore.', at: 'Filter' },
      ] },
    ],
    points: ['Blood is squeezed through a leaky filter', 'Small things go out; cells and proteins stay', 'Useful things are pumped back into the blood', 'What’s left becomes urine', 'The amount of water taken back depends on how much you drink'],
    quiz: { q: 'Doctors find protein in someone’s urine. What does that suggest?', a: ['They ate too much meat today', 'The filter is damaged, so big things are getting through', 'They drank too much water', 'The pumps are working too well'], right: 1, why: 'Proteins should be too big to leave. If they’re in the urine, the holes have got bigger. It’s an early warning sign.' },
    build: 'Most students don’t drink enough at school. Design something that works without an app or a nagging teacher. How would you measure if it worked?',
    more: ['How does a dialysis machine work?', 'Can I drink too much water?', 'Why do astronauts recycle urine?'],
    fine: 'One filter of about two million is shown, and some steps in the tube are left out.',
  },
  {
    id: 'tides', area: 'living', name: 'Tides', ask: 'why there are two high tides a day',
    hook: 'The Moon pulls the sea towards it. So why is there also a high tide on the far side of the Earth?',
    nudge: 'One bulge faces the Moon. What makes the other one?',
    gist: 'The Moon pulls the near side of Earth more than the middle, and the middle more than the far side. That difference stretches the sea into two bulges, and Earth spins you through both.',
    steps: [
      { t: 'Closer means stronger', cam: [0, 22, 10.5], set: { hour: 0, moon: 0, sun: 0, pull: 1 }, say: [
        { x: 'The **Moon’s** gravity pulls on all of Earth.', at: 'Moon' },
        { x: 'But gravity fades with distance. The near side is pulled **most**, the middle less, and the far side least.', at: 'Moon’s pull', to: { pull: 1 } },
      ] },
      { t: 'A stretch makes two bulges', cam: [6, 26, 9], set: { hour: 0, moon: 0, sun: 0, pull: 1 }, say: [
        { x: 'Water on the near side is pulled **ahead** of the Earth. That’s one bulge.', at: 'Water', to: { pull: 1 } },
        { x: 'On the far side, the Earth is pulled more than the water. So the water is **left behind**. That’s the other.', at: 'Water', to: { pull: 1 } },
        { x: 'Think of three runners holding an elastic band: fast, medium and slow. The band stretches at **both** ends.', at: 'Moon’s pull', to: { pull: 1 } },
      ] },
      { t: 'You move, not the bulges', cam: [0, 40, 10.5], set: { hour: 0, moon: 0, sun: 0, pull: 0 }, say: [
        { x: 'The bulges stay lined up with the Moon while Earth **spins** underneath.', at: 'Earth', from: { hour: 0 }, to: { hour: 24 } },
        { x: 'So each day you’re carried through **two** high tides and two low ones.', at: 'You', from: { hour: 0 }, to: { hour: 12 } },
      ], ex: { q: 'High tide is at 9:00 am today. When is it tomorrow morning?', a: ['Earth takes 24 hours to turn once.', 'Meanwhile, the Moon has moved on: one full circle in about 29.5 days.', '24 hours ÷ 29.5 ≈ 0.81 hours, or about 50 minutes to catch up.'], so: 'About 9:50 am. Tides come roughly 50 minutes later each day.' } },
      { t: 'The Sun joins in', cam: [0, 46, 12.5, -0.6, 0, 0], set: { hour: 0, moon: 0, sun: 1, pull: 0 }, say: [
        { x: 'The **Sun** stretches the sea too, about half as much.', at: 'Sun', to: { sun: 1 } },
        { x: 'At new and full moon they’re **in line** and add up. Those are the biggest tides.', at: 'Moon', from: { moon: 0.25 }, to: { moon: 0.5 } },
        { x: 'At half moon they’re at **right angles** and partly cancel. Tides are small.', at: 'Moon', from: { moon: 0.5 }, to: { moon: 0.75 } },
      ] },
      { t: 'Real coasts are messy', cam: [-10, 24, 9.5], set: { hour: 6, moon: 0.1, sun: 1, pull: 0 }, say: [
        { x: 'In the open ocean the tide is only about **half a metre**. Coasts and bays funnel it.', at: 'Water' },
        { x: 'Singapore’s can reach about **3 metres**. A bay in Canada gets up to 16.', at: 'Water level where you are', from: { hour: 0 }, to: { hour: 24 } },
      ] },
    ],
    points: ['The Moon pulls nearer things harder', 'The difference stretches the sea', 'So there’s a bulge on the near side and the far side', 'Earth’s spin carries you through both each day', 'When Sun and Moon line up, tides are bigger'],
    quiz: { q: 'If Earth stopped spinning but the Moon kept going round, how often would you have high tide?', a: ['Never', 'About twice a month', 'Twice a day', 'Once a year'], right: 1, why: 'The bulges follow the Moon. It takes about a month to circle, so each of the two bulges would pass you once in that time.' },
    build: 'The tide is free, totally predictable energy. Where in Singapore could you use it, even for something small?',
    more: ['Why does the Moon always show us the same face?', 'Is the Moon moving away?', 'How do tidal power stations work?'],
    fine: 'Real water sloshes around continents and lags behind these neat bulges. They’re drawn enormously too tall.',
  },
  {
    id: 'rainbow', area: 'living', name: 'Rainbows', ask: 'how a rainbow forms',
    hook: 'Nobody else sees the same rainbow as you.',
    nudge: 'What does a raindrop do to light? Why a curve? Where does the Sun have to be?',
    gist: 'Each raindrop bends sunlight, bounces it off the back and bends it again. Each colour comes out at a slightly different angle, so you see each one from different drops.',
    steps: [
      { t: 'In, bounce, out', cam: [0, 4, 9.5], set: { hit: 0.86, split: 0.3 }, say: [
        { x: '**Sunlight** is every colour mixed together.', at: 'Sunlight' },
        { x: 'When it enters a **raindrop**, it slows down and bends. Some bounces off the back, and it bends again on the way out.', at: 'Raindrop' },
        { x: 'So it comes back **towards** the Sun’s side. That’s why the Sun must be behind you.', at: 'You' },
      ] },
      { t: 'Colours split', cam: [-6, 2, 7.5, 0.3, -0.3, 0], set: { hit: 0.86, split: 0.3 }, say: [
        { x: 'Blue light bends a little **more** than red. That’s the only difference.', at: 'Blue end', from: { split: 0.3 }, to: { split: 1 } },
        { x: 'So red leaves at about **42°** from the incoming light, and violet at about **40°**.', at: 'Red end', to: { split: 1 } },
      ] },
      { t: 'Why 42°?', cam: [0, 4, 9], set: { hit: 0.1, split: 0.3 }, say: [
        { x: 'Light hits a drop **everywhere**, and leaves at all sorts of angles.', at: 'Sunlight', from: { hit: 0.05 }, to: { hit: 0.6 } },
        { x: 'Move the ray up, and the angle grows. Then near **42°** it stops and turns back.', at: 'Red end', from: { hit: 0.5 }, to: { hit: 0.97 } },
        { x: 'At that turning point, lots of rays leave at nearly the **same** angle. They pile up, and that’s bright enough to see.', at: 'Red end', from: { hit: 0.97 }, to: { hit: 0.86 } },
      ] },
      { t: 'Why it’s a curve', cam: [10, 8, 10, -0.8, -0.5, 0], set: { hit: 0.86, split: 1 }, say: [
        { x: 'You see red from every drop that’s 42° away from the **shadow of your head**. All the points at one angle make a **circle**.', at: 'Rainbow' },
        { x: 'The ground hides the lower half. From a plane, you can see the **whole ring**.', at: 'Rainbow' },
        { x: 'Someone next to you has a different shadow, so a different circle, from **different drops**. And you can never reach its end.', at: 'You' },
      ], ex: { q: 'Can there be a rainbow at noon in Singapore?', a: ['The top of a rainbow is 42° minus the height of the Sun above the horizon.', 'At noon here, the Sun is usually 65° or higher.', '42 − 65 = −23°, which is below the horizon.'], so: 'No. Look when the Sun is lower than 42°: before about 10 am, or after about 4 pm.' } },
    ],
    points: ['Light bends as it enters a raindrop', 'It bounces off the back and bends again going out', 'Each colour leaves at a slightly different angle', 'The Sun must be behind you, and fairly low', 'All drops at 42° from your head’s shadow make a circle'],
    quiz: { q: 'You see a rainbow in the evening. Which way are you facing?', a: ['West, towards the Sun', 'East, away from the Sun', 'Straight up', 'It could be any direction'], right: 1, why: 'The Sun sets in the west and must be behind you. So you’re facing east.' },
    build: 'Make a rainbow appear on your wall using only things at home. What did you use as the raindrop? How could it be sharper?',
    more: ['Why is there sometimes a second rainbow?', 'How does a prism work?', 'Why is the sky darker between two rainbows?'],
    fine: 'The splitting is exaggerated about 8 times, so the colours are easier to see. The path of the light is calculated.',
  },
  {
    id: 'plates', area: 'living', name: 'Volcanoes', ask: 'why volcanoes form where they do',
    hook: 'Volcanoes aren’t holes down to a sea of lava. There isn’t one.',
    nudge: 'If the rock below is solid, where does lava come from? Why are volcanoes in lines?',
    gist: 'The rock under us is hot but solid. Where one plate sinks under another, water squeezed out of it makes the rock above melt, and that melt rises.',
    steps: [
      { t: 'The ground is moving', cam: [8, 12, 10.5], set: { time: 0.2, water: 1 }, say: [
        { x: 'Earth’s shell is broken into about 15 big **plates**.', at: 'Ocean plate' },
        { x: 'Under them is the **mantle**. It’s hot, solid rock, but over millions of years it flows like very stiff toffee.', at: 'Mantle' },
        { x: 'Hot rock rises and cool rock **sinks**. Sinking plates drag the rest along behind them.', at: 'Slow currents', from: { time: 0.1 }, to: { time: 0.9 } },
      ], ex: { q: 'How long does it take to open an ocean?', a: ['The Atlantic is about 5,000 km wide. That’s 500,000,000 cm.', 'It widens by about 2.5 cm a year, as fast as fingernails grow.', '500,000,000 ÷ 2.5 = 200,000,000.'], so: 'About 200 million years. Rocks from both sides really are about that old.' } },
      { t: 'Pulled apart', cam: [-6, 12, 7.5, -1.5, -0.1, 0], set: { time: 0.2, water: 1 }, say: [
        { x: 'Here plates move **apart**. Hot rock rises to fill the gap.', at: 'Gap in the sea floor' },
        { x: 'As it rises there’s less weight on it, and that lets it **melt**. It hardens into new sea floor.', at: 'Ocean plate', from: { time: 0.1 }, to: { time: 0.7 } },
        { x: 'The stripes show age. They’re the same on both sides, and that’s how scientists **proved** the sea floor moves.', at: 'Ocean plate', from: { time: 0 }, to: { time: 0.5 } },
      ] },
      { t: 'Pushed under', cam: [6, 8, 7.5, 1, -0.3, 0], set: { time: 0.3, water: 1 }, say: [
        { x: 'When an ocean plate meets a **continent**, the heavier ocean plate goes underneath.', at: 'Continent', from: { time: 0.1 }, to: { time: 0.8 } },
        { x: 'It’s soaked with **sea water**, locked inside its minerals. Deep down, the heat drives it out.', at: 'Ocean plate' },
        { x: 'Water makes rock melt at a **lower** temperature, like salt on ice. So the hot rock above turns to melt.', at: 'Melted rock', to: { water: 1 } },
        { x: 'Take the water away, and **no volcano**.', at: 'Volcano', to: { water: 0 } },
      ] },
      { t: 'Boom or ooze?', cam: [10, 14, 6.5, 1.7, 0.6, 0], set: { time: 0.5, water: 1 }, say: [
        { x: 'Melt is lighter than rock, so it **rises**. Gas is dissolved in it, like in a fizzy drink.', at: 'Melted rock' },
        { x: 'Near the top, the pressure drops and the gas **bursts out**. If the melt is sticky, it traps the gas, and the volcano explodes.', at: 'Volcano' },
        { x: 'In Hawaii the lava is runny, so gas escapes easily and it mostly **flows**.', at: 'Volcano' },
      ] },
      { t: 'Why not Singapore', cam: [8, 16, 11], set: { time: 0.5, water: 1 }, say: [
        { x: 'The line where a plate sinks runs along **Sumatra and Java**. That’s why Indonesia has more than 100 active volcanoes.', at: 'Volcano' },
        { x: 'Singapore sits hundreds of kilometres back from that line. We get **tremors** and ash, not eruptions.', at: 'Continent' },
      ] },
    ],
    points: ['Earth’s shell is broken into moving plates', 'The mantle beneath is solid but flows slowly', 'Where plates part, rock melts as pressure drops', 'Where one sinks, water from it makes rock melt', 'Trapped gas in sticky melt makes explosions'],
    quiz: { q: 'You find a long, curved line of islands that are all volcanoes. What’s probably next to it?', a: ['A river', 'A deep trench where a plate is sinking', 'A desert', 'The centre of a plate'], right: 1, why: 'The trench is where the plate bends down. Volcanoes form in a line above the depth where it lets go of its water. Japan and Indonesia both look like this.' },
    build: 'Millions live beside active volcanoes because the soil is rich. Design a warning system for a village with no internet.',
    more: ['What makes an eruption predictable?', 'Why is Hawaii in the middle of a plate?', 'Could a volcano change the weather?'],
    fine: 'Heights and speeds are exaggerated, and the currents in the mantle are far less tidy.',
  },
  {
    id: 'quake', area: 'living', name: 'Earthquakes', ask: 'why earthquakes happen suddenly',
    hook: 'The plates never stop moving. It’s the edges that get stuck.',
    nudge: 'If plates move slowly, why is an earthquake fast? Where’s the energy before it happens?',
    gist: 'Plates creep along, but their edges are locked by friction. The land bends like a ruler for decades. When it finally slips, all of that springs back in seconds.',
    steps: [
      { t: 'Stuck at the edge', cam: [0, 42, 9.5], set: { years: 0, grip: 0.8 }, say: [
        { x: 'Two **plates** slide past each other, a few centimetres a year.', at: 'Left plate' },
        { x: 'At the **fault** they’re pressed together so hard that friction locks them.', at: 'Fault' },
        { x: 'But the rest keeps moving. So watch the **road**: the land bends.', at: 'Road', from: { years: 0 }, to: { years: 120 } },
      ] },
      { t: 'Snap', cam: [4, 38, 9.5], set: { years: 120, grip: 0.8 }, say: [
        { x: 'Bending rock stores energy, like a **bent ruler**.', at: 'Road', from: { years: 20 }, to: { years: 135 } },
        { x: 'In the end the push beats the friction, and it **slips**. A hundred years of movement happens in seconds.', at: 'Fault', from: { years: 110 }, to: { years: 160 } },
        { x: 'Then it locks, and starts **all over again**.', at: 'Road', from: { years: 150 }, to: { years: 260 } },
      ], ex: { q: 'A fault moves 4 cm a year and has been locked for 150 years. How far could it jump?', a: ['4 × 150 = 600 cm.'], so: 'Up to 6 metres, all at once. That’s the sort of slip behind a very big earthquake.' } },
      { t: 'Two kinds of shaking', cam: [14, 34, 10], set: { years: 110, grip: 0.8 }, say: [
        { x: 'The slip sends out waves. The **fast** ones push and pull. They arrive first, and do less harm.', at: 'Fast, gentle waves', from: { years: 110 }, to: { years: 160 } },
        { x: 'The **slow** ones shake things side to side. They’re the ones that bring buildings down.', at: 'Slow, strong waves', from: { years: 110 }, to: { years: 160 } },
        { x: 'Phones in Japan use the gap between them. The first wave triggers a warning that can arrive **seconds** before the strong one.', at: 'House', from: { years: 110 }, to: { years: 160 } },
      ] },
      { t: 'The scale is sneaky', cam: [0, 40, 10], set: { years: 60, grip: 1 }, say: [
        { x: 'Each step up, say from 6 to 7, means about **32 times** more energy.', at: 'Fault', from: { years: 20 }, to: { years: 165 } },
        { x: 'Two steps is about **1,000 times**. So lots of small quakes can’t “use up” a big one.', to: { years: 200 } },
      ] },
      { t: 'Why we can’t predict them', cam: [-8, 36, 10], set: { years: 130, grip: 0.6 }, say: [
        { x: 'We can measure how **bent** the land is. We can’t see how strong the friction is, kilometres down.', at: 'Fault', from: { grip: 1 }, to: { grip: 0.4 } },
        { x: 'So scientists give **chances**, not dates: “likely in the next 30 years”. Anyone who gives you a day is guessing.' },
      ] },
    ],
    points: ['Plates move slowly and steadily', 'Friction locks their edges together', 'The land bends and stores energy', 'When it slips, that energy is let go in seconds', 'Fast gentle waves arrive before slow strong ones'],
    quiz: { q: 'Two towns feel a quake. In one, there are 2 seconds between the first jolt and the strong shaking. In the other it’s 20. Which is closer?', a: ['The one with 20 seconds', 'The one with 2 seconds', 'They’re equally far', 'You can’t tell'], right: 1, why: 'The faster wave pulls further ahead the longer they travel. A short gap means they haven’t gone far. It’s like counting between lightning and thunder.' },
    build: 'You have 10 seconds of warning. Design what should happen automatically in a school, a train and a hospital.',
    more: ['What causes a tsunami?', 'How do buildings survive earthquakes?', 'Can Singapore feel earthquakes?'],
    fine: 'Real faults are rough and slip in patches, and they don’t repeat as regularly as this.',
  },
];
