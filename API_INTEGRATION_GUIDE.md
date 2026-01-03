# 🔌 API Integration Guide

This document explains how to integrate different LLM providers with your chat application.

## Architecture Overview

```
Frontend (React/Next.js)
    ↓ HTTP POST
Backend API Route (/api/chat)
    ↓ HTTP POST
LLM Provider (OpenAI, Claude, etc.)
    ↓ HTTP Response
Backend API Route
    ↓ HTTP Response
Frontend (Display message)
```

## Supported Providers

### 1️⃣ OpenAI (Default)

**Setup:**
```bash
# Create .env.local
OPENAI_API_KEY=sk-your-key-here
```

**Supported Models:**
- `gpt-4` - Most capable
- `gpt-4-turbo-preview` - Fast and smart
- `gpt-3.5-turbo` - Fast and cheap (default)

**Example Request:**
```bash
curl https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{
    "model": "gpt-3.5-turbo",
    "messages": [
      {
        "role": "user",
        "content": "Hello!"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 2000
  }'
```

**Implementation in `/src/app/api/chat/route.ts`:**
```typescript
const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
  },
  body: JSON.stringify({
    model: "gpt-3.5-turbo",
    messages: messages,
    temperature: 0.7,
    max_tokens: 2000,
  }),
});

const data = await response.json();
const assistantMessage = data.choices[0].message.content;
```

**Pricing:** ~$0.0005 per 1K tokens (input)

---

### 2️⃣ Anthropic Claude

**Setup:**
```bash
# Create .env.local
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

**Supported Models:**
- `claude-3-opus` - Most capable
- `claude-3-sonnet` - Balanced
- `claude-3-haiku` - Fast and cheap

**Example Implementation:**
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
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  }),
});

const data = await response.json();
const assistantMessage = data.content[0].text;
```

**Pricing:** ~$0.003 per 1K tokens (input)

---

### 3️⃣ Google AI (Gemini)

**Setup:**
```bash
# Create .env.local
GOOGLE_AI_API_KEY=your-key-here
```

**Supported Models:**
- `gemini-pro` - Latest model
- `gemini-1.5-pro` - Multimodal
- `gemini-1.5-flash` - Fast

**Example Implementation:**
```typescript
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GOOGLE_AI_API_KEY}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: messages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        maxOutputTokens: 2048,
        temperature: 0.7,
      },
    }),
  }
);

const data = await response.json();
const assistantMessage = data.candidates[0].content.parts[0].text;
```

**Pricing:** Free tier available, $0.075 per 1M tokens (paid)

---

### 4️⃣ HuggingFace Inference API

**Setup:**
```bash
# Create .env.local
HUGGINGFACE_API_KEY=hf_your-key-here
HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
```

**Example Implementation:**
```typescript
const response = await fetch(
  `https://api-inference.huggingface.co/models/${process.env.HUGGINGFACE_MODEL}`,
  {
    headers: {
      Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
    },
    method: "POST",
    body: JSON.stringify({
      inputs: messages.map((m) => `${m.role}: ${m.content}`).join("\n"),
      parameters: {
        max_length: 2048,
        top_p: 0.9,
        top_k: 50,
        temperature: 0.7,
      },
    }),
  }
);

const result = await response.json();
const assistantMessage = result[0].generated_text;
```

---

### 5️⃣ Ollama (Local LLM)

**Setup:**
```bash
# Install Ollama from https://ollama.ai
# Run: ollama run llama2
# Default URL: http://localhost:11434

OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama2
```

**Example Implementation:**
```typescript
const response = await fetch(
  `${process.env.OLLAMA_API_URL}/api/chat`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OLLAMA_MODEL,
      messages: messages,
      stream: false,
    }),
  }
);

