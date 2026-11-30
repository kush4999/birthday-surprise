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
  },

  // Screen 3 – the gift menu
  menu: {
    title: "CLICK ON ANY ITEM TO OPEN",
  },

  // Camera gift – photo + message, then collage
  photos: {
    heading: "To my love,",
    mainPhoto: "assets/photos/main.jpg",
    message: [
      "Happy birthday to my favorite person!",
      "Wishing you the happiest of birthdays!",
      "You make every day special, happy birthday!",
      "Cheers to another year of amazing memories!",
      "Have the best birthday ever!",
      "You're more than just a friend, you're family.",
      "May your birthday be as wonderful as you are.",
      "Wishing u the absolute best on your best day of the year!",
    ],
    collage: [
      "assets/photos/collage1.jpg",
      "assets/photos/collage2.jpg",
      "assets/photos/collage3.jpg",
      "assets/photos/collage4.jpg",
      "assets/photos/collage5.jpg",
      "assets/photos/collage6.jpg",
      "assets/photos/collage7.jpg",
      "assets/photos/collage8.jpg",
    ],
    collageSticker: "how cute!",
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
    photo: "assets/photos/letter.jpg",
    sticker: "I love you!",
    stickerFace: "≧ω≦",
    paragraphs: [
      "If I could love you for one more day, I would love you for one more day. If I could look at you more time, I would look at you one more time. If you want me to be by your side for a lifetime then first you have to show me that I'll be loved for a lifetime.",
      "I just want to thank you for always carrying all of my worries even though your own life hasn't been easy at all. I dont wish for you to be like anyone else. I only wish for you to be yourself, but as a better version of yourself.",
    ],
    signOff: "With love, Betu",
  },
};
