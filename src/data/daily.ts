// Prerana Daily Learning Data — Word of Wisdom, Moral Picture Stories, Amazing Facts & Bhagavad Gita Slokhas
// ============================================================================================================

export type DailyActivityType =
  | "word_of_the_day"
  | "moral_story"
  | "amazing_fact"
  | "bhagavad_gita";

export interface DailyActivityItem {
  id: string;
  type: DailyActivityType;
  date: string;
  active?: boolean;

  // Shared visual poster card
  cardImage?: string;

  // Word of the Day / Word of Wisdom fields
  word?: string;
  phonetic?: string;
  meaning?: string;
  wordBreakdown?: string;
  usageHome?: string;
  usageWork?: string;
  simpleSentence?: string;
  callToAction?: string;

  // Moral Story fields (1 or 2 story images + summary + moral!)
  storyTitle?: string;
  storyCategory?: string;
  storyText?: string;
  moral?: string;
  storyImages?: string[];

  // Amazing Fact fields (India Fact + World Fact visual card!)
  factTitle?: string;
  indiaFactTitle?: string;
  indiaFactText?: string;
  worldFactTitle?: string;
  worldFactText?: string;

  // Bhagavad Gita fields
  chapterVerse?: string;
  sanskrit?: string;
  transliteration?: string;
  englishMeaning?: string;
  teluguMeaning?: string;
  practicalLesson?: string;
}

