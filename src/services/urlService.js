const { encode } = require('../utils/encoder');

// In-memory stores
const longToShort = new Map(); // longUrl -> shortCode
const shortToLong = new Map(); // shortCode -> longUrl

let counter = 1; // auto-incrementing ID for each new URL

function shortenUrl(longUrl) {
  // If this long URL was already shortened, return the existing short code
  if (longToShort.has(longUrl)) {
    return longToShort.get(longUrl);
  }

  const shortCode = encode(counter);
  counter++;

  longToShort.set(longUrl, shortCode);
  shortToLong.set(shortCode, longUrl);

  return shortCode;
}

function getLongUrl(shortCode) {
  return shortToLong.get(shortCode) || null;
}

function getShortCode(longUrl) {
  return longToShort.get(longUrl) || null;
}

module.exports = { shortenUrl, getLongUrl, getShortCode };
