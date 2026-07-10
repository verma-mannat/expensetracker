const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// This is like creating a TABLE in database
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true   // must have name
  },
  email: {
    type: String,
    required: true,
    unique: true     // no two users same email
  },
  password: {
    type: String,
    required: true,
    select: false    // don't return password by default
  },
  currency: {
    type: String,
    default: 'INR'
  },
  monthlyIncome: {
    type: Number,
    default: 0
  },
  avatar: {
    type: String,
    default: ''
  }
}, { timestamps: true }); // adds createdAt and updatedAt


// Before saving → encrypt the password
userSchema.pre('save', async function(next) {
  // Only run if password was changed
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});


// Check if password is correct
userSchema.methods.comparePassword = async function(typedPassword) {
  return await bcrypt.compare(typedPassword, this.password);
};


// Create a token (like a pass to enter the app)
userSchema.methods.generateToken = function() {
  return jwt.sign(
    { id: this._id },           // what info to put in token
    process.env.JWT_SECRET,     // secret key
    { expiresIn: '7d' }         // expires in 7 days
  );
};


module.exports = mongoose.model('User', userSchema);