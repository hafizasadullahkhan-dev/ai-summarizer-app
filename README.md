# 🚀 Smart AI Article Summarizer

A production-ready, full-stack AI web application that transforms long texts and articles into concise, meaningful bullet points using **Google Gemini AI**.

## 🌐 Live Demo
- 🖥️ **Live Web App:** [Click Here to View](https://ai-summarizer-app-azure.vercel.app)
- ⚙️ **Backend API:** [Click Here to View API](https://ai-summarizer-api.hostless.app)
- 🩺 **API Health Check:** [Check Status](https://ai-summarizer-api.hostless.app/health)

## 📸 Screenshot
<img width="890" height="940" alt="Screenshot 2026-12-10 163523" src="https://github.com/user-attachments/assets/aebc1aba-623d-4b8a-aa28-7ac770ee776f" />

## ✨ Features
- **AI-Powered Summarization:** Uses Google Gemini 3.5 Flash for high-quality summaries.
- **Custom Lengths:** Choose between Short, Medium, and Detailed summaries.
- **Premium UI:** Modern, responsive dark-mode design with Glassmorphism effects.
- **Copy to Clipboard:** Instantly copy the generated summary.
- **Secure & Scalable:** Rate limiting, CORS protection, and input validation on the backend.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, Vanilla CSS
- **Backend:** Node.js, Express.js
- **AI Engine:** Google Gemini API (`@google/genai`)
- **Deployment:** Vercel (Frontend), Hostless Cloud (Backend)

## 📂 Project Structure
```text
ai-summarizer-app/
├── Backend/    # Express API, Controllers, Services, Middleware
└── frontend/   # React App, Components, API integration
```

## 🚀 Running Locally
*(Detailed instructions are available in the `Backend/README.md` and `frontend/README.md`)*

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hafizasadullahkhan-dev/ai-summarizer-app
   ```
2. **Setup Backend:**
   Add `.env` with your Gemini API key and run `npm run dev`.
3. **Setup Frontend:**
   Add `.env` with API URL and run `npm run dev`.

---
*Developed with ❤️ by [Hafiz Asadullah Khan](https://github.com/hafizasadullahkhan-dev)*
