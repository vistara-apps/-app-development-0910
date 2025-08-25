import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  CreditCard, 
  X, 
  CheckCircle, 
  Wallet, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle,
  DollarSign
} from 'lucide-react';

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
  const [currentStep, setCurrentStep] = useState<'wallet' | 'payment' | 'confirmation'>('wallet');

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
        setCurrentStep('confirmation');
        
        // Auto-close after showing success
        setTimeout(() => {
          onSuccess();
        }, 3000);
      }, 2000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
      setIsProcessing(false);
    }
  };

  const renderStepIndicator = () => {
    return (
      <div className="payment-steps mb-6">
        <div className="payment-steps-container">
          <div className={`payment-step ${currentStep === 'wallet' || currentStep === 'payment' || currentStep === 'confirmation' ? 'active' : ''}`}>
            <div className="payment-step-icon">
              <Wallet size={16} />
            </div>
            <div className="payment-step-label">Connect Wallet</div>
          </div>
          
          <div className="payment-step-connector"></div>
          
          <div className={`payment-step ${currentStep === 'payment' || currentStep === 'confirmation' ? 'active' : ''}`}>
            <div className="payment-step-icon">
              <CreditCard size={16} />
            </div>
            <div className="payment-step-label">Payment</div>
          </div>
          
          <div className="payment-step-connector"></div>
          
          <div className={`payment-step ${currentStep === 'confirmation' ? 'active' : ''}`}>
            <div className="payment-step-icon">
              <CheckCircle size={16} />
            </div>
            <div className="payment-step-label">Confirmation</div>
          </div>
        </div>
      </div>
    );
  };

  const renderWalletStep = () => {
    return (
      <>
        <div className="payment-content mb-6">
          <div className="card payment-item-card mb-4">
            <div className="flex items-center gap-4">
              <div className="payment-item-icon bg-primary-bg rounded-full p-3">
                <DollarSign size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-text-tertiary text-sm">Premium Content</p>
              </div>
              <div className="text-xl font-bold text-primary">
                {item.price}
              </div>
            </div>
          </div>

          <div className="alert info mb-4 flex items-start">
            <div className="mr-3 mt-1">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="font-medium mb-1">Connect your wallet to proceed</p>
              <p className="text-sm">Supported currencies: SOL, USDC</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            className="button secondary flex-1"
            onClick={onClose}
          >
            Cancel
          </button>
          <button 
            className="button flex-1"
            onClick={() => setCurrentStep('payment')}
          >
            Connect Wallet
            <ArrowRight size={16} />
          </button>
        </div>
      </>
    );
  };

  const renderPaymentStep = () => {
    return (
      <>
        <div className="payment-content mb-6">
          <div className="card payment-item-card mb-4">
            <div className="flex items-center gap-4">
              <div className="payment-item-icon bg-primary-bg rounded-full p-3">
                <DollarSign size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-text-tertiary text-sm">Premium Content</p>
              </div>
              <div className="text-xl font-bold text-primary">
                {item.price}
              </div>
            </div>
          </div>

          {error && (
            <div className="alert error mb-4 flex items-start">
              <AlertCircle size={20} className="mr-3 mt-1" />
              <p>{error}</p>
            </div>
          )}

          <div className="payment-methods mb-4">
            <div className="payment-method-header mb-2 text-sm font-semibold text-text-secondary">
              Payment Method
            </div>
            <div className="payment-method-option border rounded-md p-3 flex items-center gap-3 mb-2 bg-primary-bg">
              <input type="radio" checked readOnly />
              <div className="payment-method-icon">
                <CreditCard size={20} className="text-primary" />
              </div>
              <div className="payment-method-label">Crypto Wallet</div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            className="button secondary flex-1"
            onClick={() => setCurrentStep('wallet')}
            disabled={isProcessing}
          >
            Back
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
                Pay {item.price}
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </>
    );
  };

  const renderConfirmationStep = () => {
    return (
      <div className="payment-confirmation text-center py-4">
        <div className="success-icon-container mb-6">
          <CheckCircle size={64} className="text-success mx-auto" />
        </div>
        <h3 className="text-2xl font-bold text-success mb-2">Payment Successful!</h3>
        <p className="text-text-secondary mb-6">
          You now have access to "{item.title}"
        </p>
        <button 
          className="button w-full"
          onClick={onSuccess}
        >
          View Content
          <ArrowRight size={16} />
        </button>
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal payment-modal" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">
            {currentStep === 'confirmation' ? 'Payment Complete' : 'Purchase Content'}
          </h2>
          <button 
            onClick={onClose}
            className="bg-transparent border-none cursor-pointer hover:bg-gray-100 p-2 rounded-full"
            aria-label="Close"
          >
            <X size={24} className="text-text-tertiary" />
          </button>
        </div>

        {currentStep !== 'confirmation' && renderStepIndicator()}

        {currentStep === 'wallet' && renderWalletStep()}
        {currentStep === 'payment' && renderPaymentStep()}
        {currentStep === 'confirmation' && renderConfirmationStep()}
      </div>
    </div>
  );
};

export default PaymentModal;
