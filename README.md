# LLM Chat Application

A modern, ChatGPT-like chat application built with **Next.js 15**, **React 19**, and **Material UI**. This application provides a sleek, responsive interface for interacting with Large Language Models (LLMs).

## Features

✨ **Modern UI/UX**
- Clean, intuitive chat interface
- Beautiful gradient accents and smooth animations
- Responsive design that works on all devices
- Material Design components

🚀 **Full-Featured Chat**
- Real-time message streaming
- Auto-scrolling to latest messages
- Loading indicators and typing animations
- Message timestamps
- Clear chat history functionality

🔧 **Developer-Friendly**
- Built with TypeScript for type safety
- Easy API integration (supports OpenAI, Anthropic Claude, and more)
- Modular component architecture
- Environment-based configuration

🔒 **Privacy-Focused**
- API keys are never stored in the browser
- Environment variables for secure configuration
- No data persistence

## Quick Start

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun package manager
- An API key from your preferred LLM provider

### Installation

1. **Clone or download this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your API key:**
   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and add your API key:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```

   **Supported LLM Providers:**
   - **OpenAI** (GPT-3.5, GPT-4): `OPENAI_API_KEY`
   - **Anthropic Claude**: `ANTHROPIC_API_KEY`
   - **Google AI**: `GOOGLE_AI_API_KEY`
   - **Others**: Modify `/src/app/api/chat/route.ts`

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Chat API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main chat page
├── components/
│   ├── ChatHeader.tsx            # Header with controls
│   ├── MessageInput.tsx          # Message input field
│   ├── MessageList.tsx           # Message display
│   └── SetupAlert.tsx            # Setup instructions
└── lib/
    └── theme.ts                  # Material UI theme configuration
```

## Customization

### Change the Theme

Edit `src/lib/theme.ts` to customize colors and styling:

```typescript
primary: {
  main: "#10a37f",      // Primary green
  light: "#19d896",     // Light green
  dark: "#0a8d5f",      // Dark green
}
```

### Integrate Different LLM Providers

Modify `src/app/api/chat/route.ts` to use different providers:

**For Anthropic Claude:**
```typescript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": process.env.ANTHROPIC_API_KEY,
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-3-sonnet-20240229",
    max_tokens: 2048,
    messages: messages,
  }),
});
```

**For Google AI:**
```typescript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GOOGLE_AI_API_KEY}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: messages.map(m => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
    }),
  }
);
```

## Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## API Integration Guide

The chat API endpoint is located at `/api/chat`. It accepts POST requests with the following format:

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Hello!" },
    { "role": "assistant", "content": "Hi there!" }
  ]
}
```

**Response:**
```json
{
  "message": "Your response here"
}
```

## Troubleshooting

**Q: Getting "API key not configured" error?**
A: Make sure you've created a `.env.local` file with your API key. The file should be in the root directory.

**Q: Messages not sending?**
A: Check that:
1. Your API key is valid
2. You have sufficient credits/quota with your LLM provider
3. The browser console shows no errors

**Q: Want to use a different LLM provider?**
A: Edit `src/app/api/chat/route.ts` and modify the fetch request to match your provider's API format.

## Performance Tips

- The app uses incremental static regeneration (ISR)
- Messages are only stored in client memory (cleared on refresh)
- Optimized images and code splitting for fast loads

## Security Notes

- API keys are stored in environment variables (server-side only)
- Never commit `.env.local` to version control
- Use `.env.local` for local development
- Use environment variables in your hosting platform (Vercel, Netlify, etc.)

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables (Settings → Environment Variables)
5. Deploy!

### Deploy to Other Platforms

The app works with any Node.js hosting (Netlify, Railway, Heroku, etc.). Just ensure:
1. Environment variables are properly configured
2. Node.js 18+ is available
3. Build command: `npm run build`
4. Start command: `npm start`

## Contributing

Feel free to fork, modify, and improve this project!

## License

MIT - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the API documentation of your LLM provider
3. Check browser console for error messages

---

**Built with ❤️ using Next.js, React, and Material UI**
