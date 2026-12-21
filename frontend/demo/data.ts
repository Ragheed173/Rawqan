import type { Category, MenuItem, RestaurantSettings, Tag, Weekday } from '@/types';

/** Fictional restaurant used only for the public MenuHoon demo. */
const img = (name: string) => `/img/${name}.webp`; // Unsplash photos, self-hosted
const NOW = '2026-12-22T00:00:00.000Z';

const TAGS: Record<string, Tag> = {
  best: { id: 't-best', slug: 'best-seller', label: 'الأكثر مبيعاً', labelEn: 'Best Seller', color: '#D4AF37' },
  chef: { id: 't-chef', slug: 'chef', label: 'اختيار الشيف', labelEn: "Chef's Choice", color: '#111111' },
};

interface Raw {
  slug: string; name: string; en: string; desc: string; price: number; photo: string;
  was?: number; ing?: string; allergens?: string; spice?: MenuItem['spiceLevel'];
  best?: boolean; isNew?: boolean; veg?: boolean; featured?: boolean; chef?: boolean; soldOut?: boolean;
}

const RAW: { slug: string; name: string; en: string; desc: string; items: Raw[] }[] = [
  { slug: 'breakfast', name: 'الفطور', en: 'Breakfast', desc: 'من الصبح لحد الساعة 12', items: [
    { slug: 'hummus', name: 'حمص بزيت الزيتون', en: 'Hummus', desc: 'حمص ناعم مع زيت زيتون بلدي وخبز طازة', price: 15, photo: 'hummus', ing: 'حمص، طحينة، ليمون، زيت زيتون', allergens: 'سمسم', veg: true, best: true },
    { slug: 'falafel', name: 'صحن فلافل', en: 'Falafel Plate', desc: 'فلافل مقرمشة مع خضرة وطحينة', price: 12, photo: 'falafel', ing: 'حمص، بقدونس، بصل، بهارات', allergens: 'سمسم', veg: true },
    { slug: 'shakshuka', name: 'شكشوكة', en: 'Shakshuka', desc: 'بيض ببندورة طازة وفلفل، بالمقلاية', price: 22, photo: 'shakshuka', ing: 'بيض، بندورة، فلفل، بصل', allergens: 'بيض', spice: 'MILD', veg: true, isNew: true },
  ] },
  { slug: 'sandwiches', name: 'ساندويشات', en: 'Sandwiches', desc: 'بتنعمل وقت الطلب', items: [
    { slug: 'classic-burger', name: 'برجر كلاسيك', en: 'Classic Burger', desc: 'لحم بلدي 180 غم مع جبنة وخس وبندورة', price: 32, was: 38, photo: 'burger', ing: 'لحم بقر، جبنة، خس، بندورة، خبز', allergens: 'غلوتين، ألبان', best: true, featured: true },
    { slug: 'toast', name: 'توست جبنة', en: 'Grilled Cheese Toast', desc: 'خبز محمّص وجبنة ذايبة مع صوصات', price: 18, photo: 'toast', ing: 'خبز، جبنة', allergens: 'غلوتين، ألبان' },
    { slug: 'fries', name: 'بطاطا مقلية', en: 'French Fries', desc: 'صحن كبير مع صوص من اختيارك', price: 14, photo: 'fries', ing: 'بطاطا، ملح', veg: true },
  ] },
  { slug: 'pizza-pasta', name: 'بيتزا وباستا', en: 'Pizza & Pasta', desc: 'العجينة بتنعجن عنا كل يوم', items: [
    { slug: 'margherita', name: 'بيتزا مارغريتا', en: 'Margherita', desc: 'صوص بندورة وموزاريلا وريحان', price: 35, photo: 'margherita', ing: 'طحين، بندورة، موزاريلا، ريحان', allergens: 'غلوتين، ألبان', veg: true, featured: true, chef: true },
    { slug: 'chicken-pizza', name: 'بيتزا دجاج', en: 'Chicken Pizza', desc: 'دجاج وجبنة وبصل على عجينة رقيقة', price: 42, photo: 'chickenpizza', ing: 'طحين، بندورة، موزاريلا، دجاج، بصل', allergens: 'غلوتين، ألبان', best: true },
    { slug: 'penne', name: 'باستا بصوص البندورة', en: 'Penne in Tomato Sauce', desc: 'بيني بصوص بندورة وبارميزان', price: 38, photo: 'pasta', ing: 'باستا، بندورة، بارميزان', allergens: 'غلوتين، ألبان', veg: true },
  ] },
  { slug: 'mains', name: 'وجبات رئيسية', en: 'Main Dishes', desc: 'مع رز أو بطاطا وسلطة', items: [
    { slug: 'mixed-grill', name: 'مشاوي مشكّلة', en: 'Mixed Grill', desc: 'مشاوي على الفحم مع خضار مشوية', price: 65, photo: 'grill', ing: 'لحم، بهارات، خضار', featured: true, best: true },
    { slug: 'wings', name: 'أجنحة دجاج حارة', en: 'Hot Wings', desc: '8 قطع بصوص حار من تحضيرنا', price: 34, photo: 'wings', ing: 'دجاج، صوص حار، ثوم', spice: 'HOT' },
    { slug: 'salmon', name: 'سلمون مشوي', en: 'Grilled Salmon', desc: 'فيليه سلمون مع خضار الموسم', price: 72, photo: 'salmon', ing: 'سلمون، ليمون، خضار', allergens: 'أسماك', soldOut: true },
  ] },
  { slug: 'desserts', name: 'حلويات', en: 'Desserts', desc: 'شي حلو بعد الأكل', items: [
    { slug: 'brownie', name: 'براوني مع آيس كريم', en: 'Brownie with Ice Cream', desc: 'براوني دافي مع بوظة فانيلا وصوص شوكولاتة', price: 24, photo: 'brownie', ing: 'شوكولاتة، زبدة، بيض، سكر', allergens: 'بيض، ألبان، غلوتين', best: true },
    { slug: 'berry-cake', name: 'كيك التوت', en: 'Raspberry Cake', desc: 'طبقات كيك وكريمة وتوت طازة', price: 22, photo: 'berrycake', ing: 'طحين، كريمة، توت، بيض', allergens: 'بيض، ألبان، غلوتين', isNew: true },
  ] },
  { slug: 'drinks', name: 'مشروبات', en: 'Drinks', desc: 'ساقعة وسخنة', items: [
    { slug: 'orange', name: 'عصير برتقال طازة', en: 'Fresh Orange Juice', desc: 'بنعصره وقت الطلب', price: 14, photo: 'orange', ing: 'برتقال', veg: true },
    { slug: 'iced-coffee', name: 'آيس كوفي', en: 'Iced Coffee', desc: 'إسبريسو وحليب بارد وثلج', price: 16, photo: 'icedcoffee', ing: 'إسبريسو، حليب', allergens: 'ألبان', best: true },
    { slug: 'cappuccino', name: 'كابتشينو', en: 'Cappuccino', desc: 'إسبريسو مع رغوة حليب', price: 12, photo: 'cappuccino', ing: 'إسبريسو، حليب', allergens: 'ألبان', veg: true },
  ] },
];

