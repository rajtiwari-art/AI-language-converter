/**
 * Entry point for AI language converter service.
 * Sets up Express, static frontend, and API routes.
 */
require('dotenv').config();

const path = require('path');
const express = require('express');
const convertRoute = require('./routes/convert');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON payloads.
app.use(express.json());

// Serve frontend static assets.
app.use(express.static(path.join(__dirname, 'public')));

// API route for text conversion.
app.use('/convert', convertRoute);

// Global fallback error handler for unexpected runtime errors.
app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error. Please try again later.'
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
