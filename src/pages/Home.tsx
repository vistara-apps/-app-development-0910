import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SocialFeed from '../components/SocialFeed';
import FeaturedContent from '../components/FeaturedContent';
import { TrendingUp, Users, Shield, Zap } from 'lucide-react';

const Home: React.FC = () => {
  const { contentItems } = useAppContext();
  const featuredContent = contentItems.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="card text-center mb-6">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#4f46e5' }}>
          Monetize Your Social Content
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
          Connect with your audience, share premium content, and get paid instantly with crypto
        </p>
        <div className="flex gap-4" style={{ justifyContent: 'center' }}>
          <Link to="/content" className="button">
            Explore Content
          </Link>
          <Link to="/dashboard" className="button secondary">
            Start Creating
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-3 mb-6">
        <div className="card text-center">
          <TrendingUp size={48} style={{ color: '#4f46e5', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Instant Payments</h3>
          <p style={{ color: '#666' }}>
            Get paid instantly with SOL or USDC through blockchain transactions
          </p>
        </div>
        
        <div className="card text-center">
          <Users size={48} style={{ color: '#4f46e5', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Social Engagement</h3>
          <p style={{ color: '#666' }}>
            Build your community and engage with followers through premium content
          </p>
        </div>
        
        <div className="card text-center">
          <Shield size={48} style={{ color: '#4f46e5', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Secure Platform</h3>
          <p style={{ color: '#666' }}>
            Smart contracts ensure secure and transparent content delivery
          </p>
        </div>
      </section>

      {/* Featured Content */}
      <section className="mb-6">
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          Featured Content
        </h2>
        <FeaturedContent items={featuredContent} />
      </section>

      {/* Social Feed */}
      <section>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          Social Feed
        </h2>
        <SocialFeed />
      </section>
    </div>
  );
};

export default Home;