# CAMFLOW UI

National Water Resource Management System - bringing utility services online for every Cameroonian.

## Overview

CAMFLOW digitises water utility management for Cameroon, enabling subscribers to submit meter readings, pay bills, and report faults entirely online.

## Features

- **AI-Powered Meter Reading**: Upload a photo of your meter — our AI extracts the reading instantly with confidence scoring.
- **Online Billing**: View your full billing history, check amounts due, and download receipts anytime.
- **Fault Reporting**: Report water supply issues, pipe bursts, or meter problems directly from your phone.
- **Usage Analytics**: Track your water consumption over time with visual charts and trend analysis.
- **Smart Notifications**: Receive alerts for bill due dates, payment confirmations, and fault updates.
- **24/7 Support**: Reach our support team through the portal for any account or infrastructure queries.

## Screens

1. **Landing Page**: Public-facing homepage with features, testimonials, and news
2. **Subscriber Dashboard**: Personal dashboard with consumption stats, bills, and quick actions
3. **Meter Readings**: Submit and view meter reading history with AI-powered extraction

## Tech Stack

- React 18.2.0
- Vite 5.0.0
- Vanilla CSS (inline styles for component isolation)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Project Structure

```
cam-flow/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Btn.jsx
│   │   ├── MiniBarChart.jsx
│   │   ├── Pill.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── TableHeader.jsx
│   │   ├── TableRow.jsx
│   │   └── Topbar.jsx
│   ├── constants/
│   │   └── colors.js     # Design tokens
│   ├── screens/         # Page-level components
│   │   ├── LandingPage.jsx
│   │   ├── MeterReadings.jsx
│   │   └── SubscriberDashboard.jsx
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Design System

The application uses a consistent color palette defined in `src/constants/colors.js`:

- **Primary Blue**: #185FA5
- **Mid Blue**: #378ADD
- **Dark Blue**: #0C447C
- **Light Blue**: #E6F1FB
- **Status Colors**: Green, Amber, Red for various states

## Usage

Navigate between screens using the navigation in the top bar or action buttons throughout the interface.

## License

© 2026 CAMFLOW. All rights reserved.
