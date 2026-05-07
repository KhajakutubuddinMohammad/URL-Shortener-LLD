const express = require('express');
const router = express.Router();
const { shortenUrl, getLongUrl, getShortCode } = require('../services/urlService');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// POST /api/shorten - Create a short URL from a long URL
router.post('/shorten', (req, res) => {
  const longUrl = req.body?.longUrl;

  if (!longUrl) {
    return res.status(400).json({ error: 'longUrl is required. Send a JSON body with Content-Type: application/json' });
  }

  try {
    new URL(longUrl);
  } catch {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  const shortCode = shortenUrl(longUrl);

  res.json({
    longUrl,
    shortUrl: `${BASE_URL}/${shortCode}`,
    shortCode,
  });
});

// GET /api/lookup?longUrl=... - Look up the short URL for a given long URL
router.get('/lookup', (req, res) => {
  const { longUrl } = req.query;

  if (!longUrl) {
    return res.status(400).json({ error: 'longUrl query parameter is required' });
  }

  const shortCode = getShortCode(longUrl);

  if (!shortCode) {
    return res.status(404).json({ error: 'No short URL found for the given long URL' });
  }

  res.json({
    longUrl,
    shortUrl: `${BASE_URL}/${shortCode}`,
    shortCode,
  });
});

module.exports = router;
