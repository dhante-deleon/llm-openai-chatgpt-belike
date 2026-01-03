# 📚 Project Files Guide

Your LLM Chat application is organized in a clean, modular structure. Here's what each file does:

## 📁 Directory Structure

```
LLM/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts              ← Backend API for chat
│   │   ├── page.tsx                      ← Main chat page
│   │   ├── layout.tsx                    ← Root layout wrapper
│   │   └── globals.css                   ← Global styles
│   ├── components/
│   │   ├── ChatHeader.tsx                ← Top bar with logo & controls
│   │   ├── MessageInput.tsx              ← Message input field & send button
│   │   ├── MessageList.tsx               ← Chat messages display
│   │   ├── SetupAlert.tsx                ← API setup instructions
│   │   └── RootLayoutContent.tsx         ← Theme provider wrapper
│   └── lib/
│       └── theme.ts                      ← Material UI theme config
├── public/                               ← Static files (images, fonts)
├── .vscode/
│   ├── tasks.json                        ← VS Code build tasks
│   └── extensions.json                   ← Recommended extensions
├── .env.example                          ← Example environment variables
├── .eslintrc.json                        ← ESLint configuration
├── .gitignore                            ← Git ignore rules
├── .prettierrc                           ← Code formatter config
├── next.config.ts                        ← Next.js configuration
├── tsconfig.json                         ← TypeScript configuration
├── package.json                          ← Project dependencies
├── README.md                             ← Main documentation
├── SETUP_GUIDE.md                        ← Quick start & setup
├── API_INTEGRATION_GUIDE.md              ← Detailed API integration
├── DEPLOYMENT_GUIDE.md                   ← Deployment instructions
└── PROJECT_FILES_GUIDE.md                ← This file
```

---

## 📄 File Details

### Core Application Files

#### `src/app/page.tsx`
**Main Chat Page Component**
- Manages chat state (messages, loading status)
- Handles message sending
- Renders ChatHeader, MessageList, and MessageInput
- Contains all business logic for the chat interface

**Key Features:**
- Message history management
- API integration
- Loading states
- Error handling
- New chat & clear functionality

#### `src/app/layout.tsx`
**Root Layout**
- Defines HTML structure (doctype, head, body)
- Sets page metadata (title, description)
- Wraps app with RootLayoutContent (theme provider)

**Used for:**
- Global metadata
- HTML setup
- Theme initialization

#### `src/app/globals.css`
**Global Styles**
- Tailwind CSS directives
- Base HTML/body styles
- Global font definitions
- Default background colors

---

### Component Files

#### `src/components/ChatHeader.tsx`
**Top Navigation Bar**
- Application logo and title
- New chat button
- More options menu
- Message counter
- Clear chat functionality

**Props:**
- `onNewChat()` - Clear messages and start fresh
- `onClearChat()` - Remove all messages
- `messageCount` - Display number of messages

#### `src/components/MessageList.tsx`
**Chat Messages Display**
- Shows conversation history
- User messages (right, gray)
- AI messages (left, green)
- Empty state placeholder
- Auto-scroll to latest message
- Loading animation with bouncing dots
- Timestamps for each message

**Props:**
- `messages` - Array of message objects
- `isLoading` - Show loading animation

#### `src/components/MessageInput.tsx`
**Message Input Area**
- Text input field with multi-line support
- Send button
- File attachment button (placeholder)
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- Loading state (disables while sending)
- Informational footer text

**Props:**
- `onSendMessage(message)` - Callback when message sent
- `isLoading` - Disable input while waiting

#### `src/components/SetupAlert.tsx`
**Setup Instructions Alert**
- Shows API configuration instructions
- Security notes about API keys
- Dismissible alert
- Links to API provider setup

**Props:**
- `isVisible` - Show/hide alert
- `onDismiss()` - Close alert

#### `src/components/RootLayoutContent.tsx`
**Theme Provider Wrapper**
- Wraps app with Material UI ThemeProvider
- Applies custom theme globally
- Applies CssBaseline for consistent styling

---

### Configuration Files

