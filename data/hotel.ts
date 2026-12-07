export const hotel = {
  name: "PADMA HOTEL",
  stars: 2,
  tagline: "Votre confort, notre priorité.",
  address: "En face de Santa Lucia, Nkolbong, Douala, Cameroun",
  latitude: 4.0187193,
  longitude: 9.7960595,
  phone: "+237 672 99 51 87",
  phones: ["+237 233 37 48 46", "+237 693 56 31 81"],
  whatsappDev: "237672995187",
  openingHours: "Ouvert 24h/24, 7j/7",
  checkIn: "À partir de 12h",
  checkOut: "Jusqu'à 12h",
  nightFrom: 20000,
  heroImage: "/images/accueil-hotel.jpg",
};

export type Room = {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  images: string[];
};

export const rooms: Room[] = [
  {
    id: "standard",
    name: "Chambre Standard",
    price: 15000,
    description: "Le standing Padma accessible, un design épuré pour un repos sans compromis.",
    features: ["Wi-Fi gratuit", "Climatisation", "TV écran plat", "Douche moderne"],
    images: ["/images/chambre-standard-1.jpg", "/images/chambre-standard-2.jpg", "/images/chambre-standard-3.jpg"],
  },
  {
    id: "vip",
    name: "Chambre VIP",
    price: 20000,
    description: "Plus de confort, avec le service de chambre et l'eau chaude.",
    features: ["Service de chambre", "Wi-Fi gratuit", "Douche moderne", "Eau chaude", "Climatisation"],
    images: ["/images/chambre-vip-1.jpg", "/images/chambre-vip-2.jpg", "/images/chambre-vip-3.jpg"],
  },
  {
    id: "premium",
    name: "Chambre Premium",
    price: 25000,
    description: "Le parfait compromis entre affaires et détente, pour 2 adultes.",
    features: ["Lit king size", "Canapé", "Mini-réfrigérateur", "Bouilloire", "Bureau", "Wi-Fi haut débit", "Climatisation 24h/24"],
    images: ["/images/chambre-premium-1.jpg", "/images/chambre-premium-2.jpg", "/images/chambre-premium-3.jpg"],
  },
];

export const services = [
  "Chambres climatisées",
  "Wi-Fi haut débit gratuit",
  "Restaurant premium",
  "Snack lounge",
  "Parking sécurisé",
  "Groupe électrogène 24h/24",
  "Service en chambre 24h/24",
  "Accueil 24h/24",
];

export const restaurant = {
  name: "PADMA Restaurant",
  buffetPrice: 5000,
  familyFrom: 2000,
  delivery: true,
  specialties: ["Ndolé", "Poulet DG", "Poissons braisés", "Grillades", "Fruits de mer", "Crevettes"],
};