# D M Keshika Sathsara Dulanjith - Portfolio

This is a high-performance, modular, and responsive personal portfolio website built with **Astro** and **Vanilla CSS**. It positions the owner as a credible "Electrical/Information Engineering student transitioning into quantum software & quantum computing."

## Tech Stack
* **Core:** Astro (Static Site Generator)
* **Styling:** Custom CSS variables & layout utilities (Tailwind-free)
* **Data Layer:** Astro Content Collections (type-safe markdown content validation)
* **Equations:** MathJax Integration (LaTeX support)

---

## Project Structure

```
├── public/
│   ├── Profile_Photo.jpeg       # Profile photo served as a static asset
│   └── resume.pdf               # Placeholder for CV (replace this file with your PDF!)
├── src/
│   ├── content/
│   │   ├── config.ts            # Schema configuration for projects
│   │   └── projects/            # Markdown files for projects (modular)
│   │       ├── foe-timetable-scheduler.md
│   │       └── quantum-computing-zone.md
│   ├── layouts/
│   │   └── Layout.astro         # Main shell with header, footer, SEO tags, and MathJax
│   ├── pages/
│   │   ├── index.astro          # Homepage (Hero, About, Skills Snapshot)
│   │   ├── projects/
│   │   │   └── index.astro      # Interactive projects listing (search & filter UI)
│   │   └── blog/
│   │       └── [slug].astro     # Dynamic write-up pages (case study template)
│   └── styles/
│       └── global.css           # Global stylesheet with dark quantum variables
├── astro.config.mjs             # Astro config
├── package.json                 # Dependency list
└── tsconfig.json                # TypeScript config
```

---

## How to Add a New Project

Adding a new project case study does not require editing any page markup. You only need to drop a new markdown file into the `src/content/projects/` directory.

### Step 1: Create a Markdown File
Create a new file in `src/content/projects/your-project-slug.md`.

### Step 2: Fill in the Frontmatter (Metadata)
Every project markdown file must begin with a frontmatter block (enclosed in `---`). It is validated against the schema defined in `src/content/config.ts`:

```yaml
---
title: "Project Name"
tagline: "One-line catchy tagline of the project"
category: "Quantum Computing" # e.g. Quantum Computing, Software Engineering, Hardware
tech: ["Qiskit", "Python", "Linear Algebra"] # Array of technologies
timeframe: "May 2026 - Present"
role: "Lead Researcher"
link: "https://github.com/keshikaee/your-repo" # Optional link (can be empty string "")
summary: "A short paragraph describing the project's goal, challenges, and results. Shown on card previews."
keyResults:
  - "Key result 1 with metrics if possible"
  - "Key result 2 detailing accomplishment"
featured: true # Set to true to show on the Homepage preview, false to hide
order: 3 # Numeric sorting order (lower numbers show first)
---
```

### Step 3: Write the Content
Below the second `---`, write your case study using standard Markdown:
* **Headers:** Use `## Section Title` for sections.
* **Math Equations:** You can include LaTeX syntax! Use `$$eq$$` for block math and `$eq$` for inline math (e.g., `$$\langle\psi|\phi\rangle$$` or `$|0\rangle$`).
* **Code blocks:** Wrap code in standard triple backticks with language specifiers (e.g., ` ```python `).
* **Lists:** Standard bullets or numbered lists.

Once saved, Astro will automatically compile this markdown file, create a route at `/blog/your-project-slug`, update the main `/projects` listing, and inject it into the homepage (if `featured: true` is set).

---

## Local Development & Compilation

### Setup & Dev Server
Run the dev server locally:
```bash
npm run dev
```
Open `http://localhost:4321` in your browser.

### Build static site
Compile the project to optimized static HTML files:
```bash
npm run build
```
This output is saved to the `/dist` folder. You can deploy this `/dist` directory to GitHub Pages, Netlify, or Vercel.
