import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaChartLine, FaTrophy, FaRobot, FaArrowRight } from 'react-icons/fa';
import './Home.css';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home">
      <div className="container">
        <div className="hero">
          <h1>Welcome to Carbon Tracker</h1>
          <p className="hero-subtitle">
            Track your carbon footprint and make a positive impact on the environment
          </p>
          {!isAuthenticated && (
            <Link to="/login" className="btn btn-primary btn-hero">
              Get Started
              <FaArrowRight className="btn-icon" />
            </Link>
          )}
          {isAuthenticated && (
            <Link to="/tracker" className="btn btn-primary btn-hero">
              Start Tracking
              <FaArrowRight className="btn-icon" />
            </Link>
          )}
        </div>
        
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaChartLine className="feature-icon" />
            </div>
            <h3>Track Your Impact</h3>
            <p>Use AI-powered analysis to understand your carbon footprint from daily activities</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaTrophy className="feature-icon" />
            </div>
            <h3>Compete & Improve</h3>
            <p>See how you rank on the leaderboard and challenge yourself to reduce your footprint</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FaRobot className="feature-icon" />
            </div>
            <h3>AI-Powered Insights</h3>
            <p>Get personalized recommendations using Cohere AI technology</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
