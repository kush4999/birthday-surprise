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
      "You’re my best friend, my safe and happy place. Tere saath har din thoda halka aur thoda zyada khoobsurat lagta hai.",
      "Thank you for always being there, mere har natak ko jhelne ke liye, aur hamesha jaisi hai waisi rehne ke liye. Lucky hoon ki tu meri life me hai.",
      "Wishing you endless happiness, love, laughter, and everything your heart desires. Love you always! Happy Birthday, Tuttur! 🎂✨",
    ],
    collage: [
      "assets/photos/memory2.jpg?v=2",
      "assets/photos/memory3.jpg",
      "assets/photos/memory4.jpg",
      "assets/photos/memory5.jpg?v=2",
      "assets/photos/memory6.jpg",
      "assets/photos/memory7.jpg",
      "assets/photos/memory8.jpg?v=2",
      "assets/photos/memory9.jpg",
      "assets/photos/memory10.jpg",
      "assets/photos/memory12.jpg?v=2",
      "assets/photos/memory1.jpg?v=2",
      "assets/photos/memory11.jpg",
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
      'Oye Tuttur,',
      'Haan haan, pata hai, tu abhi "chupre" bolne wali hai. Bas aaj ek baar chup reh ke pura padh le, uske baad jitna chahe "chup baith" bol dena. Ye tera Futtur likh raha hai, wahi jo faltu me bakwas karta hai. Par aaj ki har line sach hai.',
      'Sabse pehle, I am sorry. Seedha, bina kisi "baat" ke. Woh din tu meeting me thi, warehouse me logon ke beech khadi thi, aur maine apni chinta ko gussa bana ke tere upar daal diya. "Mujhse baat mat kario", woh thande "Ohk", woh taane, aur gusse me jo bhi bola, tu usme se kuch bhi deserve nahi karti thi. Tera poora din usi soch me gaya hoga, aur yahi mujhe sabse zyada chubhta hai. Main hamesha tera din halka karna chahta hoon, bhaari nahi.',
      'Tune hamesha kaha hai, sidha bolo. Toh sidha bolta hoon: mujhe teri updates nahi chahiye hoti, mujhe bas dar lagta hai, fikar rehti hai, chinta rehti hai. Per yeh sab kuch tera zimmedari nahi hai. I know ki tujhe forced baatein nahi chahiye, and I accept jab tu apne man se baat karti hai, mujhe bhi tabhi baat karne me acha lagta hai. Tune kaha tha ki chup rehne ka matlab door jaana nahi hota. I trust you on that, and this time it will show in what I do, not just in what I say.',
      'Mujhe yaad hai Kerala ki woh trip jaha hum sab ne bahhot masti kiya. Varkala ki woh raat jab tune apna dil khola. Udaipur, jahan sab bina kisi plan ke shuru hua, apna bond badha. Aur woh raat wala tera sawaal, "Promise we won\'t become strangers again?" Maine tab bhi promise kiya tha, aaj phir karta hoon.',
      'Aur kuch naye promises bhi. "Kya hua? kya hua?" ki baarish kam, bharosa zyada. Tu busy hogi ye soch ke main wait kar luga tera message aane ka. Gussa aaya toh taane nahi, seedhi baat karuga. "Bye" kabhi nahi, sirf "talk to you later". Aur haan, flowers nahi laaunga, pata hai woh mar jaate hain 🙈. Big bubbly zaroor laaunga, sirf tere liye, haan but kisi se share nahi karna plz kyuki woh sirf tere liye hota hai.',
      'Tune kaha tha, "khatam kuch bhi nahi ho raha." Main bas wahi line pakad ke rakhunga, baaki sab chhod dunga. Pichhle saal aaj ke din main Sunidhi ke concert ki tickets dhoondh raha tha. Aaj ek saal baad bas itna chahta hoon ki tu ek baar muskura de. Happy Birthday, meri Tuttur. You are my favourite person, and you always will be. Maaf kar de na? 🥺 Aur jab milenge, woh hug pending hai, "man na bhare tab tak."',
    ],
    signOff: "With love, Futtur",
  },
};
