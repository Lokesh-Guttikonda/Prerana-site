export * from "./daily";

export interface Magazine {
  id: string;
  slug: string;
  issueNumber: number;
  monthYear: string;
  title: string;
  theme: string;
  coverImage: string;
  description: string;
  pagesCount: number;
  pdfUrl: string;
  isFeatured?: boolean;
  featuredStory?: string;
  editorialTeam?: string[];
  highlights: string[];
  tableOfContents?: { title: string; page: number; category: string }[];
  downloadCount: number;
  segment?: "toddlers" | "juniors" | "genz" | "special" | "all";
  ageGroup?: string;
  isSpecialEdition?: boolean;
  previewPages?: string[];
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  category: "Moral Stories" | "Science & Curiosity" | "Activity & Workbook" | "Cultural Heritage" | "Language & Poetry";
  coverImage: string;
  description: string;
  ageGroup: string;
  pages: number;
  language: string;
  fileSize: string;
  downloadUrl: string;
  downloadCount: number;
  rating: number;
  isFeatured?: boolean;
  learningOutcomes: string[];
}

export interface Activity {
  id: string;
  slug: string;
  title: string;
  category:
    | "Handwriting"
    | "Women Empowerment"
    | "Creative Arts"
    | "Workshops"
    | "Rural Reading Rooms"
    | "Competitions"
    | "Eco & Nature"
    | "Community & Culture";
  date: string;
  location: string;
  image: string;
  description: string;
  attendeesCount: number;
  gallery?: string[];
  highlights: string[];
  status: "Completed" | "Upcoming" | "Ongoing";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  title: string;
  bio: string;
  image: string;
  quote?: string;
  social?: {
    email?: string;
    phone?: string;
  };
}

