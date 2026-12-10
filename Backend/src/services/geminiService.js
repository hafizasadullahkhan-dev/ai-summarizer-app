const { GoogleGenAI } = require('@google/genai');
const config = require('../config');

const ai = new GoogleGenAI({ apiKey: config.gemini.apiKey });

const INSTRUCTIONS = {
  short: 'Summarize the following text in exactly 2 concise bullet points. Each bullet must be one sentence, direct and clear. Use the • character for bullets.',
  medium: 'Summarize the following text in exactly 4 concise bullet points. Each bullet should be one to two sentences. Use the • character for bullets.',
  long: 'Provide a comprehensive summary of the following text in 6-8 bullet points. Cover all key ideas, facts, and conclusions. Use the • character for bullets.',
};

const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 3;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractStatus(error) {
  if (!error) return null;
  if (typeof error.status === 'number') return error.status;
  if (typeof error.code === 'number') return error.code;
  if (error.error && typeof error.error.code === 'number') return error.error.code;
  return null;
}

async function summarize(text, length = 'medium') {
  const instruction = INSTRUCTIONS[length] || INSTRUCTIONS.medium;
  const prompt = `${instruction}\n\nText to summarize:\n"""\n${text}\n"""`;

  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: config.gemini.model,
        contents: prompt,
      });

      const summary = response?.text?.trim();

      if (!summary) {
        throw new Error('AI returned an empty response');
      }

      return summary;
    } catch (error) {
      lastError = error;
      const status = extractStatus(error);

      const isRetryable = status === null || RETRYABLE_STATUS.has(status);

      console.error(
        `[gemini] Attempt ${attempt}/${MAX_ATTEMPTS} failed (status: ${status || 'unknown'}):`,
        error.message
      );

      if (!isRetryable || attempt === MAX_ATTEMPTS) {
        break;
      }

      const backoffMs = Math.min(1000 * Math.pow(2, attempt - 1), 8000);
      console.log(`[gemini] Retrying in ${backoffMs}ms...`);
      await sleep(backoffMs);
    }
  }

  const status = extractStatus(lastError);
  const wrapped = new Error(lastError?.message || 'AI service failed');
  wrapped.status = status;
  wrapped.isRetryable = status === null || RETRYABLE_STATUS.has(status);
  throw wrapped;
}

module.exports = { summarize };