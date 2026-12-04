// ============================================================================
// YOUR PORTFOLIO CONTROL CENTER
// Drop your real files into `public/media/` (e.g. `public/media/reel-1.mp4`)
// and update the paths below. Leave `video: ''` to display the cover image.
// ============================================================================

export const PROFILE = {
    moniker: 'PAJI.SHOTS // ARCHIVE',
    role: 'CINEMATOGRAPHER & VISUAL STORYTELLER',
    location: 'PUNJAB, INDIA · 32.04° N 75.41° E',
    heroHeadlineTop: 'Making the',
    heroHeadlineBottom: 'ordinary feel like film.',
    heroSubtext:
        'No cinema rig. Just an iPhone 17 Pro, a 24fps shutter, natural shadows, and hours of obsession in the edit.',
    // Optional: Add a short compressed .mp4 loop for the full-screen Hero background
    heroVideo: 'https://res.cloudinary.com/craftingbugs/video/upload/v1796373011/Reverie_1_l7eodw.mp4',
    heroFallbackImage:
        '/media/fallback.png',
    manifesto:
        'I don’t charge corporate rates—I’m building my visual voice. If you’re a musician, writer, dancer, or creator with an honest story to tell, let’s shoot something together.',
    email: 'abhinav210702@gmail.com',
    socials: [
        { label: 'INSTAGRAM', url: 'https://www.instagram.com/paji.shots?jplx=MXc4MGgyZ3p6ZDhqeg%3D%3D&utm_source=qr' },
    ],
};

// 1. AMBIENT SOUNDSCAPES ("SOUND ON" STRIP)
// Drop short ambient .mp3 loops into `public/media/audio/` to make them playable
export const SOUNDSCAPES = [
    {
        id: 'rain',
        label: '01 // FILM SCORE',
        description: 'Energetic Film Score + Orchestra',
        audioSrc: '/media/Berenice, HWV 38 Overture - Academy of St Martin in the Fields.mp3', // e.g., '/media/audio/monsoon.mp3'
    },
    {
        id: 'room',
        label: '02 // Night Ambience',
        description: 'Cricket sound in the forest',
        audioSrc: '/media/night.mp3', // e.g., '/media/audio/room-tone.mp3'
    },
    {
        id: 'tape',
        label: '03 // 35MM PROJECTOR',
        description: 'Mechanical shutter whir + warm vinyl hiss',
        audioSrc: '/media/35mm.mp3', // e.g., '/media/audio/projector.mp3'
    },
];

// 2. SELECTED REELS (HORIZONTAL CONTACT SHEET + MOOD FILTER)
// Available moods: 'ALL', 'NOCTURNE', 'NOSTALGIA', 'GOLDEN', 'MONOCHROME'
// 2. SELECTED REELS (CLEAN & MINIMAL: TITLE, FAVORITE FRAME, DESCRIPTION)
export const REELS = [
    {
        id: '01',
        title: 'WHY I STARTED?',
        mood: 'STORYTELLING',
        favoriteFrame:
            '/media/stills/clockshot.jpg', // Replace with '/media/frame-01.jpg'
        video: 'media/Clock Shot.mp4', // Optional: '/media/reel-01.mp4'
        description:
            'Clock reflection shot is my favorite shot of this video. It was inspired from a punjabi music video "Kavita" by Arjan Dhillon. It was hardly a 1 second shot in that music video, but gave me an idea on how I can use it in my own video.',
    },
    {
        id: '02',
        title: 'NEWTON FIRST LAW OF MOTION',
        mood: 'STORYTELLING',
        favoriteFrame:
            '/media/stills/newtonlaw.jpg', // Replace with '/media/frame-02.jpg'
        video: '',
        description:
            'The idea of this video came as a result of procrastination. I was being lazy for past few months and when I started working again, the fountain of ideas blew in my mind. This video have multiple creative and fun shots such as hero shot (opening), the POV shot of me sticking paper on the wall.',
    },
    {
        id: '03',
        title: 'THEIF OF JOY',
        mood: 'STORYTELLING',
        favoriteFrame:
            '/media/stills/theif_of_joy.jpg', // Replace with '/media/frame-03.jpg'
        video: '',
        description:
            'The story flows as a doubt in my own mind that I am not happy even after achieving thing that I never had thought of in my life. This video is my way to unstrangle the thoughts in my mind. The favourite shot is POV spoon shot of me eating the waffle.',
    },
    {
        id: '04',
        title: 'EYE SKETCHING',
        mood: 'CINEMATOGRAPHY',
        favoriteFrame:
            '/media/stills/eyesketch.jpg', // Replace with '/media/frame-04.jpg'
        video: '',
        description:
            'It is a video of me drawing a eye sketch cinematically. There are plenty of shots and new things I tried to add. Such as cutout transitions, flash transitions. I worked mainly on the sound design of this video.',
    },
    {
        id: '04',
        title: 'EYE WITHOUT A FACE',
        mood: 'CINEMATOGRAPHY',
        favoriteFrame:
            '/media/stills/eyes.png', // Replace with '/media/frame-04.jpg'
        video: '',
        description:
            'I shot & edited this because on that day the song "EYES WITHOUT A FACE" was trendy and viral, Also had to practice some new creative angles and lamps that I purchased.',
    },
    {
        id: '04',
        title: 'TALENT IS PERSUADE INTEREST',
        mood: 'CINEMATOGRAPHY',
        favoriteFrame:
            '/media/stills/talent.png', // Replace with '/media/frame-04.jpg'
        video: '',
        description:
            'Recently, watched a video of Bob Ross in which he was talking about the talent and how can one have it if he is willing enough to practice with discipline.',
    },

];

