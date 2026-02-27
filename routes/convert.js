/**
 * Conversion route.
 * Validates request payload and delegates conversion to the Perplexity service.
 */
const express = require('express');
const { convertTextWithPerplexity, SUPPORTED_LANGUAGES } = require('../services/perplexityService');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { text, language } = req.body;

    // Validate text input.
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Input text is required and cannot be empty.'
      });
    }

    // Validate language option.
    if (!language || !SUPPORTED_LANGUAGES.includes(language)) {
      return res.status(400).json({
        success: false,
        error: `Invalid language selected. Use one of: ${SUPPORTED_LANGUAGES.join(', ')}`
      });
    }

    const convertedText = await convertTextWithPerplexity(text.trim(), language);

    return res.status(200).json({
      success: true,
      originalText: text,
      language,
      convertedText
    });
  } catch (error) {
    console.error('Conversion API error:', error.message);

    return res.status(502).json({
      success: false,
      error: error.message || 'Failed to convert text using AI service.'
    });
  }
});

module.exports = router;
