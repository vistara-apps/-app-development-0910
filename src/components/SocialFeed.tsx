import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, Share2, MessageCircle } from 'lucide-react';

const SocialFeed: React.FC = () => {
  const { socialPosts } = useAppContext();

  return (
    <div className="grid gap-4">
      {socialPosts.map(post => (
        <div key={post.id} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>{post.author}</h4>
              <span style={{ fontSize: '0.8rem', color: '#666' }}>{post.createdAt}</span>
            </div>
            {post.isPaid && (
              <span className="badge success">Paid Content</span>
            )}
          </div>
          
          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>{post.content}</p>
          
          <div className="flex gap-6 items-center">
            <button className="flex items-center gap-2" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
              <Heart size={18} />
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center gap-2" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
              <Share2 size={18} />
              <span>{post.shares}</span>
            </button>
            <button className="flex items-center gap-2" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
              <MessageCircle size={18} />
              <span>Comment</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SocialFeed;