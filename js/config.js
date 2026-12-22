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
