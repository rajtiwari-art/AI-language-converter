/**
 * Perplexity API integration service.
 * Sends a structured prompt and returns converted text.
 */
const axios = require('axios');

const PERPLEXITY_API_URL = 'https://api.perplexity.ai/chat/completions';

const SUPPORTED_LANGUAGES = ['Hindi', 'English', 'Hinglish'];

/**
 * Build a precise conversion prompt for the AI model.
 * @param {string} text
 * @param {string} language
 * @returns {string}
 */
function buildPrompt(text, language) {
  const behaviorRules = {
    Hindi: 'Convert into pure Hindi in Devanagari script.',
    English: 'Convert into clear, grammatically correct English.',
    Hinglish: 'Convert into natural Hinglish (Hindi words written in English letters).'
  };

  return [
    `Convert the following text into ${language}. Keep meaning accurate.`,
    behaviorRules[language],
    'Return only the converted text without explanation.',
    '',
    `Text: ${text}`
  ].join('\n');
}

/**
 * Convert text via Perplexity API.
 * @param {string} text
 * @param {'Hindi'|'English'|'Hinglish'} language
 * @returns {Promise<string>}
 */
async function convertTextWithPerplexity(text, language) {
  const apiKey = process.env.PERPLEXITY_API_KEY;

  if (!apiKey) {
    throw new Error('PERPLEXITY_API_KEY is not configured in environment variables.');
  }

  const prompt = buildPrompt(text, language);

  const response = await axios.post(
    PERPLEXITY_API_URL,
    {
      model: 'sonar',
      messages: [
        {
          role: 'system',
          content:
            'You are a precise multilingual conversion assistant. Follow user instructions exactly and preserve meaning.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    }
  );

  const convertedText = response?.data?.choices?.[0]?.message?.content?.trim();

  if (!convertedText) {
    throw new Error('Received an empty response from Perplexity API.');
  }

  return convertedText;
}

module.exports = {
  convertTextWithPerplexity,
  SUPPORTED_LANGUAGES
};
