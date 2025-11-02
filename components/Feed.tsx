
import React from 'react';
import { GkArticle } from '../types';
import Card from './Card';

interface FeedProps {
  articles: GkArticle[];
  onArticleSelect: (article: GkArticle) => void;
}

const Feed: React.FC<FeedProps> = ({ articles, onArticleSelect }) => {
  if (articles.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col">
      {articles.map((article) => (
        <Card key={article.id} article={article} onSelect={onArticleSelect} />
      ))}
    </div>
  );
};

export default Feed;