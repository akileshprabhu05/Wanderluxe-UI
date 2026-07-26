export type Destination = {
  id: string;
  name: string;
  country: string;
  continent: string;
  category: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: string;
  price: string;
  pricePerNight: number;
  description: string;
  longDescription: string;
  highlights: string[];
  bestTime: string;
  duration: string;
  climate: string;
  language: string;
  currency: string;
  tags: string[];
};

export const destinations: Destination[] = [
  {
    id: "maldives-paradise",
    name: "Maldives Paradise",
    country: "Maldives",
    continent: "Asia",
    category: "Beach Escape",
    image:
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsdXh1cnklMjByZXNvcnQlMjBiZWFjaCUyMHN1bnNldCUyMG9jZWFuJTIwY2luZW1hdGljfGVufDF8fHx8MTc3OTk2NjAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1676685309061-75cdbfd5f75f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: "2.4k",
    price: "$1,299",
    pricePerNight: 1299,
    description: "An archipelago of over 1,000 coral islands offering unparalleled overwater luxury.",
    longDescription:
      "The Maldives is a tropical paradise in the Indian Ocean, renowned for its crystal-clear waters, vibrant coral reefs, and iconic overwater bungalows. Each island is a self-contained luxury resort, offering world-class snorkeling, diving, and spa experiences. The serenity of the turquoise lagoons, coupled with breathtaking sunsets and warm hospitality, makes it the ultimate beach escape for discerning travelers.",
    highlights: [
      "Overwater villa accommodations",
      "World-class snorkeling & diving",
      "Private beach access",
      "Sunset dolphin cruises",
      "Underwater restaurant dining",
      "Spa & wellness retreats",
    ],
    bestTime: "Nov – Apr",
    duration: "7 – 14 nights",
    climate: "Tropical",
    language: "Dhivehi, English",
    currency: "MVR (USD accepted)",
    tags: ["Beach", "Romance", "Diving", "Luxury", "Island"],
  },
  {
    id: "swiss-alps-adventure",
    name: "Swiss Alps Adventure",
    country: "Switzerland",
    continent: "Europe",
    category: "Mountain Retreat",
    image:
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGhpa2luZyUyMHNjZW5pYyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3Nzk5NjYwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1764022398523-cb127ab75581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.8,
    reviews: "1.8k",
    price: "$2,499",
    pricePerNight: 2499,
    description: "Majestic peaks, pristine snow, and luxury chalets in the heart of the Alps.",
    longDescription:
      "Switzerland's Alps represent the pinnacle of mountain luxury travel. From the iconic Matterhorn to the serene Jungfrau region, every vista is a masterpiece. World-class ski resorts like Zermatt and St. Moritz blend exhilarating outdoor adventures with five-star dining, heated pools, and exclusive après-ski experiences. Whether you seek thrilling downhill runs or tranquil mountain hikes, the Swiss Alps deliver an unforgettable retreat.",
    highlights: [
      "World-class ski resorts",
      "Scenic mountain rail journeys",
      "Luxury alpine chalet stays",
      "Glacier hiking expeditions",
      "Fine dining with Michelin stars",
      "Paragliding & adventure sports",
    ],
    bestTime: "Dec – Mar (ski), Jun – Sep (hiking)",
    duration: "5 – 10 nights",
    climate: "Alpine",
    language: "German, French, Italian",
    currency: "CHF",
    tags: ["Mountains", "Skiing", "Adventure", "Luxury", "Nature"],
  },
  {
    id: "bali-cultural-journey",
    name: "Bali Cultural Journey",
    country: "Indonesia",
    continent: "Asia",
    category: "Cultural Experience",
    image:
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjdWx0dXJhbCUyMHRyYXZlbCUyMHRlbXBsZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3Nzk5NjYwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: "3.1k",
    price: "$899",
    pricePerNight: 899,
    description: "Ancient temples, rice terraces, and spiritual ceremonies in the Island of the Gods.",
    longDescription:
      "Bali is a living spiritual canvas where ancient Hindu traditions breathe through every ceremony, temple, and terraced rice field. From the sacred Tanah Lot temple at sunset to the artistic village of Ubud, Bali offers a deeply authentic cultural immersion. Luxury eco-resorts tucked among jungle canopies provide an ideal base for exploring traditional dance performances, sacred spring rituals, and local artisan workshops.",
    highlights: [
      "Sacred temple ceremonies",
      "Rice terrace trekking",
      "Traditional Kecak dance",
      "Luxury jungle villa stays",
      "Balinese cooking classes",
      "Sunrise yoga retreats",
    ],
    bestTime: "Apr – Oct",
    duration: "7 – 14 nights",
    climate: "Tropical",
    language: "Bahasa Indonesia, Balinese",
    currency: "IDR",
    tags: ["Culture", "Spiritual", "Nature", "Wellness", "Beach"],
  },
  {
    id: "santorini-romance",
    name: "Santorini Romance",
    country: "Greece",
    continent: "Europe",
    category: "Luxury Escape",
    image:
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjByZXNvcnQlMjBiZWFjaCUyMHN1bnNldCUyMG9jZWFuJTIwY2luZW1hdGljfGVufDF8fHx8MTc3OTk2NjAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 5.0,
    reviews: "4.2k",
    price: "$1,899",
    pricePerNight: 1899,
    description: "Iconic white-washed villages, volcanic sunsets, and Aegean blue above the caldera.",
    longDescription:
      "Santorini is arguably the world's most romantic destination — a crescent-shaped island formed by volcanic eruptions, its sheer cliffs adorned with whitewashed cave houses and cerulean-domed churches. The iconic village of Oia frames the most famous sunsets on earth, while Fira offers upscale dining and boutique shopping. Private caldera-view infinity pools, volcanic beach explorations, and sunset sailing make every moment unforgettable.",
    highlights: [
      "Oia sunset viewpoints",
      "Private caldera infinity pools",
      "Volcanic beach exploration",
      "Sunset sailing & wine cruises",
      "Cave hotel suites",
      "Aegean culinary tours",
    ],
    bestTime: "May – Oct",
    duration: "5 – 8 nights",
    climate: "Mediterranean",
    language: "Greek, English",
    currency: "EUR",
    tags: ["Romance", "Luxury", "Beach", "Culture", "Photography"],
  },
  {
    id: "patagonia-wilderness",
    name: "Patagonia Wilderness",
    country: "Argentina / Chile",
    continent: "South America",
    category: "Adventure Trek",
    image:
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGhpa2luZyUyMHNjZW5pYyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3Nzk5NjYwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1764022398523-cb127ab75581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.7,
    reviews: "1.5k",
    price: "$3,299",
    pricePerNight: 3299,
    description: "Earth's last great wilderness — towering granite peaks, glaciers, and untouched steppe.",
    longDescription:
      "Patagonia is a land at the edge of the world, where jagged granite towers pierce the sky and ancient glaciers calve into turquoise lakes. Stretching across southern Argentina and Chile, it encompasses Torres del Paine, Los Glaciares National Park, and the legendary W Trek. Luxury lodge stays in remote wilderness locations offer front-row seats to some of the most spectacular landscapes on earth, with expert-guided trekking, horseback riding, and kayaking.",
    highlights: [
      "Torres del Paine W Trek",
      "Perito Moreno Glacier walk",
      "Luxury eco-lodge stays",
      "Condor & puma spotting",
      "Horseback estancia rides",
      "Kayaking glacial fjords",
    ],
    bestTime: "Oct – Apr",
    duration: "10 – 21 nights",
    climate: "Subarctic / Temperate",
    language: "Spanish",
    currency: "ARS / CLP",
    tags: ["Adventure", "Nature", "Trekking", "Wildlife", "Remote"],
  },
  {
    id: "tokyo-urban-discovery",
    name: "Tokyo Urban Discovery",
    country: "Japan",
    continent: "Asia",
    category: "City Experience",
    image:
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHRyYXZlbCUyMHRlbXBsZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3Nzk5NjYwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.8,
    reviews: "2.9k",
    price: "$1,599",
    pricePerNight: 1599,
    description: "A futuristic metropolis that seamlessly blends ancient samurai heritage with neon-lit modernity.",
    longDescription:
      "Tokyo is a city of contrasts — ancient Shinto shrines share street corners with towering glass skyscrapers, and traditional kaiseki dining sits alongside cutting-edge molecular gastronomy. The world's largest city offers unrivaled luxury hotel experiences, with iconic brands like The Peninsula and Aman commanding breathtaking views of Mount Fuji and Tokyo Bay. From the refined elegance of Ginza to the electric energy of Shibuya, every neighborhood offers something extraordinary.",
    highlights: [
      "Luxury ryokan experiences",
      "Michelin star restaurant dining",
      "Mount Fuji day excursions",
      "Traditional tea ceremony",
      "Shibuya & Harajuku exploration",
      "Tsukiji private chef experience",
    ],
    bestTime: "Mar – May, Sep – Nov",
    duration: "7 – 14 nights",
    climate: "Humid Subtropical",
    language: "Japanese",
    currency: "JPY",
    tags: ["City", "Culture", "Food", "Technology", "Luxury"],
  },
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    continent: "Europe",
    category: "Luxury Escape",
    image:
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: "3.7k",
    price: "$2,199",
    pricePerNight: 2199,
    description: "Cliffside villages, azure seas, and legendary Italian dolce vita along a UNESCO coastline.",
    longDescription:
      "The Amalfi Coast is Italy's most spectacular stretch of coastline, a UNESCO World Heritage Site where colourful villages cling to dramatic limestone cliffs above the impossibly blue Tyrrhenian Sea. Positano, Ravello, and Amalfi itself each offer a distinct flavour of Italian luxury — from cliff-top villas with private infinity pools to private boat charters along the coast. Fresh limoncello, handmade pasta, and world-class Italian wine complete the picture.",
    highlights: [
      "Private cliff-top villa stays",
      "Positano boutique shopping",
      "Private boat coast tours",
      "Ravello concert experiences",
      "Fresh limoncello & pasta making",
      "Pompeii day excursions",
    ],
    bestTime: "May – Oct",
    duration: "5 – 10 nights",
    climate: "Mediterranean",
    language: "Italian",
    currency: "EUR",
    tags: ["Romance", "Beach", "Culture", "Food", "Scenic"],
  },
  {
    id: "dubai-opulence",
    name: "Dubai Opulence",
    country: "UAE",
    continent: "Middle East",
    category: "City Experience",
    image:
      "https://images.unsplash.com/photo-1676685309061-75cdbfd5f75f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1676685309061-75cdbfd5f75f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.7,
    reviews: "2.1k",
    price: "$1,799",
    pricePerNight: 1799,
    description: "The world's most extravagant city — gold-plated luxury, record-breaking architecture, and desert magic.",
    longDescription:
      "Dubai is a city that exists to astound. Home to the world's tallest building, largest mall, and most luxurious hotels, it redefines the meaning of opulence. The Burj Al Arab's butler-serviced suites, Palm Jumeirah's private beach villas, and the Dubai Frame's panoramic city views represent just a fraction of what this futuristic desert city offers. Desert safaris at sunset and traditional souk shopping add authentic depth to the glitter.",
    highlights: [
      "Burj Al Arab suite stays",
      "Desert sunset safari",
      "Private yacht charter",
      "Dubai Mall & Gold Souk",
      "Helicopter city tours",
      "World-class beach clubs",
    ],
    bestTime: "Oct – Apr",
    duration: "4 – 8 nights",
    climate: "Desert / Hot Arid",
    language: "Arabic, English",
    currency: "AED",
    tags: ["City", "Luxury", "Shopping", "Architecture", "Desert"],
  },
  {
    id: "kyoto-heritage",
    name: "Kyoto Heritage",
    country: "Japan",
    continent: "Asia",
    category: "Cultural Experience",
    image:
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: "2.6k",
    price: "$1,399",
    pricePerNight: 1399,
    description: "Japan's ancient imperial capital — geisha districts, Zen gardens, and 1,600 temples.",
    longDescription:
      "Kyoto is Japan's soul — a timeless city where the imperial past lives and breathes through its thousands of temples, Zen rock gardens, and preserved Gion geisha district. Arashiyama's bamboo groves, the golden Kinkaku-ji temple, and the serene Fushimi Inari mountain shrine trail are among the world's most beautiful sights. Exclusive ryokan experiences — with tatami rooms, kaiseki feasts, and private onsen baths — offer the deepest connection to Japan's refined cultural heritage.",
    highlights: [
      "Gion geisha district walks",
      "Arashiyama bamboo forest",
      "Kinkaku-ji Golden Pavilion",
      "Private ryokan onsen stays",
      "Kaiseki multi-course dining",
      "Tea ceremony with geiko",
    ],
    bestTime: "Mar – May, Oct – Nov",
    duration: "5 – 10 nights",
    climate: "Humid Subtropical",
    language: "Japanese",
    currency: "JPY",
    tags: ["Culture", "History", "Spirituality", "Food", "Nature"],
  },
];

export const destinationCategories = [
  "All",
  "Beach Escape",
  "Mountain Retreat",
  "Cultural Experience",
  "Luxury Escape",
  "Adventure Trek",
  "City Experience",
] as const;
