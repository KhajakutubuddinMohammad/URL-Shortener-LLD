// Base-62 character set (URL-safe: no &, %, / which are reserved in URLs)
const CHARS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const BASE = CHARS.length; // 62

/**
 * Encodes a numeric ID into a base-62 short string.
 *
 * Algorithm (as described):
 * - Take the numeric ID
 * - Repeatedly divide by 62 (our base)
 * - Collect the remainder at each step
 * - Map each remainder to a character from the CHARS alphabet
 * - The collected characters (reversed) form the short code
 */
function encode(id) {
  if (id === 0) return CHARS[0];

  let shortCode = '';
  let num = id;

  while (num > 0) {
    const remainder = num % BASE;
    shortCode = CHARS[remainder] + shortCode;
    num = Math.floor(num / BASE);
  }

  return shortCode;
}

module.exports = { encode };
