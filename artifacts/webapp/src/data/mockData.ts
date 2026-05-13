export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  image: string;
  vendorName: string;
  vendorId: string;
  category: string;
  description: string;
  stock: number;
  freeShipping?: boolean;
  isDropshipping?: boolean;
  aiOptimized?: boolean;
  tags: string[];
  variants?: { label: string; options: string[] }[];
}

export interface Order {
  id: string;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  date: string;
  items: { title: string; qty: number; price: number; image: string }[];
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  shippingAddress: string;
  paymentMethod: string;
  shippingFee?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  imageUrl: string;
}

export const CATEGORIES: Category[] = [
  { id: "1", name: "Fashion", icon: "shirt", color: "#FF6B9D", imageUrl: "/assets/fashion.png" },
  { id: "2", name: "Electronics", icon: "phone", color: "#5B4EFF", imageUrl: "/assets/tech.png" },
  { id: "3", name: "Shoes", icon: "footprints", color: "#FF6B35", imageUrl: "/assets/footware.png" },
  { id: "4", name: "Home", icon: "home", color: "#10B981", imageUrl: "/assets/furniture.png" },
  { id: "5", name: "Beauty", icon: "sparkles", color: "#F59E0B", imageUrl: "/assets/cosmetics.png" },
  { id: "6", name: "Sports", icon: "dumbbell", color: "#EF4444", imageUrl: "/assets/GYM.png" },
  { id: "7", name: "Books", icon: "book", color: "#6366F1", imageUrl: "/assets/studio.png" },
  { id: "8", name: "Food", icon: "utensils-crossed", color: "#FF8C42", imageUrl: "/assets/food.png" },
];

const ASSET = (name: string) => `/assets/${name}`;

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400",
  "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400",
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400",
  "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=400",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
  "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
  "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=400",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
  ASSET("watch.png"),
  ASSET("perfume.png"),
  ASSET("jewery.png"),
  ASSET("burger.png"),
  ASSET("toys.png"),
  ASSET("vacation.png"),
  ASSET("GYM.png"),
  ASSET("categories.png"),
];

