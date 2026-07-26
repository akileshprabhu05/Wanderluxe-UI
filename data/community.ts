export type StoryComment = {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timeAgo: string;
};

export type Story = {
  id: string;
  author: string;
  avatar: string;
  location: string;
  image: string;
  caption: string;
  fullStoryText: string;
  likes: number;
  commentsCount: number;
  timeAgo: string;
  commentList: StoryComment[];
};

export const stories: Story[] = [
  {
    id: "story-bali-sunrise",
    author: "Sarah Chen",
    avatar: "https://i.pravatar.cc/150?img=1",
    location: "Bali, Indonesia",
    image:
      "https://images.unsplash.com/photo-1460627390041-532a28402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Finding peace in paradise. The sunrise over Baa Atoll never gets old.",
    fullStoryText:
      "After a 14-hour flight and a short seaplane ride, arriving at our water villa in Bali felt like entering another realm. We spent our mornings sipping iced ginger tea watching manta rays glide beneath our deck glass floor, followed by evening sunset strolls along powdery white sandbars. It's an unforgettable escape that renews the soul.",
    likes: 2847,
    commentsCount: 3,
    timeAgo: "2h ago",
    commentList: [
      {
        id: "c1",
        author: "David Miller",
        avatar: "https://i.pravatar.cc/150?img=15",
        text: "Which resort did you stay at? The water looks impossibly clear!",
        timeAgo: "1h ago",
      },
      {
        id: "c2",
        author: "Sarah Chen",
        avatar: "https://i.pravatar.cc/150?img=1",
        text: "Ocean Pearl Resort! Highly recommend booking the overwater pool villa.",
        timeAgo: "45m ago",
      },
      {
        id: "c3",
        author: "Elena Rostova",
        avatar: "https://i.pravatar.cc/150?img=20",
        text: "Adding this to my 2027 bucket list immediately!",
        timeAgo: "10m ago",
      },
    ],
  },
  {
    id: "story-swiss-summit",
    author: "Marcus Rodriguez",
    avatar: "https://i.pravatar.cc/150?img=12",
    location: "Swiss Alps",
    image:
      "https://images.unsplash.com/photo-1673505413397-0cd0dc4f5854?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Conquered my first 4000m peak! The view from Zermatt was absolutely worth it.",
    fullStoryText:
      "Scaling the Breithorn with our mountain guide was the most challenging yet rewarding experience of my life. Walking across crisp glaciers at sunrise, surrounded by sea clouds and sharp granite peaks, gives you a profound sense of perspective.",
    likes: 3521,
    commentsCount: 2,
    timeAgo: "5h ago",
    commentList: [
      {
        id: "c4",
        author: "Liam Vance",
        avatar: "https://i.pravatar.cc/150?img=33",
        text: "Incredible shot Marcus! Did you need crampons for the summit push?",
        timeAgo: "3h ago",
      },
      {
        id: "c5",
        author: "Marcus Rodriguez",
        avatar: "https://i.pravatar.cc/150?img=12",
        text: "Yes, full alpine gear provided by the Mountain Vista Lodge guides!",
        timeAgo: "2h ago",
      },
    ],
  },
  {
    id: "story-[#santorini]",
    author: "Priya Sharma",
    avatar: "https://i.pravatar.cc/150?img=5",
    location: "Santorini, Greece",
    image:
      "https://images.unsplash.com/photo-1600137392573-9a79e423645b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Golden hour magic in Santorini. This place steals your heart every time.",
    fullStoryText:
      "Watching the sun drop behind the Aegean horizon from a private infinity pool in Oia with a glass of local Assyrtiko wine is pure poetry. The whitewashed alleyways, bougainvillea blossoms, and warm island hospitality make Santorini truly magical.",
    likes: 4156,
    commentsCount: 1,
    timeAgo: "1d ago",
    commentList: [
      {
        id: "c6",
        author: "Chloe Bennett",
        avatar: "https://i.pravatar.cc/150?img=9",
        text: "That sunset lighting is unbelievable! Stunning photograph Priya.",
        timeAgo: "12h ago",
      },
    ],
  },
  {
    id: "story-maldives-dive",
    author: "James Wilson",
    avatar: "https://i.pravatar.cc/150?img=8",
    location: "Maldives",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    caption: "Underwater wonderland. Swimming with sea turtles was a dream come true!",
    fullStoryText:
      "Diving down 20 meters in the turquoise waters of Baa Atoll opened up a world of radiant coral gardens, hawksbill sea turtles, and curious reef sharks. The dive master made us feel completely safe while exploring underwater caves.",
    likes: 5234,
    commentsCount: 2,
    timeAgo: "2d ago",
    commentList: [
      {
        id: "c7",
        author: "Carlos Gomez",
        avatar: "https://i.pravatar.cc/150?img=68",
        text: "Sea turtles are so majestic! What camera setup did you use?",
        timeAgo: "1d ago",
      },
      {
        id: "c8",
        author: "James Wilson",
        avatar: "https://i.pravatar.cc/150?img=8",
        text: "Shot on GoPro Hero 12 with red filter housing!",
        timeAgo: "18h ago",
      },
    ],
  },
];
