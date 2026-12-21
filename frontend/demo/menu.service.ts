import type { MenuItemDetail } from '@/types';
import { categories } from './data';

export interface ItemFilters {
  categoryId?: string; search?: string; featured?: boolean; bestSeller?: boolean; isNew?: boolean;
  vegetarian?: boolean; sort?: 'popular' | 'price_asc' | 'price_desc' | 'newest' | 'name'; limit?: number;
}
const all = categories.flatMap((c) => c.items ?? []);

export const menuService = {
  getCategories: async () => categories,
  getItems: async (f: ItemFilters = {}) => all.filter((i) => !f.featured || i.isFeatured).slice(0, f.limit),
  getItemBySlug: async (slug: string): Promise<MenuItemDetail> => {
    const item = all.find((i) => i.slug === slug);
    if (!item) throw new Error('not found');
    return { ...item, related: all.filter((i) => i.categoryId === item.categoryId && i.id !== item.id) };
  },
  getTags: async () => [],
};
