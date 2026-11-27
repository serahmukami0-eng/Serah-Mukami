# Serah Mukami — Personal Software Developer Portfolio

> **Software Developer** · *Turning Ideas into Digital Solutions.*

![HTML5](https://img.shields.io/badge/HTML5-Semantic_Markup-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties_%26_Glassmorphism-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Layout-Mobile_%7C_Tablet_%7C_Desktop-0B192C?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-D4AF37?style=flat-square)

---

## 1. Project Overview

This repository contains the source code for **Serah Mukami's Personal Software Developer Portfolio**, built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** inside an organized `portfolio/` architecture.

Designed for technology companies, hiring managers, recruiters, and industrial attachment supervisors, the website communicates technical competence, clean UI/UX architecture, and business-systems thinking without relying on heavy frontend frameworks.

### Key Implemented Features

- **3-Zone Sticky Glassmorphic Header**: Wordmark, smooth-scrolling section navigation with active scroll-spy tracking, primary CV action, and responsive mobile drawer.
- **Interactive Project Showcase & Filtering**: Category tabs (`All`, `Web`, `Software`, `Databases`, `Analytics`, `Networking`, `Placeholders`) plus dynamic Case Study modals.
- **Scroll-Animated Skill Indicators**: `IntersectionObserver`-driven progress bars and numeric counters paired with skill category filters.
- **CV Preview & Download**: Modal CV preview, instant `.txt` resume download generation, and a standalone printable CV page (`portfolio/cv/Serah_Mukami_CV.html`).
- **Real-Time Contact Form Validation**: Field-level validation on input/blur/submit, live character counter (`0 / 500`), accessible ARIA error states, `mailto:` fallback, and copy-to-clipboard email utility.
- **Accessibility & Responsive Design**: Keyboard skip link, focus-managed modals, `prefers-reduced-motion` support, print styles, toast feedback, and floating back-to-top button.

---

## 2. Professional Introduction

- **Name:** Serah Mukami
- **Professional Title:** SOFTWARE DEVELOPER
- **Tagline:** *Turning Ideas into Digital Solutions.*
- **Current Focus:** Software & web development, relational database architecture, data analysis, and business information systems.
- **Placement Goal:** Seeking an **8–12 week full-time 2027 Industrial Attachment** across Kenya.

---

## 3. About the Developer

**Serah Mukami** is a final-semester **Diploma in Business Information Technology (DBIT)** student at **Kabarak University, Nakuru, Kenya (2024 – 2026)**, having previously completed the **Kenya Certificate of Secondary Education (KCSE)**.

Her academic training bridges business operations and information technology—combining desktop and web application programming, relational database normalization (1NF–3NF), quantitative data analysis, and computer networking fundamentals to design practical digital solutions for organizations and small-to-medium enterprises (SMEs).

> *Integrity Note: All qualifications, coursework, and project statuses documented in this portfolio reflect verified DBIT studies and conceptual/academic work, with explicit placeholders reserved for unconfirmed or upcoming items.*

---

## 4. Technical Skills

The following competencies are implemented and interactively filterable inside the **Skills & Competencies** section of the portfolio:

| Category | Skill / Competency | Key Areas Covered | Practical Application |
| :--- | :--- | :--- | :--- |
| **Programming & Web** | **VB.NET** | Event-driven programming, Windows Forms GUI, input validation | Desktop business record systems |
| **Programming & Web** | **HTML5, CSS3 & JavaScript** | Semantic HTML5, responsive CSS3, glassmorphism, DOM manipulation | Web portals & responsive UI design |
| **Programming & Web** | **Desktop Application Programming** | Component architecture, CRUD workflows, error trapping | Internal office software utilities |
| **Programming & Web** | **C Programming Fundamentals** | Procedural logic, control flow, arrays, structured functions | Algorithmic problem solving |
| **Databases & Data** | **SQL & Relational Querying** | `SELECT`, multi-table `JOIN`, `GROUP BY`, subqueries, constraints | Relational querying & data extraction |
| **Databases & Data** | **Database Management & ER Modeling** | ER diagrams, 1NF–3NF normalization, primary/foreign keys | Enterprise information architecture |
| **Databases & Data** | **Data Analysis & Business Intelligence** | Data cleansing, descriptive statistics, pivot analysis, reporting | Business performance evaluation |
| **Productivity & Systems** | **Microsoft Excel & Access** | Financial formulas, `VLOOKUP`, pivot tables, Access forms & reports | SME data management & modeling |
| **Productivity & Systems** | **Business Information Systems** | MIS, ERP, DSS principles, Word & PowerPoint reporting | Aligning IT with business goals |
| **Networking** | **Networking Fundamentals** | OSI 7-layer model, TCP/IP, IPv4 subnetting (VLSM), LAN topologies | Office LAN setup & IT support |

---

## 5. Technologies Used

| Layer | Technology / Tool | Purpose |
| :--- | :--- | :--- |
| **Markup** | HTML5 | Semantic document structure, accessibility landmarks, ARIA roles, modals |
| **Styling** | CSS3 | Custom properties (`:root`), Flexbox & Grid layouts, glassmorphism (`backdrop-filter`), print styles |
| **Interactivity** | Vanilla JavaScript (ES6+) | Navigation scroll-spy, filtering, `IntersectionObserver` animations, form validation, `Blob` CV download |
| **Typography** | Google Fonts | `Plus Jakarta Sans` (UI/headings), `Playfair Display` (editorial quote), `JetBrains Mono` (tabular metrics & stack labels) |
| **Dev & Build Tooling** | Vite (`vite.config.ts`) | Local development server (`port 3000`) and production bundling into `dist/` |

---

## 6. Featured Projects

### Web & System Builds

| Project | Category | Description | Technologies | Repository / Live Link |
| :--- | :--- | :--- | :--- | :--- |
| **TravelNest** | Web | A modern travel agency website offering destinations, tour packages and online booking demonstrations. | HTML, CSS, JavaScript | *[Add link when published]* |
| **Kipnex** | Web | A fashion and accessories business website. | HTML, CSS, JavaScript | *[Add link when published]* |
| **Project X** | Software | A research project management system. | To be confirmed | *[Add link when published]* |
| **Bizinfo Corner** | Web & BI | Business-focused digital platform concept helping emerging entrepreneurs explore business growth and technology adoption. | Web Development, Business Intelligence, Data | *[Conceptual Case Study]* |

### Academic Coursework & Editable Project Slots

In addition to the featured builds above, the portfolio includes five Kabarak University DBIT coursework projects (**Database Management Project**, **VB.NET Desktop Application**, **Microsoft Access Database Project**, **Data Analysis Project**, and **Networking Project**) plus **four editable project placeholder cards** (`Upcoming Project Slot 01–04`) pre-wired to the category filter and Case Study modal for future additions.

---

## 7. Project Folder Structure

```text
.
├── portfolio/
│   ├── index.html                  # Main semantic HTML5 portfolio page
│   ├── css/
│   │   └── style.css               # Pure CSS3 styles, glassmorphism, animations & responsive breakpoints
│   ├── js/
│   │   └── main.js                 # Vanilla JS navigation, filtering, animations, validation & modals
│   ├── images/
│   │   ├── serah-mukami-profile.jpg
│   │   ├── kabarak-campus.jpg
│   │   ├── bizinfo-corner.jpg
│   │   ├── travelnest-showcase.jpg
│   │   ├── kipnex-showcase.jpg
│   │   └── project-x-showcase.jpg
│   ├── assets/
│   │   └── favicon.svg             # Vector SM monogram favicon
│   └── cv/
│       └── Serah_Mukami_CV.html    # Standalone printable Curriculum Vitae page
├── public/                         # Public static assets
├── vite.config.ts                  # Vite configuration serving portfolio/ and bundling static folders
├── tsconfig.json                   # TypeScript/JS lint check configuration
├── package.json                    # Scripts and dev tooling dependencies
├── metadata.json                   # Application metadata
└── README.md                       # Project documentation
```

---

## 8. Installation and Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, or Safari).
- **Optional (for Vite dev/build workflow):** [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`.

### Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-portfolio-repo>.git
cd <your-portfolio-repo>
```

### Install Dependencies (Optional for Vite Build & Dev Server)

```bash
npm install
```

---

## 9. Running the Website Locally

### Option A: Using Vite (Recommended for Development & Production Build)

Start the local development server on port `3000`:

```bash
npm run dev
```

Open your browser at:

```text
http://localhost:3000
```

To verify TypeScript/JS checks and build the production bundle into `dist/`:

```bash
npm run lint
npm run build
npm run preview
```

### Option B: Serving Static Files Directly (Zero-Build)

Because the site is built with pure HTML5, CSS3, and Vanilla JavaScript inside `portfolio/`, you can also serve it with any static server:

- **VS Code Live Server:** Right-click `portfolio/index.html` and select **Open with Live Server**.
- **Python 3 HTTP Server:**

```bash
python3 -m http.server 8080 --directory portfolio
```

Then visit `http://localhost:8080`.

---

## 10. Screenshots

Replace the placeholder paths below after capturing final screenshots of your deployed site:

| View | Screenshot Placeholder |
| :--- | :--- |
| **Desktop Hero & Navigation** | `![Desktop Hero View](./portfolio/images/screenshot-hero-placeholder.png)` |
| **Featured Projects (TravelNest, Kipnex, Project X)** | `![Projects Showcase View](./portfolio/images/screenshot-projects-placeholder.png)` |
| **Animated Skills & Category Tabs** | `![Skills Section View](./portfolio/images/screenshot-skills-placeholder.png)` |
| **Mobile Responsive View & Contact Form** | `![Mobile Responsive View](./portfolio/images/screenshot-mobile-placeholder.png)` |

---

## 11. Contact & Social Media Links

| Channel | Details / Editable Placeholder |
| :--- | :--- |
| **Email** | `mukamiserah4@gmail.com` |
| **Telephone** | `+254 7XX XXX XXX` *(Placeholder — replace before publishing if desired)* |
| **Location** | Kabarak University, Nakuru, Kenya |
| **LinkedIn** | `https://linkedin.com/in/serah-mukami` *(Update to verified profile URL)* |
| **GitHub** | `https://github.com/serahmukami` *(Update to verified profile URL)* |
| **Portfolio URL** | `https://<your-deployed-domain-placeholder>` |

---

## 12. Future Improvements

- Confirm and document the final technology stack and system architecture for **Project X**.
- Add live demo links and GitHub repository URLs for **TravelNest**, **Kipnex**, and upcoming projects in `Upcoming Project Slot 01–04`.
- Connect the validated contact form to a live email delivery service (such as Formspree, EmailJS, or a serverless endpoint) in addition to the `mailto:` fallback.
- Add verified professional certifications and seminar credentials as they are completed.
- Provide a pre-formatted downloadable `.pdf` CV alongside the existing printable HTML CV and `.txt` export.
- Update placeholder school/telephone details once finalized for public distribution.

---

## 13. License

This project is open source and available under the **MIT License**.

```text
MIT License

Copyright (c) 2026 Serah Mukami

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