#### `src/lib/theme.ts`
**Material UI Theme**
- Custom color palette
  - Primary: Green (#10a37f)
  - Secondary: Red (#ff6b6b)
  - Background: White/Light gray
- Typography settings
- Shape/border radius
- Component overrides (Button, Paper, AppBar)
- Gradient effects

**Customization:** Edit colors, fonts, shadows here

#### `tsconfig.json`
**TypeScript Configuration**
- Compiler options
- Path aliases (`@/*` → `src/*`)
- ES2020 target
- Strict type checking
- JSX configuration

#### `next.config.ts`
**Next.js Configuration**
- React strict mode
- TypeScript settings
- Future features configuration

#### `package.json`
**Project Dependencies**
- Script commands (dev, build, start, lint)
- React & Next.js versions
- Material UI & icons
- Emotion (CSS-in-JS)
- Development tools

#### `.eslintrc.json`
**Code Quality Rules**
- Extends Next.js ESLint config
- Enforces best practices
- Code consistency rules

#### `.prettierrc`
**Code Formatting**
- Semicolons enabled
- 2-space indentation
- Single/double quotes preference
- Line width: 80 characters
- Trailing commas

#### `.gitignore`
**Git Ignore Rules**
- Ignores node_modules
- Ignores .env files
- Ignores build output
- Ignores IDE files

---

### API & Backend

#### `src/app/api/chat/route.ts`
**Chat API Endpoint**
- POST endpoint at `/api/chat`
- Accepts array of messages
- Forwards to LLM provider (OpenAI default)
- Returns AI response
- Error handling

**Request Format:**
```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response Format:**
```json
{
  "message": "AI response here..."
}
```

**Current Implementation:**
- Default: OpenAI API
- Support for: Anthropic, Google AI, others
- Can be modified to use different LLM providers

---

### Documentation Files

#### `README.md`
**Main Project Documentation**
- Project overview
- Features list
- Installation instructions
- Configuration guide
- Project structure
- Customization examples
- Deployment guides
- Troubleshooting section
- Security notes

#### `SETUP_GUIDE.md`
**Quick Start Guide**
- What's been created
- Technology stack
- 5-minute setup
- API configuration options
- Feature explanations
- Customization guide
- Command reference
- Troubleshooting tips

#### `API_INTEGRATION_GUIDE.md`
**Detailed API Integration**
- Supported LLM providers
- Setup instructions per provider
- Code examples
- Request/response formats
- Advanced configuration
- Rate limiting
- Security best practices

#### `DEPLOYMENT_GUIDE.md`
**How to Deploy**
- Vercel deployment (recommended)
- Netlify setup
- Railway deployment
- AWS Amplify
- Docker containerization
- VPS manual setup
- Environment variables
- Monitoring & logging

#### `.env.example`
**Environment Variables Template**
- Shows required variables
- Comments explaining each variable
- Copy to `.env.local` and fill in values

---

## 🔄 File Dependencies

```
page.tsx
├── ChatHeader.tsx
├── MessageList.tsx
├── MessageInput.tsx
├── SetupAlert.tsx
└── api/chat/route.ts

layout.tsx
├── RootLayoutContent.tsx
│   └── lib/theme.ts
└── globals.css
```

---

## ✏️ How to Modify Files

### Add a New Component

1. Create file: `src/components/MyComponent.tsx`
2. Add `"use client"` at top (client component)
3. Import Material UI components
4. Export default function
5. Import in `page.tsx`
6. Use in JSX

### Change Colors

1. Open `src/lib/theme.ts`
2. Modify `palette.primary`, `palette.secondary`
3. Restart dev server (`npm run dev`)

### Integrate Different LLM

1. Open `src/app/api/chat/route.ts`
2. Replace fetch URL and headers
3. Update request body format
4. Update response parsing
5. Test with `npm run dev`

### Add New Page

1. Create folder: `src/app/newpage`
2. Create file: `src/app/newpage/page.tsx`
3. Add content and export default
4. Access at `/newpage` URL

### Style Changes

1. Option A: Edit `src/lib/theme.ts` (global)
2. Option B: Add `sx={{}}` props to components (local)
3. Option C: Add CSS in `src/app/globals.css`

---

## 🎯 Quick Reference

### Start Development
```bash
npm run dev
# Opens http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Fix Code Formatting
```bash
npm run lint -- --fix
```

### View File Structure
```bash
tree src/
# or use VS Code Explorer
```

---

## 📊 File Sizes (Approximate)

| File | Size | Purpose |
|------|------|---------|
| page.tsx | 4 KB | Main logic |
| ChatHeader.tsx | 3 KB | Top bar |
| MessageList.tsx | 7 KB | Message display |
| MessageInput.tsx | 5 KB | Input area |
| api/chat/route.ts | 2 KB | Backend API |
| theme.ts | 3 KB | Styling |
| package.json | 1 KB | Dependencies |

**Total:** ~100 KB source code
**Build size:** ~180 KB (with dependencies)

---

## 🔍 Finding Code

### Search in VS Code
- `Ctrl+Shift+F` - Search all files
- `Ctrl+F` - Search in current file
- `Ctrl+P` - Find files by name

### Common Searches
- "messages" - Chat state
- "handleSend" - Send message logic
- "theme" - Styling
- "fetch" - API calls
- "loading" - Loading states

---

## 🚀 Next Steps

1. **Configure API:**
   - Add API key to `.env.local`
   - Test chat functionality

2. **Customize:**
   - Change colors in `theme.ts`
   - Modify UI in components
   - Add new features

3. **Deploy:**
   - Follow DEPLOYMENT_GUIDE.md
   - Push to GitHub
   - Deploy to Vercel/Netlify

4. **Extend:**
   - Add conversation history
   - Implement user auth
   - Add file uploads
   - Enable voice input

---

## 📞 Help

- **Setup issues?** → See SETUP_GUIDE.md
- **API problems?** → See API_INTEGRATION_GUIDE.md
- **Deployment questions?** → See DEPLOYMENT_GUIDE.md
- **Code changes?** → See README.md

---

**Happy coding! Your LLM Chat app is ready to use.** 🎉
