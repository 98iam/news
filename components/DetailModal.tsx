import React, { useEffect } from 'react';
import { GkArticle } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface DetailModalProps {
  article: GkArticle | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (article) {
        window.addEventListener('keydown', handleEsc);
    }
    return () => {
        window.removeEventListener('keydown', handleEsc);
    };
  }, [article, onClose]);

  if (!article) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-gray-900 z-40 animate-fade-in overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto">
         <header className="p-4 sm:p-6 lg:p-8 sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10">
             <button
                onClick={onClose}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                aria-label="Go back to feed"
            >
                <ArrowLeftIcon />
                <span>Back</span>
            </button>
         </header>
        <main className="p-4 sm:p-6 lg:p-8 pt-0">
             <img
                className="w-full h-64 md:h-96 object-cover rounded-lg mb-8"
                src={article.imageUrl}
                alt={article.title}
             />

              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                {article.title}
              </h1>
              <div className="prose prose-lg prose-invert max-w-none text-gray-300 pb-12">
                {article.details.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph.trim()}</p>
                ))}
              </div>
        </main>
      </div>
    </div>
  );
};

export default DetailModal;