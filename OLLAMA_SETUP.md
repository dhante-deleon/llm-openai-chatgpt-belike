# 🦙 Ollama Setup Guide

Your chat app is now configured to use **Ollama** - a free, local LLM that runs on your computer!

## ✨ Benefits of Ollama

✅ **Free** - No API costs
✅ **Private** - Your data stays on your computer
✅ **Fast** - Runs locally with no network latency
✅ **No API Keys** - No setup needed
✅ **Multiple Models** - Choose different LLMs

## 🚀 Setup (5 minutes)

### Step 1: Download Ollama
- Go to [https://ollama.ai](https://ollama.ai)
- Download for your OS (Windows, Mac, or Linux)
- Install and run

### Step 2: Download a Model
Open terminal/PowerShell and run:

```bash
# For Llama 2 (7B model - recommended for most computers)
ollama pull llama2

# Or try other models:
# ollama pull mistral        # Faster, lighter
# ollama pull neural-chat    # Good for chat
# ollama pull dolphin-mixtral # More capable
```

This downloads the model (~4-40GB depending on model size).

### Step 3: Start Ollama Server
```bash
# Keep this running in a terminal/PowerShell
ollama serve
```

You should see:
```
Listening on 127.0.0.1:11434
```

### Step 4: Create Environment File
```bash
# In your project directory
cp .env.example .env.local
```

The default settings are already configured for Ollama!

### Step 5: Start Your Chat App
```bash
# In another terminal
npm run dev
```

Open http://localhost:3000 and start chatting! 🎉

---

## 📊 Recommended Models

| Model | Size | Speed | Quality | Command |
|-------|------|-------|---------|---------|
| **llama2** | 7B | Medium | Good | `ollama pull llama2` |
| **mistral** | 7B | Fast | Good | `ollama pull mistral` |
| **neural-chat** | 7B | Medium | Excellent | `ollama pull neural-chat` |
| **dolphin-mixtral** | 46B | Slow | Excellent | `ollama pull dolphin-mixtral` |
| **openchat** | 7B | Fast | Good | `ollama pull openchat` |
| **starling-lm** | 7B | Fast | Very Good | `ollama pull starling-lm` |

**Recommendation:** Start with `llama2` or `mistral`

---

## 🔧 Configuration

Your `.env.local` should have:
```env
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama2
```

### Change Model
Edit `.env.local`:
```env
OLLAMA_MODEL=mistral  # Change to different model
```

### Change Port
If Ollama uses different port:
```env
OLLAMA_API_URL=http://localhost:11435  # Your port
```

---

## 📋 Troubleshooting

### "Could not connect to Ollama"
1. Make sure Ollama is running: `ollama serve`
2. Check URL in `.env.local` matches Ollama port
3. Restart development server: `npm run dev`

### "Model not found"
```bash
# Pull the model
ollama pull llama2

# List available models
ollama list
```

### "Running very slow"
- Your computer might not have enough RAM
- Try a smaller model: `ollama pull mistral`
- Close other applications

### "Out of memory"
- Your computer has limited RAM
- Try 7B models (use less RAM than larger ones)
- Close browser tabs and other apps

---

## 🎯 Quick Commands

```bash
# Start Ollama server
ollama serve

# List downloaded models
ollama list

# Download a model
ollama pull llama2

# Delete a model (saves space)
ollama rm llama2

# Run model in terminal (interactive)
ollama run llama2
```

---

## 💡 Tips

### Use Better Models
```bash
# More capable but slower
ollama pull neural-chat

# Very fast and small
ollama pull mistral

# Excellent but large (needs 16GB+ RAM)
ollama pull dolphin-mixtral
```

### Monitor Resource Usage
- Windows: Open Task Manager → see GPU/RAM usage
- Mac: Open Activity Monitor
- Linux: Use `top` or `htop`

### Keep Ollama Running
- Don't close the Ollama terminal
- It will run in background after setup
- The app connects to it automatically

---

## 🔌 How It Works

```
Your Chat App
    ↓
/api/chat endpoint
    ↓
Ollama API (http://localhost:11434)
    ↓
Your local LLM model (llama2)
    ↓
Response back to chat app
```

Everything runs on your computer - no external API calls!

---

## 🚀 Advanced: Use Different Models

### Switch Models Quickly
```bash
# Terminal 1: Run different model
ollama run mistral

# Terminal 2: Your app still works
npm run dev
```

### Use GPU Acceleration
Ollama automatically uses GPU if available:
- NVIDIA: CUDA support
- AMD: ROCm support  
- Apple: Metal support

Just install appropriate drivers for your hardware.

---

## 📚 Learn More

- Ollama Docs: [https://github.com/ollama/ollama](https://github.com/ollama/ollama)
- Available Models: [https://ollama.ai/library](https://ollama.ai/library)
- Model Details: Search "ollama [model-name]"

---

## ✅ Setup Checklist

- [ ] Downloaded and installed Ollama
- [ ] Ran `ollama pull llama2`
- [ ] Started Ollama server (`ollama serve`)
- [ ] Created `.env.local` file
- [ ] Started chat app (`npm run dev`)
- [ ] Opened http://localhost:3000
- [ ] Tested chat (sent a message)

**All checked?** You're ready to chat! 🎉

---

## 🎊 You're All Set!

Your chat app is now using **Ollama**:
- ✅ Free LLM on your computer
- ✅ No API keys needed
- ✅ Complete privacy
- ✅ Fast local responses
- ✅ Fully customizable

Happy chatting! 🦙✨
