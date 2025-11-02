
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface AddContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContent: (rawText: string) => void;
}

const AddContentModal: React.FC<AddContentModalProps> = ({ isOpen, onClose, onAddContent }) => {
  const [content, setContent] = useState('');

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);
  
  const handleSubmit = () => {
    if (content.trim()) {
        onAddContent(content);
        setContent('');
    }
  };

  if (!isOpen) {
    return null;
  }

  const formatInstructions = `Title: Your Title Here
Summary: A short, one-sentence summary.
Details: A longer description spanning multiple lines or paragraphs.

---

Title: Another Article Title
Summary: Its summary.
Details: More details about the second article.`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add Your Content</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </header>

        <div className="p-6 overflow-y-auto">
          <div className="mb-4 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
             <h3 className="font-semibold text-lg mb-2 text-blue-800 dark:text-blue-200">Content Format</h3>
             <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                Please follow this format for each entry. Use <code className="bg-blue-100 dark:bg-gray-600 rounded px-1 text-xs">---</code> (three hyphens) on a new line to separate multiple articles.
             </p>
             <pre className="text-xs p-3 bg-white dark:bg-gray-800 rounded overflow-x-auto text-gray-600 dark:text-gray-300">{formatInstructions}</pre>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-64 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Paste your content here..."
          ></textarea>
        </div>

        <footer className="p-4 flex justify-end items-center border-t border-gray-200 dark:border-gray-700 space-x-4">
            <button
                onClick={onClose}
                className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
                Cancel
            </button>
             <button
                onClick={handleSubmit}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
                Add Content
            </button>
        </footer>
      </div>
    </div>
  );
};

export default AddContentModal;
