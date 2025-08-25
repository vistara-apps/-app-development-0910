import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ContentCard from '../components/ContentCard';
import { Search, Filter } from 'lucide-react';

const ContentLibrary: React.FC = () => {
  const { contentItems } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(contentItems.map(item => item.category))];

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="card mb-6">
        <h1 style={{ marginBottom: '0.5rem' }}>Content Library</h1>
        <p style={{ color: '#666' }}>
          Discover premium content from creators around the world
        </p>
      </div>

      {/* Search and Filter */}
      <div className="card mb-6">
        <div className="grid grid-2 gap-4">
          <div className="form-group">
            <label className="label">
              <Search size={18} />
              Search Content
            </label>
            <input
              type="text"
              className="input"
              placeholder="Search by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="label">
              <Filter size={18} />
              Category
            </label>
            <select
              className="input"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-3">
        {filteredContent.map(item => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>

      {filteredContent.length === 0 && (
        <div className="text-center" style={{ padding: '3rem' }}>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            No content found matching your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default ContentLibrary;