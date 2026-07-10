const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// ── SECURITY ──────────────────────────────────────────
app.use(helmet());

// ── ALLOW FRONTEND TO TALK TO BACKEND ─────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));

// ── READ JSON DATA FROM REQUESTS ───────────────────────
app.use(express.json());

// ── SHOW LOGS IN TERMINAL ──────────────────────────────
app.use(morgan('dev'));

// ── ROUTES (API PATHS) ─────────────────────────────────
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/budgets', require('./routes/budgetRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));

// ── TEST ROUTE ─────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ Server is running!'
  });
});

// ── 404 ROUTE ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

module.exports = app;