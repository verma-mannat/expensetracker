const Budget = require('../models/Budget');

// GET ALL BUDGETS
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user._id });

    res.status(200).json({
      success: true,
      data: budgets
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get budgets' });
  }
};

// CREATE BUDGET
const createBudget = async (req, res) => {
  try {
    const budget = await Budget.create({
      ...req.body,
      user: req.user._id
    });

    res.status(201).json({
      success: true,
      message: 'Budget created!',
      data: budget
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create budget' });
  }
};

// UPDATE BUDGET
const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Budget updated!',
      data: budget
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update' });
  }
};

// DELETE BUDGET
const deleteBudget = async (req, res) => {
  try {
    await Budget.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    res.status(200).json({
      success: true,
      message: 'Budget deleted!'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete' });
  }
};

module.exports = { getBudgets, createBudget, updateBudget, deleteBudget };