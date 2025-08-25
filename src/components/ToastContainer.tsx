import React, { useState, useEffect } from 'react';
import Toast, { ToastType } from './Toast';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastContainerProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

const ToastContainer: React.FC<ToastContainerProps> = ({ 
  position = 'top-right' 
}) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  
  // Add a new toast
  const addToast = (type: ToastType, message: string, duration?: number) => {
    const id = Date.now().toString();
    setToasts(prevToasts => [...prevToasts, { id, type, message, duration }]);
  };
  
  // Remove a toast by id
  const removeToast = (id: string) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };
  
  // Add toast methods to window for global access
  useEffect(() => {
    const toastMethods = {
      success: (message: string, duration?: number) => addToast('success', message, duration),
      error: (message: string, duration?: number) => addToast('error', message, duration),
      info: (message: string, duration?: number) => addToast('info', message, duration),
      warning: (message: string, duration?: number) => addToast('warning', message, duration)
    };
    
    // @ts-ignore
    window.toast = toastMethods;
    
    return () => {
      // @ts-ignore
      delete window.toast;
    };
  }, []);
  
  const getContainerClass = () => {
    return `toast-container toast-${position}`;
  };
  
  return (
    <div className={getContainerClass()}>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          type={toast.type}
          message={toast.message}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

export default ToastContainer;

