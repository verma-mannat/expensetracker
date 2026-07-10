const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  // Which user does this belong to?
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['income', 'expense'],  // only these 2 values allowed
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  merchant: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Completed', 'Pending', 'Failed'],
    default: 'Completed'
  },
  description: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'upi', 'netbanking', 'other', 'Credit Card', 'Debit Card', 'Apple Pay', 'PayPal', 'Bank Transfer'],
    default: 'other'
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);