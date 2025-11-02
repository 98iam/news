import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { AddIcon } from './icons/AddIcon';
import { NewsstandIcon } from './icons/NewsstandIcon';

interface BottomNavProps {
  onAddContent: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onAddContent }) => {
  const navItems = [
    { name: 'Home', icon: HomeIcon, active: true, action: () => {} },
    { name: 'Add', icon: AddIcon, active: false, action: onAddContent },
    { name: 'Newsstand', icon: NewsstandIcon, active: false, action: () => alert('Newsstand coming soon!') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700/50 z-30">
      <div className="container mx-auto px-4 h-16 flex justify-around items-center">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={item.action}
            className={`flex flex-col items-center justify-center space-y-1 w-20 transition-colors ${
              item.active ? 'text-blue-400' : 'text-gray-400 hover:text-white'
            }`}
          >
            <item.icon active={item.active} />
            <span className="text-xs font-medium">{item.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;