// Wedding Guest Platform - Demo Data
// This data would normally come from a backend/database

export const weddingInfo = {
  coupleName: "Sarah & Daniel",
  date: "2026-09-12",
  time: "14:00",
  venue: "Schloss Heidelberg",
  venueAddress: "Schlosshof 1, 69117 Heidelberg",
  ceremony: "Evangelische Stadtkirche, Heidelberg",
  ceremonyTime: "13:00",
  receptionTime: "15:30",
  dinnerTime: "18:00",
  partyTime: "21:00",
  dressCode: "Semi-formal / Cocktail",
  hashtag: "#SarahUndDaniel2026",
  story: "We met at a coffee shop in Berlin on a rainy Tuesday. Daniel spilled his latte on Sarah's laptop, and the rest is history.",
  colors: {
    primary: "#b8860b",    // Dark goldenrod
    secondary: "#2d4a3e",  // Sage green
    accent: "#d4a574",     // Warm tan
    blush: "#f5e6d3",      // Soft blush
    cream: "#faf8f5",      // Cream white
  }
};

export const menuOptions = {
  starters: [
    { id: "s1", name: "Butternut Squash Soup", description: "with toasted pumpkin seeds & crème fraîche", dietary: ["vegetarian", "gluten-free"] },
    { id: "s2", name: "Beef Carpaccio", description: "with rocket, parmesan & truffle vinaigrette", dietary: [] },
    { id: "s3", name: "Burrata Salad", description: "with heirloom tomatoes, basil & balsamic reduction", dietary: ["vegetarian"] },
  ],
  mains: [
    { id: "m1", name: "Herb-Crusted Lamb Rack", description: "with rosemary jus, dauphinoise potatoes & seasonal vegetables", dietary: ["gluten-free"] },
    { id: "m2", name: "Pan-Seared Salmon", description: "with lemon butter sauce, wild rice & asparagus", dietary: ["gluten-free"] },
    { id: "m3", name: "Wild Mushroom Risotto", description: "with truffle oil, aged parmesan & micro herbs", dietary: ["vegetarian", "gluten-free"] },
    { id: "m4", name: "Grilled Chicken Supreme", description: "with sun-dried tomato cream, roasted potatoes & green beans", dietary: [] },
  ],
  desserts: [
    { id: "d1", name: "Chocolate Fondant", description: "with vanilla ice cream & raspberry coulis", dietary: ["vegetarian"] },
    { id: "d2", name: "Panna Cotta", description: "with passion fruit & mango compote", dietary: ["vegetarian", "gluten-free"] },
    { id: "d3", name: "Apple Strudel", description: "with cinnamon ice cream & caramel sauce", dietary: ["vegetarian"] },
  ],
};

export const shuttleRoutes = [
  { id: "sh1", name: "Heidelberg Hauptbahnhof → Venue", departureTime: "12:30", returnTime: "01:00" },
  { id: "sh2", name: "Hotel Europäischer Hof → Venue", departureTime: "12:15", returnTime: "01:00" },
  { id: "sh3", name: "NH Hotel Heidelberg → Venue", departureTime: "12:20", returnTime: "01:00" },
];

export const hotelOptions = [
  { id: "h1", name: "Hotel Europäischer Hof", stars: 5, pricePerNight: "€189", distanceToVenue: "3.2 km", bookingCode: "SARAH-DANIEL-2026", link: "#" },
  { id: "h2", name: "NH Hotel Heidelberg", stars: 4, pricePerNight: "€129", distanceToVenue: "2.8 km", bookingCode: "SARAH-DANIEL-2026", link: "#" },
  { id: "h3", name: "Hotel Goldener Hecht", stars: 3, pricePerNight: "€89", distanceToVenue: "1.5 km", bookingCode: "SARAH-DANIEL-2026", link: "#" },
];

