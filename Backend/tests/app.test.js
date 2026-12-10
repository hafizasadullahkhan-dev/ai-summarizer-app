const request = require('supertest');

jest.mock('../src/services/gemini', () => ({
  summarize: jest.fn(),
}));

const { summarize } = require('../src/services/gemini');
const app = require('../src/app');

describe('AI Summarizer API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /health', () => {
    it('returns 200 and health payload', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body.version).toBe('2.0.0');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('timestamp');
    });
  });

  describe('POST /api/summarize', () => {
    it('returns 400 when text is missing', async () => {
      const res = await request(app).post('/api/summarize').send({});
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/provide text/i);
    });

    it('returns 400 when text is empty', async () => {
      const res = await request(app)
        .post('/api/summarize')
        .send({ text: '   ' });
      expect(res.status).toBe(400);
    });

    it('returns 400 when text is too short', async () => {
      const res = await request(app)
        .post('/api/summarize')
        .send({ text: 'abc' });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/too short/i);
    });

    it('returns 400 when text exceeds 10000 chars', async () => {
      const res = await request(app)
        .post('/api/summarize')
        .send({ text: 'a'.repeat(10001) });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/too long/i);
    });

    it('returns 200 with summary on success', async () => {
      summarize.mockResolvedValue('• Point one\n• Point two');

      const res = await request(app)
        .post('/api/summarize')
        .send({ text: 'This is a valid text with enough length.', length: 'short' });

      expect(res.status).toBe(200);
      expect(res.body.summary).toBe('• Point one\n• Point two');
      expect(res.body.meta.length).toBe('short');
      expect(res.body.meta.inputCharacters).toBeGreaterThan(0);
    });

    it('returns 429 when AI rate limits', async () => {
      const error = new Error('rate limited');
      error.status = 429;
      summarize.mockRejectedValue(error);

      const res = await request(app)
        .post('/api/summarize')
        .send({ text: 'This is a valid text with enough length.' });

      expect(res.status).toBe(429);
    });

    it('returns 503 when AI service is busy', async () => {
      const error = new Error('service unavailable');
      error.status = 503;
      summarize.mockRejectedValue(error);

      const res = await request(app)
        .post('/api/summarize')
        .send({ text: 'This is a valid text with enough length.' });

      expect(res.status).toBe(503);
    });
  });

  describe('404 handler', () => {
    it('returns 404 for unknown routes', async () => {
      const res = await request(app).get('/api/unknown');
      expect(res.status).toBe(404);
      expect(res.body.error).toBeDefined();
    });
  });
});