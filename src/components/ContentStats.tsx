import React from 'react';
import { BarChart3, Eye, DollarSign, FileText, TrendingUp, Users } from 'lucide-react';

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
    <div className="stats-container mb-8">
      <div className="grid grid-4 gap-4">
        <div className="stat-card card">
          <div className="stat-icon bg-primary-bg text-primary">
            <FileText size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value text-2xl font-bold">{contentCount}</h3>
            <p className="stat-label text-text-tertiary text-sm">Content Items</p>
          </div>
          <div className="stat-trend text-success text-xs flex items-center">
            <TrendingUp size={14} />
            <span className="ml-1">+12% this month</span>
          </div>
        </div>
        
        <div className="stat-card card">
          <div className="stat-icon bg-success-light text-success">
            <BarChart3 size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value text-2xl font-bold">{postCount}</h3>
            <p className="stat-label text-text-tertiary text-sm">Social Posts</p>
          </div>
          <div className="stat-trend text-success text-xs flex items-center">
            <TrendingUp size={14} />
            <span className="ml-1">+5% this week</span>
          </div>
        </div>
        
        <div className="stat-card card">
          <div className="stat-icon bg-warning-light text-warning">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value text-2xl font-bold">{totalEarnings}</h3>
            <p className="stat-label text-text-tertiary text-sm">Total Earnings</p>
          </div>
          <div className="stat-trend text-success text-xs flex items-center">
            <TrendingUp size={14} />
            <span className="ml-1">+23% this month</span>
          </div>
        </div>
        
        <div className="stat-card card">
          <div className="stat-icon bg-info-light text-info">
            <Eye size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-value text-2xl font-bold">{totalViews.toLocaleString()}</h3>
            <p className="stat-label text-text-tertiary text-sm">Total Views</p>
          </div>
          <div className="stat-trend text-success text-xs flex items-center">
            <TrendingUp size={14} />
            <span className="ml-1">+18% this week</span>
          </div>
        </div>
      </div>
      
      <div className="performance-chart card mt-4 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Performance Overview</h3>
          <div className="chart-controls flex gap-2">
            <button className="button sm outline">Week</button>
            <button className="button sm">Month</button>
            <button className="button sm outline">Year</button>
          </div>
        </div>
        
        <div className="chart-placeholder bg-primary-bg rounded-md p-4 flex items-center justify-center" style={{ height: '200px' }}>
          <div className="text-center text-text-tertiary">
            <BarChart3 size={32} className="mx-auto mb-2 text-primary" />
            <p>Performance chart visualization would appear here</p>
          </div>
        </div>
        
        <div className="chart-metrics grid grid-4 gap-4 mt-4">
          <div className="metric">
            <p className="text-text-tertiary text-sm">Content Views</p>
            <p className="text-lg font-semibold">1,250</p>
          </div>
          <div className="metric">
            <p className="text-text-tertiary text-sm">Engagement Rate</p>
            <p className="text-lg font-semibold">24.8%</p>
          </div>
          <div className="metric">
            <p className="text-text-tertiary text-sm">Conversion Rate</p>
            <p className="text-lg font-semibold">3.2%</p>
          </div>
          <div className="metric">
            <p className="text-text-tertiary text-sm">Avg. Time</p>
            <p className="text-lg font-semibold">4m 12s</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentStats;
