# RateCheck

**AI-Powered Pricing Intelligence**

Stop guessing your rates. RateCheck allows you to paste any project description and instantly see what freelancers like you actually charge in different markets, so you can know your worth and bill with confidence.

## Features

- **AI Pricing Analysis**: Get a realistic target price and price range based on the project scope, your experience level, and the client's location.
- **Scope Detection & Estimation**: Automatically extracts deliverables and estimates the complexity and hours required for the project.
- **Client Communication Scripts**: Pre-written proposals and pushback scripts help you justify your rates to clients and offer reduced scopes if they push back on price.
- **Global Intelligence**: Built-in visual market trends and benchmarks by region to maintain an understanding of global averages.
- **Quote Comparison**: Keep track of your past quotes and compare them side-by-side to notice trends in your own pricing.
- **Dark/Light Mode**: Full support for both visual themes across the application.

## Getting Started

First, ensure you have set up your `.env` file correctly. You will need a Gemini API Key.
```bash
cp .env.example .env
```
*(Add your `GEMINI_API_KEY` to the `.env` file)*

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

## Tech Stack

- **React 18** (Vite + TypeScript)
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for visualizations
- **Express** Backend serving API routes
- **Google Gemini API** (`@google/genai`) for project analysis and pricing intelligence
