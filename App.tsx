
import React, { useState, useEffect, useCallback } from 'react';
import { GkArticle } from './types';
import { fetchGkContent } from './services/geminiService';
import Feed from './components/Feed';
import DetailModal from './components/DetailModal';
import LoadingSpinner from './components/LoadingSpinner';
import AddContentModal from './components/AddContentModal';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [articles, setArticles] = useState<GkArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<GkArticle | null>(null);
  const [isAddContentModalOpen, setAddContentModalOpen] = useState(false);

  // Load articles from localStorage on component mount
  useEffect(() => {
    console.log('🔍 Checking for saved articles...');
    const savedArticles = localStorage.getItem('gk-feed-articles');
    console.log('📦 Found in localStorage:', savedArticles);
    
    if (savedArticles) {
      try {
        const parsedArticles = JSON.parse(savedArticles);
        console.log('✅ Successfully parsed:', parsedArticles);
        setArticles(parsedArticles);
      } catch (error) {
        console.error('❌ Error parsing saved articles:', error);
        // DON'T remove on error - preserve the data for debugging
      }
    } else {
      console.log('📭 No saved articles found');
    }
  }, []);

  // Save articles to localStorage whenever articles change
  useEffect(() => {
    if (articles.length > 0) {
      console.log('💾 Saving articles to localStorage:', articles);
      localStorage.setItem('gk-feed-articles', JSON.stringify(articles));
    }
  }, [articles]);

  const loadContent = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const content = await fetchGkContent();
      const articlesWithExtras = content.map((article, index) => ({
        ...article,
        id: `gemini-${Date.now()}-${index}`,
        imageUrl: `https://picsum.photos/seed/${Date.now() + index}/200/200`,
        source: 'Gemini AI',
        timestamp: Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 5), // Random time in last 5 hours
      }));
      setArticles(prevArticles => [...articlesWithExtras, ...prevArticles]);
    } catch (err) {
      setError('Failed to fetch content. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const parseUserContent = (rawText: string): Omit<GkArticle, 'id' | 'imageUrl' | 'source' | 'timestamp'>[] => {
    const articlesRaw = rawText.trim().split(/\n---\n/);
    const newArticles: Omit<GkArticle, 'id' | 'imageUrl' | 'source' | 'timestamp'>[] = [];

    for (const articleText of articlesRaw) {
        if (!articleText.trim()) continue;

        const titleMatch = articleText.match(/^Title:\s*(.*)/im);
        const summaryMatch = articleText.match(/^Summary:\s*(.*)/im);
        const detailsMatch = articleText.match(/^Details:\s*((.|\n)*)/im);

        if (titleMatch && summaryMatch && detailsMatch) {
            const title = titleMatch[1].trim();
            const details = detailsMatch[1].trim();
            newArticles.push({
                title,
                summary: summaryMatch[1].trim(),
                details,
                imagePrompt: `A visually appealing image related to: ${title}`,
            });
        }
    }
    return newArticles;
  };

  const handleAddContent = (rawText: string) => {
    const newArticles = parseUserContent(rawText);
    const articlesWithExtras = newArticles.map((article, index) => ({
      ...article,
      id: `user-${Date.now()}-${index}`,
      imageUrl: `https://picsum.photos/seed/user${Date.now() + index}/200/200`,
      source: 'User Contribution',
      timestamp: Date.now(),
    }));
    setArticles(prevArticles => [...articlesWithExtras, ...prevArticles]);
    setAddContentModalOpen(false);
  };

  // Clear all saved articles
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all saved articles? This action cannot be undone.')) {
      setArticles([]);
      localStorage.removeItem('gk-feed-articles');
    }
  };


  const handleSelectArticle = (article: GkArticle) => {
    setSelectedArticle(article);
  };

  const handleCloseModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header 
        onRefresh={loadContent} 
        isLoading={isLoading}
        onClearAll={handleClearAll}
        hasArticles={articles.length > 0}
      />
      <main className="container mx-auto px-4 pt-32 pb-24">
        <h2 className="text-xl font-bold text-blue-400 mb-4">{`Top stories >`}</h2>
        {isLoading && articles.length === 0 && <LoadingSpinner />}
        {error && !isLoading && (
          <div className="text-center py-10">
            <p className="text-red-500 text-lg">{error}</p>
          </div>
        )}
        {!isLoading && articles.length === 0 && !error && (
            <div className="text-center py-10">
                <p className="text-gray-500 text-lg">No content found. Try refreshing or adding your own!</p>
                {localStorage.getItem('gk-feed-articles') && (
                  <button 
                    onClick={() => {
                      const savedArticles = localStorage.getItem('gk-feed-articles');
                      if (savedArticles) {
                        try {
                          const parsedArticles = JSON.parse(savedArticles);
                          console.log('🔄 Manually restoring articles:', parsedArticles);
                          setArticles(parsedArticles);
                        } catch (error) {
                          console.error('❌ Error parsing saved articles during manual restore:', error);
                          // DON'T remove on error - preserve for debugging
                        }
                      }
                    }}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Restore Saved Content
                  </button>
                )}
            </div>
        )}
        <Feed articles={articles} onArticleSelect={handleSelectArticle} />
      </main>
      <BottomNav onAddContent={() => setAddContentModalOpen(true)} />
      <DetailModal article={selectedArticle} onClose={handleCloseModal} />
      <AddContentModal 
        isOpen={isAddContentModalOpen}
        onClose={() => setAddContentModalOpen(false)}
        onAddContent={handleAddContent}
      />
    </div>
  );
};

export default App;
