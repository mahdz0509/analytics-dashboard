# FinCore — Financial Analytics Dashboard

A modern FinTech analytics platform built with HTML, CSS, and JavaScript.

FinCore combines a responsive landing page with a financial dashboard designed to organize transactions, monitor financial activity, and analyze customer performance.

## Overview

FinCore provides a centralized interface for financial data management and visualization.

The project includes:
- A modern, responsive landing page.
- A financial analytics dashboard.
- Transaction management.
- Customer management.
- Financial reports and CSV exports.
- Interactive charts powered by Chart.js.

## Screenshots

### Landing Page

![FinCore Landing Page](assets/images/fincore-landing.webp)

### Financial Dashboard

![FinCore Financial Dashboard](assets/images/fincore-dashboard.webp)

## Features

### Landing Page
- Responsive design for desktop and mobile.
- Modern dark FinTech interface.
- Mobile navigation menu.
- Direct access to the dashboard.

### Financial Dashboard
- Financial overview and KPI cards.
- Revenue analytics and charts.
- Transaction management (add, edit, delete).
- Customer management and customer details.
- Customer financial summaries.
- CSV export functionality.
- LocalStorage persistence.

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Chart.js
- Browser LocalStorage

## Project Structure

```text
analytics-dashboard/
│
├── index.html
├── README.md
├── .gitignore
│
├── assets/
│   └── images/
│       ├── fincore-landing.webp
│       └── fincore-dashboard.webp
│
├── css/
│   └── landing.css
│
├── js/
│   └── landing.js
│
└── dashboard/
    ├── index.html
    │
    ├── css/
    │   └── style.css
    │
    └── js/
        ├── app.js
        ├── charts.js
        └── data.js
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/mahdz0509/analytics-dashboard.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

4. Click **Open Dashboard** to access the financial dashboard.

Alternatively, use the VS Code Live Server extension.

## Live Demo

- **Landing Page:** https://mahdz0509.github.io/analytics-dashboard/
- **Dashboard:** https://mahdz0509.github.io/analytics-dashboard/dashboard/

## Data Storage

FinCore uses browser LocalStorage to persist application data between sessions.

The dashboard also supports CSV exports for financial records and customer summaries.

## Notes

This project uses demonstration financial data. It is a frontend demonstration and is not connected to a real banking or payment system.

## Author

**Mahmoud — Software Developer**

GitHub: https://github.com/mahdz0509
