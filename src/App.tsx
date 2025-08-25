import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import ContentLibrary from './pages/ContentLibrary';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/ToastContainer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial app loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="app-loading-content">
          <div className="spinner" style={{ width: '50px', height: '50px' }}></div>
          <p className="mt-4 text-primary font-semibold">Loading SocialPay...</p>
        </div>
      </div>
    );
  }

  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main">
            <div className="container">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/content" element={<ContentLibrary />} />
                <Route path="/admin" element={<AdminPanel />} />
              </Routes>
            </div>
          </main>
          
          {/* Toast Notifications */}
          <ToastContainer position="top-right" />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