export const MAGAZINES: Magazine[] = [
  {
    id: "mag-9",
    slug: "issue-9-october-2026",
    issueNumber: 9,
    monthYear: "October 2026",
    title: "Dussehra Special & Prerana Toddlers Edition",
    theme: "Small Steps... Big Dreams • Festive Learning & Values",
    coverImage: "/images/mag-cover-issue9.jpg",
    description:
      "A radiant festive edition welcoming Dussehra with traditions that teach values! Features our dedicated 'Prerana Toddlers' segment with joyful rhymes, 'Fun Learning' games, 'My World: India and Beyond', 'Growing Together' community lessons, and gentle guidance in 'Parents Corner'.",
    pagesCount: 6,
    pdfUrl: "/files/prerana-magazine-issue-9.pdf",
    isFeatured: true,
    featuredStory: "Little Minds Big Dreams - Fun Learning, Traditions & Unity",
    segment: "toddlers",
    ageGroup: "4 to 7 Years (Toddlers)",
    editorialTeam: [
      "G. Nareshkumar (Director & Editor-in-Chief)",
      "Mrs. Parijatha Venkata Narendra (Director & Founder)",
      "Prerana Shiksha Foundation Creative Wing"
    ],
    highlights: [
      "Happy Dussehra: Festive traditions that nurture moral character & values",
      "Prerana Toddlers Showcase: Little Minds... Big Dreams",
      "Fun Learning: Sing, play, count colors and explore curious puzzles",
      "My World: India and Beyond — Taj Mahal, peacocks and global unity",
      "Growing Together: Caring for family, elders, nature and community",
      "Parents Corner: Nurturing children's dreams side by side with love"
    ],
    tableOfContents: [
      { title: "Festive Cover: Happy Dussehra & Festive Learning", page: 1, category: "Cover" },
      { title: "Prerana Toddlers: Little Minds Big Dreams", page: 2, category: "Segment" },
      { title: "Fun Learning: Rhymes & Playful Exploration", page: 3, category: "Activity" },
      { title: "My World: India and Beyond", page: 4, category: "Culture" },
      { title: "Growing Together: Like a Happy Tree", page: 5, category: "Values" },
      { title: "Parents Corner: Nurturing Young Stars", page: 6, category: "Guidance" }
    ],
    previewPages: [
      "/images/magazines/issue-9/page-1.png",
      "/images/magazines/issue-9/page-2.png",
      "/images/magazines/issue-9/page-3.png",
      "/images/magazines/issue-9/page-4.png",
      "/images/magazines/issue-9/page-5.png",
      "/images/magazines/issue-9/page-6.png"
    ],
    downloadCount: 950,
  },
  {
    id: "mag-8",
    slug: "issue-8-september-2026",
    issueNumber: 8,
    monthYear: "September 2026",
    title: "Eco-Friendly Clay Vinayaka & Teachers Day Special",
    theme: "My First Guru & Green Celebrations",
    coverImage: "/images/mag-cover-issue8.jpg",
    description:
      "A joyful festive edition celebrating Teachers Day and Eco-Friendly Vinayaka Chaturthi. Features Director's message by Mrs. Parijatha, Editor's letter by G. Nareshkumar, creative clay sculpting guide, and moral tales on environmental stewardship.",
    pagesCount: 24,
    pdfUrl: "/files/prerana-magazine-issue-8.pdf",
    isFeatured: false,
    featuredStory: "The Clay Ganesha and the Wise Peepal Tree",
    segment: "juniors",
    ageGroup: "8 to 15 Years (Juniors)",
    editorialTeam: ["G. Nareshkumar (Editor in Chief)", "Sahasra", "Dhathri Srivalli", "Mohit Karthikeya", "LittleDoodle Studio"],
    highlights: [
      "Director's Message on Eco-Friendly Vinayaka & Sustainability",
      "Editor's Letter: 'My First Guru' tribute to mothers and teachers",
      "Interactive Puzzle: The Jungle Wisdom Trail",
      "DIY Science: How natural clay protects village lakes & soil",
      "Young Poets Corner: Rhymes written by rural children",
    ],
    tableOfContents: [
      { title: "Director's Note: Green Celebrations", page: 2, category: "Foundation" },
      { title: "Editor's Desk: Dear Young Readers", page: 3, category: "Editorial" },
      { title: "The Story of the Clay Ganesha", page: 5, category: "Story" },
      { title: "My First Guru: Teachers Day Tribute", page: 10, category: "Values" },
      { title: "Fun with Riddles & Math Games", page: 16, category: "Activity" },
      { title: "Kids Art Showcase - Khammam Edition", page: 20, category: "Gallery" },
    ],
    downloadCount: 1420,
  },
  {
    id: "mag-7",
    slug: "issue-7-august-2026",
    issueNumber: 7,
    monthYear: "August 2026",
    title: "Independence & Patriotism: Brave Young Hearts",
    theme: "Freedom, Heroes & Unity",
    coverImage: "/images/mag-cover-issue7.jpg",
    description:
      "Dedicated to India's freedom fighters, the spirit of unity, and inspiring stories of unsung community heroes. Packed with patriotic poems, tricolor craft tutorials, and history quizzes.",
    pagesCount: 24,
    pdfUrl: "/files/prerana-magazine-issue-7.pdf",
    isFeatured: false,
    featuredStory: "The Little Girl Who Guarded the Village Library",
    segment: "genz",
    ageGroup: "16+ Years (GenZ)",
    editorialTeam: ["G. Nareshkumar", "Prerana Creative Wing"],
    highlights: [
      "Tales of Courage from Telangana History",
      "Tricolor Origami & Craft Guide",
      "Freedom Fighter Memory Quiz",
      "Foundational Literacy & Numeracy Puzzles",
    ],
    tableOfContents: [
      { title: "Saluting Our Heroes", page: 2, category: "Editorial" },
      { title: "The Flag Bearers of Tomorrow", page: 4, category: "Story" },
      { title: "India's Wonders: Monuments of Pride", page: 9, category: "Knowledge" },
      { title: "Color Your Independence", page: 15, category: "Craft" },
      { title: "Brain Teasers & Crosswords", page: 19, category: "Activity" },
    ],
    downloadCount: 1890,
  },
  {
    id: "mag-6",
    slug: "issue-6-july-2026",
    issueNumber: 6,
    monthYear: "July 2026",
    title: "Monsoon Magic & Nature's Wonders",
    theme: "Water Conservation & Biodiversity",
    coverImage: "/images/mag-cover-issue6.jpg",
    description:
      "A splash of green! Discover how rainwater nourishes our crops, explore the life cycle of frogs and peacocks, and learn simple water-harvesting hacks with Chatur the Tiger mascot.",
    pagesCount: 20,
    pdfUrl: "/files/prerana-magazine-issue-6.pdf",
    isFeatured: false,
    featuredStory: "Pari and the Dancing Peacock",
    segment: "juniors",
    ageGroup: "8 to 15 Years (Juniors)",
    editorialTeam: ["G. Nareshkumar", "Sahasra", "Dhathri Srivalli"],
    highlights: [
      "The Water Cycle Adventure Comic",
      "Rainy Day Science Experiments",
      "Save Every Drop: Practical Water Tips for Kids",
      "Mascot Tiger's Nature Walk Trivia",
    ],
    downloadCount: 2150,
  },
  {
    id: "mag-5",
    slug: "issue-5-june-2026",
    issueNumber: 5,
    monthYear: "June 2026",
    title: "Back to School & New Discoveries",
    theme: "Friendship, Goal Setting & Curiosity",
    coverImage: "/images/mag-cover-issue5.jpg",
    description:
      "Welcoming children back to classrooms with motivational stories, mindfulness routines, and introducing the Rural Reading Rooms initiative for schools.",
    pagesCount: 20,
    pdfUrl: "/files/prerana-magazine-issue-5.pdf",
    isFeatured: false,
    featuredStory: "The Magic Backpack of Knowledge",
    segment: "special",
    isSpecialEdition: true,
    ageGroup: "All Ages (Special Edition)",
    editorialTeam: ["G. Nareshkumar", "Editorial Team"],
    highlights: [
      "Goal Setting Fun Worksheet",
      "Making Friends and Being Kind",
      "Introduction to Rural Reading Rooms (RRR)",
      "Math Magic with Everyday Objects",
    ],
    downloadCount: 2480,
  },
];

