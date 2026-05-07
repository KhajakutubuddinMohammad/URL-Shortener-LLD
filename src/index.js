const express = require('express');
const urlRoutes = require('./routes/url');
const { getLongUrl } = require('./services/urlService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// API routes
app.use('/api', urlRoutes);

// GET /:shortCode - Redirect short URL to the original long URL
app.get('/:shortCode', (req, res) => {
  const longUrl = getLongUrl(req.params.shortCode);

  if (!longUrl) {
    return res.status(404).json({ error: 'Short URL not found' });
  }

  res.redirect(301, longUrl);
});

app.listen(PORT, () => {
  console.log(`URL Shortener running on http://localhost:${PORT}`);
});
