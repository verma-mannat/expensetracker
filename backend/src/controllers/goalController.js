const Goal = require('../models/Goal');

// GET ALL GOALS
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id });
    res.status(200).json({ success: true, data: goals });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get goals' });
  }
};

// CREATE GOAL
const createGoal = async (req, res) => {
  try {
    const goal = await Goal.create({
      ...req.body,
      user: req.user._id
    });
    res.status(201).json({ success: true, message: 'Goal created! 🎯', data: goal });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create goal' });
  }
};

// UPDATE GOAL
const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    res.status(200).json({ success: true, data: goal });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update goal' });
  }
};

// ADD MONEY TO GOAL
const addContribution = async (req, res) => {
  try {
    const { amount } = req.body;
    const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });

    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    goal.currentAmount += Number(amount);

    // Check if goal is complete
    if (goal.currentAmount >= goal.targetAmount) {
      goal.status = 'completed';
    }

    await goal.save();

    res.status(200).json({
      success: true,
      message: goal.status === 'completed' 
        ? '🎉 Goal completed! Amazing!' 
        : 'Amount added!',
      data: goal
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to add' });
  }
};

// DELETE GOAL
const deleteGoal = async (req, res) => {
  try {
    await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.status(200).json({ success: true, message: 'Goal deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete' });
  }
};

module.exports = { getGoals, createGoal, updateGoal, addContribution, deleteGoal };