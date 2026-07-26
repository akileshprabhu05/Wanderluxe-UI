import type { LucideIcon } from "lucide-react";
import {
  Waves,
  Mountain,
  Compass,
  Camera,
  Utensils,
  Heart,
  Tent,
  Bike,
  Sailboat,
  Flame,
} from "lucide-react";

export type Experience = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  icon: LucideIcon;
  price: string;
  priceValue: number;
  duration: string;
  rating: number;
  reviewCount: string;
  type: string;
  location: string;
  country: string;
  groupSize: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Expert";
  includes: string[];
  highlights: string[];
  tags: string[];
  availability: string;
  featured?: boolean;
};

export const experiences: Experience[] = [
  {
    id: "scuba-diving-maldives",
    title: "Scuba Diving Adventures",
    description: "Explore vibrant coral reefs and underwater wonders in crystal-clear waters.",
    longDescription:
      "Descend into a world of mesmerizing colour and life as you explore the thriving coral ecosystems of the Indian Ocean. Guided by certified PADI instructors, you'll glide alongside sea turtles, manta rays, and thousands of tropical fish across some of the world's most pristine dive sites. Whether you're a first-timer or an experienced diver, this is a bucket-list experience that will leave you breathless — both figuratively and literally.",
    image:
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzY3ViYSUyMGRpdmluZyUyMHVuZGVyd2F0ZXIlMjBjb3JhbCUyMHJlZWYlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzc5OTY2MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Waves,
    price: "$120",
    priceValue: 120,
    duration: "3 hours",
    rating: 4.9,
    reviewCount: "1.2k",
    type: "Adventure",
    location: "North Malé Atoll",
    country: "Maldives",
    groupSize: "2 – 8 people",
    difficulty: "Easy",
    includes: ["PADI instructor", "Full diving equipment", "Underwater camera rental", "Post-dive refreshments"],
    highlights: [
      "Dive alongside manta rays & sea turtles",
      "Explore pristine coral gardens",
      "Underwater photography tips",
      "PADI certification option",
    ],
    tags: ["Water", "Marine", "Adventure", "Wildlife"],
    availability: "Daily, year-round",
    featured: true,
  },
  {
    id: "swiss-alps-trekking",
    title: "Mountain Trekking",
    description: "Conquer iconic alpine peaks with expert mountain guides by your side.",
    longDescription:
      "Stand atop some of Europe's most dramatic mountain scenery as experienced guides lead you through breathtaking alpine trails. From the iconic Matterhorn panoramas to the lush meadows of Grindelwald, each trek is tailored to your fitness level. Breathe in crisp mountain air, spot endemic wildlife, and reward yourself with panoramic summit views that no photograph can fully capture.",
    image:
      "https://images.unsplash.com/photo-1764022398523-cb127ab75581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGhpa2luZyUyMHNjZW5pYyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3Nzk5NjYwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1764022398523-cb127ab75581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Mountain,
    price: "$250",
    priceValue: 250,
    duration: "Full day",
    rating: 4.8,
    reviewCount: "890",
    type: "Adventure",
    location: "Zermatt",
    country: "Switzerland",
    groupSize: "2 – 10 people",
    difficulty: "Challenging",
    includes: ["Certified mountain guide", "Safety equipment", "Alpine lunch pack", "Cable car access"],
    highlights: [
      "Matterhorn panoramic views",
      "Wildlife & flora spotting",
      "Glacier crossing sections",
      "Summit certificate",
    ],
    tags: ["Mountains", "Trekking", "Nature", "Fitness"],
    availability: "Jun – Sep",
  },
  {
    id: "safari-kenya",
    title: "Safari Expeditions",
    description: "Witness the Big Five in their natural habitat across East Africa's golden savannah.",
    longDescription:
      "There are few experiences on earth as profound as watching the sun rise over the Masai Mara as a pride of lions stirs from their slumber. Our luxury safari expeditions blend the thrill of wildlife encounters with the comfort of premium tented camps. Expert Maasai guides with decades of tracking experience ensure extraordinary sightings — from the Great Migration wildebeest crossing to leopards in the acacia trees.",
    image:
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGhpa2luZyUyMHNjZW5pYyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3Nzk5NjYwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Compass,
    price: "$450",
    priceValue: 450,
    duration: "2 days",
    rating: 5.0,
    reviewCount: "640",
    type: "Adventure",
    location: "Masai Mara",
    country: "Kenya",
    groupSize: "2 – 6 people",
    difficulty: "Easy",
    includes: ["Expert Maasai guide", "Luxury tented camp accommodation", "All meals", "Game drives (AM & PM)", "Bush sundowners"],
    highlights: [
      "Big Five wildlife sightings",
      "Sunrise & sunset game drives",
      "Hot air balloon optional",
      "Maasai village cultural visit",
    ],
    tags: ["Wildlife", "Safari", "Adventure", "Nature"],
    availability: "Year-round (Jul – Oct best)",
    featured: true,
  },
  {
    id: "photography-tour-santorini",
    title: "Photography Tours",
    description: "Capture Santorini's iconic blue domes and caldera sunsets with a professional guide.",
    longDescription:
      "Santorini is one of the world's most photographed destinations — and for good reason. Our intimate photography tours, led by professional travel photographers, take you beyond the tourist hotspots to discover hidden viewpoints, secret alleyways, and the perfect light. From the golden hour glow over Oia to the dramatic caldera at dusk, you'll return home with a portfolio of images that truly capture the island's magic.",
    image:
      "https://images.unsplash.com/photo-1676685309061-75cdbfd5f75f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjByZXNvcnQlMjBiZWFjaCUyMHN1bnNldCUyMG9jZWFuJTIwY2luZW1hdGljfGVufDF8fHx8MTc3OTk2NjAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1676685309061-75cdbfd5f75f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Camera,
    price: "$180",
    priceValue: 180,
    duration: "4 hours",
    rating: 4.7,
    reviewCount: "520",
    type: "Photography",
    location: "Oia Village",
    country: "Greece",
    groupSize: "2 – 6 people",
    difficulty: "Easy",
    includes: ["Professional photographer guide", "Editing session", "30 edited digital images", "Printed photo book (optional)"],
    highlights: [
      "Hidden viewpoints & secret spots",
      "Golden hour & blue hour shoots",
      "Composition & lighting tips",
      "Same-day photo delivery",
    ],
    tags: ["Photography", "Art", "Culture", "Scenic"],
    availability: "Apr – Nov",
  },
  {
    id: "culinary-tokyo",
    title: "Culinary Experiences",
    description: "Taste Tokyo's extraordinary flavours from Michelin-star kitchens to hidden izakayas.",
    longDescription:
      "Tokyo has more Michelin stars than any other city on earth — and our culinary experiences unlock this world. From intimate cooking classes with sushi masters in Tsukiji to private kaiseki dinners in centuries-old Kyoto machiya townhouses, every meal is an art form. Our expert food guides navigate the labyrinthine food halls of department stores, reveal the best ramen holes-in-the-wall, and introduce you to the seasonal ingredients that define Japanese haute cuisine.",
    image:
      "https://images.unsplash.com/photo-1565895405227-31cffbe0cf86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmb29kJTIwY3Vpc2luZSUyMGdvdXJtZXQlMjByZXN0YXVyYW50JTIwZGluaW5nfGVufDF8fHx8MTc3OTk2NjAxNnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1565895405227-31cffbe0cf86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1616671285410-2a676a9a433d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Utensils,
    price: "$95",
    priceValue: 95,
    duration: "3 hours",
    rating: 4.9,
    reviewCount: "1.5k",
    type: "Culinary",
    location: "Tsukiji & Ginza",
    country: "Japan",
    groupSize: "2 – 8 people",
    difficulty: "Easy",
    includes: ["Expert food guide", "All tastings & meals", "Sake pairing", "Recipe booklet"],
    highlights: [
      "Tsukiji market sushi breakfast",
      "Sushi-making masterclass",
      "Sake & wagyu tasting",
      "Hidden izakaya bar-hop",
    ],
    tags: ["Food", "Culture", "City", "Gourmet"],
    availability: "Daily, year-round",
    featured: true,
  },
  {
    id: "wellness-bali",
    title: "Wellness Retreats",
    description: "Rejuvenate mind, body and soul in Bali's lush jungle sanctuaries.",
    longDescription:
      "Nestled among emerald rice terraces and tropical jungle, Bali's wellness retreats offer a profound reset from modern life. Our curated programmes blend ancient Balinese healing traditions with contemporary wellness science — from sunrise yoga on clifftop platforms and traditional Jamu herbal medicine sessions to deep-tissue Balinese massage and sound healing ceremonies. Each day is designed to restore and transform.",
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjByZXNvcnQlMjBiZWFjaCUyMHN1bnNldCUyMG9jZWFuJTIwY2luZW1hdGljfGVufDF8fHx8MTc3OTk2NjAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Heart,
    price: "$350",
    priceValue: 350,
    duration: "Full day",
    rating: 5.0,
    reviewCount: "780",
    type: "Wellness",
    location: "Ubud",
    country: "Indonesia",
    groupSize: "1 – 4 people",
    difficulty: "Easy",
    includes: ["Sunrise yoga session", "Traditional Balinese massage", "Jamu herbal ceremony", "Organic plant-based meals", "Sound healing session"],
    highlights: [
      "Sunrise yoga in rice terraces",
      "Traditional healer consultation",
      "Herbal water purification ritual",
      "Evening sound bath meditation",
    ],
    tags: ["Wellness", "Yoga", "Spa", "Nature", "Spiritual"],
    availability: "Daily, year-round",
  },
  {
    id: "glamping-patagonia",
    title: "Luxury Glamping",
    description: "Sleep under Patagonia's staggering starscape in eco-luxe tented domes.",
    longDescription:
      "Experience the raw, untamed beauty of Patagonia without sacrificing a single luxury. Our geodesic dome camps are positioned in the most breathtaking wilderness locations — beside glacial lakes, beneath the iconic Torres del Paine, and on windswept promontories that command 360° views. Inside: king-sized beds with heated mattresses, wood-burning fireplaces, and panoramic sky windows designed for late-night star-gazing.",
    image:
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1767909599777-f73144edcfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1764022398523-cb127ab75581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1771838026237-e6d3838e75ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Tent,
    price: "$680",
    priceValue: 680,
    duration: "2 nights",
    rating: 4.8,
    reviewCount: "310",
    type: "Adventure",
    location: "Torres del Paine",
    country: "Chile",
    groupSize: "2 people",
    difficulty: "Easy",
    includes: ["Luxury dome accommodation", "All gourmet meals", "Guided day trek", "Stargazing kit", "Hot tub access"],
    highlights: [
      "Panoramic dome stargazing",
      "Torres del Paine sunrise views",
      "Private chef dinner",
      "Condor & puma wildlife spotting",
    ],
    tags: ["Adventure", "Camping", "Nature", "Luxury", "Stars"],
    availability: "Oct – Apr",
  },
  {
    id: "cycling-tuscany",
    title: "Tuscany Cycling",
    description: "Pedal through sun-drenched vineyards and medieval hilltop villages of Tuscany.",
    longDescription:
      "Few pleasures rival cycling the rolling hills of Tuscany at a leisurely pace, stopping to taste Brunello at a centuries-old estate or to photograph the iconic cypress-lined lanes of the Val d'Orcia. Our e-bike tours make the undulating terrain effortless while electric support vehicles ensure no one is left behind. Expert local guides share stories of Etruscan history and Medici intrigue that bring the landscape alive.",
    image:
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Bike,
    price: "$160",
    priceValue: 160,
    duration: "6 hours",
    rating: 4.8,
    reviewCount: "420",
    type: "Adventure",
    location: "Val d'Orcia",
    country: "Italy",
    groupSize: "4 – 12 people",
    difficulty: "Moderate",
    includes: ["Premium e-bike rental", "Helmet & safety gear", "Wine & olive oil tasting", "Gourmet picnic lunch", "Local guide"],
    highlights: [
      "Val d'Orcia vineyard routes",
      "Brunello wine estate visit",
      "Siena & San Gimignano stops",
      "Truffle farm detour",
    ],
    tags: ["Cycling", "Food", "Wine", "Culture", "Nature"],
    availability: "Apr – Nov",
  },
  {
    id: "sailing-amalfi",
    title: "Private Sailing",
    description: "Charter a classic Italian vessel and sail the Amalfi Coast at your own pace.",
    longDescription:
      "Experience the Amalfi Coast as it was meant to be seen — from the water. Aboard a traditional wooden gozzo or sleek sailing yacht, you'll cruise past pastel-coloured villages, anchor in secluded coves, and dive into waters of impossible clarity. Your private skipper knows every hidden bay and sea cave along this legendary coastline, while the onboard chef prepares fresh seafood antipasti and chilled Campanian white wine.",
    image:
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1552683613-9082655c370b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Sailboat,
    price: "$520",
    priceValue: 520,
    duration: "Full day",
    rating: 4.9,
    reviewCount: "290",
    type: "Adventure",
    location: "Positano",
    country: "Italy",
    groupSize: "2 – 8 people",
    difficulty: "Easy",
    includes: ["Private skipper", "Onboard chef", "Seafood lunch & wine", "Snorkelling equipment", "Fuel & port fees"],
    highlights: [
      "Hidden sea caves & coves",
      "Positano & Amalfi village stops",
      "Freshly caught seafood lunch",
      "Swimming & snorkelling in crystal waters",
    ],
    tags: ["Sailing", "Beach", "Food", "Luxury", "Scenic"],
    availability: "May – Oct",
    featured: true,
  },
  {
    id: "northern-lights-iceland",
    title: "Northern Lights Chase",
    description: "Hunt the aurora borealis across Iceland's volcanic wilderness with expert guides.",
    longDescription:
      "The Northern Lights are one of nature's most awe-inspiring spectacles — and Iceland offers some of the best viewing conditions on earth. Our aurora-chasing expeditions use meteorological forecasting and decades of local knowledge to position you in the optimal location on any given night. Travel in luxury 4x4 vehicles across volcanic landscapes, soak in remote hot springs while waiting for the celestial display, and capture the aurora with professional photography coaching.",
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1594609878939-6c0e56bef49b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1568548681901-a5bddd81907e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1772423966375-0f7bb5a02ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    icon: Flame,
    price: "$290",
    priceValue: 290,
    duration: "Evening (4–5 hrs)",
    rating: 4.9,
    reviewCount: "850",
    type: "Adventure",
    location: "Reykjavík & surrounding regions",
    country: "Iceland",
    groupSize: "2 – 10 people",
    difficulty: "Easy",
    includes: ["Expert aurora guide", "Luxury 4x4 transport", "Hot spring access", "Photography coaching", "Hot drinks & snacks"],
    highlights: [
      "Real-time aurora forecasting",
      "Secret hot spring soak",
      "Aurora photography masterclass",
      "Midnight landscape views",
    ],
    tags: ["Nature", "Photography", "Adventure", "Winter", "Unique"],
    availability: "Sep – Mar",
  },
];

export const experienceTypes = ["All", "Adventure", "Wellness", "Culinary", "Photography"] as const;
