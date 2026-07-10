const jwt = require('jsonwebtoken');
const User = require('../models/User');

// This checks: "Is this person logged in?"
const protect = async (req, res, next) => {
  try {
    let token;

    // Look for token in request header
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // No token = not logged in
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Please login first!'
      });
    }

    // Check if token is valid
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    // Attach user to request
    req.user = user;
    next(); // Go to next step

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token. Please login again.'
    });
  }
};

module.exports = { protect };