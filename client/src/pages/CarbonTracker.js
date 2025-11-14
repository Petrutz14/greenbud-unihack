import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { FaLeaf, FaSpinner, FaChartLine, FaCheckCircle, FaExclamationCircle, FaRobot } from 'react-icons/fa';
import './CarbonTracker.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CarbonTracker() {
  const { isAuthenticated } = useAuth();
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) {
      setError('Please enter some activity description');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(
        `${API_URL}/carbon/analyze`,
        { inputText }
      );

      setResult(response.data);
      setInputText('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze carbon footprint');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="carbon-tracker">
        <div className="container">
          <div className="card">
            <div className="auth-required">
              <FaExclamationCircle className="auth-icon" />
              <h2>Please log in to use the Carbon Tracker</h2>
              <p>Sign in to start tracking your carbon footprint</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getEfficiencyClass = (efficiency) => {
    return `efficiency-badge efficiency-${efficiency.replace(' ', '-')}`;
  };

  return (
    <div className="carbon-tracker">
      <div className="container">
        <div className="card">
          <div className="tracker-header">
            <FaChartLine className="header-icon" />
            <h2>Carbon Footprint Tracker</h2>
            <p className="subtitle">
              Describe your activity and we'll calculate your carbon footprint using AI
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="activity">
                <FaLeaf className="label-icon" />
                Activity Description
              </label>
              <textarea
                id="activity"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="e.g., Drove 50 miles to work in a gas car, ate a beef burger for lunch, used 10 kWh of electricity at home..."
                disabled={loading}
                rows="5"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
              {loading ? (
                <>
                  <FaSpinner className="spinner-icon" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <FaChartLine />
                  <span>Calculate Carbon Footprint</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="error">
              <FaExclamationCircle className="error-icon" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="result-card">
              <div className="result-header">
                <FaCheckCircle className="result-header-icon" />
                <h3>Analysis Results</h3>
              </div>
              <div className="result-content">
                <div className="result-item">
                  <span className="result-label">
                    <FaLeaf className="result-icon" />
                    Carbon Footprint:
                  </span>
                  <span className="result-value">
                    {result.carbonFootprint.toFixed(2)} kg CO₂e
                  </span>
                </div>
                <div className="result-item">
                  <span className="result-label">
                    <FaChartLine className="result-icon" />
                    Efficiency:
                  </span>
                  <span className={getEfficiencyClass(result.efficiency)}>
                    {result.efficiency.toUpperCase()}
                  </span>
                </div>
                <div className="result-analysis">
                  <h4>
                    <FaRobot className="analysis-icon" />
                    AI Analysis:
                  </h4>
                  <p>{result.analysis}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CarbonTracker;
