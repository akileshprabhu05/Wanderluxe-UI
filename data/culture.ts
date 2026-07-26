export type ItineraryStep = {
  time: string;
  title: string;
  description: string;
};

export type HostInfo = {
  name: string;
  role: string;
  avatar: string;
  bio: string;
};

export type CulturalExperience = {
  id: string;
  title: string;
  location: string;
  country: string;
  image: string;
  gallery: string[];
  date: string;
  duration: string;
  attendees: number;
  price: number;
  description: string;
  longDescription: string;
  host: HostInfo;
  itinerary: ItineraryStep[];
  includedItems: string[];
  meetingPoint: string;
  cancellationPolicy: string;
};

export const culturalExperiences: CulturalExperience[] = [
  {
    id: "culture-temple-meditation",
    title: "Temple Sunrise Meditation & Sacred Blessings",
    location: "Ubud, Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1576224817388-be5edde4bb0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    date: "Daily at 5:00 AM",
    duration: "3 hours",
    attendees: 12,
    price: 120,
    description: "Experience spiritual awakening at ancient water temples with high priests.",
    longDescription:
      "Begin your day before dawn with a guided pilgrimage into sacred water temples nestled deep in Ubud's lush jungle. Participate in Melukat (traditional Balinese holy water purification ceremony) led by respected village elders and high priests.",
    host: {
      name: "Wayan Sudarma",
      role: "Master Spiritual Guide",
      avatar: "https://i.pravatar.cc/150?img=11",
      bio: "Born into a lineage of Balinese priests, Wayan has guided authentic spiritual immersions for over 20 years.",
    },
    itinerary: [
      { time: "05:00 AM", title: "Pre-dawn Temple Arrival", description: "Quiet arrival at sacred water springs before morning crowds." },
      { time: "05:30 AM", title: "Guided Meditation", description: "Breathwork and mantra chanting led by Master Wayan." },
      { time: "06:30 AM", title: "Melukat Purification Ritual", description: "Traditional holy water cleansing under eleven sacred spouts." },
      { time: "07:30 AM", title: "High Priest Blessing & Herbal Tea", description: "Receive Canang Sari offerings and traditional jamu elixir." },
    ],
    includedItems: [
      "Temple ceremonial sarong & sash",
      "Offerings (Canang Sari)",
      "Private air-conditioned transport",
      "Herbal breakfast jamu & tropical fruits",
    ],
    meetingPoint: "Tirta Empul Temple Courtyard, Tampaksiring, Bali",
    cancellationPolicy: "Free cancellation up to 48 hours prior to start time.",
  },
  {
    id: "culture-cooking-class",
    title: "Royal Thai Gourmet Culinary Masterclass",
    location: "Bangkok",
    country: "Thailand",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    date: "Mon, Wed, Fri",
    duration: "4 hours",
    attendees: 8,
    price: 180,
    description: "Learn authentic royal recipes from celebrated palace chefs.",
    longDescription:
      "Immerse your senses in Thailand's rich culinary traditions. Start with a private boat ride to an ancient morning market to select fresh galangal, kaffir lime, and chilies, followed by a hands-on cooking workshop in a heritage teakwood mansion.",
    host: {
      name: "Chef Supatra Nithan",
      role: "Executive Heritage Chef",
      avatar: "https://i.pravatar.cc/150?img=47",
      bio: "Chef Supatra trained at the Royal Palace kitchen in Bangkok and advocates for historic Thai recipe preservation.",
    },
    itinerary: [
      { time: "09:00 AM", title: "Floating Market Organic Sourcing", description: "Select fresh herbs and spices alongside Chef Supatra." },
      { time: "10:15 AM", title: "Curry Paste Mortar Workshop", description: "Grind fresh red & green curry pastes from scratch." },
      { time: "11:30 AM", title: "4-Course Royal Cooking Session", description: "Master Tom Yum Goong, Massaman Curry, and Mango Sticky Rice." },
      { time: "01:00 PM", title: "Garden Tasting Feast", description: "Enjoy your creations paired with organic herbal infusions." },
    ],
    includedItems: [
      "Market tour & boat transport",
      "Individual cooking station & recipe book",
      "Full 4-course banquet meal",
      "Custom aprons to take home",
    ],
    meetingPoint: "Khlong Lat Mayom Floating Market Pier, Bangkok",
    cancellationPolicy: "Free cancellation up to 24 hours prior to start time.",
  },
  {
    id: "culture-kyoto-tea",
    title: "Sacred Tea Ceremony & Zen Garden Walk",
    location: "Kyoto",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1507868162883-6b769c1a88c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    date: "Every Saturday",
    duration: "5 hours",
    attendees: 10,
    price: 240,
    description: "Explore 400-year-old Zen gardens and partake in a traditional Chanoyu ceremony.",
    longDescription:
      "Step into timeless tranquil serenity in Kyoto's Higashiyama district. Experience private access to a historic sub-temple garden closed to the public, guided by a Grand Tea Master.",
    host: {
      name: "Master Kenjiro Tanaka",
      role: "Urasenke Tea Master",
      avatar: "https://i.pravatar.cc/150?img=60",
      bio: "Practicing Chanoyu for over 35 years in Kyoto's ancient temple gardens.",
    },
    itinerary: [
      { time: "10:00 AM", title: "Private Zen Temple Garden Tour", description: "Walk through moss gardens and stone reflection paths." },
      { time: "11:30 AM", title: "Chanoyu Ceremonial Preparation", description: "Learn the etiquette and spiritual mindfulness of tea." },
      { time: "12:30 PM", title: "Matcha & Wagashi Confection Tasting", description: "Savor ceremonial grade ceremonial matcha whisked live." },
    ],
    includedItems: [
      "Sub-temple exclusive entry",
      "Ceremonial matcha & handmade wagashi sweets",
      "English tea philosophy booklet",
    ],
    meetingPoint: "Daitoku-ji Temple Gate, Kyoto",
    cancellationPolicy: "Free cancellation up to 72 hours prior.",
  },
  {
    id: "culture-mumbai-street",
    title: "Heritage Architecture & Secret Spice Trail",
    location: "Mumbai",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1616671285410-2a676a9a433d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1616671285410-2a676a9a433d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    date: "Tuesday & Thursday",
    duration: "4 hours",
    attendees: 10,
    price: 95,
    description: "Discover Victorian Gothic landmarks and century-old street culinary gems.",
    longDescription:
      "Uncover the vibrant heartbeat of Mumbai with a historian guide. Wander through UNESCO heritage Victorian architecture into bustling spice markets and iconic culinary haunts.",
    host: {
      name: "Aarav Mehta",
      role: "Cultural Historian & Author",
      avatar: "https://i.pravatar.cc/150?img=33",
      bio: "Architectural historian who has authored two books on Bombay's colonial legacy.",
    },
    itinerary: [
      { time: "04:00 PM", title: "Colonial Gothic Architecture Walk", description: "Explore CST Station, Flora Fountain, and hidden courtyards." },
      { time: "05:30 PM", title: "Crawford Spice Market Immersion", description: "Learn spice origins, saffron grading, and tea blends." },
      { time: "07:00 PM", title: "Curated Tasting Stop", description: "Enjoy artisanal kebabs, pav bhaji, and Irani chai." },
    ],
    includedItems: [
      "All food & beverage tastings",
      "Private air-conditioned transport",
      "Historical architecture map",
    ],
    meetingPoint: "Gateway of India Plaza, Mumbai",
    cancellationPolicy: "Free cancellation up to 24 hours prior.",
  },
];
