export const categories = ["All", "Cakes", "Pastries", "Cookies", "Breads"];

export const products = [
  { id: 1,  name: "Lavender Honey Cake",       category: "Cakes",    price: 420, originalPrice: 520, emoji: "🎂", description: "Delicate lavender sponge with wildflower honey buttercream and edible flowers.", rating: 4.8, reviewCount: 124, badge: "Bestseller", featured: true },
  { id: 2,  name: "Hazelnut Croissant",         category: "Pastries", price: 85,  originalPrice: null, emoji: "🥐", description: "72-hour laminated dough with roasted hazelnut frangipane filling.", rating: 4.9, reviewCount: 89,  badge: "Chef's Pick", featured: true },
  { id: 3,  name: "Brown Butter Choco Chip",    category: "Cookies",  price: 180, originalPrice: 220, emoji: "🍪", description: "Crisp edges, chewy centres, browned butter and flaky sea salt.", rating: 4.7, reviewCount: 210, badge: "20% Off",    featured: true },
  { id: 4,  name: "Sourdough Loaf",             category: "Breads",   price: 240, originalPrice: null, emoji: "🍞", description: "Open crumb, blistered crust — 48-hour cold-fermented wild yeast.", rating: 4.6, reviewCount: 67,  badge: null,         featured: true },
  { id: 5,  name: "Strawberry Mille-Feuille",   category: "Pastries", price: 140, originalPrice: 160, emoji: "🍰", description: "Shatteringly crisp puff pastry, vanilla cream, fresh strawberries.", rating: 4.8, reviewCount: 55,  badge: "New",         featured: false },
  { id: 6,  name: "Almond Financiers",          category: "Cakes",    price: 95,  originalPrice: null, emoji: "🟨", description: "Classic French tea cakes — nutty, moist, golden-edged perfection.", rating: 4.5, reviewCount: 38,  badge: null,         featured: false },
  { id: 7,  name: "Matcha Shortbread",          category: "Cookies",  price: 160, originalPrice: 190, emoji: "🍵", description: "Ceremonial grade matcha with Breton butter — earthy and buttery.", rating: 4.7, reviewCount: 72,  badge: "15% Off",    featured: false },
  { id: 8,  name: "Olive Rosemary Focaccia",    category: "Breads",   price: 200, originalPrice: null, emoji: "🫓", description: "Pillowy, dimpled focaccia with kalamata olives and fresh rosemary.", rating: 4.6, reviewCount: 44,  badge: null,         featured: false },
  { id: 9,  name: "Raspberry Eclair",           category: "Pastries", price: 110, originalPrice: null, emoji: "🫐", description: "Choux pastry filled with raspberry diplomat cream and pink glaze.", rating: 4.9, reviewCount: 91,  badge: "Chef's Pick", featured: false },
  { id: 10, name: "Lemon Tart",                 category: "Cakes",    price: 360, originalPrice: 400, emoji: "🍋", description: "Silky lemon curd in a buttery shell, topped with torched meringue.", rating: 4.8, reviewCount: 103, badge: "10% Off",    featured: false },
  { id: 11, name: "Pistachio Biscotti",         category: "Cookies",  price: 145, originalPrice: null, emoji: "🟩", description: "Twice-baked Italian cookies with whole pistachios and orange zest.", rating: 4.4, reviewCount: 29,  badge: null,         featured: false },
  { id: 12, name: "Multigrain Batard",          category: "Breads",   price: 260, originalPrice: null, emoji: "🌾", description: "Seeds, grains and a crackling crust — wholesome and hearty.", rating: 4.5, reviewCount: 36,  badge: null,         featured: false },
];

export const initialReviews = [
  { id: 1, name: "Priya Sharma",  avatar: "PS", rating: 5, comment: "The lavender honey cake was absolutely divine — light as a cloud and not cloyingly sweet. My whole family was obsessed!", date: "May 2025",   product: "Lavender Honey Cake" },
  { id: 2, name: "Arjun Mehta",   avatar: "AM", rating: 5, comment: "That sourdough is the real deal. Open crumb, perfect tang. I've tried every bakery in town and nothing comes close.", date: "April 2025", product: "Sourdough Loaf" },
  { id: 3, name: "Sneha Reddy",   avatar: "SR", rating: 4, comment: "The croissants are legitimately flaky and buttery. Had them fresh from the oven — absolutely incredible.", date: "May 2025",   product: "Hazelnut Croissant" },
  { id: 4, name: "Karthik Nair",  avatar: "KN", rating: 5, comment: "Ordered the chocolate chip cookies for a party — they were gone in 10 minutes. Everyone asked where they were from!", date: "March 2025", product: "Brown Butter Choco Chip" },
  { id: 5, name: "Divya Iyer",    avatar: "DI", rating: 5, comment: "The lemon tart is the best I've had outside of Paris. The curd is silky and perfectly balanced.", date: "May 2025",   product: "Lemon Tart" },
  { id: 6, name: "Rahul Verma",   avatar: "RV", rating: 4, comment: "Beautiful packaging, even better taste. The matcha shortbread pairs perfectly with chai.", date: "April 2025", product: "Matcha Shortbread" },
];

export const stats = [
  { label: "Items Baked Daily", value: "200+", icon: "🥖" },
  { label: "Happy Customers",   value: "12k+", icon: "😊" },
  { label: "Years of Craft",    value: "8",    icon: "⭐" },
  { label: "Signature Recipes", value: "60+",  icon: "📖" },
];