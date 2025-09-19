import React, { useState, useMemo } from 'react';
import { Restaurant, VisitedRecord } from '../types';
import RestaurantCard from './RestaurantCard';

interface MenuRecommendationProps {
  restaurants: Restaurant[];
  allMenus: string[];
  visitedRecords: VisitedRecord[];
  addVisitedRecord: (restaurant: Restaurant) => void;
}

export const MenuRecommendation: React.FC<MenuRecommendationProps> = ({ restaurants, allMenus, visitedRecords, addVisitedRecord }) => {
  const [selectedMenus, setSelectedMenus] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const handleMenuToggle = (menu: string) => {
    setSelectedMenus(prev => {
      const newSet = new Set(prev);
      if (newSet.has(menu)) {
        newSet.delete(menu);
      } else {
        newSet.add(menu);
      }
      return newSet;
    });
  };
  
  const filteredRestaurants = useMemo(() => {
    if (selectedMenus.size === 0) {
      return [];
    }
    return restaurants.filter(r => {
      // Changed from .every (AND) to .some (OR)
      return Array.from(selectedMenus).some(selectedMenu =>
        r.mainDishes.includes(selectedMenu)
      );
    });
  }, [restaurants, selectedMenus]);
  
  const availableMenus = useMemo(() => {
    return allMenus.filter(menu => menu.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [allMenus, searchTerm]);

  return (
    <div>
      <div className="bg-orange-500 text-white p-4 text-center shadow-md">
        <h2 className="text-2xl font-bold">메뉴별 추천</h2>
      </div>
      <div className="p-4">
        <div className="sticky top-0 bg-[#FFEFD5]/80 backdrop-blur-sm py-3 mb-4">
          <input
            type="text"
            placeholder="메뉴 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border border-orange-300 rounded-md focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none"
          />
        </div>
        
        <div className="max-h-48 overflow-y-auto bg-white p-3 rounded-lg shadow-inner mb-4 border border-orange-200">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {availableMenus.map(menu => (
              <label key={menu} className="flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-orange-50 transition-colors">
                <input
                  type="checkbox"
                  checked={selectedMenus.has(menu)}
                  onChange={() => handleMenuToggle(menu)}
                  className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-slate-700">{menu}</span>
              </label>
            ))}
          </div>
        </div>
        
        {selectedMenus.size > 0 && (
           <div className="mt-6">
             <h3 className="text-lg font-semibold text-slate-700 mb-2">
               추천 식당 ({filteredRestaurants.length}곳)
             </h3>
             {filteredRestaurants.length > 0 ? (
               filteredRestaurants.map(r => (
                 <RestaurantCard key={r.id} restaurant={r} visitedRecords={visitedRecords} addVisitedRecord={addVisitedRecord} />
               ))
             ) : (
               <p className="text-center text-slate-500 p-8 bg-white rounded-lg shadow-sm">
                 선택하신 메뉴를 제공하는 식당이 없습니다.
               </p>
             )}
           </div>
        )}
      </div>
    </div>
  );
};