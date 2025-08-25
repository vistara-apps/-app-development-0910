import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import PaymentModal from './PaymentModal';
import { Lock, Unlock, User, Calendar } from 'lucide-react';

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

  const handleAccess = () => {
    if (canAccess) {
      setShowContent(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  return (
    <>
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className="badge success">{item.category}</span>
            {item.isPremium && (
              <Lock size={16} style={{ color: '#f59e0b' }} />
            )}
          </div>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#4f46e5' }}>
            {item.price}
          </span>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
        <p style={{ color: '#666', marginBottom: '1rem', lineHeight: '1.5' }}>
          {item.description}
        </p>

        <div className="flex items-center gap-4 mb-4" style={{ fontSize: '0.9rem', color: '#666' }}>
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{item.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{item.createdAt}</span>
          </div>
        </div>

        <button 
          className={`button w-full ${canAccess ? '' : 'secondary'}`}
          onClick={handleAccess}
        >
          {canAccess ? (
            <>
              <Unlock size={18} />
              Access Content
            </>
          ) : (
            <>
              <Lock size={18} />
              Purchase to Unlock
            </>
          )}
        </button>
      </div>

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

      {showContent && (
        <div className="modal-overlay" onClick={() => setShowContent(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '1rem' }}>{item.title}</h2>
            <div style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
              {item.content || 'This is the full premium content that has been unlocked.'}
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