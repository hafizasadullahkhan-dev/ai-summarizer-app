const { summarize } = require('../services/geminiService');

// Main logic function
const handleSummarize = async (req, res, next) => {
  try {
    // validateRequest middleware ne req.summarize mein data daal diya hoga
    const { text, length } = req.summarize;
    const start = Date.now();

    // AI Service ko call kiya
    const summary = await summarize(text, length);

    // Success Response
    res.json({
      summary,
      meta: {
        length,
        inputCharacters: text.length,
        outputCharacters: summary.length,
        processingMs: Date.now() - start,
      },
    });
  } catch (error) {
    // Error Handling
    if (error.status === 429) {
      return res.status(429).json({
        error: 'AI service is rate limited. Please try again in a minute.',
      });
    }
    if (error.status === 503 || error.status === 502 || error.status === 504) {
      return res.status(503).json({
        error: 'AI service is temporarily busy. Please try again shortly.',
      });
    }
    if (error.status === 400 || error.status === 404) {
      return res.status(500).json({
        error: 'AI model configuration error. Please contact support.',
      });
    }
    
    // Agar koi aur error aaye toh global error handler ko bhej dein
    next(error);
  }
};

module.exports = { handleSummarize };