import React from 'react';

interface LoadingStateProps {
  type: 'card' | 'text' | 'image' | 'button' | 'avatar';
  count?: number;
  height?: string;
  width?: string;
  className?: string;
}

const LoadingState: React.FC<LoadingStateProps> = ({
  type,
  count = 1,
  height,
  width,
  className = ''
}) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className={`skeleton-card ${className}`}>
            <div className="skeleton" style={{ height: '150px', width: '100%', marginBottom: 'var(--space-4)' }}></div>
            <div className="skeleton" style={{ height: '24px', width: '70%', marginBottom: 'var(--space-2)' }}></div>
            <div className="skeleton" style={{ height: '16px', width: '90%', marginBottom: 'var(--space-2)' }}></div>
            <div className="skeleton" style={{ height: '16px', width: '60%', marginBottom: 'var(--space-4)' }}></div>
            <div className="skeleton" style={{ height: '36px', width: '100%' }}></div>
          </div>
        );
        
      case 'text':
        return (
          <div className={`skeleton-text ${className}`}>
            <div className="skeleton" style={{ height: height || '16px', width: width || '100%' }}></div>
          </div>
        );
        
      case 'image':
        return (
          <div 
            className={`skeleton-image skeleton ${className}`} 
            style={{ 
              height: height || '200px', 
              width: width || '100%',
              borderRadius: 'var(--border-radius-md)'
            }}
          ></div>
        );
        
      case 'button':
        return (
          <div 
            className={`skeleton-button skeleton ${className}`} 
            style={{ 
              height: height || '40px', 
              width: width || '120px',
              borderRadius: 'var(--border-radius-md)'
            }}
          ></div>
        );
        
      case 'avatar':
        return (
          <div 
            className={`skeleton-avatar skeleton ${className}`} 
            style={{ 
              height: height || '40px', 
              width: width || '40px',
              borderRadius: '50%'
            }}
          ></div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="loading-skeleton">
          {renderSkeleton()}
        </div>
      ))}
    </>
  );
};

export default LoadingState;

