# 🧪 TestForge AI

> **AI-powered test case generation for modern QA teams.**
> From product requirements to enterprise-grade test suites in seconds.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![Gemini](https://img.shields.io/badge/Gemini-1.5_Flash-orange?logo=google)

---

## 🎯 Problem

Writing comprehensive test cases manually is time-consuming and QA teams consistently miss edge cases and security vulnerabilities. TestForge AI solves this by acting as an AI QA engineer that analyzes requirements and generates a complete test suite instantly.

## ✨ Features

| Feature | Description |
|---|---|
| 🔬 **Unit Tests** | Real, runnable Jest/Vitest/Mocha/PyTest code with describe/it blocks |
| 🔗 **Integration Tests** | API endpoint flows with method, steps, and expected results |
| ⚡ **Edge Cases** | Boundary values, null inputs, concurrency, overflow scenarios |
| 🔒 **Security Tests** | OWASP-referenced vulnerabilities with attack payloads and defenses |
| 📊 **Coverage Analysis** | Score, risk areas, and actionable improvement suggestions |
| 📥 **Export** | Download as Markdown, Jest test file, or JSON |
| ⚙️ **Framework Picker** | Jest, Vitest, Mocha, PyTest, JUnit, RSpec |
| 🎯 **Project Types** | Web, REST API, Mobile, Microservice, CLI |

## 🚀 Live Demo

[https://testforge-ai.vercel.app](https://testforge-ai.vercel.app)

## 🏗️ Architecture

```
User Input (Requirement)
        ↓
Next.js Frontend (App Router)
        ↓
/api/generate (Next.js API Route)
        ↓
Prompt Engineering Layer (lib/prompts.ts)
        ↓
Gemini 1.5 Flash API
        ↓
JSON Parsing + Validation (lib/gemini.ts)
        ↓
Output Dashboard (4 tabs + Coverage Card)
        ↓
Export (/api/export → .md / .test.js / .json)
```

**No database. No auth. No Docker. Pure serverless.**

## 📁 Project Structure

```
testforge-ai/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout + metadata
│   ├── globals.css           # Global styles + animations
│   └── api/
│       ├── generate/route.ts # AI generation endpoint
│       └── export/route.ts   # File export endpoint
├── components/
│   ├── ui/
│   │   ├── SeverityBadge.tsx # Color-coded severity labels
│   │   ├── CopyButton.tsx    # Clipboard with feedback
│   │   └── Loading.tsx       # Loading states + skeletons
│   └── output/
│       ├── OutputDashboard.tsx    # Main results with tabs
│       ├── CoverageCard.tsx       # Score ring + metrics
│       ├── UnitTestPanel.tsx      # Unit tests + syntax highlight
│       ├── IntegrationTestPanel.tsx
│       ├── EdgeCasePanel.tsx
│       ├── SecurityTestPanel.tsx
│       └── ExportToolbar.tsx      # Download buttons
├── lib/
│   ├── gemini.ts             # Gemini API client
│   ├── prompts.ts            # Prompt engineering layer
│   └── formatters.ts         # MD / Jest / JSON export formatters
├── types/
│   └── index.ts              # All TypeScript interfaces
└── ...config files
```

## ⚡ Quick Start

### 1. Clone and install

```bash
git clone https://github.com/yourusername/testforge-ai.git
cd testforge-ai
npm install
```

### 2. Set up environment

```bash
cp .env.local.example .env.local
# Edit .env.local and add your Gemini API key
```

Get your Gemini API key at: https://aistudio.google.com/app/apikey

```env
GEMINI_API_KEY=your_key_here
```

### 3. Run locally

```bash
npm run dev
# Open http://localhost:3000
```

### 4. Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
# Set GEMINI_API_KEY in Vercel dashboard → Environment Variables
```

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 App Router, TypeScript, Tailwind CSS
- **AI**: Google Gemini 1.5 Flash
- **Animations**: CSS keyframes + Framer Motion
- **Syntax Highlighting**: react-syntax-highlighter (VSCode Dark+)
- **Icons**: Lucide React
- **Deployment**: Vercel (serverless, zero config)

## 📊 AI Prompt Strategy

TestForge uses structured prompting with:
- Role assignment (Senior QA Engineer with 15 years experience)
- Explicit JSON schema enforcement
- Framework-specific code generation
- OWASP reference enforcement for security tests
- Coverage score calculation

## 🎯 Hackathon Notes

Built solo in 3 hours as part of [Hackathon Name].

**Key decisions:**
- No database needed — stateless API, all data lives in-memory
- Gemini 1.5 Flash for speed + free tier generosity
- Export to file instead of persistence = simpler but complete workflow
- Structured prompts with schema = reliable JSON output every time

---

*TestForge AI — Built with ❤️ for the hackathon*
