const mongoose = require('mongoose');

const carbonEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  inputText: {
    type: String,
    required: true
  },
  carbonFootprint: {
    type: Number,
    required: true
  },
  efficiency: {
    type: String,
    enum: ['excellent', 'good', 'average', 'poor', 'very poor'],
    required: true
  },
  aiAnalysis: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CarbonEntry', carbonEntrySchema);

