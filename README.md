# Skyinten Clone (Skyinten Technologies Pvt. Ltd.)

A full-fidelity clone of **Skyinten** (https://skyinten.com/), the online tech career accelerator platform offering courses, Hackathon Hero, performance-based internships, and mentorship.

## 🚀 Key Features & Functionality

1. **Course Exploration & Category Filtering**
   - Dynamic course catalog covering Full-Stack Web Development, Applied AI & Robotics, Data Analytics & BI, and Cloud & DevOps.
   - Live category tabs (`All`, `Web Development`, `AI & Robotics`, `Data Analytics`, `Cloud & DevOps`).
   - Detailed course previews with pricing, discount calculation, duration, curriculum modules, and verified perks.

2. **Flagship "Hackathon Hero 2026"**
   - Interactive Hackathon registration portal with track selection (AI Agents, Microservices & FinTech, Computer Vision, Open Innovation).
   - Team or solo entry submissions with confirmation kit triggers.

3. **Performance-Based Internship Acceleration System**
   - 3-step structured timeline (`Master Curriculum`, `Capstone & Benchmark Evaluation`, `Placement & Industry Onboarding`).
   - Corporate hiring partner recruitment inquiry form.

4. **Student Authentication & Dashboard**
   - User Sign Up and Login modals with local session state persistence (`localStorage` & server database).
   - Dynamic Student Dashboard:
     - Real-time enrolled courses and progress tracking.
     - Hackathon entry confirmations.
     - Internship Readiness Benchmarking (progress meters, attendance checks, and interview scheduling).

5. **Instant Enrollment & Checkout**
   - 1-click modal enrollment calculating discounted fees with digital access unlocked immediately.
   - In-memory & file-persisted storage (`data.json`).

6. **Interactive Support & Legal Policies**
   - Contact form with subject classification and instant submission feedback.
   - Comprehensive modals for:
     - **7-Day Refund Policy** (<25% course consumption).
     - **Digital Delivery Terms** (Instant access, lifetime updates).
     - **Privacy Policy** (`privacy@skyinten.com`).
     - **Terms of Service**.

7. **Modern Tech Design System**
   - Dark mode cyberpunk aesthetics inspired by high-end tech accelerators.
   - Glassmorphism, glow orbs, CSS grid, responsive layout across mobile and desktop.

---

## 🛠️ Tech Stack
- **Backend:** Node.js & Express.js REST API
- **Frontend:** Vanilla JavaScript (ES6+), HTML5, Custom CSS3 with CSS variables
- **Data Store:** JSON-based persistence (`data.json`)
- **Icons & Fonts:** FontAwesome 6, Plus Jakarta Sans & Space Grotesk

---

## 🏃 Running the Application

1. **Start the server:**
   ```bash
   node server.js
   ```

2. **Open in browser:**
   ```
   http://localhost:3000
   ```
