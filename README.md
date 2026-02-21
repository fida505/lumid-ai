<div align="center">
  <div style="background-color: #e5f1ec; display: inline-block; padding: 12px; border-radius: 16px; margin-bottom: 16px;">
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#059669" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"></path></svg>
  </div>
  <h1>Lumid AI</h1>
  <p><strong>Your Personal Emotional Wellness Companion</strong></p>
</div>

<br />

Lumid AI is a modern, privacy-focused emotional wellness web application designed to provide empathetic support, grounding exercises, and a safe space for personal reflection. Built with a sleek, responsive UI and a powerful backend, it offers real-time, real-world conversational support while ensuring your data stays completely local and private.

## 🌟 Key Features

- **Real-Time Streaming Chat:** Engage in fluid, instant conversations with streaming responses for a natural chat experience.
- **Empathetic AI Core:** Fine-tuned assistant persona that offers emotional reassurance, mindfulness techniques, and non-judgmental support.
- **Wellness Activities:**
  - 🌬️ *Breathing Exercises* - Guided relaxation to center yourself.
  - 📖 *Journal Thoughts* - A safe space to express and navigate your emotions.
  - 💖 *Positive Affirmations* - Daily reinforcement to build confidence and positivity.
  - 🧠 *Reframe Thoughts* - Cognitive tools to discover new perspectives.
- **Privacy-First Architecture:** Integrates with local, edge-based inference to guarantee absolute data privacy.
- **Modern UI/UX:** Built with React, Tailwind CSS, and Framer Motion for a beautiful, accessible, and seamless interactive experience.

<br />

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Network:** Axios (with Server-Sent Events / NDJSON stream parsing)

### Backend
- **Server:** Node.js + Express
- **Middleware:** CORS, Body-Parser
- **Inference Integration:** Local hardware-accelerated LLM pipeline via Ollama (Llama 3.2 parameters).

<br />

## 🚀 Getting Started

Follow these instructions to set up and run Lumid AI on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or newer)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/lumid-ai.git
cd lumid-ai
```

### 2. Install backend dependencies & start server
```bash
cd server
npm install
npm run server
```
The backend API stream will initialize and listen on `http://localhost:5000`.

### 3. Install frontend dependencies & start client
Open a new terminal tab and run:
```bash
# Return to the root /lumid-ai folder if needed
npm install
npm run dev
```
The React frontend will boot up and be accessible at `http://localhost:5173`.

<br />

## 📂 Project Structure

```text
lumid-ai/
├── public/                 # Static assets
├── server/                 # Express Backend API
│   ├── config/             # Model connection configurations
│   ├── controllers/        # Chat logic & stream pipelining
│   ├── routes/             # API endpoint routing
│   └── index.js            # Server entry point
├── src/                    # React Frontend
│   ├── components/         # Reusable UI elements (ChatBubble, Navbar, Sidebar)
│   ├── pages/              # Application pages (ChatPage, Dashboard, LandingPage)
│   ├── services/           # Network and API abstraction layers
│   ├── styles/             # Global CSS and Tailwind definitions
│   ├── App.jsx             # Main router configuration
│   └── main.jsx            # React root mount point
└── package.json            # Project dependencies and scripts
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/lumid-ai/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

*Lumid AI — Empowering mental wellness through thoughtful technology.*
