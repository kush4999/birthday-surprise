/* =========================================================
   EDIT THIS FILE TO PERSONALISE THE SURPRISE
   - Text: change any string below
   - Photos: drop new images in assets/photos/ and update paths
   - Song: paste any YouTube video ID (the part after "v=")
   ========================================================= */
window.SITE_CONFIG = {
  pageTitle: "A little surprise for you",

  // Screen 1 – the question
  ask: {
    hello: "Heyy Tuttr",
    line1: "I made something special for u",
    line2: "do u wanna see it?",
    yes: "YES",
    no: "NO",
    noReply: "Why did u click no!?",
    tryAgain: "TRY AGAIN",
  },

  // Screen 2 – big greeting
  greeting: {
    line1: "happy",
    line2: "Birthday",
    button: "CLICK ME",
    cakeText: "Tulsi",
  },

  // Screen 3 – the gift menu
  menu: {
    title: "CLICK ON ANY ITEM TO OPEN",
  },

  // Camera gift – photo + message, then collage
  photos: {
    mainPhoto: "assets/photos/main-waterfall.jpg",
    messageTitle: "Happy birthday to my favorite person! ❤️",
    message: [
      "You’re not just my sister, you’re my best friend, my safe and happy place. Life feels a little brighter and easier with you around.",
      "Thank you for always being there, for making me smile, and for being you. I’m so lucky to have you in my life.",
      "Wishing you endless happiness, love, laughter, and everything your heart desires. Love you always! 🎂✨",
    ],
    collage: [
      "assets/photos/memory2.jpg",
      "assets/photos/memory3.jpg",
      "assets/photos/memory4.jpg",
      "assets/photos/memory5.jpg",
      "assets/photos/memory6.jpg",
      "assets/photos/memory7.jpg",
      "assets/photos/memory8.jpg",
      "assets/photos/memory9.jpg",
      "assets/photos/memory10.jpg",
      "assets/photos/memory12.jpg",
      "assets/photos/memory11.jpg",
      "assets/photos/memory1.jpg",
    ],
  },

  // Cassette gift – a song
  music: {
    // Option A – play your own file from the site (no YouTube, no ads):
    //   put it in assets/media/ and set e.g. file: "assets/media/song.mp4"
    //   (mp4, webm or mp3; keep it under ~90 MB for GitHub)
    file: "",
    cover: "", // optional picture shown before it plays, e.g. "assets/photos/main.jpg"
    // Option B – used when `file` is empty: a YouTube video ID
    youtubeId: "ZwrcuypKZTM", // O Khuda – Amaal Mallik (Hero)
    label: "O KHUDA<3",
  },

  // Envelope gift – the letter
  letter: {
    titleTop: "The sweet",
    titleBottom: "Letter",
    photo: "assets/photos/letter-waterfall.jpg",
    sticker: "I love you!",
    stickerFace: "≧ω≦",
    paragraphs: [
      "If I could love you for one more day, I would love you for one more day. If I could look at you more time, I would look at you one more time. If you want me to be by your side for a lifetime then first you have to show me that I'll be loved for a lifetime.",
      "I just want to thank you for always carrying all of my worries even though your own life hasn't been easy at all. I dont wish for you to be like anyone else. I only wish for you to be yourself, but as a better version of yourself.",
    ],
    signOff: "With love, Betu",
  },
};
