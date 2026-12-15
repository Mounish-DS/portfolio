<<<<<<< HEAD
# Personal Resume & Biodata Website

A clean, responsive, multi-page personal website built using **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for a college Web Technology laboratory assignment.

## Folder Structure

```text
Assignment 1/
├── index.html          # Home Page (Introduction, Profile Picture, Quick Overview Tabs)
├── resume.html         # Resume Page (Objective, Education, Skills, Projects, Certifications, Achievements)
├── biodata.html        # Biodata Page (Personal Details, Languages, Hobbies, Contact & Form)
├── css/
│   └── style.css       # Shared responsive styles, CSS variables, light/dark themes, print styles
├── js/
│   └── main.js         # jQuery & JavaScript interactivity across all pages
├── images/
│   └── mounish.jpg     # Profile photograph
└── README.md           # Documentation and deployment guide
```

## Key Features

- **Semantic HTML5:** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<address>`, `<time>`, and `<footer>`.
- **Consistent UI & Dark/Light Mode:** Shared navigation bar, typography (`Outfit` + `Inter`), color tokens, and persistent theme toggle (`localStorage`).
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports (`@media` breakpoints at `960px` and `768px`) with a slide-down mobile navigation menu.
- **Interactive JavaScript & jQuery Features:**
  - Dynamic role rotator and tabbed quick-overview panel on `index.html`.
  - Technical skill category filters and animated proficiency bars on `resume.html`.
  - Expandable/collapsible project details (`slideToggle`) and "Expand All" toggle on `resume.html`.
  - Print / Save as PDF support (`window.print()` + `@media print` styling) on `resume.html` and `biodata.html`.
  - Copy-to-clipboard buttons with toast notifications and validated contact form on `biodata.html`.
  - Smooth scroll-to-top button across all pages.

## How to Customize

- Replace `images/mounish.jpg` if you want to change your portrait photograph.
- Edit `index.html`, `resume.html`, or `biodata.html` directly to update any projects, skills, or biodata sections.
- Phone number is intentionally hidden on the public website for privacy.

## Deployment Instructions

### Option 1: GitHub Pages
1. Create a new public repository on GitHub (e.g., `personal-resume-website`).
2. Initialize Git and push your project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal Resume & Biodata website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/personal-resume-website.git
   git push -u origin main
   ```
3. Go to **Repository Settings > Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

### Option 2: Netlify (Drag & Drop or CLI)
1. Sign in at [Netlify](https://app.netlify.com/).
2. Drag and drop the `Assignment 1` project folder directly onto **Sites > Add new site > Deploy manually**.
3. Netlify automatically hosts `index.html` and gives you a live `https://<site-name>.netlify.app` URL.

### Option 3: Vercel
1. Install or run Vercel CLI (`npx vercel`).
2. Run `npx vercel --prod` inside the `Assignment 1` directory and follow the login/project prompts.
=======
# portfolio
A responsive, multi-page personal portfolio website built using HTML, CSS, JavaScript, and jQuery, showcasing my resume, biodata, technical skills, education, projects, and achievements through a clean and professional user interface.
>>>>>>> ea43359fcc41ee9269d3bfde685c7954da4683cf
