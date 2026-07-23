export interface Room {
  id: string;
  name: string;
  description: string;
  image: string;
  priceTag: string;
  size: string;
  occupancy: string;
  amenities: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  avatar: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  caption: string;
}

export const ROOMS: Room[] = [
  {
    id: "executive-suite",
    name: "Executive Suite",
    description: "Our crown jewel. A spacious, high-end bedroom featuring elegant wooden flooring, premium flat-screen TV, custom lounge furniture, sliding glass panels, and a cozy seating area perfect for relaxation.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200",
    priceTag: "Luxury Stay",
    size: "450 sq ft",
    occupancy: "2-3 Adults",
    amenities: ["Air Conditioning", "Wooden Flooring", "Comfortable King Bed", "Attached Premium Bath", "Free Wi-Fi", "In-Room Dining", "Television", "Tea/Coffee Maker"]
  },
  {
    id: "deluxe-room",
    name: "Deluxe Premium Room",
    description: "Designed with elegant warm wood paneling and luxurious linens. Offers exemplary hospitality with custom swan-towel styling, premium climate control, and deep comfort for a peaceful night's sleep.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200",
    priceTag: "Exceptional Comfort",
    size: "350 sq ft",
    occupancy: "2 Adults",
    amenities: ["Air Conditioning", "Comfortable Double Bed", "Swan Towel Art", "Attached Bathroom", "Free Wi-Fi", "Room Service", "Television", "Free Parking"]
  },
  {
    id: "standard-room",
    name: "Superior Comfort Room",
    description: "A serene blend of utility and premium comfort. Equipped with sleek dark-wood furniture, modern amenities, high-speed Wi-Fi, and personalized services for business or family stays.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1200",
    priceTag: "Affordable Luxury",
    size: "300 sq ft",
    occupancy: "2 Adults",
    amenities: ["Air Conditioning", "Cozy Bedding", "Attached Bathroom", "Free Wi-Fi", "Room Service", "Television", "24/7 Hot Water", "Safe Locker"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Abhinav Sharma",
    rating: 5,
    date: "1 week ago",
    content: "The rooms are extremely neat and tidy. The wooden flooring in the suite gives a high-end feel. But the highlight is definitely their Kaidikhana Restaurant! The food was fresh, warm, and authentic. Highly recommend staying here in Jabalpur.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-2",
    author: "Priya Patel",
    rating: 5,
    date: "2 weeks ago",
    content: "As a women-owned business, Hotel The Vibez Inn shows a distinct level of care, hygiene, and safe environment for female travelers and families. The staff is exceptionally polite, the banquet is spacious, and the location is very quiet yet central.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-3",
    author: "Rohan Vishwakarma",
    rating: 4,
    date: "3 weeks ago",
    content: "Excellent banquet hall services! We hosted our son's birthday party here. The outdoor lawn pergola setup with fairy lights and custom pink/white balloons was absolutely beautiful. The restaurant served hot, hygienic food to all 150 guests flawlessly.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-4",
    author: "Anjali Gupta",
    rating: 5,
    date: "1 month ago",
    content: "Beautiful property beside Kaidikhana on Ring Road. Outstanding room service, very clean interiors, and fast service. The restaurant is family friendly and serves both Veg and Non-veg, and everything was cooked fresh. 10/10!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "wc-1",
    title: "Comfortable Rooms",
    description: "Sophisticated premium bedding, customized wood panelling, modern design, and silent climate control ensure deep relaxation.",
    iconName: "Bed"
  },
  {
    id: "wc-2",
    title: "Fresh Hygienic Food",
    description: "Our in-house Kaidikhana restaurant serves fresh, aromatic dishes with extreme attention to sanitization and authentic taste.",
    iconName: "Utensils"
  },
  {
    id: "wc-3",
    title: "Prime Location",
    description: "Located besides Kaidikhana, Ring Road in Tilhari, Jabalpur. Peaceful yet connected to main highways.",
    iconName: "MapPin"
  },
  {
    id: "wc-4",
    title: "Banquet Hall",
    description: "A spacious, gorgeous hall and open lawn with custom themes, sound systems, and catering for all your gatherings.",
    iconName: "Sparkles"
  },
  {
    id: "wc-5",
    title: "Family Friendly",
    description: "A safe, welcoming environment curated carefully for children, families, couples, and premium corporate guests.",
    iconName: "Users"
  },
  {
    id: "wc-6",
    title: "Professional Hospitality",
    description: "Our highly trained staff delivers warmth, swift room service, and immediate care throughout your stay.",
    iconName: "ShieldCheck"
  },
  {
    id: "wc-7",
    title: "Safe Environment",
    description: "A proudly women-owned business with 24/7 security, high surveillance, and strict hygiene protocols.",
    iconName: "Heart"
  },
  {
    id: "wc-8",
    title: "Fast Service",
    description: "From hassle-free check-ins to ultra-fast kitchen response times, your time is valued with utmost dedication.",
    iconName: "Zap"
  },
  {
    id: "wc-9",
    title: "Affordable Luxury",
    description: "Experience premium boutique hospitality, high-end amenities, and outstanding dining at approachable pricing.",
    iconName: "Coins"
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Mrs. Mahak Thakur",
    role: "Founder & Managing Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Mr. Rajendra Thakur",
    role: "General Manager",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Chef Devrat Rawat",
    role: "Executive Head Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400"
  }
];

export const INSTAGRAM_FEED: InstagramPost[] = [
  {
    id: "insta-1",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
    likes: "248 likes",
    caption: "Ambient nights at Kaidikhana Rooftop. Enjoy freshly prepared delicacies under warm starry string lights in Jabalpur. ✨ #TheVibezInn #JabalpurFoodies"
  },
  {
    id: "insta-2",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=600",
    likes: "189 likes",
    caption: "Experience pure comfort. Unwind in our thoughtfully designed bedrooms with swan-folded towel aesthetics. 🦢 #LuxuryRooms #BoutiqueHotel"
  },
  {
    id: "insta-3",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600",
    likes: "312 likes",
    caption: "Hosting a special milestone? Our beautiful garden pergola balloon decoration makes birthdays and anniversaries absolutely dreamlike. 🎈 #BanquetHall #JabalpurEvents"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Where is Hotel The Vibez Inn located?",
    answer: "We are located Besides Kaidikhana, Ring Road, Tilhari, Jabalpur, Madhya Pradesh 482021. This prime location is easily accessible, peaceful, and offers ample premium parking."
  },
  {
    question: "Is there proper parking available?",
    answer: "Yes, we provide free, safe, and spacious parking facilities on-site for both our staying guests, restaurant diners, and banquet visitors."
  },
  {
    question: "What are the timings for the in-house restaurant?",
    answer: "Our Kaidikhana restaurant is open from 11:00 AM to 11:30 PM daily, serving hot, hygienic, freshly prepared meals."
  },
  {
    question: "Can we host large gatherings in the Banquet Hall?",
    answer: "Absolutely! Our spacious banquet hall and outdoor lawn setup can comfortably accommodate celebrations like birthdays, corporate meetings, anniversaries, and family get-togethers. We also offer custom decor and catering packages."
  },
  {
    question: "Is Hotel The Vibez Inn family and couple-friendly?",
    answer: "Yes, we maintain a strictly warm, professional, family-friendly atmosphere. Security and safety are our top priorities, and we are proudly a women-owned business."
  },
  {
    question: "How do I make a room or banquet booking?",
    answer: "You can easily book or enquire by clicking any of the 'Book Now' or 'Enquire Now' buttons on this website, or by calling our official support line directly at +91 70892 41199."
  }
];

export const NEARBY_ATTRACTIONS = [
  { name: "Bhedaghat Dhuandhar Falls", distance: "24 km", desc: "Stunning marble rocks canyon and massive cascading waterfall on the Narmada River." },
  { name: "Madan Mahal Fort", distance: "12 km", desc: "Historic 11th-century Gond fort perched atop a giant rocky hill with panoramic views." },
  { name: "Dumna Nature Reserve Park", distance: "15 km", desc: "Ecotourism site featuring boating, wildlife viewing, and peaceful walking trails." },
  { name: "Gwarighat Narmada River", distance: "9 km", desc: "A sacred river ghat known for its beautiful evening Maha Aarti and peaceful ambiance." }
];