export const defaultGifts = [
  {
    id: "g1",
    name: "KitchenAid Stand Mixer",
    description: "Artisan Series, 5-Quart, in Pistachio",
    category: "Kitchen",
    image: "🍳",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€450",
  },
  {
    id: "g2",
    name: "Honeymoon Fund",
    description: "Help us explore Japan together! Each tab = €50 contribution",
    category: "Experience",
    image: "✈️",
    totalTabs: 10,
    claimedTabs: [],
    priceHint: "€50 per tab",
  },
  {
    id: "g3",
    name: "Le Creuset Dutch Oven",
    description: "Signature 5.5 Qt, in Flame Orange",
    category: "Kitchen",
    image: "🍲",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€350",
  },
  {
    id: "g4",
    name: "Dyson V15 Detect",
    description: "Cordless vacuum - because adulting is real",
    category: "Home",
    image: "🏠",
    totalTabs: 2,
    claimedTabs: [],
    priceHint: "€350 (split in 2)",
  },
  {
    id: "g5",
    name: "Nespresso Vertuo Plus",
    description: "For our morning coffee ritual together",
    category: "Kitchen",
    image: "☕",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€180",
  },
  {
    id: "g6",
    name: "Wine Tasting Experience",
    description: "Private wine tasting for two in the Rheingau region",
    category: "Experience",
    image: "🍷",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€200",
  },
  {
    id: "g7",
    name: "Luxury Bedding Set",
    description: "Egyptian cotton, 1000 thread count king set",
    category: "Home",
    image: "🛏️",
    totalTabs: 2,
    claimedTabs: [],
    priceHint: "€300 (split in 2)",
  },
  {
    id: "g8",
    name: "Bose QuietComfort Headphones",
    description: "One pair for each of us - because sometimes we need silence",
    category: "Tech",
    image: "🎧",
    totalTabs: 2,
    claimedTabs: [],
    priceHint: "€200 per pair",
  },
  {
    id: "g9",
    name: "Garden Herb Set",
    description: "Complete balcony herb garden with planters & seeds",
    category: "Home",
    image: "🌿",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€80",
  },
  {
    id: "g10",
    name: "Cooking Class for Two",
    description: "Italian pasta-making course in Heidelberg",
    category: "Experience",
    image: "👨‍🍳",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€150",
  },
  {
    id: "g11",
    name: "Sonos One Speaker",
    description: "For filling our new home with music",
    category: "Tech",
    image: "🔊",
    totalTabs: 1,
    claimedTabs: [],
    priceHint: "€230",
  },
  {
    id: "g12",
    name: "Photo Album & Prints",
    description: "Custom leather wedding album + 50 prints",
    category: "Memory",
    image: "📸",
    totalTabs: 3,
    claimedTabs: [],
    priceHint: "€100 per tab",
  },
];

// Demo guest data for the admin dashboard
export const demoGuests = [
  { id: "guest1", name: "Max & Lisa Müller", email: "max@example.com", rsvp: "attending", partySize: 2, children: 0, dietaryNotes: "", menuChoices: { starter: "s1", main: "m1", dessert: "d1" }, shuttle: "sh1", shuttleReturn: true, hotel: "h1", hotelNights: ["2026-09-11", "2026-09-12"], songWish: "Don't Stop Me Now - Queen", submittedAt: "2026-06-15" },
  { id: "guest2", name: "Anna Schmidt", email: "anna@example.com", rsvp: "attending", partySize: 1, children: 0, dietaryNotes: "Vegan", menuChoices: { starter: "s3", main: "m3", dessert: "d2" }, shuttle: null, shuttleReturn: false, hotel: null, hotelNights: [], songWish: "Shut Up and Dance - Walk the Moon", submittedAt: "2026-06-20" },
  { id: "guest3", name: "Familie Weber", email: "weber@example.com", rsvp: "attending", partySize: 4, children: 2, dietaryNotes: "Nut allergy (child)", menuChoices: { starter: "s1", main: "m4", dessert: "d3" }, shuttle: "sh2", shuttleReturn: true, hotel: "h2", hotelNights: ["2026-09-11", "2026-09-12", "2026-09-13"], songWish: "I Gotta Feeling - Black Eyed Peas", submittedAt: "2026-07-01" },
  { id: "guest4", name: "Thomas & Maria Klein", email: "klein@example.com", rsvp: "declined", partySize: 0, children: 0, dietaryNotes: "", menuChoices: {}, shuttle: null, shuttleReturn: false, hotel: null, hotelNights: [], songWish: "", submittedAt: "2026-06-18" },
  { id: "guest5", name: "Julia Hoffmann", email: "julia@example.com", rsvp: "attending", partySize: 1, children: 0, dietaryNotes: "Gluten-free", menuChoices: { starter: "s1", main: "m2", dessert: "d2" }, shuttle: "sh3", shuttleReturn: true, hotel: "h3", hotelNights: ["2026-09-12"], songWish: "September - Earth Wind & Fire", submittedAt: "2026-07-05" },
  { id: "guest6", name: "Lukas Becker", email: "lukas@example.com", rsvp: "pending", partySize: 0, children: 0, dietaryNotes: "", menuChoices: {}, shuttle: null, shuttleReturn: false, hotel: null, hotelNights: [], songWish: "", submittedAt: null },
  { id: "guest7", name: "Sophie & Jan Richter", email: "richter@example.com", rsvp: "attending", partySize: 2, children: 1, dietaryNotes: "Lactose intolerant (Sophie)", menuChoices: { starter: "s2", main: "m1", dessert: "d3" }, shuttle: "sh1", shuttleReturn: true, hotel: "h1", hotelNights: ["2026-09-11", "2026-09-12"], songWish: "Uptown Funk - Bruno Mars", submittedAt: "2026-07-10" },
];
