# 🍽️ Swiggy Campus Pool

> **"Get your city food cravings delivered to campus, together."**  
> A product concept and interactive presentation prototype designed to bring top-rated city dining to university campuses through scheduled group pooling and shared delivery logistics.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Ready-FC8019?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

---

## 📌 Executive Summary

Many higher education institutions and residential university campuses are situated on city outskirts, several kilometers away from major culinary hubs. For students, ordering from city hotspots typically involves:
- **Prohibitive Individual Delivery Costs**: Long-distance trip surcharges ranging from ₹150 to ₹300+ per order.
- **Delivery Partner Shortages**: Reluctance from delivery executives to travel isolated routes for single-meal orders.
- **High Minimum Order Value (MOV) Barriers**: Inability to order small cravings or single dishes without paying extra penalties.

**Swiggy Campus Pool** solves this by aggregating campus orders into batched, scheduled delivery windows. A single vehicle collects orders from partnered city kitchens and delivers them to a central on-campus distribution point (e.g., Hostel Gate). The city trip fee is dynamically split across all participating students, bringing the individual delivery cost down to as low as **₹10**.

---

## 🚀 Key Features & Highlights

### 1. Dynamic Shared Delivery Fee (Sliding Fee Meter)
* As more students join the active pool, the fixed city logistics cost (₹500 baseline) is shared equally among participants.
* Protected floor fee of **₹10** per student.
* Real-time visual fee meter and progress bar showcasing immediate savings.

| Participating Students | Delivery Fee per Student | Effective Savings vs Solo Trip (₹150+) |
|:----------------------:|:------------------------:|:--------------------------------------:|
| 10 *(Minimum Threshold)* | ₹50.00 | **~66%** |
| 15 | ₹33.33 | **~78%** |
| 20 | ₹25.00 | **~83%** |
| 30 | ₹16.67 | **~89%** |
| 40 | ₹12.50 | **~92%** |
| 50+ | **₹10.00** *(Floor Minimum)* | **~93%+** |

### 2. Zero-Risk Queue & Threshold Activation
* **No Upfront Payment Required**: Students select dishes and join the queue without paying immediately.
* **10-Student Activation Threshold**: Once 10 students join, the delivery slot is officially activated and a **15-minute confirmation countdown** begins.
* **Waitlist Auto-Replacement**: If a student fails to confirm within the 15-minute window, their spot is seamlessly offered to waitlisted students so the group trip remains viable.

### 3. Curated Travel-Friendly Menus
* Features partner kitchens (*Biryani House*, *Spice Express*, *City Food Corner*).
* Filter by dietary preferences (Veg / Non-Veg) and categories (Biryani, Meals, Rolls, Snacks, Desserts).
* Prioritizes travel-tested dishes engineered to retain flavor and warmth across longer transits.

### 4. 7-Stage End-to-End Order Tracking
Visual, multi-stage delivery route showing order transit from the city kitchens to campus:
1. `Order confirmed`
2. `Orders sent to restaurants`
3. `Food being prepared`
4. `Bulk pickup in progress`
5. `Vehicle on the way to campus`
6. `Reached campus collection point`
7. `Ready for pickup`

### 5. Secure 4-Digit OTP Campus Pickup
* Orders are consolidated at a designated campus drop point (e.g., **Hostel Gate Collection Desk**).
* To prevent mix-ups and ensure secure handoffs, students present a unique 4-digit OTP code to claim their order.

### 6. Interactive Presentation & Pitch Simulator
Built-in evaluation panel designed for presentations, live demos, and pitch evaluations:
* **One-Click Crowd Simulation**: Inject `+1`, `+3`, or `+10` students into the pool to witness the live fee drop.
* **State Controls**: Simulate cutoffs, test the 15-minute timer expiration, or immediately trigger next tracking stages.
* **Audio Synthesizer**: Web Audio API frequency tones for real-time interaction feedback.
* **Built-in Presentation Script**: Step-by-step cue card for live demonstrator walkthroughs.

### 7. Progressive Web App (PWA) Capabilities
* Installable directly on mobile and desktop via `manifest.webmanifest`.
* Offline caching via Service Worker (`sw.js`).
* Native-like mobile experience with customized Swiggy brand styling (`#fc8019`).

---

## 🧮 Mathematical Model: Dynamic Fee

The delivery fee per student \(F(n)\) for a pool of \(n\) participants is computed using:

$$F(n) = \max\left(10, \; \frac{500}{n}\right)$$