export const INITIAL_DAILY_ACTIVITIES: DailyActivityItem[] = [
  // =====================
  // 1. WORD OF WISDOM (10 Cards)
  // =====================
  {
    id: "word-bravery",
    type: "word_of_the_day",
    date: "2026-11-27",
    active: true,
    word: "Bravery",
    phonetic: "BRAY-vuh-ree / ˈbreɪvəri /",
    meaning: "Doing the right thing even when you feel scared — speaking the truth, standing up for a friend, and trying something new.",
    wordBreakdown: "Brave + ry = the habit of being brave.",
    usageHome: "My bravery at home is sleeping alone in my room without crying, and saying sorry when I make a mistake.",
    usageWork: "Riya showed bravery when she told her teacher the truth even though she was scared.",
    simpleSentence: "Bravery means my heart is scared, but I still do the right thing.",
    callToAction: "Be Brave • Speak Truth • Help Others",
    cardImage: "/images/daily/word-bravery.jpg",
  },
  {
    id: "word-simplicity",
    type: "word_of_the_day",
    date: "2026-11-26",
    active: false,
    word: "Simplicity",
    phonetic: "sim-PLIS-i-tee / sɪmˈplɪsəti /",
    meaning: "Doing things in a simple, easy, and honest way — not showing off, not making things difficult, just keeping life clean and clear.",
    wordBreakdown: "Simple + icity = the habit of keeping things simple.",
    usageHome: "My simplicity at home is keeping my room clean, my bag ready, and saying what I mean kindly.",
    usageWork: "Aya showed simplicity when she explained her answer in short, clear words that everyone could understand.",
    simpleSentence: "Simplicity means less fuss, more joy — like one clear star shining bright.",
    callToAction: "Simple • Clear • Happy",
    cardImage: "/images/daily/word-simplicity.jpg",
  },
  {
    id: "word-imagination",
    type: "word_of_the_day",
    date: "2026-11-25",
    active: false,
    word: "Imagination",
    phonetic: "im-aj-in-AY-shun / ɪˌmædʒˈneɪʃən /",
    meaning: "Seeing pictures in your mind and dreaming up new stories, ideas, and worlds that no one has seen before.",
    wordBreakdown: "Imagin + ation = the magic of dreaming with your mind.",
    usageHome: "My imagination at home is pretending my blanket is a magic cape and I can fly.",
    usageWork: "Sara used her imagination to turn a cardboard box into a rocket ship to the Moon.",
    simpleSentence: "Imagination means my mind can make anything — a dragon, a castle, a new world!",
    callToAction: "Dream • Create • Imagine More",
    cardImage: "/images/daily/word-imagination.jpg",
  },
  {
    id: "word-discovery",
    type: "word_of_the_day",
    date: "2026-11-24",
    active: false,
    word: "Discovery",
    phonetic: "dis-KUV-uh-ree / dɪˈskʌvəri /",
    meaning: "Finding something new and exciting that you did not know before — like a new star, a new idea, or a hidden talent inside you.",
    wordBreakdown: "Dis + cover + y = taking the cover off something to see what is inside.",
    usageHome: "My discovery at home is finding that I can make tasty dosa all by myself.",
    usageWork: "Aya made a discovery when she saw a tiny caterpillar turn into a beautiful butterfly in her garden.",
    simpleSentence: "Discovery means Wow! I found something new!",
    callToAction: "Explore • Find • Learn More",
    cardImage: "/images/daily/word-discovery.jpg",
  },
  {
    id: "word-adventure",
    type: "word_of_the_day",
    date: "2026-11-23",
    active: false,
    word: "Adventure",
    phonetic: "ad-VEN-chur / ədˈvɛntʃər /",
    meaning: "Going on a fun and brave journey to try something new — exploring, learning, and discovering, even if it feels a little scary.",
    wordBreakdown: "Ad + venture = daring to go and try.",
    usageHome: "My adventure at home is trying to cook a new dish with Amma without being afraid of making a mistake.",
    usageWork: "Arjun went on an adventure in the library and found a big book about space.",
    simpleSentence: "Adventure means I try something new and say Wow, I did it!",
    callToAction: "Explore • Try • Discover",
    cardImage: "/images/daily/word-adventure.jpg",
  },
  {
    id: "word-hope",
    type: "word_of_the_day",
    date: "2026-11-22",
    active: false,
    word: "Hope",
    phonetic: "HOH-p / hoʊp /",
    meaning: "Believing that good things can happen even when today is hard — like waiting for the sun after a rainy day.",
    wordBreakdown: "Hope = a little light that keeps our heart brave.",
    usageHome: "My hope at home is believing Amma will feel better soon and helping her with a smile.",
    usageWork: "Meera showed hope when she said I will try again tomorrow even though she did not win today.",
    simpleSentence: "Hope means I never give up; I believe tomorrow will be brighter.",
    callToAction: "Believe • Try Again • Shine On",
    cardImage: "/images/daily/word-hope.jpg",
  },
  {
    id: "word-joy",
    type: "word_of_the_day",
    date: "2026-11-21",
    active: false,
    word: "Joy",
    phonetic: "JOY / dʒɔɪ /",
    meaning: "A happy feeling that bubbles up inside you and makes you want to smile, laugh, and share — even on a simple day.",
    wordBreakdown: "Joy = happiness that comes from your heart, not from toys.",
    usageHome: "My joy at home is eating hot dosa with Amma and laughing together.",
    usageWork: "Aarav felt joy when he saw his friend laughing and playing with him in the park.",
    simpleSentence: "Joy means my heart is dancing with happiness.",
    callToAction: "Smile • Laugh • Share Joy",
    cardImage: "/images/daily/word-joy.jpg",
  },
  {
    id: "word-1",
    type: "word_of_the_day",
    date: "2026-10-01",
    active: false,
    word: "Empathy",
    phonetic: "em-puh-thee / ˈɛmpəθi /",
    meaning: "The ability to understand and share the feelings of another person. It's about putting yourself in someone else's shoes.",
    wordBreakdown: "Em + pathy = feeling with someone else's heart.",
    usageHome: "When my daughter was upset about school, I showed empathy instead of just giving advice.",
    usageWork: "Our teacher has so much empathy — she always understands why children behave a certain way.",
    simpleSentence: "A little empathy can make someone's tough day much better.",
    callToAction: "Practice empathy today — listen, understand, care",
    cardImage: "/images/daily/word-empathy.jpg",
  },
  {
    id: "word-2",
    type: "word_of_the_day",
    date: "2026-09-30",
    active: false,
    word: "Resilient",
    phonetic: "ree-zil-yent / rɪˈzɪlɪənt /",
    meaning: "Strong enough to recover quickly from difficulties, setbacks, or tough times. Someone who doesn't give up easily.",
    wordBreakdown: "Re + silient = bouncing back strong like a ball.",
    usageHome: "My son is very resilient — even if he fails a test, he tries harder next time.",
    usageWork: "After the power cut spoiled our work, we stayed resilient and started again.",
    simpleSentence: "Be resilient, every challenge teaches you something new.",
    callToAction: "Keep learning • Keep growing • Believe in yourself!",
    cardImage: "/images/daily/word-resilient.jpg",
  },
  {
    id: "word-3",
    type: "word_of_the_day",
    date: "2026-09-29",
    active: false,
    word: "Gratitude",
    phonetic: "gra-ti-tood / ˈɡrætɪˌtjuːd /",
    meaning: "The feeling of being thankful and appreciating what you have. Recognizing kindness and goodness in your life.",
    wordBreakdown: "Grat + itude = a thankful heart.",
    usageHome: "We teach children to show gratitude by saying thank you with a smile.",
    usageWork: "I start my day with gratitude for my family and health.",
    simpleSentence: "Expressing gratitude makes both you and others happier.",
    callToAction: "Be thankful • Be kind • Be grateful",
    cardImage: "/images/daily/word-gratitude.jpg",
  },

  // =====================
  // 2. MORAL PICTURE STORIES (5 Picture Comics)
  // =====================
  {
    id: "story-wooden-chessboard",
    type: "moral_story",
    date: "2026-11-27",
    active: true,
    storyTitle: "The Wooden Chessboard",
    storyCategory: "Friendship & Kindness Story",
    storyText:
      "When Tarun's worn chess pieces topple in the breeze, some kids laugh and Tarun wants to leave. Instead of joining the laughter, kind Ishaan sits beside Tarun, opens his wooden chessboard, and invites him to solve puzzles together — turning sadness into friendship!",
    moral: "Never laugh when someone stumbles or has worn-out things. Step forward, share your space, and make room for everyone to play!",
    cardImage: "/images/daily/story-wooden-chessboard.jpg",
    storyImages: ["/images/daily/story-wooden-chessboard.jpg"],
    callToAction: "Share to inspire a friend!",
  },
  {
    id: "story-musical-donkey",
    type: "moral_story",
    date: "2026-11-26",
    active: false,
    storyTitle: "The Musical Donkey",
    storyCategory: "Classic Panchatantra Tale",
    storyText:
      "A donkey and a clever jackal sneak into a cucumber field on a full-moon night. Overjoyed, the donkey insists on singing loud 'HEE-HAW!' songs despite the jackal's warning. The jackal hops safely over the fence while the noisy donkey wakes the farmers and learns an unforgettable lesson.",
    moral: "There is a proper time and place for everything; acting without thinking leads to trouble.",
    cardImage: "/images/daily/story-musical-donkey.jpg",
    storyImages: ["/images/daily/story-musical-donkey.jpg"],
    callToAction: "Think before you act!",
  },
  {
    id: "story-three-fishes",
    type: "moral_story",
    date: "2026-11-25",
    active: false,
    storyTitle: "The Three Fishes",
    storyCategory: "Classic Panchatantra Tale",
    storyText:
      "Three fish friends live in a lake: wise Anagatavidhata, clever Pratyutpannamati, and lazy Yadbhavishya. When fishermen plan to cast nets at dawn, the wise fish swims to a safe pond that night, the quick-witted fish stays calm to slip away from the net, while the lazy fish who ignored warnings gets caught.",
    moral: "Plan ahead when you can, stay calm and smart when trouble strikes, and never leave everything to chance!",
    cardImage: "/images/daily/story-three-fishes.jpg",
    storyImages: ["/images/daily/story-three-fishes.jpg"],
    callToAction: "Plan wisely & stay calm!",
  },
  {
    id: "story-dove-hunter",
    type: "moral_story",
    date: "2026-11-24",
    active: false,
    storyTitle: "The Dove and the Hunter",
    storyCategory: "Classic Panchatantra Tale",
    storyText:
      "Caught in a freezing rainstorm, a tired hunter shelters beneath a banyan tree. High above, a compassionate dove welcomes him as a guest, gathers dry twigs to warm a cozy fire, and is even willing to sacrifice itself to feed the shivering hunter. Deeply moved, the hunter breaks his bow and promises never to harm animals again.",
    moral: "True kindness has the power to change hearts and transform enemies into friends.",
    cardImage: "/images/daily/story-dove-hunter.jpg",
    storyImages: ["/images/daily/story-dove-hunter.jpg"],
    callToAction: "Kindness changes the world!",
  },
  {
    id: "story-hermit-mouse",
    type: "moral_story",
    date: "2026-11-23",
    active: false,
    storyTitle: "The Hermit and the Mouse",
    storyCategory: "Classic Panchatantra Tale",
    storyText:
      "A gentle hermit rescues a tiny baby mouse from a hawk's beak and uses his blessings to protect him — turning him into a cat, a dog, and eventually a mighty tiger. Filled with pride, the ungrateful tiger forgets his humble past and tries to harm the hermit, only to be turned right back into a tiny mouse!",
    moral: "Never forget your humble beginnings or those who helped you; gratitude brings respect, while pride destroys.",
    cardImage: "/images/daily/story-hermit-mouse.jpg",
    storyImages: ["/images/daily/story-hermit-mouse.jpg"],
    callToAction: "Stay humble and grateful!",
  },

  // =====================
  // 3. AMAZING FACTS FOR KIDS — INDIA & WORLD (7 Illustrated Cards)
  // =====================
  {
    id: "fact-asiatic-lions",
    type: "amazing_fact",
    date: "2026-11-27",
    active: true,
    factTitle: "Asiatic Lions of Gir & The Sound-Copying Lyrebird",
    indiaFactTitle: "Only Home of Asiatic Lions! (Gir Forest, Gujarat)",
    indiaFactText: "Gir Forest in Gujarat is the ONLY place on Earth where wild Asiatic Lions roam freely!",
    worldFactTitle: "Bird That Copies ANY Sound! (Lyrebird, Australia)",
    worldFactText: "The Lyrebird can mimic camera clicks, car horns, chainsaws, and phone rings like a feathered tape recorder!",
    cardImage: "/images/daily/fact-asiatic-lions.jpg",
  },
  {
    id: "fact-loktak-lake",
    type: "amazing_fact",
    date: "2026-11-26",
    active: false,
    factTitle: "Floating Islands of Manipur & Tree-Climbing Fish",
    indiaFactTitle: "Lake With Floating Islands! (Loktak Lake, Manipur)",
    indiaFactText: "Loktak Lake has islands made of floating plants and soil where families actually build floating homes!",
    worldFactTitle: "Fish That Climbs Trees! (Mudskipper)",
    worldFactText: "The Mudskipper can walk on land and even climb mangrove tree roots using its strong pectoral fins!",
    cardImage: "/images/daily/fact-loktak-lake.jpg",
  },
  {
    id: "fact-matheran",
    type: "amazing_fact",
    date: "2026-11-25",
    active: false,
    factTitle: "Zero-Car Hill Town & Blue Fire Volcano",
    indiaFactTitle: "Town With NO Cars! (Matheran, Maharashtra)",
    indiaFactText: "No cars or honking allowed! People walk, ride horses, or hop onto a charming heritage toy train!",
    worldFactTitle: "Volcano That Spits BLUE Fire! (Kawah Ijen, Indonesia)",
    worldFactText: "Burning sulfur gases make the lava glow bright electric blue at night — like blue space magic!",
    cardImage: "/images/daily/fact-matheran.jpg",
  },
  {
    id: "fact-valley-flowers",
    type: "amazing_fact",
    date: "2026-11-24",
    active: false,
    factTitle: "Himalayan Valley of Flowers & Superhero Axolotl",
    indiaFactTitle: "Valley Covered in Flowers! (Uttarakhand)",
    indiaFactText: "Every monsoon, this high Himalayan valley transforms into a pink, yellow, purple, and blue rainbow carpet!",
    worldFactTitle: "Animal That Grows Back Body Parts! (Axolotl, Mexico)",
    worldFactText: "The smiling Axolotl is nature's superhero healer — it can regrow its tail, legs, and even parts of its heart!",
    cardImage: "/images/daily/fact-valley-flowers.jpg",
  },
  {
    id: "fact-ajanta-caves",
    type: "amazing_fact",
    date: "2026-11-23",
    active: false,
    factTitle: "2000-Year-Old Ajanta Paintings & Pink Amazon Dolphins",
    indiaFactTitle: "2000-Year-Old Paintings! (Ajanta Caves, Maharashtra)",
    indiaFactText: "Carved into rocky cliffs over 2,000 years ago, ancient artists painted vibrant kings, queens, and animals inside caves!",
    worldFactTitle: "PINK Dolphins! (Amazon River)",
    worldFactText: "Deep in the Amazon River swim real freshwater dolphins that turn bright bubble-gum pink as they grow!",
    cardImage: "/images/daily/fact-ajanta-caves.jpg",
  },
  {
    id: "fact-dhanushkodi",
    type: "amazing_fact",
    date: "2026-11-22",
    active: false,
    factTitle: "India's Tip at Dhanushkodi & The Rainless Atacama Desert",
    indiaFactTitle: "Last Land of India! (Dhanushkodi, Tamil Nadu)",
    indiaFactText: "Stand at the dramatic tip where two mighty seas meet and look out across the ocean toward Sri Lanka!",
    worldFactTitle: "Desert Where It NEVER Rains! (Atacama, Chile)",
    worldFactText: "Parts of the Atacama Desert saw zero rainfall for 500 years — scientists test Mars rovers right here!",
    cardImage: "/images/daily/fact-dhanushkodi.jpg",
  },
  {
    id: "fact-taj-mahal",
    type: "amazing_fact",
    date: "2026-11-21",
    active: false,
    factTitle: "Color-Changing Taj Mahal & Space-Visible Coral Reef",
    indiaFactTitle: "Taj Mahal Changes Colour! (Morning Pink to Golden)",
    indiaFactText: "Its white marble looks soft pink at sunrise, dazzling white at noon, and warm golden under the setting sun!",
    worldFactTitle: "Biggest Living Thing Seen From Space! (Great Barrier Reef)",
    worldFactText: "Built by billions of tiny corals off Australia, it stretches over 2,300 km and astronauts can spot it from orbit!",
    cardImage: "/images/daily/fact-taj-mahal.jpg",
  },

  // =====================
  // 4. DAILY BHAGAVAD GITA SLOKHAS (3 Verses)
  // =====================
  {
    id: "gita-1",
    type: "bhagavad_gita",
    date: "2026-10-01",
    active: true,
    chapterVerse: "Chapter 2, Verse 47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    transliteration: "Karmaṇy-evādhikāras te mā phaleṣhu kadāchana,\nmā karma-phala-hetur bhūr mā te saṅgo ’stvakarmaṇi.",
    englishMeaning: "You have a right to perform your prescribed duty, but never to the fruits of action. Never consider yourself to be the cause of the results of your activities, nor be attached to inaction.",
    teluguMeaning: "కర్తవ్య నిర్వహణలోనే నీకు అధికారం కలదు, ఫలితముపై ఎన్నడూ లేదు. ఫలితానికి నీవే కారణమని భావించకు, అలాగని కర్మను వీడకు.",
    practicalLesson: "Focus your full energy and heart into studying and learning, without anxiety about the marks. Honest hard work naturally bears sweet results.",
  },
  {
    id: "gita-2",
    type: "bhagavad_gita",
    date: "2026-09-30",
    active: false,
    chapterVerse: "Chapter 6, Verse 5",
    sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥",
    transliteration: "Uddhared ātmanātmānaṁ nātmānam avasādayet,\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ.",
    englishMeaning: "Elevate yourself through your own mind, and not degrade yourself. For the mind is the greatest friend of oneself, and a mind left undisciplined is one's greatest enemy.",
    teluguMeaning: "నీ మనస్సు ద్వారా నిన్ను నీవే ఉద్ధరించుకోవాలి. కృంగిపోకూడదు. ఎందుకంటే నిగ్రహం ఉన్న మనస్సే మిత్రుడు, క్రమశిక్షణ లేని మనస్సే శత్రువు.",
    practicalLesson: "Train your mind to stay calm, focused, and positive. You have the inner power to overcome distractions and achieve your greatest dreams.",
  },
  {
    id: "gita-3",
    type: "bhagavad_gita",
    date: "2026-09-29",
    active: false,
    chapterVerse: "Chapter 4, Verse 38",
    sanskrit: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति॥",
    transliteration: "Na hi jñānena sadṛiśaṁ pavitram iha vidyate,\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati.",
    englishMeaning: "Certainly, there is nothing in this world as purifying and sacred as true knowledge. One who attains perfection in selfless action discovers this truth within oneself over time.",
    teluguMeaning: "ఈ లోకంలో జ్ఞానముతో సమానమైన పవిత్రమైనది మరేదీ లేదు. నిస్వార్థ కర్మచే పరిపక్వత చెందిన వ్యక్తి కాలక్రమేణా ఆ ఆత్మజ్ఞానాన్ని పొందుతాడు.",
    practicalLesson: "Education and truthful understanding are life's greatest treasures. Keep asking curious questions and reading every single day.",
  },
];
