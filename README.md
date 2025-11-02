# Tourism Analysis Dashboard

An interactive web application for exploring tourism data with machine learning-inspired prediction tools.

## Overview

This dashboard provides two main prediction tools and a dataset viewer:

- **Revenue Predictor** – Estimates tourism revenue based on visitor count and rating using linear regression
- **Rating Classifier** – Classifies destinations into Poor, Average, or Excellent categories using Random Forest logic
- **Dataset Viewer** – Displays sample data from 6000+ tourism destinations across 10 countries

## Features

- 📊 **Revenue Prediction**: Simple linear formula using visitors and rating to estimate revenue
- ⭐ **Rating Classification**: Classifies destinations based on revenue-per-visitor ratio
- 📁 **Dataset Preview**: Parses and displays the first 20 rows from the embedded CSV
- 🎨 **Modern UI**: Built with shadcn/ui components, Tailwind CSS, and responsive design
- 🌓 **Theme Support**: Light/dark mode via next-themes

## Tech Stack

- **Framework**: Vite + React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router v6
- **State Management**: TanStack Query
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/CanJayCode/Tourism-Analysis.git

# Navigate to project directory
cd Tourism-Analysis

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

## Available Scripts

- `npm run dev` – Start Vite dev server with hot reload
- `npm run build` – Production build
- `npm run build:dev` – Development-mode build
- `npm run preview` – Preview production build locally
- `npm run lint` – Run ESLint

## Project Structure

```
src/
├── pages/
│   ├── Index.tsx              # Main dashboard page
│   └── NotFound.tsx           # 404 page
├── components/
│   ├── RevenuePredictorCard.tsx    # Revenue prediction form
│   ├── RatingClassifierCard.tsx    # Rating classification form
│   ├── DatasetViewer.tsx           # CSV data table
│   └── ui/                         # shadcn/ui components
├── assets/
│   └── tourism_dataset.csv    # Sample dataset (6000+ rows)
├── hooks/                     # Custom React hooks
├── lib/
│   └── utils.ts              # Utility functions
└── App.tsx                   # Root component with routing
```

## Dataset

The embedded CSV contains 6000+ tourism destinations with the following fields:

- Location
- Country
- Category (Beach, Adventure, Urban, Cultural, Nature, Historical)
- Visitors
- Rating (1-5)
- Revenue
- Accommodation_Available

## ML Models (Simplified)

> **Note**: The ML logic is intentionally simplified for demo purposes and runs entirely in the browser. No backend or external model inference is required.

### Revenue Predictor
- Algorithm: Linear Regression (simplified)
- Formula: `Revenue ≈ 0.5 × Visitors + 50000 × Rating`

### Rating Classifier
- Algorithm: Random Forest-inspired logic
- Classification based on revenue-per-visitor ratio:
  - Poor: < 0.3
  - Average: 0.3 - 0.6
  - Excellent: > 0.6

## Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The `dist/` folder can be deployed to any static hosting provider:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

## License

This project is open source and available for educational purposes.

## Acknowledgements

- UI components powered by [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
