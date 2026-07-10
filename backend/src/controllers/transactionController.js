const Transaction = require('../models/Transaction');

// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    // Build filter object
    const filter = { user: req.user._id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const transactions = await Transaction
      .find(filter)
      .sort({ date: -1 }); // newest first

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get transactions' });
  }
};


// CREATE TRANSACTION
const createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create({
      ...req.body,
      user: req.user._id  // attach current user
    });

    res.status(201).json({
      success: true,
      message: 'Transaction added! ✅',
      data: transaction
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to add transaction' });
  }
};


// UPDATE TRANSACTION
const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { 
        _id: req.params.id,
        user: req.user._id  // make sure it belongs to this user
      },
      req.body,
      { new: true }  // return updated version
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction updated!',
      data: transaction
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};


// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction deleted!'
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete' });
  }
};


// GET SUMMARY (total income, expenses)
const getSummary = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const transactions = await Transaction.find({
      user: req.user._id,
      date: { $gte: startOfMonth, $lte: endOfMonth }
    });

    // Calculate totals
    let income = 0;
    let expenses = 0;

    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      if (t.type === 'expense') expenses += t.amount;
    });

    res.status(200).json({
      success: true,
      data: {
        income,
        expenses,
        balance: income - expenses,
        transactionCount: transactions.length
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get summary' });
  }
};


module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary
};