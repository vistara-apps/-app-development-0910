import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ContentStats from '../components/ContentStats';
import CreateContent from '../components/CreateContent';
import SocialPostCreator from '../components/SocialPostCreator';
import { BarChart3, Plus, FileText, MessageSquare } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, contentItems, socialPosts } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'create-content' | 'create-post'>('overview');

  const userContent = contentItems.filter(item => item.author === user?.username);
  const userPosts = socialPosts.filter(post => post.author === user?.username);

  return (
    <div>
      <div className="card mb-6">
        <h1 style={{ marginBottom: '0.5rem' }}>Creator Dashboard</h1>
        <p style={{ color: '#666' }}>
          Manage your content, track performance, and engage with your audience
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="card mb-6">
        <div className="flex gap-4" style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem' }}>
          <button
            className={`button ${activeTab === 'overview' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 size={18} />
            Overview
          </button>
          <button
            className={`button ${activeTab === 'create-content' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('create-content')}
          >
            <FileText size={18} />
            Create Content
          </button>
          <button
            className={`button ${activeTab === 'create-post' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('create-post')}
          >
            <MessageSquare size={18} />
            Create Post
          </button>
        </div>

        {/* Tab Content */}
        <div style={{ paddingTop: '2rem' }}>
          {activeTab === 'overview' && (
            <div>
              <ContentStats 
                contentCount={userContent.length}
                postCount={userPosts.length}
                totalEarnings="$342"
                totalViews={1250}
              />
              
              <div className="grid grid-2 mt-4">
                <div>
                  <h3 className="mb-4">Your Content</h3>
                  {userContent.length > 0 ? (
                    <div className="grid gap-4">
                      {userContent.map(item => (
                        <div key={item.id} className="card">
                          <h4>{item.title}</h4>
                          <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.description}</p>
                          <div className="flex justify-between items-center mt-4">
                            <span className="badge success">{item.price}</span>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>
                              {item.createdAt}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: '#666' }}>No content created yet. Start by creating your first piece!</p>
                  )}
                </div>
                
                <div>
                  <h3 className="mb-4">Your Posts</h3>
                  {userPosts.length > 0 ? (
                    <div className="grid gap-4">
                      {userPosts.map(post => (
                        <div key={post.id} className="card">
                          <p>{post.content}</p>
                          <div className="flex justify-between items-center mt-4">
                            <div className="flex gap-4">
                              <span style={{ fontSize: '0.9rem' }}>❤️ {post.likes}</span>
                              <span style={{ fontSize: '0.9rem' }}>🔄 {post.shares}</span>
                            </div>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>
                              {post.createdAt}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: '#666' }}>No posts yet. Share your thoughts with your audience!</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'create-content' && <CreateContent />}
          {activeTab === 'create-post' && <SocialPostCreator />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;