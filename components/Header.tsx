
import React from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { RefreshIcon } from './icons/RefreshIcon';

interface HeaderProps {
    onRefresh: () => void;
    isLoading: boolean;
    onClearAll?: () => void;
    hasArticles?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onRefresh, isLoading, onClearAll, hasArticles }) => {
    const tabs = ['For you', 'Headlines', 'Local', 'India'];
    const activeTab = 'For you';

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/80 backdrop-blur-md z-30 border-b border-gray-700/50">
      <div className="container mx-auto px-4">
        <div className="h-16 flex justify-between items-center">
            <div className="flex items-center space-x-4">
                 <button className="text-gray-400 hover:text-white">
                    <SearchIcon />
                 </button>
                 <button 
                    onClick={onRefresh}
                    disabled={isLoading}
                    className="text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed flex items-center justify-center w-6 h-6"
                    aria-label="Refresh content"
                 >
                    {isLoading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-gray-400"></div>
                    ) : (
                        <RefreshIcon />
                    )}
                 </button>
            </div>
            <h1 className="text-xl font-semibold text-gray-200">GK News</h1>
            <div className="flex items-center space-x-4">
                {hasArticles && onClearAll && (
                    <button 
                        onClick={onClearAll}
                        className="text-xs px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
                        aria-label="Clear all saved articles"
                    >
                        Clear All
                    </button>
                )}
                 <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    M
                </button>
            </div>
        </div>
         <div className="flex space-x-6">
              {tabs.map(tab => (
                <button 
                    key={tab}
                    className={`py-2 text-sm font-semibold transition-colors ${
                        activeTab === tab 
                        ? 'text-blue-400 border-b-2 border-blue-400' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                >
                    {tab}
                </button>
              ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
