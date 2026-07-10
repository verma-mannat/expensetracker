const User = require('../models/User');

// ── REGISTER ────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check all fields are filled
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all fields'
      });
    }

    // Check if email already used
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create the user
    const user = await User.create({ name, email, password });

    // Create token
    const token = user.generateToken();

    res.status(201).json({
      success: true,
      message: 'Account created! Welcome! 🎉',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency
      }
    });

  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Try again!'
    });
  }
};


// ── LOGIN ────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter email and password'
      });
    }

    // Find user (include password this time)
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Wrong email or password'
      });
    }

    // Check password
    const isCorrect = await user.comparePassword(password);
    if (!isCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Wrong email or password'
      });
    }

    // Create token
    const token = user.generateToken();

    res.status(200).json({
      success: true,
      message: 'Welcome back! 👋',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency,
        monthlyIncome: user.monthlyIncome,
        avatar: user.avatar
      }
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Try again!'
    });
  }
};


// ── GET MY PROFILE ────────────────────────────────────
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency,
        monthlyIncome: user.monthlyIncome,
        avatar: user.avatar,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error' });
  }
};


module.exports = { register, login, getMe };
