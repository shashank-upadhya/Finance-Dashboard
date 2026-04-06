# Fintech Dashboard

A responsive, dark-themed financial management dashboard built with React, Vite, Material UI (MUI v6), and Recharts.

## Overview 
This project focuses on delivering, client-side user experience. By utilizing React's `useMemo` for data aggregation and filtering, the dashboard instantly recalculates charts and tables without network latency. The UI is constructed with Material UI's robust v6 grid and component system, ensuring pixel-perfect responsiveness from ultrawide desktop monitors down to mobile devices. 

## Features
* **Interactive Dashboard:** Visualizes running balances with gradient area charts, category breakdowns via donut charts, and income vs. expense comparisons.
* **Transaction Management:** A full CRUD interface to add, edit, and delete transactions. Includes real-time text search, type/category filtering, and column sorting.
* **Financial Insights:** Calculates key performance indicators (KPIs), top spending categories with progress bars, and month-over-month net savings using stacked bar charts.
* **Fully Responsive:** Seamlessly adapts from a full desktop sidebar to a collapsed tablet view, and switches to a fixed bottom navigation bar on mobile.
* **Modern Dark UI:** A custom dark theme built natively on top of MUI's `ThemeProvider`.

## Setup Instructions

**1. Clone the repository**
\`\`\`bash
git clone https://github.com/shashank-upadhya/fintech-dashboard.git
cd fintech-dashboard
\`\`\`

**2. Install dependencies**
\`\`\`bash
npm install
\`\`\`

**3. Start the development server**
\`\`\`bash
npm run dev
\`\`\`

**4. Build for production**
\`\`\`bash
npm run build
\`\`\`

## Tech Stack
* **Framework:** React + Vite
* **UI Library:** Material UI (MUI v6)
* **Icons:** MUI Icons Material
* **Charts:** Recharts