export const PRODUCTS: Product[] = [
  {
    id: "p1", title: "Nike Air Max 270", price: 85000, originalPrice: 105000,
    rating: 4.8, reviewCount: 128, soldCount: 3400, image: PLACEHOLDER_IMAGES[2],
    vendorName: "Kicks Hub NG", vendorId: "v1", category: "Shoes",
    description: "Original Nike Air Max 270. Lightweight, breathable upper with Max Air cushioning for all-day comfort.",
    stock: 24, freeShipping: true, aiOptimized: true, tags: ["nike", "sneakers", "running"],
    variants: [{ label: "Size", options: ["39", "40", "41", "42", "43", "44", "45"] }],
  },
  {
    id: "p2", title: "iPhone 15 Pro Max 256GB", price: 950000, originalPrice: 1100000,
    rating: 4.9, reviewCount: 312, soldCount: 1800, image: PLACEHOLDER_IMAGES[9],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Apple iPhone 15 Pro Max, 256GB, Titanium finish. A17 Pro chip, 48MP camera system.",
    stock: 8, freeShipping: true, aiOptimized: true, tags: ["apple", "iphone", "smartphone"],
    variants: [{ label: "Color", options: ["Natural Titanium", "Black Titanium", "Blue Titanium"] }],
  },
  {
    id: "p3", title: "Adidas Floral Summer Dress", price: 18500, originalPrice: 25000,
    rating: 4.5, reviewCount: 67, soldCount: 920, image: PLACEHOLDER_IMAGES[0],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Lightweight floral sundress perfect for the Lagos heat. Breathable cotton blend.",
    stock: 45, freeShipping: true, tags: ["dress", "fashion", "summer"],
    variants: [
      { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      { label: "Color", options: ["Blue Floral", "Pink Floral", "Yellow Floral"] },
    ],
  },
  {
    id: "p4", title: 'Samsung 55" 4K Smart TV', price: 320000, originalPrice: 380000,
    rating: 4.7, reviewCount: 89, soldCount: 560, image: PLACEHOLDER_IMAGES[11],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Samsung 55-inch Crystal UHD 4K Smart TV. Alexa built-in, 3 HDMI ports.",
    stock: 12, isDropshipping: true, aiOptimized: true, tags: ["samsung", "tv", "4k"],
    variants: [],
  },
  {
    id: "p5", title: "Luxury Face Serum Set", price: 12500, originalPrice: 18000,
    rating: 4.6, reviewCount: 203, soldCount: 5100, image: PLACEHOLDER_IMAGES[1],
    vendorName: "GlowUp Beauty", vendorId: "v3", category: "Beauty",
    description: "Premium anti-aging face serum set with Vitamin C, Retinol, and Hyaluronic Acid.",
    stock: 60, tags: ["skincare", "beauty", "serum"],
    variants: [],
  },
  {
    id: "p6", title: "Jordan 1 Retro High OG", price: 120000, originalPrice: 145000,
    rating: 4.9, reviewCount: 445, soldCount: 2800, image: PLACEHOLDER_IMAGES[3],
    vendorName: "Kicks Hub NG", vendorId: "v1", category: "Shoes",
    description: "Air Jordan 1 Retro High OG. Authentic Nike product. Leather upper, Air-Sole unit.",
    stock: 5, freeShipping: true, tags: ["jordan", "nike", "sneakers"],
    variants: [{ label: "Size", options: ["40", "41", "42", "43", "44", "45"] }],
  },
  {
    id: "p7", title: "Stainless Steel Water Bottle 1L", price: 5800,
    rating: 4.4, reviewCount: 178, soldCount: 12500, image: PLACEHOLDER_IMAGES[6],
    vendorName: "HomeGoods NG", vendorId: "v4", category: "Home",
    description: "Double-walled vacuum insulated stainless steel water bottle. BPA-free, leak-proof lid.",
    stock: 150, isDropshipping: true, tags: ["bottle", "water", "fitness"],
    variants: [{ label: "Color", options: ["Silver", "Black", "Rose Gold", "Navy"] }],
  },
  {
    id: "p8", title: "Portable Bluetooth Speaker", price: 28000, originalPrice: 35000,
    rating: 4.6, reviewCount: 134, soldCount: 4200, image: PLACEHOLDER_IMAGES[4],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "360° surround sound, 20hr battery life, waterproof IPX7.",
    stock: 33, freeShipping: true, aiOptimized: true, tags: ["speaker", "bluetooth", "music"],
    variants: [{ label: "Color", options: ["Black", "Red", "Blue"] }],
  },
  {
    id: "p9", title: "Men's Classic Agbada Set", price: 45000, originalPrice: 65000,
    rating: 4.7, reviewCount: 56, soldCount: 440, image: PLACEHOLDER_IMAGES[7],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Premium hand-embroidered Nigerian Agbada set. Made with high-quality ASO-OKE fabric.",
    stock: 20, tags: ["agbada", "fashion", "traditional"],
    variants: [
      { label: "Size", options: ["M", "L", "XL", "XXL"] },
      { label: "Color", options: ["Royal Blue", "Wine", "White", "Gold"] },
    ],
  },
  {
    id: "p10", title: "Smart Watch Series 8", price: 75000, originalPrice: 95000,
    rating: 4.5, reviewCount: 221, soldCount: 6700, image: PLACEHOLDER_IMAGES[0],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Full health monitoring: heart rate, SpO2, sleep tracking. GPS, NFC payments.",
    stock: 15, isDropshipping: true, aiOptimized: true, tags: ["smartwatch", "fitness", "wearable"],
    variants: [{ label: "Color", options: ["Midnight", "Starlight", "Red", "Blue"] }],
  },
  {
    id: "p11", title: "Ankara Print Handbag", price: 14000, originalPrice: 20000,
    rating: 4.3, reviewCount: 88, soldCount: 1900, image: PLACEHOLDER_IMAGES[8],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Handcrafted genuine leather handbag with vibrant Ankara fabric lining.",
    stock: 35, tags: ["handbag", "ankara", "fashion"],
    variants: [{ label: "Pattern", options: ["Blue Geometric", "Red Kente", "Green Wax"] }],
  },
  {
    id: "p12", title: "Protein Powder 2kg (Chocolate)", price: 32000,
    rating: 4.6, reviewCount: 309, soldCount: 8900, image: PLACEHOLDER_IMAGES[5],
    vendorName: "FitLife Store", vendorId: "v5", category: "Sports",
    description: "Premium whey protein isolate, 25g protein per serving. Lab-tested.",
    stock: 80, isDropshipping: true, tags: ["protein", "fitness", "sports"],
    variants: [{ label: "Flavor", options: ["Chocolate", "Vanilla", "Strawberry"] }],
  },
  {
    id: "p13", title: "Wireless Noise-Cancelling Headphones", price: 45000, originalPrice: 65000,
    rating: 4.7, reviewCount: 156, soldCount: 2300, image: PLACEHOLDER_IMAGES[10],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Premium ANC headphones with 40hr battery. Comfort-fit ear cups, foldable design.",
    stock: 30, freeShipping: true, tags: ["headphones", "audio", "wireless"],
    variants: [{ label: "Color", options: ["Black", "White", "Navy"] }],
  },
  {
    id: "p14", title: "Yoga Mat Premium Non-Slip 6mm", price: 8500, originalPrice: 12000,
    rating: 4.5, reviewCount: 420, soldCount: 15200, image: PLACEHOLDER_IMAGES[12],
    vendorName: "FitLife Store", vendorId: "v5", category: "Sports",
    description: "Eco-friendly TPE yoga mat. Double-sided non-slip, includes carry strap.",
    stock: 200, freeShipping: true, tags: ["yoga", "fitness", "exercise"],
    variants: [{ label: "Color", options: ["Purple", "Teal", "Black", "Pink"] }],
  },
  {
    id: "p15", title: "African Print Maxi Skirt", price: 15500, originalPrice: 22000,
    rating: 4.4, reviewCount: 73, soldCount: 810, image: PLACEHOLDER_IMAGES[13],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Beautiful Ankara print maxi skirt. Elastic waist, flowy fit. Perfect for any occasion.",
    stock: 40, tags: ["ankara", "fashion", "skirt"],
    variants: [
      { label: "Size", options: ["S", "M", "L", "XL"] },
      { label: "Pattern", options: ["Green Diamond", "Blue Wave", "Red Star"] },
    ],
  },
  {
    id: "p16", title: "Mechanical Gaming Keyboard RGB", price: 35000, originalPrice: 45000,
    rating: 4.8, reviewCount: 267, soldCount: 4900, image: PLACEHOLDER_IMAGES[14],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Hot-swappable switches, per-key RGB, PBT keycaps, USB-C detachable cable.",
    stock: 55, freeShipping: true, tags: ["gaming", "keyboard", "mechanical"],
    variants: [
      { label: "Switch", options: ["Red", "Blue", "Brown"] },
    ],
  },
  {
    id: "p17", title: "Natural Shea Butter 500g", price: 4500,
    rating: 4.3, reviewCount: 890, soldCount: 28000, image: PLACEHOLDER_IMAGES[5],
    vendorName: "GlowUp Beauty", vendorId: "v3", category: "Beauty",
    description: "100% organic unrefined shea butter. Moisturizing, anti-inflammatory, suitable for all skin types.",
    stock: 500, tags: ["skincare", "shea butter", "natural"],
    variants: [],
  },
  {
    id: "p18", title: "Adjustable Dumbbell Set 20kg", price: 85000, originalPrice: 110000,
    rating: 4.6, reviewCount: 134, soldCount: 1200, image: PLACEHOLDER_IMAGES[12],
    vendorName: "FitLife Store", vendorId: "v5", category: "Sports",
    description: "Space-saving adjustable dumbbell set. 2-in-1 design, 2kg to 20kg per pair.",
    stock: 25, freeShipping: true, tags: ["dumbbell", "fitness", "gym"],
    variants: [],
  },
  {
    id: "p19", title: "Luxury Gold Watch Premium Edition", price: 185000, originalPrice: 250000,
    rating: 4.8, reviewCount: 189, soldCount: 3200, image: PLACEHOLDER_IMAGES[15],
    vendorName: "Luxury Time NG", vendorId: "v6", category: "Fashion",
    description: "Premium gold-plated wristwatch with genuine leather strap. Water-resistant to 50m. Sapphire crystal glass.",
    stock: 18, freeShipping: true, tags: ["watch", "luxury", "fashion"],
    variants: [{ label: "Color", options: ["Gold", "Silver", "Rose Gold"] }],
  },
  {
    id: "p20", title: "Designer Perfume Collection Set", price: 45000, originalPrice: 65000,
    rating: 4.7, reviewCount: 456, soldCount: 8900, image: PLACEHOLDER_IMAGES[16],
    vendorName: "GlowUp Beauty", vendorId: "v3", category: "Beauty",
    description: "Set of 3 premium designer perfumes. Long-lasting 12hr fragrance. Includes floral, musk, and citrus notes.",
    stock: 75, freeShipping: true, tags: ["perfume", "fragrance", "beauty"],
    variants: [{ label: "Set", options: ["Floral Trio", "Musk Trio", "Mixed"] }],
  },
  {
    id: "p21", title: "14K Gold Chain Necklace", price: 95000, originalPrice: 135000,
    rating: 4.9, reviewCount: 234, soldCount: 5600, image: PLACEHOLDER_IMAGES[17],
    vendorName: "Luxury Time NG", vendorId: "v6", category: "Fashion",
    description: "Genuine 14K gold chain necklace. 22-inch length, lobster clasp. Hypoallergenic and tarnish-resistant.",
    stock: 12, freeShipping: true, tags: ["jewelry", "gold", "necklace"],
    variants: [{ label: "Length", options: ["18 inch", "20 inch", "22 inch", "24 inch"] }],
  },
  {
    id: "p22", title: "Classic Beef Burger with Fries", price: 3500, originalPrice: 5000,
    rating: 4.4, reviewCount: 1200, soldCount: 45200, image: PLACEHOLDER_IMAGES[18],
    vendorName: "Naija Bites", vendorId: "v7", category: "Food",
    description: "Premium beef burger with cheddar, lettuce, tomato, and our special sauce. Served with crispy golden fries.",
    stock: 200, tags: ["burger", "food", "fast food"],
    variants: [{ label: "Size", options: ["Regular", "Double", "Triple"] }],
  },
  {
    id: "p23", title: "Premium Burger Meal Combo", price: 6500, originalPrice: 8500,
    rating: 4.5, reviewCount: 890, soldCount: 28400, image: PLACEHOLDER_IMAGES[18],
    vendorName: "Naija Bites", vendorId: "v7", category: "Food",
    description: "Complete meal combo: burger, fries, drink, and dessert. Best value for your money!",
    stock: 150, tags: ["burger", "combo", "meal"],
    variants: [],
  },
  {
    id: "p24", title: "Remote Control Racing Car", price: 8500, originalPrice: 12000,
    rating: 4.3, reviewCount: 167, soldCount: 7800, image: PLACEHOLDER_IMAGES[19],
    vendorName: "Kids Paradise", vendorId: "v8", category: "Electronics",
    description: "High-speed RC racing car with rechargeable battery. 30min runtime, 100m range. LED lights and sounds.",
    stock: 45, tags: ["toys", "rc car", "kids"],
    variants: [{ label: "Color", options: ["Red", "Blue", "Green", "Yellow"] }],
  },
  {
    id: "p25", title: "Educational Building Blocks Set 500pc", price: 12000, originalPrice: 18000,
    rating: 4.6, reviewCount: 312, soldCount: 15300, image: PLACEHOLDER_IMAGES[19],
    vendorName: "Kids Paradise", vendorId: "v8", category: "Electronics",
    description: "500-piece building blocks set. Compatible with major brands. Includes carrying case and idea book.",
    stock: 60, freeShipping: true, tags: ["toys", "blocks", "educational"],
    variants: [{ label: "Theme", options: ["City", "Space", "Castle", "Pirate"] }],
  },
  {
    id: "p26", title: "Summer Beach Vacation Hat", price: 4500, originalPrice: 7000,
    rating: 4.2, reviewCount: 98, soldCount: 3400, image: PLACEHOLDER_IMAGES[20],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Wide-brim straw beach hat. UV protection, foldable, lightweight. Perfect for your next vacation.",
    stock: 85, tags: ["hat", "beach", "summer", "vacation"],
    variants: [{ label: "Size", options: ["S", "M", "L"] }],
  },
  {
    id: "p27", title: "Travel Luggage Set 3-Piece", price: 85000, originalPrice: 120000,
    rating: 4.7, reviewCount: 445, soldCount: 6700, image: PLACEHOLDER_IMAGES[20],
    vendorName: "HomeGoods NG", vendorId: "v4", category: "Home",
    description: "Premium 3-piece luggage set (20\", 24\", 28\"). ABS hard shell, 360° spinner wheels, TSA lock.",
    stock: 30, freeShipping: true, tags: ["luggage", "travel", "vacation"],
    variants: [{ label: "Color", options: ["Black", "Navy", "Silver", "Rose Gold"] }],
  },
  {
    id: "p28", title: "Adjustable Weight Bench Press", price: 95000, originalPrice: 135000,
    rating: 4.8, reviewCount: 178, soldCount: 2100, image: PLACEHOLDER_IMAGES[21],
    vendorName: "FitLife Store", vendorId: "v5", category: "Sports",
    description: "Heavy-duty adjustable weight bench. Supports up to 300kg. 7 back positions, 3 seat positions.",
    stock: 10, freeShipping: true, tags: ["gym", "bench", "fitness"],
    variants: [],
  },
  {
    id: "p29", title: "Resistance Bands Set 5-Pack", price: 8500, originalPrice: 12000,
    rating: 4.5, reviewCount: 890, soldCount: 23400, image: PLACEHOLDER_IMAGES[21],
    vendorName: "FitLife Store", vendorId: "v5", category: "Sports",
    description: "5 resistance bands (10-50lbs). Latex-free, portable. Includes door anchor, handles, and carry bag.",
    stock: 120, tags: ["fitness", "bands", "exercise"],
    variants: [{ label: "Level", options: ["Light", "Medium", "Heavy", "X-Heavy"] }],
  },
  {
    id: "p30", title: "Smart LED Desk Lamp", price: 15000, originalPrice: 22000,
    rating: 4.6, reviewCount: 234, soldCount: 8900, image: PLACEHOLDER_IMAGES[19],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "LED desk lamp with wireless charging base. Adjustable color temp, brightness, and angle. USB-C port.",
    stock: 40, freeShipping: true, tags: ["lamp", "led", "desk"],
    variants: [{ label: "Color", options: ["Black", "White"] }],
  },
  {
    id: "p31", title: "Leather Crossbody Bag", price: 25000, originalPrice: 35000,
    rating: 4.4, reviewCount: 167, soldCount: 4500, image: PLACEHOLDER_IMAGES[15],
    vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion",
    description: "Genuine leather crossbody bag. Adjustable strap, multiple compartments, RFID blocking pocket.",
    stock: 28, tags: ["bag", "leather", "fashion"],
    variants: [{ label: "Color", options: ["Brown", "Black", "Tan"] }],
  },
  {
    id: "p32", title: "Queen Size Bed Sheet Set 6pc", price: 18000, originalPrice: 25000,
    rating: 4.3, reviewCount: 567, soldCount: 18600, image: PLACEHOLDER_IMAGES[22],
    vendorName: "HomeGoods NG", vendorId: "v4", category: "Home",
    description: "6-piece queen bedding set. 1800 thread count, microfiber, wrinkle-resistant. Includes sheets, pillowcases, and duvet.",
    stock: 90, freeShipping: true, tags: ["bedding", "home", "sheets"],
    variants: [{ label: "Color", options: ["White", "Grey", "Navy", "Blush"] }],
  },
  {
    id: "p33", title: "Wireless Earbuds Pro ANC", price: 22000, originalPrice: 35000,
    rating: 4.7, reviewCount: 678, soldCount: 15200, image: PLACEHOLDER_IMAGES[22],
    vendorName: "TechMall NG", vendorId: "v2", category: "Electronics",
    description: "Active noise cancelling earbuds. 8hr playback, IPX5 waterproof, wireless charging case. Crystal clear calls.",
    stock: 55, freeShipping: true, tags: ["earbuds", "audio", "wireless"],
    variants: [{ label: "Color", options: ["Black", "White", "Navy"] }],
  },
  {
    id: "p34", title: "Professional Chef Knife Set 5pc", price: 35000, originalPrice: 50000,
    rating: 4.6, reviewCount: 234, soldCount: 5600, image: PLACEHOLDER_IMAGES[18],
    vendorName: "HomeGoods NG", vendorId: "v4", category: "Food",
    description: "German stainless steel chef knife set. Includes chef knife, santoku, bread knife, utility, and paring. Ergonomic handles.",
    stock: 25, tags: ["kitchen", "knife", "cooking"],
    variants: [],
  },
  {
    id: "p35", title: "Men's Running Sneakers Ultra", price: 35000, originalPrice: 50000,
    rating: 4.5, reviewCount: 345, soldCount: 9200, image: PLACEHOLDER_IMAGES[22],
    vendorName: "Kicks Hub NG", vendorId: "v1", category: "Shoes",
    description: "Ultra-lightweight running shoes with responsive cushioning. Breathable mesh upper, rubber outsole.",
    stock: 60, freeShipping: true, tags: ["sneakers", "running", "shoes"],
    variants: [{ label: "Size", options: ["39", "40", "41", "42", "43", "44", "45"] }],
  },
  {
    id: "p36", title: "Vitamin C Brightening Serum", price: 8500, originalPrice: 12000,
    rating: 4.5, reviewCount: 890, soldCount: 18900, image: PLACEHOLDER_IMAGES[16],
    vendorName: "GlowUp Beauty", vendorId: "v3", category: "Beauty",
    description: "20% Vitamin C serum with hyaluronic acid and Vitamin E. Brightens skin, reduces dark spots. 30ml bottle.",
    stock: 100, tags: ["skincare", "serum", "vitamin c"],
    variants: [{ label: "Size", options: ["15ml", "30ml", "50ml"] }],
  },
];

export const TRENDING_PRODUCTS = PRODUCTS.filter((_, i) => [0, 1, 5, 9, 12, 15, 19, 24].includes(i));
export const FEATURED_PRODUCTS = PRODUCTS.filter((_, i) => [2, 4, 7, 10, 13, 16, 21, 27, 32].includes(i));

const ORDER_IMAGES = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=400",
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord-001", status: "shipped", total: 85000, date: "2026-05-10",
    items: [{ title: "Nike Air Max 270", qty: 1, price: 85000, image: ORDER_IMAGES[0] }],
    trackingNumber: "DHL9876543210NG", carrier: "DHL Express",
    estimatedDelivery: "May 14, 2026",
    shippingAddress: "15 Banana Island Road, Ikoyi, Lagos",
    paymentMethod: "Paystack",
  },
  {
    id: "ord-002", status: "delivered", total: 63500, date: "2026-04-28",
    items: [
      { title: "Adidas Floral Summer Dress", qty: 2, price: 18500, image: ORDER_IMAGES[1] },
      { title: "Stainless Steel Water Bottle", qty: 1, price: 5800, image: ORDER_IMAGES[2] },
    ],
    trackingNumber: "GIG8834729017NG", carrier: "GIG Logistics",
    shippingAddress: "15 Banana Island Road, Ikoyi, Lagos",
    paymentMethod: "Wallet",
  },
  {
    id: "ord-003", status: "processing", total: 75000, date: "2026-05-12",
    items: [{ title: "Smart Watch Series 8", qty: 1, price: 75000, image: ORDER_IMAGES[3] }],
    estimatedDelivery: "May 17, 2026",
    shippingAddress: "15 Banana Island Road, Ikoyi, Lagos",
    paymentMethod: "Paystack",
  },
  {
    id: "ord-004", status: "pending", total: 28000, date: "2026-05-12",
    items: [{ title: "Portable Bluetooth Speaker", qty: 1, price: 28000, image: ORDER_IMAGES[2] }],
    shippingAddress: "15 Banana Island Road, Ikoyi, Lagos",
    paymentMethod: "Pay on Delivery",
  },
];

