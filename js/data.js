// ====================================
// Kanarya Store — Products Database
// ====================================

const PRODUCTS = [
  // ── Women ──────────────────────────────────────────
  {
    id: 1,
    name: "فستان صيفي أنيق",
    nameEn: "Elegant Summer Dress",
    category: "women",
    price: 349,
    oldPrice: 450,
    sizes: ["S", "M", "L", "XL"],
    colors: ["أبيض", "أزرق فاتح", "وردي"],
    colorHex: ["#FFFFFF", "#AEE2FF", "#FFB3C6"],
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
      "https://images.unsplash.com/photo-1566479179817-709bddb1c587?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 124,
    description: "فستان صيفي خفيف ومريح، مناسب لكل المناسبات. قماش عالي الجودة ومريح في الحركة.",
    descriptionEn: "Lightweight and comfortable summer dress, suitable for all occasions. High quality breathable fabric."
  },
  {
    id: 2,
    name: "بلوزة كاجوال",
    nameEn: "Casual Blouse",
    category: "women",
    price: 199,
    oldPrice: null,
    sizes: ["XS", "S", "M", "L"],
    colors: ["أبيض", "بيج", "أسود"],
    colorHex: ["#FFFFFF", "#F5F0E8", "#1A1A1A"],
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviews: 89,
    description: "بلوزة كاجوال أنيقة تناسب الخروجات اليومية.",
    descriptionEn: "Elegant casual blouse perfect for daily outings."
  },
  {
    id: 3,
    name: "بنطلون بيل بوتوم",
    nameEn: "Bell Bottom Pants",
    category: "women",
    price: 279,
    oldPrice: 350,
    sizes: ["S", "M", "L", "XL"],
    colors: ["أسود", "بيج", "أزرق داكن"],
    colorHex: ["#1A1A1A", "#F5F0E8", "#1B3A6B"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 56,
    description: "بنطلون بيل بوتوم عصري بقصة مميزة.",
    descriptionEn: "Trendy bell bottom pants with a distinctive cut."
  },
  {
    id: 4,
    name: "ميدي سكيرت",
    nameEn: "Midi Skirt",
    category: "women",
    price: 229,
    oldPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["وردي", "أخضر", "أصفر"],
    colorHex: ["#FFB3C6", "#B8E6C1", "#FFE082"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4157?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 73,
    description: "تنورة ميدي أنيقة بألوان جميلة ومرحة.",
    descriptionEn: "Elegant midi skirt in beautiful cheerful colors."
  },

  // ── Men ────────────────────────────────────────────
  {
    id: 5,
    name: "تيشيرت قطني بريميوم",
    nameEn: "Premium Cotton T-Shirt",
    category: "men",
    price: 149,
    oldPrice: 199,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["أبيض", "أسود", "رمادي", "أزرق"],
    colorHex: ["#FFFFFF", "#1A1A1A", "#9E9E9E", "#1E88E5"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 203,
    description: "تيشيرت قطني 100% مريح وعالي الجودة.",
    descriptionEn: "100% cotton comfortable high-quality t-shirt."
  },
  {
    id: 6,
    name: "جاكيت جينز",
    nameEn: "Denim Jacket",
    category: "men",
    price: 499,
    oldPrice: 650,
    sizes: ["S", "M", "L", "XL"],
    colors: ["أزرق فاتح", "أزرق داكن"],
    colorHex: ["#AEE2FF", "#1B3A6B"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 91,
    description: "جاكيت جينز كلاسيكي بقصة مودرن.",
    descriptionEn: "Classic denim jacket with a modern cut."
  },
  {
    id: 7,
    name: "بنطلون جينز سليم",
    nameEn: "Slim Jeans",
    category: "men",
    price: 329,
    oldPrice: null,
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["أزرق فاتح", "أزرق داكن", "أسود"],
    colorHex: ["#AEE2FF", "#1B3A6B", "#1A1A1A"],
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviews: 145,
    description: "بنطلون جينز سليم فيت مريح وأنيق.",
    descriptionEn: "Comfortable and stylish slim fit jeans."
  },

  // ── Kids ───────────────────────────────────────────
  {
    id: 8,
    name: "طقم أطفال مرح",
    nameEn: "Kids Fun Set",
    category: "kids",
    price: 189,
    oldPrice: 250,
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    colors: ["أزرق", "وردي", "أصفر"],
    colorHex: ["#AEE2FF", "#FFB3C6", "#FFE082"],
    images: [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 67,
    description: "طقم أطفال مريح وملون، مناسب للعب والخروجات.",
    descriptionEn: "Comfortable and colorful kids set, perfect for playing and outings."
  },
  {
    id: 9,
    name: "فستان بنات",
    nameEn: "Girls Dress",
    category: "kids",
    price: 159,
    oldPrice: null,
    sizes: ["3Y", "5Y", "7Y", "9Y"],
    colors: ["وردي", "بنفسجي", "أبيض"],
    colorHex: ["#FFB3C6", "#CE93D8", "#FFFFFF"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf6?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 42,
    description: "فستان بنات جميل ومريح لكل المناسبات.",
    descriptionEn: "Beautiful and comfortable girls dress for all occasions."
  },

  // ── Accessories ────────────────────────────────────
  {
    id: 10,
    name: "حزام جلد أصلي",
    nameEn: "Genuine Leather Belt",
    category: "accessories",
    price: 129,
    oldPrice: 175,
    sizes: ["S", "M", "L"],
    colors: ["بني", "أسود"],
    colorHex: ["#795548", "#1A1A1A"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviews: 88,
    description: "حزام جلد طبيعي أصلي بصنعة محكمة.",
    descriptionEn: "Genuine natural leather belt with precise craftsmanship."
  },
  {
    id: 11,
    name: "ساعة عصرية",
    nameEn: "Modern Watch",
    category: "accessories",
    price: 599,
    oldPrice: 799,
    sizes: ["One Size"],
    colors: ["ذهبي", "فضي", "أسود"],
    colorHex: ["#FFD700", "#C0C0C0", "#1A1A1A"],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 156,
    description: "ساعة عصرية أنيقة بتصميم راقي.",
    descriptionEn: "Elegant modern watch with sophisticated design."
  },
  {
    id: 12,
    name: "إيشارب حرير",
    nameEn: "Silk Scarf",
    category: "accessories",
    price: 149,
    oldPrice: null,
    sizes: ["One Size"],
    colors: ["متعدد الألوان"],
    colorHex: ["#FF4FA3"],
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviews: 34,
    description: "إيشارب حرير فاخر بألوان زاهية.",
    descriptionEn: "Luxurious silk scarf in vibrant colors."
  },

  // ── Bags ───────────────────────────────────────────
  {
    id: 13,
    name: "US POLO ASSN. ROSE",
    nameEn: "US POLO ASSN. ROSE",
    category: "bags",
    price: 1550,
    oldPrice: 1999,
    sizes: ["One Size"],
    colors: ["بيج", "أسود", "بني"],
    colorHex: ["#F5E8D6", "#1A1A1A", "#795548"],
    images: [
      "images/bag13.1.jpg",
      "images/bag13.2.jpg",
      "images/bag13.3.jpg"
    ],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 112,
    description: "شنطة توت باج واسعة ومريحة لكل يوم.",
    descriptionEn: "Spacious and comfortable tote bag for everyday use."
  },
  {
    id: 14,
    name: "US POLO ASSN.GOLD",
    nameEn: "US POLO ASSN.GOLD",
    category: "bags",
    price:1550 ,
    oldPrice: null,
    sizes: ["One Size"],
    colors: ["وردي", "أسود", "أبيض"],
    colorHex: ["#FFB3C6", "#1A1A1A", "#FFFFFF"],
    images: [
      "images/bag14.1.jpeg",
      "images/bag14.2.jpeg",
      "images/bag14.3.jpeg"
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 78,
    description: "شنطة كروس بودي عصري وخفيفة الوزن.",
    descriptionEn: "Trendy and lightweight crossbody bag."
  },
  {
    id: 15,
    name: "US POLO ASSN. WHITE ",
    nameEn: "US POLO ASSN. WHITE ",
    category: "bags",
    price: 1550,
    oldPrice: null,
    sizes: ["One Size"],
    colors: ["WHITE"],
    colorHex: ["#ffffff"],
    images: [
      "images/bag15.1.jpeg",
      "images/bag15.2.jpeg"
    ],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 95,
    description: "باك باك عصري بتصميم أنيق ومساحة واسعة.",
    descriptionEn: "Modern backpack with elegant design and spacious storage."
  }, 
  {
    id: 20,
    name: "US POLO ASSN. blue ",
    nameEn: "US POLO ASSN. blue ",
    category: "bags",
    price: 1550,
    oldPrice: null,
    sizes: ["One Size"],
    colors: ["BLUE"],
    colorHex: ["#0000FF"],
    images: [
      "images/bag20.1.jpeg",
      "images/bag20.2.jpeg",
      "images/bag20.3.jpeg",
      "images/bag20.4.jpeg"
    ],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 95,
    description: "باك باك عصري بتصميم أنيق ومساحة واسعة.",
    descriptionEn: "Modern backpack with elegant design and spacious storage."
  },

  // ── Shoes ──────────────────────────────────────────
  {
    id: 16,
    name: "حذاء رياضي سنيكرز",
    nameEn: "Sneakers",
    category: "shoes",
    price: 499,
    oldPrice: 650,
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    colors: ["أبيض", "أسود", "وردي"],
    colorHex: ["#FFFFFF", "#1A1A1A", "#FFB3C6"],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 234,
    description: "سنيكرز مريح وأنيق لكل المناسبات.",
    descriptionEn: "Comfortable and stylish sneakers for all occasions."
  },
  {
    id: 17,
    name: "حذاء كعب عالي",
    nameEn: "High Heels",
    category: "shoes",
    price: 379,
    oldPrice: 480,
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["أسود", "بيج", "أحمر"],
    colorHex: ["#1A1A1A", "#F5F0E8", "#D32F2F"],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 87,
    description: "حذاء كعب عالي أنيق لإطلالة مميزة.",
    descriptionEn: "Elegant high heels for a distinctive look."
  },
  {
    id: 18,
    name: "صندل صيفي",
    nameEn: "Summer Sandal",
    category: "shoes",
    price: 249,
    oldPrice: null,
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: ["ذهبي", "فضي", "بني"],
    colorHex: ["#FFD700", "#C0C0C0", "#795548"],
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80"
    ],
    inStock: true,
    featured: false,
    rating: 4.4,
    reviews: 61,
    description: "صندل صيفي مريح وأنيق لأوقات الصيف.",
    descriptionEn: "Comfortable and stylish summer sandal for warm weather."
  }
];

const CATEGORIES = [
  { id: "all",         nameAr: "الكل",            nameEn: "All",         icon: "🛍️" },
  { id: "women",       nameAr: "هدوم ستات",        nameEn: "Women",       icon: "👗" },
  { id: "men",         nameAr: "هدوم رجالي",        nameEn: "Men",         icon: "👔" },
  { id: "kids",        nameAr: "هدوم أطفال",        nameEn: "Kids",        icon: "🧒" },
  { id: "accessories", nameAr: "إكسسوارات",         nameEn: "Accessories", icon: "⌚" },
  { id: "bags",        nameAr: "شنط",              nameEn: "Bags",        icon: "👜" },
  { id: "shoes",       nameAr: "أحذية",             nameEn: "Shoes",       icon: "👟" }
];

// Export for use across pages
if (typeof module !== "undefined") {
  module.exports = { PRODUCTS, CATEGORIES };
}
