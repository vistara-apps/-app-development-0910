import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { CreditCard, X, CheckCircle } from 'lucide-react';

interface ContentItem {
  id: string;
  title: string;
  price: string;
}

interface PaymentModalProps {
  item: ContentItem;
  onClose: () => void;
  onSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ item, onClose, onSuccess }) => {
  const { setPurchasedContent, purchasedContent } = useAppContext();
  const { createSession } = usePaymentContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      await createSession(item.price);
      
      // Simulate payment processing
      setTimeout(() => {
        setPurchasedContent([...purchasedContent, item.id]);
        setPaymentComplete(true);
        setIsProcessing(false);
        
        // Auto-close after showing success
        setTimeout(() => {
          onSuccess();
        }, 2000);
      }, 2000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
      setIsProcessing(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2>Purchase Content</h2>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        {paymentComplete ? (
          <div className="text-center">
            <CheckCircle size={64} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
            <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>Payment Successful!</h3>
            <p style={{ color: '#666' }}>You now have access to "{item.title}"</p>
          </div>
        ) : (
          <>
            <div className="card mb-4">
              <h3>{item.title}</h3>
              <div className="flex justify-between items-center mt-4">
                <span>Price:</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4f46e5' }}>
                  {item.price}
                </span>
              </div>
            </div>

            {error && (
              <div className="alert error mb-4">
                {error}
              </div>
            )}

            <div className="alert info mb-4">
              <p>Connect your wallet to proceed with the payment. Supported currencies: SOL, USDC</p>
            </div>

            <div className="flex gap-4">
              <button 
                className="button secondary flex-1"
                onClick={onClose}
                disabled={isProcessing}
              >
                Cancel
              </button>
              <button 
                className="button flex-1"
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                    Processing...
                  </div>
                ) : (
                  <>
                    <CreditCard size={18} />
                    Pay {item.price}
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;