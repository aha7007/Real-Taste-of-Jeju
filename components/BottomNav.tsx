import React from 'react';
import { Tab } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { MenuIcon } from './icons/MenuIcon';
import { RandomIcon } from './icons/RandomIcon';
import { HistoryIcon } from './icons/HistoryIcon';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-orange-600';
  const inactiveClasses = 'text-gray-500 hover:text-orange-500';

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="text-xs mt-1">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-around items-center z-[10000]">
      <NavItem
        label="홈"
        icon={<HomeIcon className="w-6 h-6" />}
        isActive={activeTab === Tab.Home}
        onClick={() => setActiveTab(Tab.Home)}
      />
      <NavItem
        label="메뉴별 추천"
        icon={<MenuIcon className="w-6 h-6" />}
        isActive={activeTab === Tab.Menu}
        onClick={() => setActiveTab(Tab.Menu)}
      />
      <NavItem
        label="랜덤 추천"
        icon={<RandomIcon className="w-6 h-6" />}
        isActive={activeTab === Tab.Random}
        onClick={() => setActiveTab(Tab.Random)}
      />
      <NavItem
        label="방문 기록"
        icon={<HistoryIcon className="w-6 h-6" />}
        isActive={activeTab === Tab.History}
        onClick={() => setActiveTab(Tab.History)}
      />
    </div>
  );
};
