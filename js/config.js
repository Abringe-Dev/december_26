/* ==========================================================================
   CUSTOMIZATION CONFIG — Easy Place to Update Photos, Captions & Music
   ==========================================================================
   HOW TO PERSONALIZE:
   1. Drop your real date photos into:   assets/images/
      Name them date-01.jpg, date-02.jpg, ... (or update the `src` paths below).
   2. Edit the `caption` and `dateLabel` text below for each photo.
   3. Add or remove objects in `memories` to show as many photos as you want!
   4. Drop your favorite song into:      assets/music/background-music.mp3
   ========================================================================== */

window.DATE_CONFIG = {
  // Target date & time for the live countdown (local time)
  targetDate: '2026-12-26T00:00:00',

  // Path to optional background music file (never autoplays before click)
  musicSrc: 'assets/music/little-things.mp4',
  musicTitle: 'Little Things — One Direction',

  // Email notification so you receive her answer & chosen destination!
  // Fill in EITHER Formspree OR Web3Forms (both have free tiers):
  //   - Formspree (https://formspree.io): create a form and paste its endpoint URL below
  //   - Web3Forms (https://web3forms.com): enter your email to get an access key and paste it below
  responseNotification: {
    formspreeEndpoint: 'https://formspree.io/f/xwlbrdbw',
    web3formsAccessKey: '3a676eca-ef31-401d-a21d-aa8ea931b41a'
  },

  // Christmas Greeting shown on the opening split-panel landing page
  // Edit `letterParagraphs` below to write your personal Christmas letter!
  christmasGreeting: {
    badge: 'XOXO',
    headingLine1: 'Merry',
    headingLine2: 'Christmas!',
    letterParagraphs: [
      'merry christmas, baby!! 🎄🤍',
      "even though i can't be right by your side this december 25th, please know that you're still my favorite part of this season and the best gift i could ever ask for. i may not get to spend christmas day with you, but i'm always grateful that i get to have you in my life.",
      "i put some of my favorite pictures of us on our little christmas tree, because every memory with you is something i want to keep close. and don't worry, baby, i'll make it up to you tomorrow, december 26. i can't wait to spend more time with you and make even more memories together.",
      'i hope this christmas brings you the same happiness and warmth that you bring into my life. i love you, baby. merry christmas! ♡'
    ],
    buttonText: 'continue »',
    // Pick which 3 photos from `memories` below hang on the Christmas tree (0-indexed)
    treePhotoIndices: [0, 1, 2]
  },

  // "A Few Wishes for You" slide shown right after the opening Christmas collage
  christmasWishes: {
    heading: 'A Few Wishes for You',
    intro:
      'More than anything, I hope this Christmas brings you all the happiness, love, and beautiful things you deserve. Here are a few wishes I hope come true for you:',
    listLabel: 'My wishes for you:',
    items: [
      { title: 'Good Health', text: 'May you always stay healthy and strong.' },
      {
        title: 'Endless Happiness',
        text: 'May you always find reasons to smile, even on difficult days.'
      },
      {
        title: 'Success in Life',
        text: "May all your hard work lead you to the dreams you've been chasing."
      },
      {
        title: 'Peace of Mind',
        text: 'May you find comfort and peace in everything you do.'
      },
      {
        title: 'More Adventures',
        text: 'May we create more beautiful memories together.'
      },
      {
        title: 'Unconditional Love',
        text: 'May you always feel loved, appreciated, and valued.'
      }
    ],
    closingPrefix: "And if there's one wish I could make for myself, ",
    closingHighlight:
      "it's to be right beside you as you experience all the beautiful things life has yet to offer.",
    buttonText: 'continue »'
  },

  // Your previous date photos shown on the Homepage Polaroid scrapbook
  // Replace assets/images/date-01.jpg ... date-06.jpg with your actual photos!
  memories: [
    {
      src: 'assets/images/date-01.jpg',
      alt: 'Memory 1 from one of our favorite dates together',
      caption: 'One of my favorite smiles ♡',
      dateLabel: 'Memory 01',
      tilt: -2.4,
      tapeTilt: 2
    },
    {
      src: 'assets/images/date-02.jpg',
      alt: 'Memory 2 from a sweet day out together',
      caption: 'Always the best part of my week',
      dateLabel: 'Memory 02',
      tilt: 1.9,
      tapeTilt: -3
    },
    {
      src: 'assets/images/date-03.jpg',
      alt: 'Memory 3 from our little adventure together',
      caption: 'Little moments I never want to forget',
      dateLabel: 'Memory 03',
      tilt: -1.3,
      tapeTilt: 1.5
    },
    {
      src: 'assets/images/date-04.jpg',
      alt: 'Memory 4 of us laughing together on a date',
      caption: 'My favorite person to go everywhere with',
      dateLabel: 'Memory 04',
      tilt: 2.2,
      tapeTilt: -2
    },
    {
      src: 'assets/images/date-05.jpg',
      alt: 'Memory 5 from a cozy date night',
      caption: 'Every picture with you is a keepsake',
      dateLabel: 'Memory 05',
      tilt: -1.8,
      tapeTilt: 2.5
    },
    {
      src: 'assets/images/date-06.jpg',
      alt: 'Memory 6 from one of our recent dates',
      caption: "Here's to so many more dates ahead ♡",
      dateLabel: 'Memory 06',
      tilt: 1.4,
      tapeTilt: -1.5
    }
  ],

  // Playful little notes shown if she tries to catch the "No :(" button
  runawayWhispers: [
    'Wait... are you sure about that? 🥺',
    'Hehe, that button is a little shy ♡',
    'Nice try, baby!',
    "Sige na synt, plsss",
    'I think you meant to tap YES! ♡',
    "You can't catch it! Just say yes already ♡",
    "Say yes please, baby?",
    "I miss you so much na oh, say yes na baby hehe"
  ]
};