export const BOOKS: Book[] = [
  {
    id: "book-1",
    slug: "chatur-tiger-and-the-river-puzzle",
    title: "Chatur Tiger & The River of Riddles",
    author: "G. Nareshkumar",
    category: "Moral Stories",
    coverImage: "/images/book-river-riddles.jpg",
    description:
      "Follow our friendly mascot Chatur the Tiger as he helps jungle friends solve curious water riddles and discover the value of cooperation, kindness, and critical thinking.",
    ageGroup: "6-12 Years",
    pages: 36,
    language: "English & Telugu Vocab",
    fileSize: "4.8 MB",
    downloadUrl: "/files/books/chatur-tiger-river-riddles.pdf",
    downloadCount: 3420,
    rating: 4.9,
    isFeatured: true,
    learningOutcomes: [
      "Teamwork and peaceful conflict resolution",
      "Logical deduction and basic science concepts",
      "Bilingual vocabulary expansion",
    ],
  },
  {
    id: "book-2",
    slug: "little-scientists-everyday-wonders",
    title: "Little Scientists: Everyday Wonders",
    author: "Prerana STEM Team",
    category: "Science & Curiosity",
    coverImage: "/images/book-stem-wonders.jpg",
    description:
      "25 hands-on, zero-cost science experiments that children can do at home using seeds, water cups, shadows, magnets, and prisms. Designed for young curious explorers.",
    ageGroup: "8-14 Years",
    pages: 52,
    language: "English",
    fileSize: "6.2 MB",
    downloadUrl: "/files/books/little-scientists-everyday-wonders.pdf",
    downloadCount: 2890,
    rating: 4.8,
    isFeatured: true,
    learningOutcomes: [
      "Hands-on scientific inquiry",
      "Observation and note-taking habits",
      "Practical understanding of gravity, buoyancy, and reflection",
    ],
  },
  {
    id: "book-3",
    slug: "fun-with-fln-math-activity-book",
    title: "Foundational Math & Logic Fun Book",
    author: "Mrs. Parijatha V. N. & Educational Experts",
    category: "Activity & Workbook",
    coverImage: "/images/book-math-fln.jpg",
    description:
      "A beautifully illustrated activity workbook filled with pattern matching, counting labyrinths, shape puzzles, and fun visual math games for early learners.",
    ageGroup: "5-9 Years",
    pages: 44,
    language: "Bilingual (English & Telugu)",
    fileSize: "5.1 MB",
    downloadUrl: "/files/books/fln-math-activity-book.pdf",
    downloadCount: 4120,
    rating: 5.0,
    isFeatured: true,
    learningOutcomes: [
      "Foundational numeracy and number sense",
      "Visual-spatial pattern recognition",
      "Fine motor drawing and coloring skills",
    ],
  },
  {
    id: "book-4",
    slug: "golden-tales-of-telangana",
    title: "Golden Heritage: Folk Tales for Children",
    author: "G. Nareshkumar",
    category: "Cultural Heritage",
    coverImage: "/images/book-folk-tales.jpg",
    description:
      "Enchanting traditional folklore, legends of honesty, and timeless parables passed down through generations, reimagined with rich modern children's illustrations.",
    ageGroup: "7-13 Years",
    pages: 48,
    language: "English",
    fileSize: "5.7 MB",
    downloadUrl: "/files/books/golden-tales-heritage.pdf",
    downloadCount: 1980,
    rating: 4.9,
    isFeatured: true,
    learningOutcomes: [
      "Appreciation of cultural folklore and heritage",
      "Ethical moral development",
      "Story structure and narrative comprehension",
    ],
  },
  {
    id: "book-5",
    slug: "rhymes-and-rhythms-for-little-singers",
    title: "Rhymes & Rhythms: Poetry for Young Voices",
    author: "Prerana Children's Collective",
    category: "Language & Poetry",
    coverImage: "/images/book-rhymes-poetry.jpg",
    description:
      "Lively poems about nature, animals, school days, and family love. Includes phonetic guides, joyful rhythm verses, and read-aloud prompts.",
    ageGroup: "4-8 Years",
    pages: 32,
    language: "English",
    fileSize: "3.9 MB",
    downloadUrl: "/files/books/rhymes-and-rhythms.pdf",
    downloadCount: 1650,
    rating: 4.7,
    isFeatured: false,
    learningOutcomes: [
      "Phonemic awareness and rhythm",
      "Expressive reading and speech fluency",
      "Creativity in rhyme generation",
    ],
  },
];

