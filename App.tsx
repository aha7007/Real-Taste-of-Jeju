import React, { useState, useEffect, useCallback } from 'react';
import { Tab, Restaurant, VisitedRecord } from './types';
import { useRestaurants } from './hooks/useRestaurants';
import { Home } from './components/Home';
import { MenuRecommendation } from './components/MenuRecommendation';
import { RandomRecommendation } from './components/RandomRecommendation';
import { VisitedRecords } from './components/VisitedRecords';
import { BottomNav } from './components/BottomNav';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  const { restaurants, allMenus } = useRestaurants();
  const [visitedRecords, setVisitedRecords] = useState<VisitedRecord[]>([]);

  useEffect(() => {
    try {
      const storedRecords = localStorage.getItem('visitedRecords');
      if (storedRecords) {
        setVisitedRecords(JSON.parse(storedRecords));
      }
    } catch (error) {
      console.error("Failed to parse visited records from localStorage", error);
    }
  }, []);

  const saveRecords = (records: VisitedRecord[]) => {
    try {
      localStorage.setItem('visitedRecords', JSON.stringify(records));
      setVisitedRecords(records);
    } catch (error) {
      console.error("Failed to save records to localStorage", error);
    }
  };

  const addVisitedRecord = useCallback((restaurant: Restaurant) => {
    const newRecord: VisitedRecord = {
      restaurantId: restaurant.id,
      name: restaurant.name,
      mainDishes: restaurant.mainDishes,
      visitDate: new Date().toISOString(),
      notes: '',
      rating: 0
    };
    const updatedRecords = [...visitedRecords.filter(r => r.restaurantId !== restaurant.id), newRecord];
    saveRecords(updatedRecords);
  }, [visitedRecords]);
  
  const updateRecordNotes = useCallback((restaurantId: string, notes: string) => {
      const updatedRecords = visitedRecords.map(r => 
        r.restaurantId === restaurantId ? { ...r, notes } : r
      );
      saveRecords(updatedRecords);
  }, [visitedRecords]);

  const updateRecordRating = useCallback((restaurantId: string, rating: number) => {
    const updatedRecords = visitedRecords.map(r => 
      r.restaurantId === restaurantId ? { ...r, rating } : r
    );
    saveRecords(updatedRecords);
  }, [visitedRecords]);

  const removeRecord = useCallback((restaurantId: string) => {
      const updatedRecords = visitedRecords.filter(r => r.restaurantId !== restaurantId);
      saveRecords(updatedRecords);
  }, [visitedRecords]);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Home:
        return <Home />;
      case Tab.Menu:
        return <MenuRecommendation restaurants={restaurants} allMenus={allMenus} visitedRecords={visitedRecords} addVisitedRecord={addVisitedRecord} />;
      case Tab.Random:
        return <RandomRecommendation restaurants={restaurants} visitedRecords={visitedRecords} addVisitedRecord={addVisitedRecord} />;
      case Tab.History:
        return <VisitedRecords records={visitedRecords} updateRecordNotes={updateRecordNotes} removeRecord={removeRecord} updateRecordRating={updateRecordRating}/>;
      default:
        return <Home />;
    }
  };

  return (
    <div className="h-screen w-screen bg-[#FFEFD5] font-sans text-slate-800">
      <main className="h-full w-full pb-16 overflow-y-auto">
        <div className={`fade-in ${activeTab !== Tab.Home ? 'max-w-3xl mx-auto' : ''}`}>
            {renderContent()}
        </div>
      </main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;