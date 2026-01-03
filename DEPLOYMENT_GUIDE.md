# 🚀 Deployment Guide

Learn how to deploy your LLM Chat application to the cloud.

## 🏆 Recommended: Deploy to Vercel

**Why Vercel?**
- ✅ Made by Next.js creators
- ✅ Zero-configuration deployment
- ✅ Automatic previews for PRs
- ✅ Free tier available
- ✅ Lightning-fast global CDN

### Step-by-Step

#### 1. Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/llm-chat.git
git push -u origin main
```

#### 2. Create Vercel Account

- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub
- Authorize Vercel to access your repositories

#### 3. Import Project

- Click "Add New..." → "Project"
- Select your repository
- Click "Import"

#### 4. Configure Environment Variables

- In "Environment Variables" section:
  ```
  OPENAI_API_KEY = sk-your-key-here
  ```
  (Or your chosen provider's key)

#### 5. Deploy

- Click "Deploy"
- Wait for deployment to complete
- Your app is live! 🎉

**Your URL:** `https://your-project-name.vercel.app`

---

## 🌩️ Alternative: Deploy to Netlify

**Good alternative if you prefer Netlify.**

### Setup

#### 1. Push to GitHub (same as Vercel)

```bash
git push -u origin main
```

#### 2. Create Netlify Account

