import React, { useState, useMemo } from 'react';
import { Restaurant, VisitedRecord } from '../types';
import RestaurantCard from './RestaurantCard';

interface RandomRecommendationProps {
  restaurants: Restaurant[];
  visitedRecords: VisitedRecord[];
  addVisitedRecord: (restaurant: Restaurant) => void;
}

export const RandomRecommendation: React.FC<RandomRecommendationProps> = ({ restaurants, visitedRecords, addVisitedRecord }) => {
  const [recommended, setRecommended] = useState<Restaurant | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const candidateRestaurants = useMemo(() => {
    if (visitedRecords.length === 0) {
      return restaurants;
    }
    const visitedMenus = new Set(visitedRecords.flatMap(r => r.mainDishes));
    
    return restaurants.filter(restaurant => {
      // Recommend restaurants that have at least one menu item not in the visited list
      return restaurant.mainDishes.some(dish => !visitedMenus.has(dish));
    });
  }, [restaurants, visitedRecords]);

  const handleRecommend = () => {
    setIsSpinning(true);
    setRecommended(null);
    setTimeout(() => {
      if (candidateRestaurants.length > 0) {
        const randomIndex = Math.floor(Math.random() * candidateRestaurants.length);
        setRecommended(candidateRestaurants[randomIndex]);
      } else {
        // Handle case where all restaurants have been effectively visited
        setRecommended(null); 
      }
      setIsSpinning(false);
    }, 1500);
  };
  
  return (
    <div>
      <div className="bg-orange-500 text-white p-4 text-center shadow-md">
        <h2 className="text-2xl font-bold">랜덤 추천</h2>
      </div>
      <div className="p-4 flex flex-col items-center">
        <p className="text-center text-slate-600 mb-6">
          메뉴가 고민이신가요? AI가 랜덤으로 추천해 드립니다!
          <br />
          <span className="text-sm">(방문 기록에 있는 최근 방문한 식당 및 메뉴는 피해서 추천해 드려요.)</span>
        </p>
        
        <div className="relative w-64 h-64 mb-6">
          <div className={`w-full h-full rounded-full bg-gradient-to-br from-orange-300 to-amber-400 flex items-center justify-center text-white font-bold text-2xl shadow-lg ${isSpinning ? 'animate-spin' : ''}`}>
            {isSpinning ? '...' : '🍽️'}
          </div>
        </div>
        
        <button 
          onClick={handleRecommend}
          disabled={isSpinning}
          className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 disabled:bg-orange-300 disabled:cursor-wait"
        >
          {isSpinning ? '추천 중...' : '추천 받기!'}
        </button>

        <div className="mt-8 w-full max-w-md">
          {recommended && (
            <div className="fade-in">
               <RestaurantCard restaurant={recommended} visitedRecords={visitedRecords} addVisitedRecord={addVisitedRecord} />
            </div>
          )}
          {!recommended && !isSpinning && candidateRestaurants.length === 0 && (
             <p className="text-center text-slate-500 p-8 bg-white rounded-lg shadow-sm">
               추천할 수 있는 식당이 없습니다. 방문 기록을 수정해 보세요!
             </p>
          )}
        </div>
      </div>
    </div>
  );
};