# 🛒 ZONIX — The Marketplace, Redefined

[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-brightgreen?style=flat-square&logo=github)](https://official-arvind.github.io/Amazon/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)]()

> A sleek, responsive, dark-themed luxury e-commerce storefront showcasing curated high-end tech, accessories, and lifestyle hardware.

---

## ✨ Features

- 🎨 **Curated Minimalist UI**: High-contrast, dark-aesthetic design built with pure modern CSS and semantic HTML5.
- 🛍️ **Storefront & Catalog**: Dedicated shopping catalog with dynamic filters, product views, and category navigation.
- 🛒 **Cart & Checkout Flow**: Interactive client-side shopping cart with real-time total calculations.
- 📱 **Fully Responsive**: Optimized experience across mobile, tablet, and desktop viewports.
- 🔥 **Firebase Architecture Ready**: Structured backend services module designed for Firebase Authentication and Firestore product syncing.

---

## 📂 Project Structure

`
Amazon/
├── index.html                  # Root landing & redirect handler
├── frontend/                   # Client-side storefront
│   ├── index.html              # Main showcase & hero landing page
│   ├── shop/                   # Product catalog & filter UI
│   ├── about/                  # Brand philosophy & about section
│   ├── contact/                # Customer support & inquiry form
│   ├── css/
│   │   └── style.css           # Core stylesheet & design tokens
│   ├── js/
│   │   └── main.js             # Cart logic, DOM interactions & animations
│   └── assets/                 # Product photography & vector icons
└── backend/                    # Backend services layer
    └── js/
        ├── auth.js             # User authentication helpers
        └── firebase-config.js  # Firebase SDK configuration
`

---

## 🚀 Quick Start

To explore the storefront locally:

1. **Clone the repository**:
   `ash
   git clone https://github.com/official-Arvind/Amazon.git
   cd Amazon
   `

2. **Serve locally using any static web server**:
   `ash
   # Using Python
   python -m http.server 8000

   # Using Node (npx)
   npx serve .
   `

3. Open http://localhost:8000 in your browser.

---

## 🌐 Live Deployment

The application is deployed on GitHub Pages:
[**https://official-arvind.github.io/Amazon/**](https://official-arvind.github.io/Amazon/)

---

## 📄 License

Open source and available under the [MIT License](LICENSE).
