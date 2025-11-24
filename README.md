# MNC AI Workspace

A modern, minimal, and highly stylish tool for large MNC organizations where employees from different departments can login and work seamlessly using relevant AI tools for their workflows.

## Features

- **Department-Based Access**: Employees can access tools specific to their department
- **AI Tool Stacks**: Each department has a curated set of AI-powered tools
- **Modern UI**: Clean, minimal design with glassmorphism effects
- **Seamless Navigation**: Easy switching between departments and tools
- **Search Functionality**: Quickly find tools by name, description, or category

## Departments & Tools

### Engineering
- AI Code Reviewer
- Code Generator
- Bug Detector
- API Documentation Generator
- Database Optimizer

### Marketing
- Content Generator
- SEO Optimizer
- Image Generator
- Video Editor AI
- Campaign Analyzer
- Email Campaign Builder

### HR
- Resume Screener
- Interview Prep Assistant
- Employee Insights
- Training Content Generator
- Performance Review Assistant

### Finance
- Expense Analyzer
- Financial Forecast
- Invoice Processor
- Budget Planner
- Risk Analyzer

### Sales
- Lead Scorer
- Email Composer
- Pitch Generator
- CRM Insights
- Contract Analyzer

### Operations
- Process Optimizer
- Supply Chain Analyzer
- Smart Scheduler

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Demo Credentials

For testing purposes, you can use any of these email addresses:
- `alex@engineering.com` (Engineering)
- `sarah@marketing.com` (Marketing)
- `michael@hr.com` (HR)
- `emily@finance.com` (Finance)
- `david@sales.com` (Sales)
- `lisa@operations.com` (Operations)

**Password for all accounts:** `password`

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Zustand** - State management
- **Lucide React** - Icons

## Project Structure

```
src/
├── components/     # Reusable components
├── data/          # Tool stacks and data
├── pages/         # Page components
├── store/         # State management
├── types/         # TypeScript types
├── App.tsx        # Main app component
├── main.tsx       # Entry point
└── index.css      # Global styles
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT

