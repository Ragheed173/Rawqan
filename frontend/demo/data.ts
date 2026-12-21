import type { Category, MenuItem, RestaurantSettings, Tag, Weekday } from '@/types';

/** Fictional restaurant used only for the public MenuHoon demo. */
const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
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
    { slug: 'hummus', name: 'حمص بزيت الزيتون', en: 'Hummus', desc: 'حمص ناعم مع زيت زيتون بلدي وخبز طازة', price: 15, photo: '1637949385162-1b90bb3a5c39', ing: 'حمص، طحينة، ليمون، زيت زيتون', allergens: 'سمسم', veg: true, best: true },
    { slug: 'falafel', name: 'صحن فلافل', en: 'Falafel Plate', desc: 'فلافل مقرمشة مع خضرة وطحينة', price: 12, photo: '1593001874117-c99c800e3eb7', ing: 'حمص، بقدونس، بصل، بهارات', allergens: 'سمسم', veg: true },
    { slug: 'shakshuka', name: 'شكشوكة', en: 'Shakshuka', desc: 'بيض ببندورة طازة وفلفل، بالمقلاية', price: 22, photo: '1590412200988-a436970781fa', ing: 'بيض، بندورة، فلفل، بصل', allergens: 'بيض', spice: 'MILD', veg: true, isNew: true },
  ] },
  { slug: 'sandwiches', name: 'ساندويشات', en: 'Sandwiches', desc: 'كلها بتيجي مع بطاطا', items: [
    { slug: 'classic-burger', name: 'برجر كلاسيك', en: 'Classic Burger', desc: 'لحم بلدي 180 غم مع جبنة وخس وبندورة', price: 32, was: 38, photo: '1568901346375-23c9450c58cd', ing: 'لحم بقر، جبنة، خس، بندورة، خبز', allergens: 'غلوتين، ألبان', best: true, featured: true },
    { slug: 'club', name: 'كلوب ساندويش', en: 'Club Sandwich', desc: 'صدر دجاج وجبنة وخضرة بثلاث طبقات', price: 28, photo: '1528735602780-2552fd46c7af', ing: 'دجاج، جبنة، خس، بندورة، خبز محمّص', allergens: 'غلوتين، ألبان' },
    { slug: 'fries', name: 'بطاطا مقلية', en: 'French Fries', desc: 'صحن كبير مع صوص من اختيارك', price: 14, photo: '1573080496219-bb080dd4f877', ing: 'بطاطا، ملح', veg: true },
  ] },
  { slug: 'pizza-pasta', name: 'بيتزا وباستا', en: 'Pizza & Pasta', desc: 'العجينة بتنعجن عنا كل يوم', items: [
    { slug: 'margherita', name: 'بيتزا مارغريتا', en: 'Margherita', desc: 'صوص بندورة وموزاريلا وريحان', price: 35, photo: '1574071318508-1cdbab80d002', ing: 'طحين، بندورة، موزاريلا، ريحان', allergens: 'غلوتين، ألبان', veg: true, featured: true, chef: true },
    { slug: 'pepperoni', name: 'بيتزا مشكّلة', en: 'Mixed Pizza', desc: 'خضار وجبنة على عجينة رقيقة', price: 42, photo: '1565299624946-b28f40a0ae38', ing: 'طحين، بندورة، موزاريلا، خضار', allergens: 'غلوتين، ألبان', best: true },
    { slug: 'creamy-pasta', name: 'باستا كريمة', en: 'Creamy Pasta', desc: 'باستا بصوص كريمة وبارميزان', price: 38, photo: '1621996346565-e3dbc646d9a9', ing: 'باستا، كريمة، بارميزان', allergens: 'غلوتين، ألبان', veg: true },
  ] },
  { slug: 'mains', name: 'وجبات رئيسية', en: 'Main Dishes', desc: 'مع رز أو بطاطا وسلطة', items: [
    { slug: 'mixed-grill', name: 'مشاوي مشكّلة', en: 'Mixed Grill', desc: 'مشاوي على الفحم مع خضار مشوية', price: 65, photo: '1544025162-d76694265947', ing: 'لحم، بهارات، خضار', featured: true, best: true },
    { slug: 'wings', name: 'أجنحة دجاج حارة', en: 'Hot Wings', desc: '8 قطع بصوص حار من تحضيرنا', price: 34, photo: '1608039755401-742074f0548d', ing: 'دجاج، صوص حار، ثوم', spice: 'HOT' },
    { slug: 'salmon', name: 'سلمون مشوي', en: 'Grilled Salmon', desc: 'فيليه سلمون مع خضار الموسم', price: 72, photo: '1467003909585-2f8a72700288', ing: 'سلمون، ليمون، خضار', allergens: 'أسماك', soldOut: true },
  ] },
  { slug: 'desserts', name: 'حلويات', en: 'Desserts', desc: 'شي حلو بعد الأكل', items: [
    { slug: 'fondant', name: 'فوندان شوكولاتة', en: 'Chocolate Fondant', desc: 'كيكة دافية وشوكولاتة ذايبة من جوا', price: 24, photo: '1624353365286-3f8d62daad51', ing: 'شوكولاتة، زبدة، بيض، سكر', allergens: 'بيض، ألبان، غلوتين', best: true },
    { slug: 'cheesecake', name: 'تشيز كيك فراولة', en: 'Strawberry Cheesecake', desc: 'طبقة بسكويت وكريمة جبنة وفراولة', price: 22, photo: '1565958011703-44f9829ba187', ing: 'جبنة كريمية، بسكويت، فراولة', allergens: 'ألبان، غلوتين', isNew: true },
  ] },
  { slug: 'drinks', name: 'مشروبات', en: 'Drinks', desc: 'ساقعة وسخنة', items: [
    { slug: 'orange', name: 'عصير برتقال طازة', en: 'Fresh Orange Juice', desc: 'بنعصره وقت الطلب', price: 14, photo: '1600271886742-f049cd451bba', ing: 'برتقال', veg: true },
    { slug: 'iced-coffee', name: 'آيس كوفي', en: 'Iced Coffee', desc: 'إسبريسو وحليب بارد وثلج', price: 16, photo: '1461023058943-07fcbe16d735', ing: 'إسبريسو، حليب', allergens: 'ألبان', best: true },
    { slug: 'coffee', name: 'قهوة', en: 'Coffee', desc: 'فنجان قهوة محمّصة طازة', price: 8, photo: '1509042239860-f550ce710b93', ing: 'قهوة', veg: true },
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
  logoUrl: null, logoPublicId: null, coverUrl: img('1517248135467-4c7edcad34c4'), coverPublicId: null,
  phone: null, whatsapp: null, facebook: null, instagram: 'https://www.instagram.com/menuhoon/', tiktok: null,
  googleMapsUrl: null, addressLine: 'عنوان محلك هون', latitude: null, longitude: null,
  currency: 'ILS', posCurrency: 'ILS', timezone: 'Asia/Hebron', businessDayCutoff: '04:00',
  footerText: 'منيو تجريبي من المنيو هون', theme: { primary: null, accent: null, background: null },
  isOpen: true, maintenanceMode: false, maintenanceMessage: null, comingSoonMode: false,
  openingHours: WEEK.map((weekday) => ({ weekday, isClosed: false, opensAt: '09:00', closesAt: '23:00' })),
  updatedAt: NOW,
};
