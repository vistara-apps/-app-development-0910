import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  isAdmin: boolean;
}

interface ContentItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  isPremium: boolean;
  author: string;
  createdAt: string;
  content?: string;
}

interface SocialPost {
  id: string;
  content: string;
  author: string;
  likes: number;
  shares: number;
  createdAt: string;
  isPaid: boolean;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  contentItems: ContentItem[];
  setContentItems: (items: ContentItem[]) => void;
  socialPosts: SocialPost[];
  setSocialPosts: (posts: SocialPost[]) => void;
  purchasedContent: string[];
  setPurchasedContent: (content: string[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'Premium Trading Strategy',
      description: 'Advanced cryptocurrency trading strategies for professional traders',
      price: '$25',
      category: 'Finance',
      isPremium: true,
      author: 'CryptoExpert',
      createdAt: '2024-01-15',
      content: 'This is premium content about advanced trading strategies...'
    },
    {
      id: '2',
      title: 'Social Media Growth Hacks',
      description: 'Proven techniques to grow your social media following organically',
      price: '$15',
      category: 'Marketing',
      isPremium: true,
      author: 'SocialGuru',
      createdAt: '2024-01-14',
      content: 'Learn the secrets of viral content creation...'
    },
    {
      id: '3',
      title: 'Free Investment Guide',
      description: 'Basic investment principles for beginners',
      price: 'Free',
      category: 'Finance',
      isPremium: false,
      author: 'FinanceBasics',
      createdAt: '2024-01-13',
      content: 'Start your investment journey with these basic principles...'
    }
  ]);
  
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([
    {
      id: '1',
      content: 'Just discovered an amazing trading strategy! Check out my premium content for details. 📈',
      author: 'CryptoExpert',
      likes: 42,
      shares: 18,
      createdAt: '2024-01-15',
      isPaid: true
    },
    {
      id: '2',
      content: 'Free tip: Always diversify your portfolio! What\'s your favorite investment strategy?',
      author: 'FinanceBasics',
      likes: 28,
      shares: 12,
      createdAt: '2024-01-14',
      isPaid: false
    }
  ]);

  const [purchasedContent, setPurchasedContent] = useState<string[]>([]);

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      contentItems,
      setContentItems,
      socialPosts,
      setSocialPosts,
      purchasedContent,
      setPurchasedContent
    }}>
      {children}
    </AppContext.Provider>
  );
};