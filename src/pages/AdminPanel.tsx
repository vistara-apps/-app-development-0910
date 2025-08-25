import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { BarChart3, Users, FileText, MessageSquare, Trash2, Eye } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const { contentItems, socialPosts, setContentItems, setSocialPosts } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'posts' | 'users'>('overview');

  const handleDeleteContent = (id: string) => {
    setContentItems(contentItems.filter(item => item.id !== id));
  };

  const handleDeletePost = (id: string) => {
    setSocialPosts(socialPosts.filter(post => post.id !== id));
  };

  const totalRevenue = contentItems
    .filter(item => item.isPremium)
    .reduce((sum, item) => sum + parseInt(item.price.replace('$', '')), 0);

  return (
    <div>
      <div className="card mb-6">
        <h1 style={{ marginBottom: '0.5rem' }}>Admin Panel</h1>
        <p style={{ color: '#666' }}>
          Manage platform content, users, and monitor system performance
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
            className={`button ${activeTab === 'content' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('content')}
          >
            <FileText size={18} />
            Content Management
          </button>
          <button
            className={`button ${activeTab === 'posts' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('posts')}
          >
            <MessageSquare size={18} />
            Post Management
          </button>
          <button
            className={`button ${activeTab === 'users' ? '' : 'secondary'}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={18} />
            User Management
          </button>
        </div>

        {/* Tab Content */}
        <div style={{ paddingTop: '2rem' }}>
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-2 mb-6">
                <div className="card">
                  <h3>Platform Statistics</h3>
                  <div className="grid gap-4 mt-4">
                    <div className="flex justify-between">
                      <span>Total Content Items:</span>
                      <span className="badge success">{contentItems.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Posts:</span>
                      <span className="badge success">{socialPosts.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Premium Content:</span>
                      <span className="badge warning">
                        {contentItems.filter(item => item.isPremium).length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Revenue:</span>
                      <span className="badge success">${totalRevenue}</span>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <h3>Recent Activity</h3>
                  <div className="grid gap-2 mt-4">
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      • New content: "Premium Trading Strategy"
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      • Post shared by CryptoExpert
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      • Payment processed: $25
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      • New user registration
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div>
              <h3 className="mb-4">Content Management</h3>
              <div className="grid gap-4">
                {contentItems.map(item => (
                  <div key={item.id} className="card">
                    <div className="flex justify-between items-start">
                      <div style={{ flex: 1 }}>
                        <h4>{item.title}</h4>
                        <p style={{ color: '#666', margin: '0.5rem 0' }}>{item.description}</p>
                        <div className="flex gap-2 items-center">
                          <span className="badge success">{item.price}</span>
                          <span className="badge warning">{item.category}</span>
                          <span style={{ fontSize: '0.8rem', color: '#666' }}>
                            by {item.author}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="button secondary">
                          <Eye size={16} />
                        </button>
                        <button 
                          className="button danger"
                          onClick={() => handleDeleteContent(item.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'posts' && (
            <div>
              <h3 className="mb-4">Post Management</h3>
              <div className="grid gap-4">
                {socialPosts.map(post => (
                  <div key={post.id} className="card">
                    <div className="flex justify-between items-start">
                      <div style={{ flex: 1 }}>
                        <p>{post.content}</p>
                        <div className="flex gap-4 items-center mt-2">
                          <span style={{ fontSize: '0.9rem', color: '#666' }}>
                            by {post.author}
                          </span>
                          <span style={{ fontSize: '0.9rem' }}>❤️ {post.likes}</span>
                          <span style={{ fontSize: '0.9rem' }}>🔄 {post.shares}</span>
                          {post.isPaid && <span className="badge success">Paid</span>}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="button secondary">
                          <Eye size={16} />
                        </button>
                        <button 
                          className="button danger"
                          onClick={() => handleDeletePost(post.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h3 className="mb-4">User Management</h3>
              <div className="alert info">
                <p>User management features coming soon. This will include user verification, content creator approvals, and user activity monitoring.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;