const data = await response.json();
const assistantMessage = data.message.content;
```

**Advantages:**
- ✅ Free
- ✅ Private (runs locally)
- ✅ No API keys needed
- ❌ Requires local hardware

---

## Comparison Table

| Provider | Cost | Speed | Quality | Setup Difficulty |
|----------|------|-------|---------|-------------------|
| OpenAI | $$$ | Fast | Excellent | Easy |
| Anthropic | $$$ | Medium | Excellent | Easy |
| Google Gemini | $ | Very Fast | Good | Easy |
| HuggingFace | $ | Medium | Good | Medium |
| Ollama | Free | Slow* | Good | Hard |

*Depends on your hardware

---

## Implementation Steps

### Step 1: Choose a Provider

Pick one from the options above.

### Step 2: Get API Key

Visit provider's website and create API key.

### Step 3: Configure Environment

Create `.env.local` in project root:
```bash
OPENAI_API_KEY=your-key-here
# or
ANTHROPIC_API_KEY=your-key-here
# or
GOOGLE_AI_API_KEY=your-key-here
```

### Step 4: Update API Route

Edit `/src/app/api/chat/route.ts` with provider's implementation.

### Step 5: Test

```bash
npm run dev
# Open http://localhost:3000
# Type a message and send
```

---

## Request/Response Format

### Standard Format (What Frontend Sends)

```json
{
  "messages": [
    {
      "role": "user",
      "content": "What is AI?"
    },
    {
      "role": "assistant",
      "content": "AI stands for Artificial Intelligence..."
    }
  ]
}
```

### Standard Format (What Backend Returns)

```json
{
  "message": "AI is the field of computer science that focuses on creating intelligent machines..."
}
```

### Error Response

```json
{
  "error": "API key not configured"
}
```

---

## Advanced Configuration

### Streaming Responses

For real-time text streaming (like ChatGPT):

```typescript
const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  body: JSON.stringify({
    // ... other params
    stream: true,  // Enable streaming
  }),
});

// Handle streaming
const reader = response.body?.getReader();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const text = new TextDecoder().decode(value);
  const lines = text.split('\n');
  
  for (const line of lines) {
    if (line.includes('[DONE]')) break;
    if (line.startsWith('data: ')) {
      const json = JSON.parse(line.slice(6));
      const chunk = json.choices[0].delta.content;
      // Send chunk to frontend
    }
  }
}
```

### Custom System Prompts

```typescript
const systemPrompt = "You are a helpful assistant...";

const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  body: JSON.stringify({
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      ...messages,
    ],
  }),
});
```

### Temperature & Parameters

```typescript
{
  "temperature": 0.7,      // 0 = deterministic, 1 = creative
  "top_p": 0.9,            // Nucleus sampling
  "max_tokens": 2000,      // Response length limit
  "presence_penalty": 0,   // Penalize repetition
  "frequency_penalty": 0   // Penalize word frequency
}
```

---

## Rate Limiting

```typescript
// Simple rate limiting
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1000; // 1 second

export async function POST(request: NextRequest) {
  const now = Date.now();
  
  if (now - lastRequestTime < MIN_REQUEST_INTERVAL) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429 }
    );
  }
  
  lastRequestTime = now;
  // ... rest of API logic
}
```

---

## Security Best Practices

✅ **Do:**
- Store keys in environment variables
- Use HTTPS only
- Validate request format
- Add rate limiting
- Log errors securely
- Implement user authentication

❌ **Don't:**
- Expose keys in frontend code
- Log sensitive data
- Trust user input directly
- Use outdated API versions
- Hardcode API URLs

---

## Troubleshooting

### "401 Unauthorized"
- Check API key validity
- Verify key has correct permissions
- Check key isn't expired

### "429 Too Many Requests"
- Implement rate limiting
- Increase request interval
- Use queue system for requests

### "Invalid request format"
- Check message format matches provider
- Verify required fields present
- Review error message from provider

### "Connection timeout"
- Check internet connection
- Verify API endpoint URL
- Check firewall/proxy settings

---

## Getting API Keys

**OpenAI:**
1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy and save securely

**Anthropic:**
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Get API key from dashboard
3. Copy and save securely

**Google AI:**
1. Go to [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy and save securely

**HuggingFace:**
1. Go to [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Create new token
3. Copy and save securely

---

## Next Steps

1. Choose your preferred LLM provider
2. Get an API key
3. Update `.env.local`
4. Modify `/src/app/api/chat/route.ts`
5. Test your implementation
6. Deploy to production

---

Happy coding! 🚀
