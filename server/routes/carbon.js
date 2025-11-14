// routes/carbon.js

require('dotenv').config();

const express = require('express');
const router = express.Router();
const { CohereClient } = require('cohere-ai');
const User = require('../models/User');
const CarbonEntry = require('../models/CarbonEntry');
const auth = require('../middleware/auth');

// Initialize Cohere
let cohere = null;
if (process.env.COHERE_API_KEY) {
  const apiKey = process.env.COHERE_API_KEY.trim();
  if (apiKey && apiKey.length > 20 && !apiKey.includes('your-cohere-api-key')) {
    try {
      cohere = new CohereClient({ token: apiKey });
      console.log(`✅ Cohere initialized (key length ${apiKey.length}, starts with ${apiKey.substring(0, 7)}...)`);
    } catch (err) {
      console.error('❌ Failed to initialize Cohere:', err.message);
    }
  } else {
    console.warn('⚠️ Invalid or placeholder Cohere API key found.');
  }
} else {
  console.warn('⚠️ COHERE_API_KEY not found in environment variables.');
  console.warn('   Make sure you have a .env file with COHERE_API_KEY=...');
}

// Simple fallback (only used if Cohere completely fails)
function simpleFallback(inputText) {
  return {
    carbonFootprint: 10,
    efficiency: 'average',
    analysis: 'Unable to analyze. Please try again or check your Cohere API key.'
  };
}

// Test endpoint
router.get('/test-cohere', async (req, res) => {
  if (!cohere) return res.status(500).json({ error: 'Cohere API key not configured' });

  try {
    const response = await cohere.chat({
      model: process.env.COHERE_MODEL || 'command-a-03-2025',
      message: 'Say "test"',
      maxTokens: 10
    });

    res.json({
      status: 'success',
      model: process.env.COHERE_MODEL || 'command-a-03-2025',
      response: response.text.trim(),
      apiKey: 'configured'
    });
  } catch (err) {
    console.error('Cohere test error:', err.message);
    res.status(500).json({ status: 'failed', error: err.message });
  }
});

// Analyze carbon footprint
router.post('/analyze', auth, async (req, res) => {
  try {
    const { inputText } = req.body;
    const userId = req.user.userId;

    if (!inputText) return res.status(400).json({ error: 'Input text is required' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    let analysis = null;

    // Send user's input directly to Cohere AI using Chat API
    if (cohere) {
      try {
        const model = process.env.COHERE_MODEL || 'command-a-03-2025';
        console.log(`🤖 Analyzing with ${model}: "${inputText.substring(0, 50)}..."`);

        const prompt = `Estimate the carbon footprint of this activity in kg CO2e: ${inputText}

Respond with valid JSON only:
{
  "carbonFootprint": <number>,
  "efficiency": "<excellent|good|average|poor|very poor>",
  "analysis": "<brief explanation>"
}`;

        const response = await cohere.chat({
          model: model,
          message: prompt,
          maxTokens: 300,
          temperature: 0.7
        });

        const text = response.text.trim();
        
        // Clean JSON from response
        let cleanJson = text
          .replace(/^```json\n?/, '')
          .replace(/^```/, '')
          .replace(/```$/, '')
          .trim();
        
        // Try to extract JSON if it's embedded in text
        const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          cleanJson = jsonMatch[0];
        }
        
        analysis = JSON.parse(cleanJson);
        console.log('✅ Cohere analysis complete');
      } catch (error) {
        console.error('⚠️ Cohere request failed:', error.message);
        analysis = simpleFallback(inputText);
      }
    } else {
      analysis = simpleFallback(inputText);
    }

    // Ensure defaults
    if (typeof user.totalCarbonFootprint !== 'number') user.totalCarbonFootprint = 0;

    const carbonEntry = new CarbonEntry({
      userId: user._id,
      inputText,
      carbonFootprint: analysis.carbonFootprint,
      efficiency: analysis.efficiency,
      aiAnalysis: analysis.analysis
    });

    await carbonEntry.save();

    user.totalCarbonFootprint += analysis.carbonFootprint;
    user.carbonEntries.push(carbonEntry._id);
    await user.save();

    res.json({
      carbonFootprint: analysis.carbonFootprint,
      efficiency: analysis.efficiency,
      analysis: analysis.analysis,
      entryId: carbonEntry._id
    });
  } catch (err) {
    console.error('❌ Carbon analysis error:', err);
    res.status(500).json({ error: 'Failed to analyze carbon footprint', details: err.message });
  }
});

// Get user history
router.get('/history', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const entries = await CarbonEntry.find({ userId }).sort({ createdAt: -1 }).limit(50);

    res.json({
      totalCarbonFootprint: user.totalCarbonFootprint || 0,
      entries
    });
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
