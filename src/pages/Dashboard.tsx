import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ContentStats from '../components/ContentStats';
import CreateContent from '../components/CreateContent';
import SocialPostCreator from '../components/SocialPostCreator';
import { 
  BarChart3, 
  Plus, 
  FileText, 
  MessageSquare, 
  User, 
  Calendar, 
  Heart, 
  Share2, 
  Edit, 
  Trash2,
  ArrowRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, contentItems, socialPosts } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'create-content' | 'create-post'>('overview');

  const userContent = contentItems.filter(item => item.author === user?.username || item.author === 'CurrentUser');
  const userPosts = socialPosts.filter(post => post.author === user?.username || post.author === 'CurrentUser');

  return (
    <div className="dashboard-page">
      <div className="dashboard-header card mb-6 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">Creator Dashboard</h1>
            <p className="text-text-tertiary">
              Manage your content, track performance, and engage with your audience
            </p>
          </div>
          <div className="user-profile flex items-center gap-3">
            <div className="user-avatar bg-primary-bg rounded-full w-10 h-10 flex items-center justify-center">
              <User size={20} className="text-primary" />
            </div>
            <div className="user-info">
              <p className="font-semibold">Creator Account</p>
              <p className="text-text-tertiary text-sm">Premium</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="dashboard-tabs mb-6">
        <div className="tab-navigation flex gap-2 border-b border-color-border">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 size={18} />
            <span>Overview</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'create-content' ? 'active' : ''}`}
            onClick={() => setActiveTab('create-content')}
          >
            <FileText size={18} />
            <span>Create Content</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'create-post' ? 'active' : ''}`}
            onClick={() => setActiveTab('create-post')}
          >
            <MessageSquare size={18} />
            <span>Create Post</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <ContentStats 
              contentCount={userContent.length}
              postCount={userPosts.length}
              totalEarnings="$342"
              totalViews={1250}
            />
            
            <div className="content-overview grid grid-2 gap-6">
              <div className="your-content card p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold">Your Content</h3>
                  <button className="button sm outline">
                    <Plus size={16} />
                    Add New
                  </button>
                </div>
                
                {userContent.length > 0 ? (
                  <div className="content-list">
                    {userContent.map(item => (
                      <div key={item.id} className="content-item border-b border-color-border py-4 last:border-0">
                        <div className="flex justify-between">
                          <div className="content-info flex-1">
                            <h4 className="text-lg font-medium mb-1">{item.title}</h4>
                            <p className="text-text-tertiary text-sm mb-2">{item.description}</p>
                            <div className="content-meta flex items-center gap-4 text-xs text-text-tertiary">
                              <div className="flex items-center gap-1">
                                <Calendar size={12} />
                                <span>{item.createdAt}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className={`badge ${item.isPremium ? 'primary' : 'success'}`}>
                                  {item.price}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="content-actions flex gap-2">
                            <button className="action-button">
                              <Edit size={16} className="text-text-tertiary" />
                            </button>
                            <button className="action-button">
                              <Trash2 size={16} className="text-danger" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {userContent.length > 3 && (
                      <div className="view-all text-center mt-4">
                        <button className="button sm outline">
                          View All Content
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="empty-state text-center py-8">
                    <FileText size={48} className="mx-auto mb-4 text-text-light" />
                    <p className="text-text-tertiary mb-4">No content created yet.</p>
                    <button className="button" onClick={() => setActiveTab('create-content')}>
                      <Plus size={16} />
                      Create Your First Content
                    </button>
                  </div>
                )}
              </div>
              
              <div className="your-posts card p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold">Your Posts</h3>
                  <button className="button sm outline">
                    <Plus size={16} />
                    New Post
                  </button>
                </div>
                
                {userPosts.length > 0 ? (
                  <div className="posts-list">
                    {userPosts.map(post => (
                      <div key={post.id} className="post-item border-b border-color-border py-4 last:border-0">
                        <p className="mb-3">{post.content}</p>
                        <div className="flex justify-between items-center">
                          <div className="post-stats flex gap-4 text-text-tertiary text-sm">
                            <div className="flex items-center gap-1">
                              <Heart size={14} />
                              <span>{post.likes}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Share2 size={14} />
                              <span>{post.shares}</span>
                            </div>
                          </div>
                          <div className="post-date text-xs text-text-tertiary">
                            {post.createdAt}
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {userPosts.length > 3 && (
                      <div className="view-all text-center mt-4">
                        <button className="button sm outline">
                          View All Posts
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="empty-state text-center py-8">
                    <MessageSquare size={48} className="mx-auto mb-4 text-text-light" />
                    <p className="text-text-tertiary mb-4">No posts created yet.</p>
                    <button className="button" onClick={() => setActiveTab('create-post')}>
                      <Plus size={16} />
                      Create Your First Post
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'create-content' && (
          <div className="card p-6">
            <CreateContent />
          </div>
        )}
        
        {activeTab === 'create-post' && (
          <div className="card p-6">
            <SocialPostCreator />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
