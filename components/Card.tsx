
import React from 'react';
import { GkArticle } from '../types';
import { MoreVertIcon } from './icons/MoreVertIcon';
import { SourcePlaceholderIcon } from './icons/SourcePlaceholderIcon';

interface CardProps {
  article: GkArticle;
  onSelect: (article: GkArticle) => void;
}

const formatTimeAgo = (timestamp: number): string => {
  const now = Date.now();
  const seconds = Math.floor((now - timestamp) / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
};


const Card: React.FC<CardProps> = ({ article, onSelect }) => {
  return (
    <div
      className="py-4 border-b border-gray-700/50 cursor-pointer"
      onClick={() => onSelect(article)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(article)}
    >
        <div className="flex space-x-4">
            <div className="flex-grow">
                 <div className="flex items-center space-x-2 mb-2">
                    <SourcePlaceholderIcon />
                    <span className="text-xs font-medium text-gray-400">{article.source}</span>
                </div>
                <h3 className="font-bold text-lg text-gray-200 leading-tight">
                    {article.title}
                </h3>
                 <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-gray-500">{formatTimeAgo(article.timestamp)}</span>
                    <button className="text-gray-400 hover:text-white" onClick={(e) => { e.stopPropagation(); alert('More options coming soon!'); }}>
                        <MoreVertIcon />
                    </button>
                </div>
            </div>
             <div className="flex-shrink-0 w-24 h-24">
                <img className="w-full h-full object-cover rounded-lg" src={article.imageUrl} alt={article.title} />
            </div>
        </div>
    </div>
  );
};

export default Card;