export const categories: Category[] = RAW.map((c, ci) => {
  const items: MenuItem[] = c.items.map((r, i) => {
    const image = { id: `img-${r.slug}`, url: img(r.photo), alt: r.name, isPrimary: true, sortOrder: 0 };
    return {
      id: r.slug, slug: r.slug, categoryId: c.slug, name: r.name, nameEn: r.en,
      description: r.desc, descriptionEn: null, ingredients: r.ing ?? null,
      price: r.was ?? r.price, discountPrice: r.was ? r.price : null, discountActive: Boolean(r.was),
      calories: null, allergens: r.allergens ?? null, spiceLevel: r.spice ?? 'NONE',
      isAvailable: !r.soldOut, isArchived: false, isFeatured: Boolean(r.featured), featuredActive: Boolean(r.featured),
      featuredFrom: null, featuredUntil: null, promoFrom: null, promoUntil: null, viewCount: 0,
      isBestSeller: Boolean(r.best), isNew: Boolean(r.isNew), isVegetarian: Boolean(r.veg),
      isChefRecommendation: Boolean(r.chef), sortOrder: i, primaryImage: image, images: [image],
      tags: [r.chef && TAGS.chef].filter(Boolean) as Tag[], createdAt: NOW, updatedAt: NOW,
    };
  });
  return {
    id: c.slug, slug: c.slug, name: c.name, nameEn: c.en, description: c.desc, imageUrl: null,
    imagePublicId: null, sortOrder: ci, isActive: true, itemCount: items.length, items, createdAt: NOW, updatedAt: NOW,
  };
});

const WEEK: Weekday[] = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

export const settings: RestaurantSettings = {
  id: 'demo', name: 'اسم مطعمك', nameEn: 'Your Restaurant',
  tagline: 'هون بيطلع اسم محلك وشعارك وألوانك', taglineEn: null,
  description: 'هذا منيو تجريبي من المنيو هون. الأصناف والأسعار للعرض فقط.',
  logoUrl: null, logoPublicId: null, coverUrl: img('cover'), coverPublicId: null,
  phone: null, whatsapp: null, facebook: null, instagram: 'https://www.instagram.com/menuhoon/', tiktok: null,
  googleMapsUrl: null, addressLine: 'عنوان محلك هون', latitude: null, longitude: null,
  currency: 'ILS', posCurrency: 'ILS', timezone: 'Asia/Hebron', businessDayCutoff: '04:00',
  footerText: 'منيو تجريبي من المنيو هون', theme: { primary: null, accent: null, background: null },
  isOpen: true, maintenanceMode: false, maintenanceMessage: null, comingSoonMode: false,
  openingHours: WEEK.map((weekday) => ({ weekday, isClosed: false, opensAt: '09:00', closesAt: '23:00' })),
  updatedAt: NOW,
};
