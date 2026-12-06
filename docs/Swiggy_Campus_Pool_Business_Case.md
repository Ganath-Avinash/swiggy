# Swiggy Campus Pool — Business Case & Strategic Impact Analysis

**Prepared for:** Swiggy Product & Growth Evaluation  
**Campus Pilot:** Amrita Vishwa Vidyapeetham, Chennai Campus (Vengal, 25 km radius)  
**Authors:** Ganath Avinash (`ganathavinash.gr@gmail.com`) & Mithra (`mithu16905@gmail.com`)  
**Repository:** [github.com/mithra163/swiggy](https://github.com/mithra163/swiggy)

---

## 1. Executive Summary (Why This Matters for Swiggy's Business)

Across India, hundreds of residential engineering, medical, and university campuses sit **12–25 km outside city cores**. Today, these campuses are **delivery dead zones** for Swiggy Food and Swiggy Instamart: individual 45–60 minute trips require ₹150–₹300+ in delivery fees, suffer low rider willingness-to-accept, and yield negative unit economics on small single-student baskets (₹150–₹250).

**Swiggy Campus Pool** converts structurally unprofitable long-distance single orders into **high-margin, zero-loss scheduled batch runs** by combining **demand aggregation (10+ student minimum gate)**, **dynamic cost-splitting (`max(₹10, ₹500 / n)`)**, **dual-channel bundling (Swiggy Food + Swiggy Instamart)**, and **organic peer-driven viral growth inside hostels**.

> **Core Business Thesis:** Instead of subsidizing long-distance unit economics out of Swiggy's pocket, Campus Pool turns every student into a **zero-CAC growth evangelist**: each additional hostel mate who joins lowers everyone's delivery fee toward the ₹10 floor—while guaranteeing Swiggy 100% route profitability before a single kitchen fires an order.

---

## 2. The Business Problem & Market Opportunity

### 2.1 Why Remote Campuses Are Underserved Today
1. **Broken Single-Order Unit Economics**: A 20–25 km round-trip takes 50–70 minutes of rider time. A single ₹200 biryani order cannot absorb ₹180+ in rider payout, fuel, and deadhead return cost.
2. **Deadhead Return & Rider Rejection**: Riders avoid outer-ring campus drops because return trips yield zero orders, creating high cancellation rates and SLA breaches.
3. **Lost Lifetime Value (LTV)**: Residential college students (ages 18–23) are Swiggy's highest-LTV future urban professionals. Failing to serve them during 4 years of hostel life surrenders early habit formation.

### 2.2 Addressable Campus Segment (Pilot Grounded in Amrita Vengal)
- **Pilot Campus:** Amrita Vishwa Vidyapeetham, Chennai Campus (Vengal — `13.2461° N, 80.0263° E`), 14–22 km from Thiruvallur, Siruniam, Redhills, Pattabiram, and Avadi commercial corridors.
- **Captive Hostel Density:** 1,500–3,500+ students living within a single gated drop point (Hostel Gate), ordering heavily in the **7:00–8:00 PM** evening/night window.
- **Replicability:** Hundreds of peri-urban campuses nationwide (VIT, SRM, BITS, NITs, IIITs, Amrita campuses, and medical colleges) share identical geography and hostel demand spikes.

---

## 3. How Every Implemented Feature Directly Drives Swiggy's Business Metrics

*(70% Business Impact Breakdown — Mapping Product Implementation to P&L Levers)*

### 3.1 Minimum 10-Student Activation Gate + Smart Cancel Rule → **Zero Unprofitable Runs**
- **What we implemented:** Students browse and tap **Join Campus Queue** with ₹0 upfront payment. Delivery only triggers once **≥ 10 students** join; if the queue is `< 10` at cutoff, the slot auto-cancels with zero charge and zero dispatch.
- **Business Impact:**
  - **Eliminates negative-margin dispatches:** Swiggy never dispatches a 25 km trip below breakeven (`10 × ₹50 = ₹500` covers the baseline long-distance dispatch cost).
  - **Removes student hesitation (Frictionless Top-of-Funnel):** Because joining costs ₹0 upfront, queue participation rates rise dramatically compared to prepaid group orders.

### 3.2 Dynamic Shared Fee (`max(₹10, ₹500 / n)`) → **Near-Zero CAC Viral Growth Loop**
- **What we implemented:** Live Fee Meter showing fee dropping in real time (`10 → ₹50`, `20 → ₹25`, `40 → ₹12.50`, `50+ → ₹10 floor`), Milestone Badges (`"Unlocked: fee below ₹30!"`), and a Live Hostel Activity Feed showing peers joining.
- **Business Impact:**
  - **Students become Swiggy's sales force (CAC ≈ ₹0):** A student facing a ₹50 fee actively messages hostel WhatsApp groups and floor mates to get the fee down to ₹10–₹25.
  - **Surplus Economics Above 50 Students:** At `60` students paying the `₹10` floor, Swiggy collects `₹600` (`+₹100` surplus over the ₹500 base trip), funding a second cargo van, rider distance bonus, or net platform contribution margin.

### 3.3 Combining Swiggy Food + Swiggy Instamart (≤ 25 km) → **Higher AOV & Cross-Channel Margin**
- **What we implemented:** A unified catalog & cart merging **Swiggy Food** (Biryani, Parotta, Shawarma, Meals, Boxed Desserts) and **Swiggy Instamart** (Maggi multipacks, Cold Coffee, Chips, Ice Cream tubs in dry-ice, Milk Tetra, Fruits, Hostel Hygiene Kits) within 25 km on one shared vehicle trip.
- **Business Impact:**
  - **Blended Gross Margin Uplift:** Food-only orders carry thin margins; bundling high-velocity **Instamart FMCG snacks, beverages, and impulse items** on the *same* already-paid vehicle run boosts **Average Order Value (AOV)** by 35–60% with near-zero incremental logistics cost.
  - **Habit Cross-Pollination:** Students who open the app for dinner biryani discover Instamart hostel essentials, driving repeat weekly engagement.

### 3.4 Fixed Night Slot (7:00–8:00 PM) + Travel-Friendly Menu → **Fleet Efficiency & Lower Refunds**
- **What we implemented:** Single high-demand Night Slot (`7:00–8:00 PM`), skipping low-density morning hours, paired with an honest `"Best for travel-friendly items"` tag (excluding soggy fries/burgers).
- **Business Impact:**
  - **Predictable Kitchen Batching:** Partner restaurants prepare 15–50 orders in one predictable pre-peak/peak batch instead of ad-hoc tickets, improving restaurant throughput and partner retention.
  - **Drastically Reduced Refund/Complaint Leakage:** Setting honest temperature expectations and curating travel-resilient SKUs prevents "cold fries" refund claims that normally erode food-delivery margins.

### 3.5 15-Minute Confirm Window + Waitlist Reallocation → **Protected Dispatch Utilization**
- **What we implemented:** Once 10+ students join, a 15-minute confirmation countdown activates; unconfirmed spots automatically pass to waitlisted students (pool buffer of 12–15+ students).
- **Business Impact:**
  - **Zero Last-Minute Dropoff Loss:** Prevents 2–3 flaky dropouts from dragging a 10-student batch below breakeven right before kitchen firing.

### 3.6 Labelled Containers + Single Hostel Gate OTP Drop → **10x Last-Mile Density**
- **What we implemented:** Student onboarding captures **Name, Phone, Hostel Block, Room Number**, generating an **Insulated Container Label (`Name · Hostel · Room · Order ID`)** and a **4-digit OTP** for centralized Hostel Gate handover.
- **Business Impact:**
  - **1 Stop Instead of 40 Doorsteps:** A rider/van completes 30–50 deliveries in a single 10-minute Hostel Gate handover window instead of spending 3 hours navigating campus blocks, cutting per-order last-mile handover cost by >85%.

---

## 4. Unit Economics Model (Illustrative Batch P&L — 25 km Trip)

| Metric | Standard Single Order (Today) | Campus Pool: 10 Students (Breakeven) | Campus Pool: 25 Students (Typical) | Campus Pool: 50 Students (Target) |
|---|---:|---:|---:|---:|
| **Orders per Vehicle Run** | 1 | 10 | 25 | 50 |
| **Avg. Basket (Food + Instamart)** | ₹220 | ₹240 | ₹275 | ₹290 |
| **Gross Merchandise Value (GMV)** | ₹220 | ₹2,400 | ₹6,875 | ₹14,500 |
| **Delivery Fee Paid by Student** | ₹180 (Unviable) | ₹50 | ₹20 | ₹10 (Floor) |
| **Total Delivery Pool Collected** | ₹180 | ₹500 | ₹500 | ₹500 (+₹100/10 extra) |
| **Vehicle / Rider Trip Cost (25 km)** | ₹220 | ₹500 (Van/Bulk Bike) | ₹500 | ₹500 |
| **Net Delivery Subsidy Needed** | **-₹40 (Loss)** | **₹0 (Breakeven)** | **₹0 (Breakeven)** | **₹0 (Self-sustaining)** |
| **Est. Commission + Instamart Margin (~22%)** | ₹48 | ₹528 | ₹1,512 | ₹3,190 |
| **Net Contribution Before Overheads** | **+₹8 (Often Negative)** | **+₹528** | **+₹1,512** | **+₹3,190** |

*Key Insight:* Moving from **1 order/trip** to **25–50 batched orders/trip** transforms a negative-margin 25 km zone into a **₹1,500–₹3,190+ contribution-profit corridor per single evening run**.

---

## 5. Swiggy MCP & Technical Scalability

- **Swiggy MCP Integration Architecture:** Built a dedicated Swiggy MCP adapter (`src/services/swiggyMcp.js`) aligned with Swiggy Builders Club's official Streamable HTTP MCP endpoints (`https://mcp.swiggy.com/food` and `https://mcp.swiggy.com/im`) using OAuth 2.1 PKCE.
- **Why This Matters Strategically:** As Swiggy expands agentic commerce via Swiggy MCP, Campus Pool demonstrates a **B2C group-logistics layer** on top of Swiggy's native restaurant search and Instamart product APIs—enabling instant campus geofence discovery (`≤ 25 km`), unified cart assembly, and scheduled slot dispatch without rebuilding core catalog infrastructure.

---

## 6. Phased Rollout & KPIs to Track

1. **Weeks 1–2 (Amrita Vengal Pilot):** Launch 1 Night Slot (7–8 PM) with 5–6 food kitchens + 2 Instamart pods within 25 km and 1 Hostel Gate pickup coordinator.
2. **Primary Business KPIs:**
   - **Slot Activation Rate:** % of nights reaching `≥ 10` students before cutoff (Target: `> 85%`).
   - **Confirmation Conversion Rate:** % of pre-joined students completing payment inside the 15-min window (Target: `> 88%`).
   - **Instamart Attach Rate:** % of Food orders adding at least 1 Instamart snack/beverage SKU (Target: `> 35%`).
   - **Pool Density:** Average students per night run (Target: `25+`, driving fee ≤ ₹20).
   - **Organic K-Factor:** New student signups driven by peer hostel referrals per slot.
3. **Scale-Up (Months 2–6):** Unlock Afternoon Lunch Slot (`Phase 2`), Hostel-Block Leaderboards, Monthly Campus Pool Pass (recurring subscription revenue), and replicate across 20+ outer-city campuses across Tamil Nadu & India.
