// Prerana Daily Learning Data — Word of the Day & Bhagavad Gita Slokhas
// ======================================================================

export interface DailyActivityItem {
  id: string;
  type: "word_of_the_day" | "bhagavad_gita";
  date: string;
  active?: boolean;

  // Word of the Day fields
  word?: string;
  phonetic?: string;
  meaning?: string;
  usageHome?: string;
  usageWork?: string;
  simpleSentence?: string;
  callToAction?: string;
  cardImage?: string;

  // Bhagavad Gita fields
  chapterVerse?: string;
  sanskrit?: string;
  transliteration?: string;
  englishMeaning?: string;
  teluguMeaning?: string;
  practicalLesson?: string;
}

export const INITIAL_DAILY_ACTIVITIES: DailyActivityItem[] = [
  {
    id: "word-1",
    type: "word_of_the_day",
    date: "2026-10-01",
    active: true,
    word: "Empathy",
    phonetic: "em-puh-thee / ˈɛmpəθi /",
    meaning: "The ability to understand and share the feelings of another person. It's about putting yourself in someone else's shoes.",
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
    usageHome: "We teach children to show gratitude by saying thank you with a smile.",
    usageWork: "I start my day with gratitude for my family and health.",
    simpleSentence: "Expressing gratitude makes both you and others happier.",
    callToAction: "Be thankful • Be kind • Be grateful",
    cardImage: "/images/daily/word-gratitude.jpg",
  },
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