Where:
* $500$ = Fixed city vehicle transit cost in INR (₹)
* $n$ = Total number of students joined in the pool ($n \ge 10$ for activation)
* $10$ = Minimum fee floor in INR (₹)

---

## 🏗️ Project Architecture & Directory Structure

```plaintext
swiggy/
├── public/
│   ├── campus-pool-icon.svg   # Swiggy Campus Pool branded vector favicon
│   ├── manifest.webmanifest   # PWA manifest configuration
│   └── sw.js                  # Service Worker for offline asset caching
├── src/
│   ├── App.jsx                # Core application logic, screens & demo controller
│   ├── index.css              # Custom CSS design system, typography & animations
│   └── main.jsx               # React DOM entry point & Service Worker registration
├── index.html                 # HTML shell with Google Fonts (Outfit & DM Sans)
├── package.json               # NPM package manifest & scripts
├── vercel.json                # Vercel deployment configuration & SPA rewrites
├── vite.config.js             # Vite 6 config with React & Tailwind CSS plugins
└── README.md                  # Project documentation
```

---

## 💻 Tech Stack

| Layer | Technology | Description |
|:---|:---|:---|
| **Frontend Library** | [React 18](https://react.dev/) | Component architecture, hooks (`useState`, `useEffect`, `useMemo`) |
| **Bundler & Tooling** | [Vite 6](https://vitejs.dev/) | Next-generation frontend build tooling and HMR |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern utility-first CSS framework with `@tailwindcss/vite` |
| **Icons** | [Lucide React](https://lucide.dev/) | Clean, consistent SVG icon set |
| **Design System** | Custom CSS Variables | Swiggy Brand Palette (`#fc8019`), Outfit & DM Sans typography |
| **Audio** | Web Audio API | Client-side synthesized feedback tones |
| **Deployment** | [Vercel](https://vercel.com/) | Continuous deployment with Single Page Application rewrites |

---

## 📋 Step-by-Step Demo Walkthrough

When presenting or testing the prototype, use the built-in **Demo Mode** drawer (top-right of screen) with the following flow:

1. **Explore Menu**: Browse the curated city dishes on the Home page, select an item (e.g. *Chicken Biryani* or *Veg Fried Rice*), and adjust quantities.
2. **Review & Pre-Join**: Click **"Review & join"** to enter the campus queue (starts at default 7 students).
3. **Trigger Pool Activation**: Open **Demo Mode** and click **"+3 Students"** to reach 10 students. The slot activates immediately with celebration confetti.
4. **Demonstrate Fee Reduction**: Click **"+10 Students"** in the Demo Panel to watch the per-student fee drop dynamically to ₹25.
5. **Confirm Order**: Review the itemized bill and click **"Confirm & Pay"** to generate an Order ID.
6. **Advance Route Tracking**: Use **"Next tracking step"** in the Demo Panel to advance the order journey from kitchen preparation to vehicle transit and Hostel Gate arrival.
7. **Verify Pickup**: When arrived, switch to the Pickup Screen, input the 4-digit demo OTP (`4826`), and verify the order.

---

## ⚙️ Installation & Local Setup

### Prerequisites
* [Node.js](https://nodejs.org/) (version `18.0.0` or higher recommended)
* `npm` or `pnpm` / `yarn`

### Quick Start

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/swiggy-campus-pool.git
   cd swiggy
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build locally**:
   ```bash
   npm run preview
   ```

---

## ☁️ Deployment

The repository is configured for one-click deployment on **Vercel** via [`vercel.json`](./vercel.json):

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

Simply connect the repository to your Vercel dashboard and deploy.

---

## 🔮 Future Roadmap

- [ ] **Afternoon Lunch Slot**: Extending pool scheduling to lunch hours.
- [ ] **Hostel & Wing Grouping**: Sub-pools grouped by hostel block or floor for faster local drop-offs.
- [ ] **Live Telemetry & Fleet Tracking**: Real-time GPS vehicle tracking during the city-to-campus transit.
- [ ] **Campus Dining Pass / Subscription**: Discounted monthly pooling plans for regular campus diners.
- [ ] **Cross-Campus Expansion**: Scaling the pooling architecture to neighboring colleges and universities.

---

## 📄 License & Attribution

This project is a concept prototype created for academic and demonstration purposes.  
All brand trademarks, logos, and identities belong to **Bundl Technologies Pvt. Ltd. (Swiggy)**.
