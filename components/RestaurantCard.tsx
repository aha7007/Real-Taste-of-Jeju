
import React from 'react';
import { Restaurant, VisitedRecord } from '../types';
import { MapPinIcon } from './icons/MapPinIcon';
import { PhoneIcon } from './icons/PhoneIcon';

interface RestaurantCardProps {
  restaurant: Restaurant;
  visitedRecords: VisitedRecord[];
  addVisitedRecord: (restaurant: Restaurant) => void;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, visitedRecords, addVisitedRecord }) => {
  const isVisited = visitedRecords.some(r => r.restaurantId === restaurant.id);
  
  const handleMapClick = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 border border-orange-100 transform hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-bold text-slate-800">{restaurant.name}</h3>
      <div className="mt-2 space-y-2 text-sm text-slate-600">
        <a href="#" onClick={(e) => { e.preventDefault(); handleMapClick(); }} className="flex items-center hover:text-orange-600 transition-colors">
          <MapPinIcon className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{restaurant.address}</span>
        </a>
        <a href={`tel:${restaurant.phone}`} className="flex items-center hover:text-orange-600 transition-colors">
          <PhoneIcon className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{restaurant.phone}</span>
        </a>
      </div>
      <div className="mt-3 pt-3 border-t border-orange-100">
        <h4 className="font-semibold text-slate-700 text-sm">주요 메뉴</h4>
        <div className="flex flex-wrap gap-2 mt-2">
          {restaurant.mainDishes.map(dish => (
            <span key={dish} className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-1 rounded-full">
              {dish}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => addVisitedRecord(restaurant)}
          disabled={isVisited}
          className="px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:text-gray-500 bg-orange-500 text-white hover:bg-orange-600"
        >
          {isVisited ? '방문 완료' : '방문 기록 추가'}
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
