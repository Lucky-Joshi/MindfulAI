# MindfulAI - Your Mental Health Companion 🧠💻

Empowering individuals to take control of their mental well-being through AI-driven conversations and personalized support.

---

## 📖 Overview

**MindfulAI** is a modern React-based application that provides a safe, non-judgmental space for individuals to discuss mental health concerns. Leveraging the **Gemini API**, it delivers personalized AI-driven conversations, mood tracking, and access to valuable resources. The platform is designed to be **modern, minimalist, and Gen-Z friendly**, ensuring accessibility, privacy, and a focus on self-care.

---

## ✨ Features

* 🤖 **AI-driven conversations**: Natural, empathetic chatbot interactions powered by Gemini API.
* 🎯 **Personalized support**: Tailored guidance and recommendations based on user input.
* 📊 **Mood tracking**: Visualize emotional patterns and mental health progress.
* 📚 **Resource library**: Curated articles, videos, and tools for mental wellness.
* 🫂 **Community forums** *(future scope)*: Peer-to-peer discussions and support.
* 🔒 **Secure messaging**: Private and confidential chat sessions.
* 👤 **Customizable profiles**: Set goals, track improvements, and personalize experience.
* ⌚ **Wearable integration** *(future scope)*: Holistic health tracking via connected devices.

---

## 🧰 Tech Stack

| Category | Technology                   |
| -------- | ---------------------------- |
| Frontend | React, CSS, HTML             |
| Backend  | Gemini API, Node.js (future) |
| Tools    | Vite, ESLint, Webpack        |
| Database | None (mock data)             |
| APIs     | Gemini API                   |

---

## 📁 Project Structure

```
mindfulai/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable React components (Chat, Dashboard, etc.)
│   ├── services/        # API integrations (Gemini API)
│   ├── utils/           # Helper functions
│   └── App.jsx          # Root component
├── config/              # ESLint, Vite configs
└── package.json
```

---

## ⚙️ Setup & Run

1. **Clone repository**

   ```bash
   git clone https://github.com/your-username/mindfulai.git
   cd mindfulai
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Add environment variables**

   ```bash
   # .env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
4. **Run locally**

   ```bash
   npm run dev
   ```
5. **Build for production**

   ```bash
   npm run build
   ```

---

## 🧪 Testing

* **Unit tests** → `npm run test:unit`
* **Integration tests** → `npm run test:integration`
* **E2E tests** → `npm run test:e2e`

---

## 📦 API Reference

The **Gemini API** powers the chatbot interactions.
📖 [Gemini API Docs](https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generate)

---

## 👥 Author

Developed by LUCKY JOSHI

---

## 📝 License

Licensed under the [MIT License](https://opensource.org/licenses/MIT).
