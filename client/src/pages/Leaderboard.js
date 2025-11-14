import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTrophy, FaMedal, FaAward, FaSpinner } from 'react-icons/fa';
import './Leaderboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/leaderboard`);
      setLeaderboard(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    if (rank === 1) {
      return <FaTrophy className="rank-icon gold" />;
    }
    if (rank === 2) {
      return <FaMedal className="rank-icon silver" />;
    }
    if (rank === 3) {
      return <FaAward className="rank-icon bronze" />;
    }
    return <span className="rank-number">#{rank}</span>;
  };

  if (loading) {
    return (
      <div className="leaderboard">
        <div className="container">
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading leaderboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="leaderboard">
      <div className="container">
        <div className="card">
          <div className="leaderboard-header-section">
            <FaTrophy className="header-icon" />
            <h2>Carbon Footprint Leaderboard</h2>
            <p className="subtitle">
              Top users with the lowest carbon footprint (best environmental impact)
            </p>
          </div>

          {error && <div className="error">{error}</div>}

          {leaderboard.length === 0 ? (
            <div className="empty-state">
              <FaTrophy className="empty-icon" />
              <p>No entries yet. Be the first to track your carbon footprint!</p>
            </div>
          ) : (
            <div className="leaderboard-table">
              <div className="leaderboard-header">
                <div className="header-rank">Rank</div>
                <div className="header-name">Name</div>
                <div className="header-footprint">Carbon Footprint</div>
              </div>
              {leaderboard.map((entry) => (
                <div key={entry.rank} className={`leaderboard-row ${entry.rank <= 3 ? `rank-${entry.rank}` : ''}`}>
                  <div className="row-rank">
                    {getRankIcon(entry.rank)}
                  </div>
                  <div className="row-name">{entry.name}</div>
                  <div className="row-footprint">
                    {entry.totalCarbonFootprint.toFixed(2)} kg CO₂e
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
