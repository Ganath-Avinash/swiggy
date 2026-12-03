# Swiggy Campus Pool - v1

A group-order aggregation and scheduled delivery platform designed to connect university campuses with city restaurants through shared logistics and dynamic cost distribution.

[![React](https://img.shields.io/badge/React-18.3.1-black?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-black?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0.0-black?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Supported-black?style=flat-square)](https://web.dev/progressive-web-apps/)
[![Vercel Deployment](https://img.shields.io/badge/Deployment-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)

---

## Overview

University campuses and student residences located outside city limits face persistent food delivery challenges:
- High distance surcharges (frequently exceeding ₹150–₹300 per order).
- Delivery partner shortages and route unviability for individual meal drops.
- High minimum order thresholds that penalize single orders.

**Swiggy Campus Pool** addresses these issues through batched, scheduled delivery slots. Orders from partnered city kitchens are consolidated into a single vehicle run and dispatched to a designated campus pickup hub (such as the Hostel Gate). The logistics cost is distributed dynamically across all participants, reducing individual delivery fees to as low as ₹10.

---

## Core System Features

### 1. Dynamic Shared Delivery Fee
The fixed city transit expense (baseline ₹500) is divided equally among all students participating in the delivery slot, subject to a minimum floor price of ₹10.

| Participating Students | Delivery Fee per Student | Effective Savings vs. Individual Delivery (₹150+) |
|:---:|:---:|:---:|
| 10 (Activation Threshold) | ₹50.00 | 66.7% |
| 15 | ₹33.33 | 77.8% |
| 20 | ₹25.00 | 83.3% |
| 30 | ₹16.67 | 88.9% |
| 40 | ₹12.50 | 91.7% |
| 50+ | ₹10.00 (Protected Floor) | 93.3%+ |

### 2. Threshold-Based Activation and Queue Mechanics
- **Risk-Free Pre-Join**: Students select items and join the pool with no immediate charge.
- **Activation Gate**: A minimum cohort of 10 students triggers the delivery slot and opens a 15-minute confirmation countdown.
- **Waitlist Reallocation**: Unconfirmed orders after 15 minutes are automatically transferred to waitlisted students, preserving slot viability.

### 3. Curated Travel-Optimized Menu
- Partner restaurants include Biryani House, Spice Express, and City Food Corner.
- Filtering by dietary preference (Vegetarian and Non-Vegetarian) and item category.
- Focus on menu items that maintain quality and temperature over extended transit times.

### 4. Seven-Stage Order Lifecycle Tracking
Simulated real-time status progression from preparation to campus handover:
1. Order confirmed
2. Orders sent to restaurants
3. Food being prepared
4. Bulk pickup in progress
5. Vehicle on the way to campus
6. Reached campus collection point
7. Ready for pickup

### 5. Secure OTP Campus Collection
Consolidated orders arrive at a centralized campus drop point (Hostel Gate). Students present a unique 4-digit One-Time Password (OTP) to authenticate pickup and eliminate order confusion.

### 6. Interactive Presentation and Simulation Controls
A built-in demonstration panel allows presenters to evaluate edge cases and user journeys:
- Cohort increments (+1, +3, +10 students) to illustrate real-time fee scaling.
- Slot lifecycle simulations (manual cutoff, 15-minute expiration, and step-by-step tracking advancement).
- Audio feedback synthesized via the Web Audio API.
- Embedded pitch sequence for structured demonstrations.

### 7. Progressive Web App (PWA) Architecture
- Fully installable across mobile and desktop environments via web application manifest.
- Service worker implementation (`sw.js`) providing offline asset caching and shell resilience.

---

## Mathematical Formulation

The delivery fee per student, $F(n)$, as a function of the pool size $n$, is defined as:

$$F(n) = \max\left(10, \; \frac{500}{n}\right) \quad \text{for } n \ge 1$$

Where:
- $500$ represents the baseline city dispatch cost in INR (₹).
- $n$ represents the total count of joined students ($n \ge 10$ required for dispatch activation).
- $10$ represents the protected minimum fee in INR (₹).

---

## Technical Stack

| Category | Technology | Usage |
|:---|:---|:---|
| **Frontend Framework** | React 18 (`react`, `react-dom`) | UI components, state management (`useState`, `useEffect`, `useMemo`) |
| **Tooling & Bundler** | Vite 6 (`vite`, `@vitejs/plugin-react`) | Development server and production build bundling |
| **Styling** | Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`) | Utility classes and layout configuration |
| **Design System** | Custom CSS Variables | Brand typography (Outfit, DM Sans), color tokens, micro-animations |
| **Iconography** | Lucide React (`lucide-react`) | System UI icons |
| **Audio** | Web Audio API | In-browser synthesis for feedback tones |
| **Hosting & CI** | Vercel | Single-page application routing and deployment |

---

## Repository Structure

```plaintext
swiggy/
├── public/
│   ├── campus-pool-icon.svg   # Vector brand icon
│   ├── manifest.webmanifest   # PWA application manifest
│   └── sw.js                  # Service worker for offline caching
├── src/
│   ├── App.jsx                # Application views, state machines, and demo controls
│   ├── index.css              # Typography, CSS variables, and component styles
│   └── main.jsx               # React DOM hydration and service worker registration
├── index.html                 # Application entry page and font imports
├── package.json               # Dependency definitions and build scripts
├── vercel.json                # Production deployment and URL rewrite rules
├── vite.config.js             # Vite build and plugin configurations
└── README.md                  # System documentation
```

---

## Demonstration Workflow

To inspect the primary user journey using the presentation tools:

1. **Item Selection**: Select dishes from the Home or Menu views.
2. **Queue Entry**: Select **Review & join** to enter the pre-activation queue (initialized at 7 students).
3. **Threshold Trigger**: In **Demo Mode**, select **+3 Students** to achieve the 10-student requirement. The view updates to the active confirmation screen.
4. **Fee Reduction**: Select **+10 Students** to observe the delivery fee adjust downward.
5. **Checkout**: Select **Confirm & Pay** to simulate order confirmation and generate an Order ID.
6. **Logistics Tracking**: Select **Next tracking step** in the demo panel to advance through transit milestones until reaching the campus collection point.
7. **Order Verification**: Enter the assigned 4-digit code (default: `4826`) on the pickup screen to confirm receipt.

---

## Local Development

### Prerequisites
- Node.js (version 18.0.0 or higher)
- npm, pnpm, or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/swiggy-campus-pool.git
   cd swiggy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173`.

4. Compile for production:
   ```bash
   npm run build
   ```

5. Preview the production build:
   ```bash
   npm run preview
   ```

---

## Deployment

The project contains pre-configured routing rules for Vercel in [`vercel.json`](file:///c:/Main/College/College_Stuff/SEM-6/Swiggy/Project/swiggy/vercel.json):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Deployments can be executed directly through the Vercel CLI or via GitHub repository integration.

---

## Future Enhancements

- **Secondary Meal Slots**: Scheduling for afternoon lunch cohorts.
- **Hostel-Level Micro-Pools**: Sub-clustering by residence hall or block for targeted handovers.
- **Fleet Telemetry**: Real-time GPS mapping during transit from city kitchens.
- **Campus Meal Pass**: Monthly pooling subscription plans for recurring users.
- **Multi-Campus Scaling**: Federation across adjacent university facilities.

---

## License and Attribution

This repository is an academic prototype developed for demonstration and concept evaluation purposes.  
All third-party trademarks, logos, and brand names remain the property of their respective owners.
