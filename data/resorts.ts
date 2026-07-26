export type RoomType = {
  id: string;
  name: string;
  pricePerNight: number;
  capacity: number;
  sizeSqFt: number;
  bedType: string;
  image: string;
  description: string;
};

export type Resort = {
  id: string;
  name: string;
  location: string;
  country: string;
  tagline: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  price: number;
  amenities: string[];
  availability: boolean;
  description: string;
  longDescription: string;
  roomTypes: RoomType[];
  cancellationPolicy: string;
  checkInTime: string;
  checkOutTime: string;
};

export const resorts: Resort[] = [
  {
    id: "resort-ocean-pearl",
    name: "Ocean Pearl Resort & Spa",
    location: "Baa Atoll",
    country: "Maldives",
    tagline: "Overwater sanctuary with private infinity pools and coral reefs",
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 5.0,
    reviews: 847,
    price: 899,
    amenities: ["Infinity Pool", "Private Spa", "Beach Access", "Michelin Dining", "Butler Service", "Scuba Diving Center"],
    availability: true,
    description: "Ultra-luxury overwater villas floating on pristine turquoise lagoon waters.",
    longDescription:
      "Nestled in the UNESCO Biosphere Reserve of Baa Atoll, Ocean Pearl Resort & Spa defines remote luxury living. Each overwater villa features floor-to-ceiling glass doors opening onto private sun decks, infinity plunge pools, and direct ladder access to vibrant coral gardens below. Dedicated 24/7 island butler service ensures every wish is fulfilled.",
    roomTypes: [
      {
        id: "room-op-overwater",
        name: "Sunset Overwater Villa",
        pricePerNight: 899,
        capacity: 2,
        sizeSqFt: 1450,
        bedType: "King Bed",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Private glass-bottom villa with ocean terrace and plunge pool.",
      },
      {
        id: "room-op-presidential",
        name: "Two-Bedroom Ocean Suite",
        pricePerNight: 1699,
        capacity: 4,
        sizeSqFt: 2800,
        bedType: "2 King Beds",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Expansive luxury residence with private dining pavilion and chef.",
      },
    ],
    cancellationPolicy: "Free cancellation up to 14 days before check-in.",
    checkInTime: "3:00 PM",
    checkOutTime: "12:00 PM",
  },
  {
    id: "resort-mountain-vista",
    name: "Mountain Vista Alpine Lodge",
    location: "Zermatt",
    country: "Switzerland",
    tagline: "Panoramic alpine sanctuary facing Matterhorn's majestic summit",
    image:
      "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: 623,
    price: 749,
    amenities: ["Ski-in/Ski-out", "Thermal Sauna", "Mountain View", "Gourmet Kitchen", "Helicopter Transfers", "Wine Cellar"],
    availability: true,
    description: "Sophisticated Swiss alpine chalet offering ski-in/ski-out access and thermal spa wellness.",
    longDescription:
      "High above the village of Zermatt, Mountain Vista Alpine Lodge combines timber craftsmanship with modern Scandinavian elegance. Enjoy direct access to world-class ski slopes, an outdoor heated infinity pool overlooking snowy peaks, and gourmet fondue and truffle dining in private fireside lounges.",
    roomTypes: [
      {
        id: "room-mv-alpine-suite",
        name: "Matterhorn View Suite",
        pricePerNight: 749,
        capacity: 2,
        sizeSqFt: 950,
        bedType: "King Bed",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Cozy fireside suite with floor-to-ceiling Matterhorn views.",
      },
      {
        id: "room-mv-chalet",
        name: "Grand Chalet Residence",
        pricePerNight: 1450,
        capacity: 6,
        sizeSqFt: 2400,
        bedType: "3 King Beds",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Multi-level private chalet with private sauna and ski butler.",
      },
    ],
    cancellationPolicy: "Free cancellation up to 7 days before check-in.",
    checkInTime: "2:00 PM",
    checkOutTime: "11:00 AM",
  },
  {
    id: "resort-sunset-paradise",
    name: "Sunset Paradise Cliffside Villa",
    location: "Oia, Santorini",
    country: "Greece",
    tagline: "Iconic white-washed luxury perched high above the Aegean Caldera",
    image:
      "https://images.unsplash.com/photo-1578898886225-c7c894047899?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1578898886225-c7c894047899?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 5.0,
    reviews: 1204,
    price: 1299,
    amenities: ["Private Cliff Pool", "Caldera Sunset View", "Private Yacht Charter", "Wine Cellar", "Personal Sommelier"],
    availability: true,
    description: "Exclusive cliffside estate renowned for front-row views of Santorini’s legendary sunsets.",
    longDescription:
      "Sculpted directly into the volcanic volcanic rock of Oia, Sunset Paradise Villa captures the timeless magic of the Cyclades. Unwind in heated outdoor hydro-therapy pools suspended over the sea, savor organic Greek culinary creations prepared by private chefs, and sip local Assyrtiko wines.",
    roomTypes: [
      {
        id: "room-sp-caldera-suite",
        name: "Caldera Infinity Suite",
        pricePerNight: 1299,
        capacity: 2,
        sizeSqFt: 1100,
        bedType: "King Bed",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Private cave suite with infinity edge dip pool looking into the Caldera.",
      },
    ],
    cancellationPolicy: "Non-refundable booking during peak summer season.",
    checkInTime: "3:00 PM",
    checkOutTime: "11:00 AM",
  },
  {
    id: "resort-royal-mirage",
    name: "Royal Mirage Desert Resort",
    location: "Dubai",
    country: "United Arab Emirates",
    tagline: "Oasis luxury among rolling golden sand dunes with royal Arab hospitality",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    ],
    rating: 4.9,
    reviews: 512,
    price: 950,
    amenities: ["Private Pool", "Hammam Spa", "Falconry & Safari", "Fine Dining", "Helipad"],
    availability: true,
    description: "Majestic desert palace retreat nestled within rolling desert dunes.",
    longDescription:
      "Embrace authentic Arabian luxury at Royal Mirage Desert Resort. Featuring authentic Islamic architecture, private courtyard plunge pools, traditional Turkish hammams, and sunset camel safaris under starlit desert skies.",
    roomTypes: [
      {
        id: "room-rm-villa",
        name: "Royal Desert Pool Villa",
        pricePerNight: 950,
        capacity: 3,
        sizeSqFt: 1800,
        bedType: "King Bed + Lounge",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        description: "Private oasis villa with secluded pool and desert view patio.",
      },
    ],
    cancellationPolicy: "Free cancellation up to 5 days before check-in.",
    checkInTime: "3:00 PM",
    checkOutTime: "12:00 PM",
  },
];
