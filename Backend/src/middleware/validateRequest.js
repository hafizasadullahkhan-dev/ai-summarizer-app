const config = require('../config');

const ALLOWED_LENGTHS = new Set(['short', 'medium', 'long']);

function sanitizeText(raw) {
  if (typeof raw !== 'string') return '';

  return raw
    .replace(/\u0000/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function validateSummarizeRequest(req, res, next) {
  const { text, length } = req.body || {};

  if (!text || typeof text !== 'string') {
    return res.status(400).json({
      error: 'Please provide text to summarize.',
    });
  }

  const cleanText = sanitizeText(text);

  if (cleanText.length < config.limits.minTextLength) {
    return res.status(400).json({
      error: `Text is too short. Minimum ${config.limits.minTextLength} characters required.`,
    });
  }

  if (cleanText.length > config.limits.maxTextLength) {
    return res.status(400).json({
      error: `Text is too long. Maximum ${config.limits.maxTextLength} characters allowed.`,
    });
  }

  const summaryLength = ALLOWED_LENGTHS.has(length) ? length : 'medium';

  req.summarize = {
    text: cleanText,
    length: summaryLength,
  };

  next();
}

module.exports = { validateSummarizeRequest };