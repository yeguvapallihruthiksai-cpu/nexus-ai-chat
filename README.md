# NexusAI Chat

A lightweight AI chat application built with **React** and **Vite**. Users can input prompts, submit them to an AI API (OpenAI), and receive dynamic responses in a conversational interface.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Features

- **Prompt Input & Submit** — Clean textarea with keyboard shortcuts (Enter to send, Shift+Enter for new line)
- **AI API Integration** — Connects to OpenAI's Chat Completions API with full conversation context
- **Dynamic Response Display** — Messages appear with smooth animations and auto-scroll
- **Loading States** — Animated typing indicator, status badge updates while waiting for AI response
- **Error Handling** — Dismissible error banners with descriptive messages for API failures
- **Chat History** — Full conversation persisted to localStorage, survives page refresh
- **Clear Button** — One-click reset to start a fresh conversation

## Tech Stack

| Layer        | Technology                     |
| ------------ | ------------------------------ |
| Framework    | React 18                       |
| Build Tool   | Vite 5                         |
| Styling      | CSS Modules (scoped, no deps)  |
| API          | OpenAI Chat Completions        |
| Persistence  | localStorage                   |
| Fonts        | Space Mono + JetBrains Mono    |

## Project Structure

```
nexus-ai-chat/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ChatInput.jsx          # Text input + send button
│   │   ├── ChatInput.module.css
│   │   ├── EmptyState.jsx         # Welcome screen with suggestion chips
│   │   ├── EmptyState.module.css
│   │   ├── ErrorBanner.jsx        # Dismissible error display
│   │   ├── ErrorBanner.module.css
│   │   ├── Header.jsx             # App header with status + clear button
│   │   ├── Header.module.css
│   │   ├── MessageBubble.jsx      # Individual chat message
│   │   ├── MessageBubble.module.css
│   │   ├── TypingIndicator.jsx    # Animated loading dots
│   │   └── TypingIndicator.module.css
│   ├── services/
│   │   ├── api.js                 # AI API communication layer
│   │   └── storage.js             # localStorage persistence
│   ├── App.jsx                    # Root component (state + orchestration)
│   ├── App.css                    # Global styles
│   └── main.jsx                   # React entry point
├── .env.example                   # Environment variables template
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- **Node.js** 18+ installed ([download](https://nodejs.org/))
- **OpenAI API key** ([get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/nexus-ai-chat.git
   cd nexus-ai-chat
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Open `.env` and replace `your_openai_api_key_here` with your actual API key:

   ```
   VITE_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**

   Navigate to `http://localhost:3000` — the app will open automatically.

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

The optimized output will be in the `dist/` folder.

## Architecture Decisions

### Component Design
Each UI element is a self-contained component with its own CSS Module. This ensures styles are scoped (no class name collisions) and components are reusable and independently testable.

### API Service Layer
All API logic lives in `src/services/api.js`, separated from UI components. This makes it easy to swap providers (OpenAI → Anthropic → HuggingFace) without touching any component code. The service handles both OpenAI and Anthropic response formats.

### State Management
The app uses React's built-in `useState` and `useEffect` hooks — no external state library needed for this scale. State flows top-down from `App.jsx` to child components via props.

### Chat History Persistence
Messages are saved to `localStorage` after every interaction. The storage service (`src/services/storage.js`) wraps all localStorage calls in try-catch to gracefully handle quota limits or private browsing restrictions.

### Error Handling Strategy
Errors are caught at the API call level and surfaced via a dismissible banner. The app never crashes — it always stays interactive and ready for the next prompt.

## Environment Variables

| Variable       | Description                  | Default                                          |
| -------------- | ---------------------------- | ------------------------------------------------ |
| `VITE_API_KEY` | Your OpenAI API key          | *(required)*                                     |
| `VITE_API_URL` | API endpoint URL             | `https://api.openai.com/v1/chat/completions`     |
| `VITE_MODEL`   | Model name                   | `gpt-3.5-turbo`                                  |

> **Security Note:** The `.env` file is gitignored and never committed. The `.env.example` file contains only placeholder values.

## License

MIT
