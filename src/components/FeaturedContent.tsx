import React from 'react';
import ContentCard from './ContentCard';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  isPremium: boolean;
  author: string;
  createdAt: string;
}

interface FeaturedContentProps {
  items: ContentItem[];
}

const FeaturedContent: React.FC<FeaturedContentProps> = ({ items }) => {
  return (
    <div className="grid grid-3">
      {items.map(item => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default FeaturedContent;