- Go to [netlify.com](https://netlify.com)
- Click "Sign up" → GitHub
- Authorize Netlify

#### 3. Import Site

- Click "Import an existing project"
- Select your GitHub repository
- Click "Connect"

#### 4. Build Settings

- Build command: `npm run build`
- Publish directory: `.next`

#### 5. Environment Variables

- In "Build & deploy" → "Environment":
  ```
  OPENAI_API_KEY = sk-your-key-here
  ```

#### 6. Deploy

- Click "Deploy site"
- Wait for completion
- Your app is live! 🎉

---

## 🚂 Deploy to Railway

**Good for simple deployments.**

### Setup

#### 1. Push to GitHub

```bash
git push -u origin main
```

#### 2. Create Railway Account

- Go to [railway.app](https://railway.app)
- Click "Login with GitHub"
- Authorize Railway

#### 3. Create Project

- Click "Create Project"
- Select "GitHub Repo"
- Choose your repository

#### 4. Configure

- Railway auto-detects it's a Next.js project
- Click "Variables"
- Add your environment variables:
  ```
  OPENAI_API_KEY=sk-your-key-here
  ```

#### 5. Deploy

- Click "Deploy"
- Get your custom domain

---

## 🚢 Deploy to AWS

### Setup

#### 1. Install AWS CLI

```bash
# Mac/Linux
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Windows
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi
```

#### 2. Configure AWS Credentials

```bash
aws configure
# Enter your Access Key ID
# Enter your Secret Access Key
# Choose region (e.g., us-east-1)
```

#### 3. Build Project

```bash
npm run build
```

#### 4. Deploy to AWS Amplify

```bash
npm install -g @aws-amplify/cli
amplify init
amplify hosting add
amplify publish
```

#### 5. Environment Variables

- In Amplify console:
  - Settings → Environment variables
  - Add `OPENAI_API_KEY`

---

## 🐳 Deploy with Docker

### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Build the Next.js app
RUN npm run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000

ENV NODE_ENV=production

CMD ["npm", "start"]
```

### Build and Run

```bash
# Build image
docker build -t llm-chat:latest .

# Run container
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-your-key \
  llm-chat:latest
```

### Deploy to Docker Hub

```bash
docker login
docker tag llm-chat:latest your-username/llm-chat:latest
docker push your-username/llm-chat:latest
```

---

## 💻 Manual VPS Deployment (Ubuntu/Debian)

### Prerequisites

- VPS with Ubuntu/Debian
- SSH access
- Domain name (optional)

### Setup

#### 1. Connect to VPS

```bash
ssh root@your-vps-ip
```

#### 2. Install Dependencies

```bash
apt update
apt install -y curl wget git nodejs npm

# Install PM2 (process manager)
npm install -g pm2
```

#### 3. Clone Repository

```bash
cd /var/www
git clone https://github.com/YOUR_USERNAME/llm-chat.git
cd llm-chat
```

#### 4. Install Project Dependencies

```bash
npm install
```

#### 5. Configure Environment

```bash
nano .env.local
# Add: OPENAI_API_KEY=sk-your-key-here
# Save: Ctrl+X, Y, Enter
```

#### 6. Build Project

```bash
npm run build
```

#### 7. Start with PM2

```bash
pm2 start npm --name "llm-chat" -- start
pm2 startup
pm2 save
```

#### 8. Setup Nginx Reverse Proxy

```bash
apt install -y nginx

# Create config
nano /etc/nginx/sites-available/default
```

Add this config:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 9. Enable SSL (HTTPS)

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your-domain.com
```

#### 10. Restart Nginx

```bash
systemctl restart nginx
```

Your app is now live at `https://your-domain.com`! 🎉

---

## 📊 Environment Variable Checklist

Before deploying, ensure all required environment variables are set:

- [ ] `OPENAI_API_KEY` (or your chosen provider's key)
- [ ] `NODE_ENV=production`
- [ ] Any other custom variables

---

## 🔒 Pre-Deployment Security Checklist

- [ ] API keys are in environment variables (not hardcoded)
- [ ] `.env.local` is in `.gitignore`
- [ ] HTTPS is enabled
- [ ] CORS is properly configured
- [ ] Rate limiting is implemented
- [ ] Input validation is present
- [ ] Error messages don't leak sensitive info

---

## 📈 Performance Optimization

### 1. Enable Caching

```bash
# In next.config.ts
export default {
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },
}
```

### 2. Enable Compression

```bash
# Most hosting platforms do this automatically
# Verify: curl -I https://your-domain.com | grep -i encoding
```

### 3. Monitor Performance

```bash
# Vercel analytics
# Netlify analytics
# Google Analytics
```

---

## 🚨 Monitoring & Logging

### Setup Error Tracking

```bash
# Install Sentry (error tracking)
npm install @sentry/nextjs
```

Configure in `next.config.ts`:
```typescript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### View Logs

**Vercel:**
- Deployments → Select deployment → Logs

**Netlify:**
- Deploys → Select deployment → Logs

**VPS:**
```bash
pm2 logs llm-chat
```

---

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 💰 Cost Estimates

| Provider | Free Tier | Cost |
|----------|-----------|------|
| Vercel | Yes | $20-100/month |
| Netlify | Yes | $20-100/month |
| Railway | Limited | Pay-as-you-go |
| AWS | 12 months | $10-50/month |
| VPS | No | $5-20/month |
| Heroku | No | $7-50/month |

---

## ✅ Post-Deployment

After deploying:

1. ✅ Test your app at the live URL
2. ✅ Verify environment variables are set
3. ✅ Check that chat works
4. ✅ Monitor logs for errors
5. ✅ Set up automatic backups
6. ✅ Enable HTTPS
7. ✅ Configure custom domain (if applicable)

---

## 🎉 Troubleshooting Deployments

### "Build failed"
```bash
# Check build locally
npm run build

# Check Node version compatibility
node --version
```

### "Environment variables not found"
- Go to your hosting platform's dashboard
- Verify variables are set
- Restart deployment

### "App crashes on startup"
```bash
# Check logs for errors
# Verify all dependencies are installed
npm install

# Test locally
npm run dev
```

### "Port already in use"
```bash
# Use environment variable
PORT=3001 npm start
```

---

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Docker Docs](https://docs.docker.com)

---

## 🆘 Support

Having deployment issues?

1. Check the platform's documentation
2. Review your environment variables
3. Check application logs
4. Verify API key is valid
5. Test locally first (`npm run dev`)

---

**Your app is ready for the world! Deploy with confidence.** 🚀