export function formatPrice(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export const VENDOR_STATS = {
  totalRevenue: 1247500,
  totalOrders: 148,
  totalProducts: 24,
  pendingOrders: 5,
  avgRating: 4.7,
  walletBalance: 84500,
  withdrawable: 62000,
  monthlyRevenue: [42000, 58000, 71000, 95000, 88000, 134000],
  topProducts: ["Adidas Floral Summer Dress", "Ankara Print Handbag", "Men's Classic Agbada Set"],
};

export const ADMIN_STATS = {
  totalRevenue: 12475000,
  totalVendors: 48,
  totalUsers: 12400,
  totalOrders: 3820,
  pendingVendors: 3,
  activeDisputes: 7,
  pendingReturns: 12,
  monthlyRevenue: [820000, 950000, 1100000, 980000, 1200000, 1450000],
  recentUsers: [
    { name: "Chidi Okafor", email: "chidi@email.com", date: "2026-05-12", type: "customer" },
    { name: "Blessing Tech Store", email: "blessing@email.com", date: "2026-05-11", type: "vendor" },
    { name: "Ahmed Bello", email: "ahmed@email.com", date: "2026-05-10", type: "customer" },
    { name: "Lagos Fashion Hub", email: "lagos@email.com", date: "2026-05-10", type: "vendor" },
  ],
};
