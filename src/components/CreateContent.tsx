import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus } from 'lucide-react';

const CreateContent: React.FC = () => {
  const { contentItems, setContentItems } = useAppContext();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    price: '',
    category: 'Finance',
    isPremium: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newContent = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      content: formData.content,
      price: formData.isPremium ? `$${formData.price}` : 'Free',
      category: formData.category,
      isPremium: formData.isPremium,
      author: 'CurrentUser', // In real app, get from auth context
      createdAt: new Date().toISOString().split('T')[0]
    };

    setContentItems([...contentItems, newContent]);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      content: '',
      price: '',
      category: 'Finance',
      isPremium: true
    });

    alert('Content created successfully!');
  };

  return (
    <div>
      <h3 className="mb-4">Create New Content</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Title</label>
          <input
            type="text"
            className="input"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="label">Description</label>
          <textarea
            className="input textarea"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label className="label">Content</label>
          <textarea
            className="input textarea"
            style={{ minHeight: '200px' }}
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            required
          />
        </div>

        <div className="grid grid-2 gap-4">
          <div className="form-group">
            <label className="label">Category</label>
            <select
              className="input"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Technology">Technology</option>
              <option value="Education">Education</option>
              <option value="Lifestyle">Lifestyle</option>
            </select>
          </div>

          <div className="form-group">
            <label className="label">
              <input
                type="checkbox"
                checked={formData.isPremium}
                onChange={(e) => setFormData({...formData, isPremium: e.target.checked})}
                style={{ marginRight: '0.5rem' }}
              />
              Premium Content
            </label>
            {formData.isPremium && (
              <input
                type="number"
                className="input"
                placeholder="Price in USD"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
            )}
          </div>
        </div>

        <button type="submit" className="button">
          <Plus size={18} />
          Create Content
        </button>
      </form>
    </div>
  );
};

export default CreateContent;