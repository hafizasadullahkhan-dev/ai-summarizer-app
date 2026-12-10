# 🚀 AI Summarizer - Backend API

A highly scalable, secure, and production-ready REST API that leverages the power of **Google Gemini AI** to summarize long texts into concise, meaningful bullet points.

## 🌐 Live Links
- 🔗 **Frontend App:** [Click Here to View Frontend](https://ai-summarizer-app-azure.vercel.app) *(Update after deployment)*
- 🚀 **Live API Base URL:** [Click Here to View API](https://ai-summarizer-api.hostless.app) *(Update after deployment)*
- 🩺 **Health Check:** [Check Server Health Status](https://ai-summarizer-api.hostless.app/health) *(Update after deployment)*

## ✨ Key Features
- **AI-Powered:** Integrated with Google Gemini API for intelligent summarization.
- **Custom Lengths:** Supports Short, Medium, and Detailed summarization.
- **Smart Retries:** Implements exponential backoff for handling API rate limits (429/503).
- **Security First:** Built with `Helmet`, strict CORS policies, and `express-rate-limit` to prevent abuse.
- **Input Validation:** Robust middleware to sanitize and validate incoming requests.
- **Testing:** Fully tested with Jest and Supertest.

## 🛠️ Tech Stack
- **Runtime:** Node.js (v20+)
- **Framework:** Express.js
- **AI SDK:** `@google/genai`
- **Security:** Helmet, CORS, Express Rate Limit
- **Testing:** Jest, Supertest
- **Deployment:** Docker ready

## 🚀 Getting Started (Local Setup)

### Prerequisites
Make sure you have Node.js and npm installed.
- Node.js >= 20
- npm >= 10

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hafizasadullahkhan-dev/ai-summarizer-app.git
   cd ai-summarizer-app/Backend