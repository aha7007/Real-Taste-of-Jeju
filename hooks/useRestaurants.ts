
import { useMemo } from 'react';
import { Restaurant, RawRestaurantData } from '../types';
import { rawData } from '../data/restaurants';

const cleanMenuName = (name: string): string => {
  let cleaned = name;
  
  // Combine related menu items
  if (name.includes('고등어(구이') || name.includes('고등어)')) return '고등어구이';
  if (name.includes('말고기코스요리') || name.includes('말육회') || name.includes('말구이') || name.includes('말갈비찜')) return '말고기 코스요리';
  if (name.includes('복어요리') || name.includes('복튀김')) return '복어 요리';
  if (name.includes('물회(자리') || name.includes('한치)')) return '물회';
  if (name.includes('조림(쥐치') || name.includes('조림)')) return '쥐치조림';

  return cleaned
    .replace(/\(.*?\)/g, '') // remove text in parentheses
    .replace(/ 등$/, '') // remove ' 등' at the end
    .replace(/ 외$/, '') // remove ' 외' at the end
    .trim();
};

const processData = (data: RawRestaurantData): Restaurant[] => {
  const restaurantMap = new Map<string, Restaurant>();

  for (const menu in data) {
    const cleanedMenu = cleanMenuName(menu);
    const restaurants = data[menu];
    
    for (const r of restaurants) {
      const id = `${r.name}_${r.address}`;
      if (restaurantMap.has(id)) {
        const existing = restaurantMap.get(id)!;
        if (!existing.mainDishes.includes(cleanedMenu)) {
          existing.mainDishes.push(cleanedMenu);
        }
      } else {
        restaurantMap.set(id, {
          id: id,
          name: r.name,
          address: r.address,
          phone: r.phone,
          mainDishes: [cleanedMenu],
        });
      }
    }
  }

  return Array.from(restaurantMap.values());
};

export const useRestaurants = () => {
  const restaurants = useMemo(() => processData(rawData), []);

  const allMenus = useMemo(() => {
    const menuSet = new Set<string>();
    restaurants.forEach(r => {
      r.mainDishes.forEach(dish => menuSet.add(dish));
    });
    return Array.from(menuSet).sort();
  }, [restaurants]);

  return { restaurants, allMenus };
};