// 3. ANATOMY OF A FRAME (DIY SETUP + RAW LOG VS. FINAL GRADE)
export const FRAME_BREAKDOWN = {
    title: 'NO BUDGET. JUST DIRECTIONAL LIGHT.',
    description:
        'A behind-the-scenes look at how a small windowless room, a single warm practical lamp, and flat Apple Log footage turn into a cinema frame.',
    btsImage:
        '/media/setup.webp',
    btsCaption: 'THE SETUP: iPhone 17 Pro on a basic tripod + 1 desk lamp + 2 ambient lamps.',
    btsSpecs: ['LIGHT: 2700K PRACTICAL LAMP', 'CODEC: APPLE PRORES 422', 'SHUTTER: 180° (1/48s)'],
    // Replace both with your actual ungraded (raw) and graded stills of the same shot!
    rawLogImage:
        '/media/stills/newtonlaw_log.jpg',
    finalGradeImage:
        '/media/stills/newtonlaw.jpg',
    gradeNotes: '6-Node Pipeline: White Balance → Exposure → Saturation → RGB Curves → Color Space Transform → LUT.',
    btsGearList: [],
};

// 4. DRAGGABLE LIGHT-TABLE / VISUAL DIARY (B-SIDES & STILLS)
export const LIGHT_TABLE_PRINTS = [
    {
        id: 'print-1',
        title: '10:11 AM // HAWK',
        note: 'A beautiful shot of a Hawk looking straight into my eyes.',
        rotation: -4,
        image: '/media/hawk.JPG',
    },
    {
        id: 'print-2',
        title: 'Golden Temple // 100MM ',
        note: 'The composition and grade are the USPs of the photo.',
        rotation: 3,
        image: '/media/goldentemple.JPG',
    },
    {
        id: 'print-3',
        title: 'War Statue',
        note: 'This picture tells a story of a Sikh warrior in war.',
        rotation: -2,
        image: '/media/gallughara.JPG',
    },
    {
        id: 'print-4',
        title: '27 Nov 2025 @ 9:19 AM',
        note: 'My favourite photo of a piegon taking a flight.',
        rotation: 5,
        image: '/media/piegon.JPG',
    },
];

// 5. VISUAL DNA & INFLUENCES
// 5. VISUAL DNA & INFLUENCES (4 CORE ARTISTS FOR PINNED SCROLL)
export const VISUAL_DNA = [
    {
        category: 'SOUND DESIGN, COLOR GRADING & LIGHTING',
        title: 'Gawx (@gawx_art)',
        detail:
            'Turning a small room into an entire universe—obsessive match-cuts, playful camera movement, and tactile sound design.',
        previewImage:
            '/media/gawx.webp', // Replace with '/media/ref-gawx.jpg'
    },
    {
        category: 'RAW STORYTELLING & MOOD',
        title: 'Nav Kharoud (@navkharoud)',
        detail:
            'Grounded visual poetry, honest pacing, and letting real emotion carry the frame without over-complicating the setup.',
        previewImage:
            '/media/nav.jpg', // Replace with '/media/ref-nav.jpg'
    },
    {
        category: 'ATMOSPHERE & COLOR GRADING',
        title: 'Andrew (@andrews_life)',
        detail:
            'Quiet stillness, naturalistic shadow falloff, and capturing everyday solitude with cinema-grade restraint.',
        previewImage:
            '/media/andrew.jpg', // Replace with '/media/ref-andrew.jpg'
    },
    {
        category: 'NOSTALGIA & RHYTHM',
        title: 'Charlie (@sleepycharlieithink)',
        detail:
            'Warm analog color sensibility, intimate framing, and editing rhythms that linger long after the clip ends.',
        previewImage:
            '/media/charlie.webp', // Replace with '/media/ref-charlie.jpg'
    },
];

// Additional creators/references you study daily (displayed cleanly below the 4 main artists)
export const DAILY_INSPIRATIONS = [
    'rem.archives',
    'Roger Deakins',
    'Michael Slovis',
    'Luda',
    'JL Pictures',
    'seankitching',
    'paalxkhattra',
    'karl_shakur',
    'charlie.treks',
    'orland.rocks'
];
// 6. DIRECTOR'S INTRODUCTION & PORTRAIT ("BEHIND THE LENS")
export const DIRECTOR_BIO = {
    eyebrow: '05 // BEHIND THE LENS',
    heading: 'Hey, I’m Abhishek Singh.',
    // Drop your portrait into `G:\cinema-portfolio\public\media\me.jpg` and set it here:
    portraitImage: '/media/me.JPG',
    portraitCaption: 'PUNJAB, INDIA',
    storyParagraphs: [
        'By day, I write code. By night, I turn a small room, a Digitek tripod, and a couple of Fig.Living lamps into a cinema set.',
        'I started shooting on an iPhone 17 Pro because I didn’t want waiting for expensive gear to be my excuse for not telling stories. What began as low-light experiments turned into an obsession with framing, Apple Log color grading, and foley sound design.',
        'This archive is my visual diary—a space to document quiet moments, nostalgia, and the craft of making small frames feel big.',
    ],
    quickFacts: [
        { label: 'BASED IN', value: 'Punjab, India' },
        { label: 'PRIMARY RIG', value: 'iPhone 17 Pro · Apple Log' },
        { label: 'POST PIPELINE', value: 'DaVinci Resolve · Node Grading' },
        { label: 'CURRENTLY CHASING', value: 'Natural shadow & honest pacing' },
    ],
};