# ⚡ Quick Commands Cheatsheet

## 🚀 Development Commands

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run code linter
npm run lint

# Fix linting errors automatically
npm run lint -- --fix
```

## 📦 Installation & Setup

```bash
# Install all dependencies
npm install

# Install a new package
npm install package-name

# Remove a package
npm uninstall package-name

# Update all packages
npm update
```

## 🔍 Testing & Debugging

```bash
# Run ESLint check
npm run lint

# Check build
npm run build

# View bundle analysis
npm run build -- --analyze
```

## 🌐 Environment Variables

```bash
# Create environment file (copy template)
cp .env.example .env.local

# Edit environment file
nano .env.local

# For OpenAI:
OPENAI_API_KEY=sk-your-key-here

# For Anthropic Claude:
ANTHROPIC_API_KEY=sk-ant-your-key-here

# For Google AI:
GOOGLE_AI_API_KEY=your-key-here
```

## 📁 Common File Operations

```bash
# View file structure
tree src/

# List files in directory
ls -la src/components/

# Create new file
touch src/components/NewComponent.tsx

# Copy file
cp src/components/OldComponent.tsx src/components/NewComponent.tsx

# Remove file
rm src/components/OldComponent.tsx

# Rename file
mv src/components/OldName.tsx src/components/NewName.tsx
```

## 🔧 VS Code Shortcuts

```
Ctrl+K Ctrl+S      → Show all keyboard shortcuts
Ctrl+Shift+F       → Find in all files
Ctrl+F             → Find in current file
Ctrl+H             → Find and replace
Ctrl+Shift+P       → Command palette
Ctrl+Alt+F         → Format document
Ctrl+Shift+L       → Multi-cursor selection
Alt+Up/Down        → Move line up/down
Ctrl+/             → Toggle line comment
Ctrl+Shift+/       → Toggle block comment
```

## 📝 Git Commands

```bash
# Initialize git
git init

# Check status
git status

# Stage all changes
git add .

# Commit changes
git commit -m "Your message"

# View commit history
git log

# Create new branch
git branch feature-name

# Switch branch
git checkout feature-name

# Push to remote
git push -u origin main

# Pull from remote
git pull

# Merge branch
git merge feature-name
```

## 🐳 Docker Commands

```bash
# Build Docker image
docker build -t llm-chat:latest .

# Run container
docker run -p 3000:3000 -e OPENAI_API_KEY=sk-xxx llm-chat:latest

# List containers
docker ps

# Stop container
docker stop container-id

# Remove image
docker rmi llm-chat:latest

# Push to Docker Hub
docker push username/llm-chat:latest
```

## 🚀 Deployment Commands

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod

# Install Netlify CLI
npm install -g netlify-cli

# Deploy to Netlify
netlify deploy
```

## 📊 Useful npm Commands

```bash
# List installed packages
npm list

# Check for outdated packages
npm outdated

# Check security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Clear npm cache
npm cache clean --force

# Check disk usage
npm du
```

## 🔗 Port Management

```bash
# Find what's using port 3000
lsof -i :3000

# Kill process on port 3000 (macOS/Linux)
kill -9 $(lsof -t -i:3000)

# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID process-id /F
```

## 🌍 Network Commands

```bash
# Check if API is responding
curl http://localhost:3000

# Check API endpoint
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"hello"}]}'

# View headers
curl -i http://localhost:3000

# Show response time
curl -w "Time: %{time_total}s\n" http://localhost:3000
```

## 📚 Project-Specific Commands

```bash
# View available npm scripts
npm run

# Run type checking
npm run lint

# Format code with Prettier
npx prettier --write src/

# Install Material UI icons
npm install @mui/icons-material

# Update Next.js
npm update next
```

## 🚦 Useful Aliases

Add to your `.bashrc` or `.zshrc`:

```bash
# Quick navigation
alias llm="cd ~/path/to/llm"

# Common commands
alias dev="npm run dev"
alias build="npm run build"
alias start="npm start"
alias lint="npm run lint"

# Git shortcuts
alias gs="git status"
alias ga="git add ."
alias gc="git commit -m"
alias gp="git push"
alias gl="git log"
```

## 🔐 Security Commands

```bash
# Generate secure random string
openssl rand -base64 32

# Check SSL certificate
openssl s_client -connect example.com:443

# Check npm package security
npm audit

# Check dependency licenses
npm license

# Find security vulnerabilities
npm audit --audit-level=high
```

## 📈 Performance Commands

```bash
# Analyze Next.js build
npm run build -- --analyze

# View bundle size
npm install -g size-limit
size-limit

# Profile performance
npm run dev -- --profile
```

## 🆘 Troubleshooting Commands

```bash
# Clear node_modules and reinstall
rm -rf node_modules && npm install

# Clear npm cache
npm cache clean --force

# Clear .next folder
rm -rf .next

# Reset to clean state
git clean -fd

# Check Node version
node --version

# Check npm version
npm --version
```

## 📋 Useful File Editors

```bash
# Edit files from command line
nano .env.local
vim .env.local

# View file contents
cat .env.example
cat package.json

# Search in files
grep -r "search-term" src/

# Count files
find src/ -type f | wc -l
```

## 🎯 Most Used Commands

```bash
# 1. Start development
npm run dev

# 2. Add environment variable
echo "OPENAI_API_KEY=sk-xxx" >> .env.local

# 3. Test API
curl -X POST http://localhost:3000/api/chat

# 4. Build & deploy
npm run build
npm start

# 5. Fix code issues
npm run lint -- --fix
```

## 💡 Pro Tips

```bash
# Run multiple commands
npm run build && npm start

# Run command in background
npm run dev &

# Chain commands with pipes
npm outdated | less

# Redirect output to file
npm run build > build.log 2>&1

# Check what's running
ps aux | grep node
```

## 📞 Getting Help

```bash
# View npm help
npm help

# View command specific help
npm help install

# Check package documentation
npm info react

# Visit documentation
# https://nextjs.org/docs
# https://mui.com/
# https://react.dev
```

---

## 🎨 Quick Component Creation

**Create new component:**
```bash
cat > src/components/NewComponent.tsx << 'EOF'
"use client";

import { Box } from "@mui/material";

export default function NewComponent() {
  return <Box>Component content</Box>;
}
EOF
```

## 📦 Package Management

```bash
# See what would be installed
npm install --dry-run package-name

# Install specific version
npm install react@19.0.0

# Install dev dependency
npm install --save-dev eslint

# Remove from devDependencies
npm uninstall --save-dev eslint
```

---

**Keep this handy for quick reference!** 📌
