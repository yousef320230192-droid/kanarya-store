// ====================================
// Kanarya Store — i18n Translations
// ====================================

const TRANSLATIONS = {
  ar: {
    // Navbar
    "nav.home":         "الرئيسية",
    "nav.products":     "المنتجات",
    "nav.women":        "ستات",
    "nav.men":          "رجالي",
    "nav.kids":         "أطفال",
    "nav.accessories":  "إكسسوارات",
    "nav.bags":         "شنط",
    "nav.shoes":        "أحذية",
    "nav.cart":         "العربة",
    "nav.lang":         "EN",
    "nav.search":       "بحث",

    // Cart Drawer
    "cart.title":       "🛒 عربة التسوق",
    "cart.total":       "الإجمالي",
    "cart.checkout":    "إتمام الشراء ←",
    "cart.empty":       "العربة فاضية",
    "cart.shop.now":    "تسوق دلوقتي",
    "cart.size":        "مقاس: ",

    // Hero
    "hero.badge":       "🐦 مجموعة صيف 2025 وصلت!",
    "hero.title.1":     "ستايلك يبدأ",
    "hero.title.2":     "من هنا مع",
    "hero.desc":        "اكتشف أحدث تشكيلات الموضة بأجمل التصميمات وأفضل الأسعار. هدوم ستات، رجالي، أطفال، إكسسوارات، شنط وأحذية — كل حاجة في مكان واحد.",
    "hero.btn.shop":    "تسوق دلوقتي 🛍️",
    "hero.btn.feat":    "منتجات مميزة ✨",
    "hero.stat.products": "منتج متاح",
    "hero.stat.customers":"عميل سعيد",
    "hero.stat.cats":   "فئة متنوعة",
    "hero.float.rating": "أعلى تقييم",
    "hero.float.rating.sub": "4.9 ⭐ من عملائنا",
    "hero.float.ship":  "توصيل سريع",
    "hero.float.ship.sub":"خلال 24-48 ساعة",

    // Features Strip
    "feat.delivery":    "توصيل سريع",
    "feat.delivery.sub":"لكل أنحاء مصر",
    "feat.return":      "إرجاع مجاني",
    "feat.return.sub":  "خلال 14 يوم",
    "feat.payment":     "دفع آمن 100%",
    "feat.payment.sub": "بكارت أو كاش",
    "feat.offers":      "عروض حصرية",
    "feat.offers.sub":  "لأعضاء Kanarya",

    // Sections
    "sec.browse.badge": "تسوق بالفئة",
    "sec.browse.title": "اختار",
    "sec.browse.hl":    "اللي يناسبك",
    "sec.browse.sub":   "٦ فئات متنوعة لكل الأذواق والمناسبات",
    "sec.feat.badge":   "الأكثر مبيعاً",
    "sec.feat.title":   "منتجات",
    "sec.feat.hl":      "مميزة",
    "sec.feat.sub":     "الأفضل لهذا الموسم",
    "sec.view.all":     "عرض كل المنتجات ←",
    "sec.new.badge":    "وصل حديثاً",
    "sec.new.title":    "أحدث",
    "sec.new.hl":       "التشكيلات",

    // Promo
    "promo.title":      "🎉 خصم 30% على أول طلب!",
    "promo.sub.1":      "استخدم كود",
    "promo.sub.2":      "عند الدفع",
    "promo.btn":        "تسوق دلوقتي →",

    // Footer
    "footer.desc":      "Kanarya Store — وجهتك الأولى للموضة العصرية بأفضل جودة وأحسن أسعار. نوصل لكل أنحاء مصر.",
    "footer.shop":      "تسوق",
    "footer.help":      "مساعدة",
    "footer.contact":   "تواصل معنا",
    "footer.returns":   "سياسة الإرجاع",
    "footer.shipping":  "الشحن والتوصيل",
    "footer.track":     "تتبع طلبك",
    "footer.faq":       "الأسئلة الشائعة",
    "footer.copy":      "© 2025 Kanarya Store. جميع الحقوق محفوظة.",
    "footer.made":      "Made with 🐦 & ❤️",

    // Products Page
    "page.products.title": "🛍️ كل المنتجات",
    "breadcrumb.home":  "الرئيسية",
    "breadcrumb.products": "المنتجات",
    "filter.title":     "فلتر",
    "filter.clear":     "مسح الكل",
    "filter.category":  "الفئة",
    "filter.price":     "السعر (ج.م)",
    "filter.size":      "المقاس",
    "search.placeholder":"ابحث عن منتج...",
    "sort.default":     "الترتيب الافتراضي",
    "sort.price.asc":   "السعر: من الأقل",
    "sort.price.desc":  "السعر: من الأعلى",
    "sort.rating":      "الأعلى تقييماً",
    "sort.name":        "الاسم",
    "showing":          "عرض",
    "product.word":     "منتج",
    "no.results":       "مفيش نتايج. جرب فلتر تاني",

    // Product Detail
    "page.detail.title":   "تفاصيل المنتج",
    "breadcrumb.detail":   "تفاصيل المنتج",
    "detail.size.label":   "المقاس:",
    "detail.color.label":  "اللون:",
    "detail.qty.label":    "الكمية",
    "detail.add.cart":     "🛒 أضف للعربة",
    "detail.buy.now":      "⚡ اشتري دلوقتي",
    "detail.free.ship":    "توصيل مجاني للطلبات فوق 500 ج.م",
    "detail.free.return":  "إرجاع مجاني خلال 14 يوم",
    "detail.safe.pay":     "دفع آمن ومضمون 100%",
    "detail.reviews":      "تقييم",
    "detail.related.badge":"قد يعجبك أيضاً",
    "detail.related.title":"منتجات",
    "detail.related.hl":   "مشابهة",
    "detail.off":          "خصم",
    "product.not.found":   "المنتج مش موجود",
    "product.back":        "العودة للمنتجات",

    // Cart Page
    "page.cart.title":     "🛒 عربة التسوق",
    "cart.items.count":    "قطعة",
    "cart.delete.all":     "حذف الكل 🗑️",
    "cart.size.label":     "مقاس: ",
    "cart.unit.price":     "السعر: ",
    "cart.summary.title":  "ملخص الطلب",
    "cart.subtotal":       "المجموع الفرعي",
    "cart.shipping":       "الشحن",
    "cart.free":           "مجاني 🎉",
    "cart.coupon.ph":      "كود الخصم",
    "cart.coupon.btn":     "تطبيق",
    "cart.checkout.btn":   "إتمام الشراء →",
    "cart.continue":       "← متابعة التسوق",
    "cart.free.ship.msg":  "أضف",
    "cart.free.ship.msg2": "ج.م وأكتر للتوصيل المجاني!",
    "cart.empty.title":    "العربة فاضية!",
    "cart.empty.desc":     "ما زلتش اخترت حاجة. اتفسح في منتجاتنا!",
    "cart.empty.btn":      "تسوق دلوقتي 🛍️",
    "cart.added":          "✅ تم إضافة \"{name}\" للعربة",
    "cart.confirm.clear":  "هل أنت متأكد أنك تريد حذف كل العناصر من العربة؟",
    "toast.invalid.coupon": "❌ كود الخصم غلط",
    "toast.required.fields": "❌ من فضلك ملي كل البيانات المطلوبة",
    "toast.cart.empty":    "❌ العربة فاضية!",
    "toast.favorite.added": "❤️ تم الإضافة للمفضلة",
    "toast.favorite.removed": "تم الإزالة من المفضلة",

    // Checkout Page
    "page.checkout.title":    "💳 إتمام الشراء",
    "breadcrumb.checkout":    "الدفع",
    "checkout.step1":         "بيانات الشحن",
    "checkout.firstname":     "الاسم الأول",
    "checkout.firstname.ph":  "محمد",
    "checkout.lastname":      "الاسم الأخير",
    "checkout.lastname.ph":   "أحمد",
    "checkout.phone":         "رقم الموبايل",
    "checkout.email":         "البريد الإلكتروني",
    "checkout.address":       "العنوان بالتفصيل",
    "checkout.address.ph":    "رقم الشقة، الشارع، الحي",
    "checkout.city":          "المحافظة",
    "checkout.city.ph":       "اختر المحافظة",
    "checkout.notes":         "ملاحظات إضافية (اختياري)",
    "checkout.notes.ph":      "أي تعليمات للمندوب",
    "checkout.step2":         "طريقة الدفع",
    "pay.cod.label":          "الدفع عند الاستلام",
    "pay.cod.desc":           "كاش بعد وصول الطلب",
    "pay.card.label":         "بطاقة بنكية",
    "pay.card.desc":          "Visa / Mastercard (قريباً)",
    "pay.wallet.label":       "محفظة إلكترونية",
    "pay.wallet.desc":        "فودافون كاش / انستاباي",
    "checkout.confirm":       "✅ تأكيد الطلب",
    "checkout.secure":        "🔒 بياناتك محمية ومشفرة بالكامل",
    "checkout.summary":       "ملخص الطلب",
    "checkout.subtotal":      "المجموع",
    "checkout.shipping":      "الشحن",
    "checkout.total":         "الإجمالي",

    // Success Page
    "success.icon":       "🎉",
    "success.title":      "تم الطلب بنجاح!",
    "success.sub":        "شكراً لتسوقك من Kanarya Store! 🐦\nهيوصلك المندوب خلال 24-48 ساعة.",
    "success.sms":        "📱 هنبعتلك رسالة تأكيد على موبايلك",
    "success.delivery":   "🚚 التوصيل خلال 24-48 ساعة عمل",
    "success.support":    "💬 لو عندك استفسار، تواصل معانا على واتساب",
    "success.home":       "العودة للرئيسية 🏠",
    "success.shop":       "كمّل تسوق 🛍️",

    // Product card / shared
    "currency":           "ج.م",
    "reviews.label":      "تقييم",
    "add.to.cart":        "+",
  },

  en: {
    // Navbar
    "nav.home":         "Home",
    "nav.products":     "Products",
    "nav.women":        "Women",
    "nav.men":          "Men",
    "nav.kids":         "Kids",
    "nav.accessories":  "Accessories",
    "nav.bags":         "Bags",
    "nav.shoes":        "Shoes",
    "nav.cart":         "Cart",
    "nav.lang":         "عربي",
    "nav.search":       "Search",

    // Cart Drawer
    "cart.title":       "🛒 Shopping Cart",
    "cart.total":       "Total",
    "cart.checkout":    "Checkout →",
    "cart.empty":       "Your cart is empty",
    "cart.shop.now":    "Shop Now",
    "cart.size":        "Size: ",

    // Hero
    "hero.badge":       "🐦 Summer 2025 Collection is Here!",
    "hero.title.1":     "Your Style",
    "hero.title.2":     "Starts Here with",
    "hero.desc":        "Discover the latest fashion collections with stunning designs and the best prices. Women, Men, Kids, Accessories, Bags & Shoes — everything in one place.",
    "hero.btn.shop":    "Shop Now 🛍️",
    "hero.btn.feat":    "Featured Products ✨",
    "hero.stat.products":"Products",
    "hero.stat.customers":"Happy Customers",
    "hero.stat.cats":   "Categories",
    "hero.float.rating": "Top Rated",
    "hero.float.rating.sub": "4.9 ⭐ from our customers",
    "hero.float.ship":  "Fast Delivery",
    "hero.float.ship.sub":"Within 24-48 hours",

    // Features Strip
    "feat.delivery":    "Fast Delivery",
    "feat.delivery.sub":"All over Egypt",
    "feat.return":      "Free Returns",
    "feat.return.sub":  "Within 14 days",
    "feat.payment":     "100% Secure Payment",
    "feat.payment.sub": "Card or Cash",
    "feat.offers":      "Exclusive Offers",
    "feat.offers.sub":  "For Kanarya members",

    // Sections
    "sec.browse.badge": "Shop by Category",
    "sec.browse.title": "Choose",
    "sec.browse.hl":    "What Suits You",
    "sec.browse.sub":   "6 diverse categories for all tastes and occasions",
    "sec.feat.badge":   "Best Sellers",
    "sec.feat.title":   "Featured",
    "sec.feat.hl":      "Products",
    "sec.feat.sub":     "Best of this season",
    "sec.view.all":     "View All Products →",
    "sec.new.badge":    "New Arrivals",
    "sec.new.title":    "Latest",
    "sec.new.hl":       "Collections",

    // Promo
    "promo.title":      "🎉 30% Off Your First Order!",
    "promo.sub.1":      "Use code",
    "promo.sub.2":      "at checkout",
    "promo.btn":        "Shop Now →",

    // Footer
    "footer.desc":      "Kanarya Store — Your #1 destination for modern fashion with the best quality and prices. We deliver all over Egypt.",
    "footer.shop":      "Shop",
    "footer.help":      "Help",
    "footer.contact":   "Contact Us",
    "footer.returns":   "Return Policy",
    "footer.shipping":  "Shipping & Delivery",
    "footer.track":     "Track Your Order",
    "footer.faq":       "FAQ",
    "footer.copy":      "© 2025 Kanarya Store. All rights reserved.",
    "footer.made":      "Made with 🐦 & ❤️",

    // Products Page
    "page.products.title": "🛍️ All Products",
    "breadcrumb.home":  "Home",
    "breadcrumb.products": "Products",
    "filter.title":     "Filter",
    "filter.clear":     "Clear All",
    "filter.category":  "Category",
    "filter.price":     "Price (EGP)",
    "filter.size":      "Size",
    "search.placeholder":"Search for a product...",
    "sort.default":     "Default Sort",
    "sort.price.asc":   "Price: Low to High",
    "sort.price.desc":  "Price: High to Low",
    "sort.rating":      "Highest Rated",
    "sort.name":        "Name",
    "showing":          "Showing",
    "product.word":     "products",
    "no.results":       "No results found. Try a different filter.",

    // Product Detail
    "page.detail.title":   "Product Details",
    "breadcrumb.detail":   "Product Details",
    "detail.size.label":   "Size:",
    "detail.color.label":  "Color:",
    "detail.qty.label":    "Quantity",
    "detail.add.cart":     "🛒 Add to Cart",
    "detail.buy.now":      "⚡ Buy Now",
    "detail.free.ship":    "Free delivery on orders over 500 EGP",
    "detail.free.return":  "Free returns within 14 days",
    "detail.safe.pay":     "100% safe & secure payment",
    "detail.reviews":      "reviews",
    "detail.related.badge":"You May Also Like",
    "detail.related.title":"Similar",
    "detail.related.hl":   "Products",
    "detail.off":          "Off",
    "product.not.found":   "Product not found",
    "product.back":        "Back to products",

    // Cart Page
    "page.cart.title":     "🛒 Shopping Cart",
    "cart.items.count":    "items",
    "cart.delete.all":     "Clear All 🗑️",
    "cart.size.label":     "Size: ",
    "cart.unit.price":     "Price: ",
    "cart.summary.title":  "Order Summary",
    "cart.subtotal":       "Subtotal",
    "cart.shipping":       "Shipping",
    "cart.free":           "Free 🎉",
    "cart.coupon.ph":      "Discount code",
    "cart.coupon.btn":     "Apply",
    "cart.checkout.btn":   "Checkout →",
    "cart.continue":       "← Continue Shopping",
    "cart.free.ship.msg":  "Add",
    "cart.free.ship.msg2": "EGP more for free shipping!",
    "cart.empty.title":    "Your Cart is Empty!",
    "cart.empty.desc":     "You haven't added anything yet. Browse our products!",
    "cart.empty.btn":      "Shop Now 🛍️",
    "cart.added":          "✅ Added \"{name}\" to cart",
    "cart.confirm.clear":  "Are you sure you want to clear the cart?",
    "toast.invalid.coupon": "❌ Invalid coupon code",
    "toast.required.fields": "❌ Please fill in all required fields",
    "toast.cart.empty":    "❌ Your cart is empty!",
    "toast.favorite.added": "❤️ Added to favorites",
    "toast.favorite.removed": "Removed from favorites",

    // Checkout Page
    "page.checkout.title":    "💳 Checkout",
    "breadcrumb.checkout":    "Checkout",
    "checkout.step1":         "Shipping Information",
    "checkout.firstname":     "First Name",
    "checkout.firstname.ph":  "John",
    "checkout.lastname":      "Last Name",
    "checkout.lastname.ph":   "Doe",
    "checkout.phone":         "Phone Number",
    "checkout.email":         "Email Address",
    "checkout.address":       "Full Address",
    "checkout.address.ph":    "Apartment, Street, District",
    "checkout.city":          "Governorate",
    "checkout.city.ph":       "Select Governorate",
    "checkout.notes":         "Additional Notes (Optional)",
    "checkout.notes.ph":      "Any instructions for the courier",
    "checkout.step2":         "Payment Method",
    "pay.cod.label":          "Cash on Delivery",
    "pay.cod.desc":           "Pay cash when order arrives",
    "pay.card.label":         "Credit / Debit Card",
    "pay.card.desc":          "Visa / Mastercard (Coming Soon)",
    "pay.wallet.label":       "Digital Wallet",
    "pay.wallet.desc":        "Vodafone Cash / InstaPay",
    "checkout.confirm":       "✅ Confirm Order",
    "checkout.secure":        "🔒 Your data is fully protected & encrypted",
    "checkout.summary":       "Order Summary",
    "checkout.subtotal":      "Subtotal",
    "checkout.shipping":      "Shipping",
    "checkout.total":         "Total",

    // Success Page
    "success.icon":       "🎉",
    "success.title":      "Order Placed Successfully!",
    "success.sub":        "Thank you for shopping at Kanarya Store! 🐦\nYour order will be delivered within 24-48 hours.",
    "success.sms":        "📱 We'll send you a confirmation message",
    "success.delivery":   "🚚 Delivery within 24-48 working hours",
    "success.support":    "💬 For any inquiries, contact us on WhatsApp",
    "success.home":       "Back to Home 🏠",
    "success.shop":       "Keep Shopping 🛍️",

    // Product card / shared
    "currency":           "EGP",
    "reviews.label":      "reviews",
    "add.to.cart":        "+",
  }
};

// ── Translation Engine ─────────────────────────
function t(key) {
  const lang = getCurrentLang();
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['ar']?.[key] || key;
}

function getCurrentLang() {
  return localStorage.getItem('kanarya_lang') || 'ar';
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation !== undefined) {
      el.textContent = translation;
    }
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    el.placeholder = t(key);
  });

  // HTML content (for elements with HTML inside)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });

  // Options in selects
  document.querySelectorAll('option[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}
