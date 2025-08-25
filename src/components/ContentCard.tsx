import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import PaymentModal from './PaymentModal';
import { Lock, Unlock, User, Calendar, Star, DollarSign, Eye, ShieldCheck } from 'lucide-react';

interface ContentItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  isPremium: boolean;
  author: string;
  createdAt: string;
  content?: string;
}

interface ContentCardProps {
  item: ContentItem;
}

const ContentCard: React.FC<ContentCardProps> = ({ item }) => {
  const { purchasedContent } = useAppContext();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const isPurchased = purchasedContent.includes(item.id);
  const canAccess = !item.isPremium || isPurchased;

  // Generate a placeholder image based on the content title
  const getPlaceholderImage = () => {
    const categoryColors: Record<string, string> = {
      'Finance': '#4f46e5',
      'Marketing': '#10b981',
      'Technology': '#3b82f6',
      'Education': '#f59e0b',
      'Lifestyle': '#ec4899'
    };
    
    const bgColor = categoryColors[item.category] || '#6b7280';
    
    return (
      <div 
        className="content-image-placeholder"
        style={{ 
          backgroundColor: bgColor,
          color: 'white',
          borderRadius: 'var(--border-radius-md)',
          height: '140px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-4)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="content-image-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, ${bgColor}88, ${bgColor}ee)`,
          zIndex: 1
        }}></div>
        
        {item.category === 'Finance' && <DollarSign size={48} style={{ zIndex: 2, opacity: 0.8 }} />}
        {item.category === 'Marketing' && <Star size={48} style={{ zIndex: 2, opacity: 0.8 }} />}
        {item.category === 'Technology' && <ShieldCheck size={48} style={{ zIndex: 2, opacity: 0.8 }} />}
        {(item.category !== 'Finance' && item.category !== 'Marketing' && item.category !== 'Technology') && 
          <div style={{ zIndex: 2, fontSize: '1.5rem', fontWeight: 'bold' }}>{item.category.charAt(0)}</div>
        }
      </div>
    );
  };

  const handleAccess = () => {
    if (canAccess) {
      setShowContent(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  return (
    <>
      <div className="card content-card">
        {/* Content Image Placeholder */}
        {getPlaceholderImage()}
        
        {/* Content Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <span className={`badge ${item.category === 'Finance' ? 'primary' : 
                              item.category === 'Marketing' ? 'success' : 
                              item.category === 'Technology' ? 'info' : 'warning'}`}>
              {item.category}
            </span>
            {item.isPremium && (
              <span className="badge warning">
                <Lock size={12} />
                <span className="ml-1">Premium</span>
              </span>
            )}
          </div>
          <span className="text-xl font-bold text-primary">
            {item.price}
          </span>
        </div>

        {/* Content Title & Description */}
        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
        <p className="text-text-tertiary mb-4">
          {item.description}
        </p>

        {/* Content Metadata */}
        <div className="flex items-center gap-4 mb-4 text-sm text-text-tertiary">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{item.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{item.createdAt}</span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          className={`button w-full ${canAccess ? '' : 'secondary'}`}
          onClick={handleAccess}
        >
          {canAccess ? (
            <>
              <Eye size={18} />
              View Content
            </>
          ) : (
            <>
              <Lock size={18} />
              Purchase to Unlock
            </>
          )}
        </button>
        
        {/* Status Indicator */}
        {isPurchased && (
          <div className="text-center mt-3">
            <span className="text-success text-sm flex items-center justify-center gap-1">
              <Unlock size={14} />
              Purchased
            </span>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          item={item}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={() => {
            setShowPaymentModal(false);
            setShowContent(true);
          }}
        />
      )}

      {/* Content Viewer Modal */}
      {showContent && (
        <div className="modal-overlay" onClick={() => setShowContent(false)}>
          <div className="modal content-modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <span className={`badge ${item.category === 'Finance' ? 'primary' : 
                            item.category === 'Marketing' ? 'success' : 
                            item.category === 'Technology' ? 'info' : 'warning'}`}>
                {item.category}
              </span>
            </div>
            
            <div className="content-author mb-6 text-sm text-text-tertiary flex items-center gap-2">
              <User size={14} />
              <span>{item.author}</span>
              <span className="mx-2">•</span>
              <Calendar size={14} />
              <span>{item.createdAt}</span>
            </div>
            
            <div className="content-body mb-6 text-text-secondary">
              {item.content || 'This is the full premium content that has been unlocked. It contains valuable information that can help you achieve your goals.'}
            </div>
            
            <button 
              className="button w-full"
              onClick={() => setShowContent(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ContentCard;
