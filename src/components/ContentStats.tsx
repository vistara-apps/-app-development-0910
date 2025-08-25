import React from 'react';
import { BarChart3, Eye, DollarSign, FileText } from 'lucide-react';

interface ContentStatsProps {
  contentCount: number;
  postCount: number;
  totalEarnings: string;
  totalViews: number;
}

const ContentStats: React.FC<ContentStatsProps> = ({ 
  contentCount, 
  postCount, 
  totalEarnings, 
  totalViews 
}) => {
  return (
    <div className="grid grid-2 gap-4 mb-6">
      <div className="card">
        <div className="flex items-center gap-3">
          <FileText size={32} style={{ color: '#4f46e5' }} />
          <div>
            <h3>{contentCount}</h3>
            <p style={{ color: '#666' }}>Content Items</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="flex items-center gap-3">
          <BarChart3 size={32} style={{ color: '#10b981' }} />
          <div>
            <h3>{postCount}</h3>
            <p style={{ color: '#666' }}>Social Posts</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="flex items-center gap-3">
          <DollarSign size={32} style={{ color: '#f59e0b' }} />
          <div>
            <h3>{totalEarnings}</h3>
            <p style={{ color: '#666' }}>Total Earnings</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="flex items-center gap-3">
          <Eye size={32} style={{ color: '#8b5cf6' }} />
          <div>
            <h3>{totalViews.toLocaleString()}</h3>
            <p style={{ color: '#666' }}>Total Views</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentStats;