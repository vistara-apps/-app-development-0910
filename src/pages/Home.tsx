import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import SocialFeed from '../components/SocialFeed';
import FeaturedContent from '../components/FeaturedContent';
import { 
  TrendingUp, 
  Users, 
  Shield, 
  Zap, 
  ArrowRight, 
  DollarSign, 
  Globe, 
  Lock
} from 'lucide-react';

const Home: React.FC = () => {
  const { contentItems } = useAppContext();
  const featuredContent = contentItems.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section mb-8">
        <div className="hero-content card text-center p-8">
          <div className="hero-badge mb-4">
            <span className="badge primary">New Platform</span>
          </div>
          <h1 className="hero-title text-4xl font-bold text-primary mb-4">
            Monetize Your Social Content
          </h1>
          <p className="hero-subtitle text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Connect with your audience, share premium content, and get paid instantly with cryptocurrency
          </p>
          <div className="hero-actions flex gap-4 justify-center">
            <Link to="/content" className="button lg">
              Explore Content
              <ArrowRight size={20} />
            </Link>
            <Link to="/dashboard" className="button secondary lg">
              Start Creating
            </Link>
          </div>
          
          <div className="hero-stats flex justify-center gap-8 mt-8 text-text-tertiary">
            <div className="hero-stat text-center">
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm">Creators</div>
            </div>
            <div className="hero-stat text-center">
              <div className="text-2xl font-bold text-primary">10k+</div>
              <div className="text-sm">Content Items</div>
            </div>
            <div className="hero-stat text-center">
              <div className="text-2xl font-bold text-primary">$250k+</div>
              <div className="text-sm">Paid to Creators</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section mb-12">
        <div className="section-header text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Why Choose SocialPay</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Our platform offers everything you need to monetize your content and grow your audience
          </p>
        </div>
        
        <div className="grid grid-3">
          <div className="feature-card card text-center hover:border-primary">
            <div className="feature-icon-wrapper bg-primary-bg rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <DollarSign size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Instant Payments</h3>
            <p className="text-text-tertiary">
              Get paid instantly with SOL or USDC through secure blockchain transactions
            </p>
          </div>
          
          <div className="feature-card card text-center hover:border-primary">
            <div className="feature-icon-wrapper bg-primary-bg rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Social Engagement</h3>
            <p className="text-text-tertiary">
              Build your community and engage with followers through premium content
            </p>
          </div>
          
          <div className="feature-card card text-center hover:border-primary">
            <div className="feature-icon-wrapper bg-primary-bg rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
            <p className="text-text-tertiary">
              Smart contracts ensure secure and transparent content delivery
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section mb-12">
        <div className="section-header text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">How It Works</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Get started in just a few simple steps
          </p>
        </div>
        
        <div className="steps-container card p-8">
          <div className="steps-grid grid grid-3 gap-6">
            <div className="step flex flex-col items-center text-center">
              <div className="step-number bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Create Content</h3>
              <p className="text-text-tertiary">Create and upload your premium content to the platform</p>
            </div>
            
            <div className="step flex flex-col items-center text-center">
              <div className="step-number bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Set Your Price</h3>
              <p className="text-text-tertiary">Decide how much your content is worth and set your price</p>
            </div>
            
            <div className="step flex flex-col items-center text-center">
              <div className="step-number bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Get Paid</h3>
              <p className="text-text-tertiary">Receive payments directly to your wallet when users purchase</p>
            </div>
          </div>
          
          <div className="steps-cta text-center mt-8">
            <Link to="/dashboard" className="button">
              Start Creating Now
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="featured-content-section mb-12">
        <div className="section-header text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Featured Content</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover popular content from our top creators
          </p>
        </div>
        
        <FeaturedContent items={featuredContent} />
        
        <div className="text-center mt-6">
          <Link to="/content" className="button outline">
            View All Content
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Social Feed */}
      <section className="social-feed-section mb-8">
        <div className="section-header text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Social Feed</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Join the conversation and connect with creators
          </p>
        </div>
        
        <SocialFeed />
      </section>
      
      {/* CTA Section */}
      <section className="cta-section mb-8">
        <div className="card bg-primary-bg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to monetize your content?</h2>
          <p className="text-text-secondary mb-6 max-w-xl mx-auto">
            Join thousands of creators who are earning directly from their audience with SocialPay
          </p>
          <Link to="/dashboard" className="button lg">
            Get Started Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
