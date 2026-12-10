const express = require('express');
const { validateSummarizeRequest } = require('../middleware/validateRequest');
const { handleSummarize } = require('../controllers/summarizeController');

const router = express.Router();

// Route definition ab sirf 1 line ki hai!
router.post('/summarize', validateSummarizeRequest, handleSummarize);

module.exports = router;