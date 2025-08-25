import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Send } from 'lucide-react';

const SocialPostCreator: React.FC = () => {
  const { socialPosts, setSocialPosts } = useAppContext();
  const [postContent, setPostContent] = useState('');
  const [isPaid, setIsPaid] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!postContent.trim()) return;

    const newPost = {
      id: Date.now().toString(),
      content: postContent,
      author: 'CurrentUser', // In real app, get from auth context
      likes: 0,
      shares: 0,
      createdAt: new Date().toISOString().split('T')[0],
      isPaid
    };

    setSocialPosts([newPost, ...socialPosts]);
    setPostContent('');
    setIsPaid(false);

    alert('Post created successfully!');
  };

  return (
    <div>
      <h3 className="mb-4">Create Social Post</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">What's on your mind?</label>
          <textarea
            className="input textarea"
            style={{ minHeight: '120px' }}
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="Share your thoughts, insights, or promote your content..."
            required
          />
        </div>

        <div className="form-group">
          <label className="label">
            <input
              type="checkbox"
              checked={isPaid}
              onChange={(e) => setIsPaid(e.target.checked)}
              style={{ marginRight: '0.5rem' }}
            />
            Mark as paid content promotion
          </label>
        </div>

        <button type="submit" className="button">
          <Send size={18} />
          Post
        </button>
      </form>
    </div>
  );
};

export default SocialPostCreator;