export const ACTIVITIES: Activity[] = [
  {
    id: "act-handwriting",
    slug: "prerana-handwriting-excellence-workshops",
    title: "Prerana Handwriting & Neat Writing School Program",
    category: "Handwriting",
    date: "Ongoing Across Schools",
    location: "Government & Private Schools, Telangana",
    image: "/images/program-handwriting.jpg",
    description:
      "A joyful signature skill-building workshop series for students aged 7+ across both government and private schools! Children master comfortable pen grip, letter slant, clean word spacing, and confident bilingual cursive & print writing in English and Telugu.",
    attendeesCount: 850,
    highlights: [
      "Friendly 5-Step Posture & Finger-Grip technique with zero hand fatigue",
      "Engaging rhythm drills for neat spacing, even letter heights & crisp curves",
      "Dedicated English Cursive + Telugu Script practice sheets for Class 2 to 10",
      "Free Prerana Handwriting Practice Kits & Star Certificates for young writers",
    ],
    status: "Ongoing",
  },
  {
    id: "act-women-empowerment",
    slug: "prerana-women-empowerment-and-mothers-circle",
    title: "Women Empowerment: Mothers, Mentors & Changemakers Circle",
    category: "Women Empowerment",
    date: "Ongoing Initiative",
    location: "Khammam & Surrounding Villages",
    image: "/images/women-empowerment.jpg",
    description:
      "Led by Director Mrs. Parijatha Venkata Narendra, Prerana empowers mothers, women educators, and rural adolescent girls through community leadership training, digital literacy, home-teaching confidence, and entrepreneurship workshops.",
    attendeesCount: 480,
    highlights: [
      "Training local women as Community Reading Room & Storytelling Leaders",
      "Parenting & 'Mother as First Guru' workshops for early childhood learning",
      "Digital literacy, financial awareness, and vocational skill circles for mothers",
      "Mentoring girl students in confidence, leadership, and STEM curiosity",
    ],
    status: "Ongoing",
  },
  {
    id: "act-1",
    slug: "eco-friendly-vinayaka-clay-workshop",
    title: "Eco-Friendly Clay Vinayaka Making Workshop",
    category: "Eco & Nature",
    date: "September 2026",
    location: "Gandhi Chowk & Community Centers, Khammam",
    image: "/images/act-clay-workshop-formal.jpg",
    description:
      "Over 350 school children learned the traditional art of sculpting Ganesha idols using pure natural river clay and vegetable seed inserts instead of harmful plaster of Paris or chemical paints.",
    attendeesCount: 350,
    highlights: [
      "100% natural clay sculpting techniques taught by local artisans",
      "Seed-ball Ganesha concept where idols grow into plants after immersion",
      "Awareness session on protecting local water bodies and lakes",
      "Free distribution of clay kits and certificates to all participants",
    ],
    status: "Completed",
  },
  {
    id: "act-2",
    slug: "rural-reading-rooms-pilot-launch",
    title: "Rural Reading Rooms (RRR) Knowledge Hub Launch",
    category: "Rural Reading Rooms",
    date: "August 2026",
    location: "Khammam District",
    image: "/images/act-reading-room-formal.jpg",
    description:
      "Inauguration of community-based child-friendly libraries equipped with Prerana Digital Magazines, 500+ storybooks, tablet readers, and comfortable reading mats.",
    attendeesCount: 500,
    highlights: [
      "Free access to over 500 multilingual storybooks and journals",
      "Digital reading tablets with audio-assisted story narration",
      "Weekly reading circles led by trained community volunteer mentors",
      "Safe and inclusive environment for girls and first-generation learners",
    ],
    status: "Ongoing",
  },
  {
    id: "act-3",
    slug: "young-storytellers-and-art-competition",
    title: "District Young Storytellers & Art Conclave",
    category: "Competitions",
    date: "July 2026",
    location: "Town Hall Auditorium, Khammam",
    image: "/images/act-story-contest-formal.jpg",
    description:
      "A creative festival celebrating young voices where students submitted original stories, poems, and drawings. Top entries were featured directly in Prerana Magazine Issue 8.",
    attendeesCount: 420,
    highlights: [
      "Over 400 entries across government and private schools",
      "Panel of senior educators and authors evaluating children's original writings",
      "Publication opportunity for winning articles in Prerana Digital Magazine",
      "Trophy and certificate ceremony with Foundation Directors",
    ],
    status: "Completed",
  },
  {
    id: "act-4",
    slug: "stem-curiosity-and-fun-experiments-camp",
    title: "Little Einstein Science & Curiosity Camp",
    category: "Workshops",
    date: "October 2026 (Upcoming)",
    location: "Partner Schools, Khammam",
    image: "/images/hero-students-wonder.jpg",
    description:
      "An interactive upcoming mobile lab workshop designed to make physics, astronomy, and biology engaging through hands-on toy-making and optical illusions.",
    attendeesCount: 600,
    highlights: [
      "Solar telescope demonstrations and stargazing basics",
      "Cardboard microscope assembly and pond water viewing",
      "Interactive physics toys: Paper airplanes, balloon rockets & windmills",
      "Mentorship by enthusiastic engineering and science volunteers",
    ],
    status: "Upcoming",
  },
  {
    id: "act-akshara-abhyas",
    slug: "prerana-akshara-abhyas",
    title: "Prerana Akshara Abhyas",
    category: "Community & Culture",
    date: "June 2026",
    location: "Gandhi Nagar Community Center, Khammam",
    image: "/images/act-akshara-abhyas.jpg",
    description:
      "A sacred foundational initiation into the world of learning, reading, and literacy for early childhood learners. Guided by Mrs. Parijatha and G. Nareshkumar, children received custom slate kits, multilingual picture books, and alphabet charts to launch their reading journeys with joy.",
    attendeesCount: 320,
    highlights: [
      "Traditional Akshara Abhyas initiation ceremony for young children",
      "Free distribution of foundational learning kits, slates & storybooks",
      "Parenting awareness session on phonics and early childhood reading habits",
      "Interactive storytelling and rhyme recitation with educators",
    ],
    status: "Completed",
  },
  {
    id: "act-rakshabandhan-old-age-home",
    slug: "prerana-big-babies-rakshabandhan-at-old-age-home",
    title: "Prerana Big Babies Rakshabandhan at Old Age Home",
    category: "Community & Culture",
    date: "August 2026",
    location: "Sneha Sandhya Vrudhashramam, Khammam",
    image: "/images/act-clay-workshop-formal.jpg",
    description:
      "A touching intergenerational bonding initiative where children, youth, and foundation volunteers visited an old age home to celebrate Rakshabandhan with beloved senior citizens lovingly honored as 'Big Babies'. Children tied handmade rakhis, shared sweets, and listened to timeless folklore.",
    attendeesCount: 180,
    highlights: [
      "Intergenerational empathy and moral bonding between kids and grandparents",
      "Handcrafted rakhis, fruit baskets, and festive sweets shared with elders",
      "Folk songs and memory sharing circle celebrating elderly wisdom",
      "Instilling core life values of compassion, respect, and family care",
    ],
    status: "Completed",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Mrs. Parijatha Venkata Narendra",
    role: "Director & Founder",
    title: "Visionary & Community Education Leader",
    bio: "Passionate educationist and social entrepreneur dedicated to bridging literacy divides in underprivileged areas. She oversees curriculum design, community mobilization, and the Rural Reading Rooms mission.",
    image: "/images/founder-parijatha-portrait.jpg",
    quote: "Every child has a boundless universe inside their mind. All they need is the gentle spark of a good book and an encouraging word.",
    social: {
      email: "hello@preranashikshafoundation.com",
    },
  },
  {
    id: "team-2",
    name: "G. Nareshkumar",
    role: "Director & Editor-in-Chief",
    title: "Educator & Children's Storyteller",
    bio: "Veteran educator, author, and children's content creator. Nareshkumar leads the editorial team of Prerana Digital Magazine, curating stories, moral values, scientific wonders, and joyful learning activities for young minds.",
    image: "/images/editor-nareshkumar-portrait.jpg",
    quote: "Stories are not just for putting children to sleep; they are for waking up their imagination and building their character.",
    social: {
      email: "nareshmore2008@gmail.com",
      phone: "+91 9640888258",
    },
  },
];
