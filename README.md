# Swiggy Campus Pool

A group-order aggregation and scheduled batch delivery platform connecting remote university campuses (up to 25 km outside city centers) with **Swiggy Food** and **Swiggy Instamart** through dynamic shared logistics.

---

## 1. Business Case

Residential campuses situated 12–25 km from urban restaurant corridors are currently delivery dead zones. Single orders incur ₹150–₹300+ in transit costs, riders reject deadhead return trips, and small student baskets generate negative unit economics.

**Swiggy Campus Pool** turns unprofitable outer-city demand into guaranteed, zero-loss batch runs:

- **Zero-Loss Dispatch Gate:** Trips activate only when **10 or more students** join the queue (`10 × ₹50 = ₹500` baseline dispatch breakeven). Slots under 10 students auto-cancel with zero charge.
- **Zero-CAC Viral Loop:** Delivery cost splits dynamically (`max(₹10, ₹500 / n)`), motivating students to invite hostel mates to drop their own fee from ₹50 down to the **₹10 minimum floor**.
- **Higher AOV & Blended Margin:** Combining **Swiggy Food** (travel-friendly meals) and **Swiggy Instamart** (snacks, beverages, daily essentials) on the same shared vehicle increases basket size and gross margin with zero extra logistics trips.
- **10x Last-Mile Density:** Orders arrive at a single **Hostel Gate** pickup hub in labelled containers (`Name · Hostel · Room · Order ID`) verified by 4-digit OTP.
- **Surplus Above 50 Students:** Pool contributions beyond 50 students at ₹10 fund additional vehicles or rider incentives.

**Business Case Resources:**
- **Presentation Deck (PPT):** `[Add PPT Link Here]`
- **Detailed Business Case (DOCX):** [`docs/Swiggy_Campus_Pool_Business_Case.docx`](./docs/Swiggy_Campus_Pool_Business_Case.docx)
- **Detailed Business Case (Markdown):** [`docs/Swiggy_Campus_Pool_Business_Case.md`](./docs/Swiggy_Campus_Pool_Business_Case.md)

---

## 2. Prototype Case

The interactive web prototype models the end-to-end student experience scoped to **Amrita Vishwa Vidyapeetham, Chennai Campus (Vengal)** within a **25 km** radius:

- **Student Onboarding & Container Labelling:** Captures student name, 10-digit mobile number, college, hostel block, and room number to generate physical container labels.
- **Interactive 25 km Campus Map:** Built with **Leaflet + OpenStreetMap** centered on Amrita Chennai (`13.2461° N, 80.0263° E`), displaying nearby Food kitchens and Instamart pods with radius filters (`≤ 5 km`, `≤ 15 km`, `≤ 25 km`).
- **Unified Food + Instamart Cart:** Combines travel-friendly dishes and hostel essentials into one shared Night Slot (`7:00–8:00 PM`) queue.
- **Live Queue, 15-Min Confirm & OTP Handover:** Includes a **Demo Mode** panel with an **Auto-Stream Students Joining** simulator (`₹50 → ₹10`), 15-minute confirmation timer, waitlist reallocation / cutoff cancellation edge cases, 7-stage transit timeline, and OTP (`4826`) pickup verification.
- **Swiggy MCP Adapter:** Structured in [`src/services/swiggyMcp.js`](./src/services/swiggyMcp.js) for `https://mcp.swiggy.com/food` and `https://mcp.swiggy.com/im` with automatic fallback to the curated 25 km Amrita dataset.

**Prototype Links:**
- **3-Minute Demo Video:** `https://youtu.be/AomeUBQujVY`
- **Live Deployed Site:** `https://swiggy-gamma-six.vercel.app/`

---

## 3. Tech Stack Used

- **Frontend:** React 18, Vite 6
- **Styling:** Tailwind CSS v4, Custom CSS Design System (`Poppins`, `Figtree`, `Inter`)
- **Maps & Icons:** Leaflet, OpenStreetMap, Lucide React
- **Integration Layer:** Swiggy MCP JSON-RPC 2.0 Adapter (`Food` & `Instamart` schemas)
- **Deployment & PWA:** Vercel, Service Worker + Web App Manifest

---

## 4. About This Project & How to Run Locally

### About
This project was designed and built as a product & engineering case study demonstrating how scheduled cohort batching can unlock remote university campuses sustainably for Swiggy Food and Swiggy Instamart.

### Prerequisites
- Node.js 18+ and `npm`

### Run Locally
```bash
git clone https://github.com/mithra163/swiggy.git
cd swiggy
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## 5. Copyright & Attribution

Copyright (c) 2026 **H Mithra** ([mithu16905@gmail.com](mailto:mithu16905@gmail.com) · [github.com/mithra163](https://github.com/mithra163)) and **Ganath Avinash G R** ([ganathavinash.gr@gmail.com](mailto:ganathavinash.gr@gmail.com) · [github.com/Ganath-Avinash](https://github.com/Ganath-Avinash)). All rights reserved for the Campus Pool prototype architecture, source code, and business case documentation.

**Third-Party Attribution:** Swiggy name, logos, Food and Instamart trademarks, product imagery, and Swiggy MCP schemas remain the intellectual property of **Swiggy (Bundl Technologies Pvt. Ltd.)** ([swiggy.com](https://www.swiggy.com)). Map tiles and geographic data are provided by **OpenStreetMap contributors**.
