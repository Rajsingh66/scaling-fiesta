# 🚀 Raj Singh — Personal Portfolio Website

A modern, fully responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript. Features a dark futuristic aesthetic, smooth animations, glassmorphism UI, and an interactive particle canvas — all without any heavy frameworks.

---

## ✨ Live Preview

> Open `index.html` in any modern browser to run locally.  
> Or deploy instantly to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or [GitHub Pages](https://pages.github.com).

---

## 📁 Project Structure

```
portfolio/
├── index.html       # Main HTML — all sections & structure
├── style.css        # All styles, animations, responsive layout
├── script.js        # Interactions, canvas, scroll effects
└── README.md        # You're reading this
```

---

## 🎨 Features

### Design
- **Dark theme** with `#080810` base and purple/teal accent system
- **Glassmorphism** cards, form panels, and nav
- **Animated ambient blobs** + noise grain texture for depth
- **Syne** (display) + **DM Sans** (body) — premium font pairing

### Animations & Interactions
| Feature | Description |
|---|---|
| **Loader** | Percentage counter with animated glow progress bar |
| **Custom cursor** | Dot + lagging ring that morphs on hover |
| **Particle canvas** | WebGL-style particle field with mouse attraction |
| **Scroll progress** | Accent-coloured bar at the top of the page |
| **Scroll reveals** | Directional fade-in (left / right / up) with stagger |
| **3D card tilt** | Perspective tilt on project cards following mouse |
| **Text scramble** | Hero title scrambles on hover |
| **Counter animation** | Stats count up when scrolled into view |
| **Progress bars** | Skill bars animate width on enter |
| **Timeline fill** | Line draws itself as you scroll through experience |
| **Magnetic buttons** | CTAs subtly attract toward the cursor |
| **Marquee strip** | Infinite scrolling tech stack ticker |

### Sections
1. **Hero** — Name, tagline, particle canvas, animated stats, CTA buttons
2. **About** — Bio, skill cards, animated progress bars
3. **Projects** — 5 interactive tilt cards with live links
4. **Education & Achievements** — Animated vertical timeline
5. **Contact** — Form with validation + success state, social links
6. **Footer** — Back-to-top button

---

## 🛠️ Tech Stack

```
HTML5       Semantic markup, no frameworks
CSS3        Custom properties, Grid, Flexbox, keyframe animations
JavaScript  Vanilla ES6+ — zero dependencies
Fonts       Google Fonts (Syne + DM Sans)
Canvas API  Particle field in hero section
```

---

## 🚀 Getting Started

### Run Locally

Just open the file — no build step, no install:

```bash
# Clone or download the repo
git clone https://github.com/Rajsingh66/<your-repo-name>.git
cd <your-repo-name>

# Open in browser
open index.html
# or double-click index.html in your file explorer
```

### Deploy to GitHub Pages

```bash
# 1. Push all three files to a GitHub repo
git add index.html style.css script.js README.md
git commit -m "Initial portfolio deploy"
git push origin main

# 2. Go to repo Settings → Pages
# 3. Set Source to: main branch / root
# 4. Your site will be live at: https://<username>.github.io/<repo-name>
```

### Deploy to Netlify (drag & drop)

1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire project folder onto the page
3. Done — live in seconds with a public URL

### Deploy to Vercel

```bash
npm i -g vercel
vercel
# Follow the prompts — it auto-detects static HTML
```

---

## 🎨 Customisation

### Change Accent Colours
Edit CSS variables at the top of `style.css`:

```css
:root {
  --accent:  #6c3bff;   /* Primary purple */
  --accent2: #00c2a8;   /* Secondary teal */
  --bg:      #080810;   /* Page background */
}
```

### Add a Real Profile Photo
Replace the initials placeholder in `index.html`:

```html
<!-- Find this block in the About section -->
<div class="portrait-img">
  <!-- Replace this line: -->
  <div class="portrait-placeholder">RS</div>

  <!-- With this: -->
  <img src="your-photo.jpg" alt="Raj Singh" style="width:100%;height:100%;object-fit:cover;" />
</div>
```

### Add / Edit Projects
Each project card in `index.html` follows this pattern:

```html
<article class="project-card scroll-reveal" data-dir="up" style="--delay:0.1s">
  <div class="card-inner">
    <div class="card-bg" style="--c1:#HEX_TOP;--c2:#HEX_BOTTOM"></div>
    <div class="card-noise"></div>
    <div class="card-content">
      <div class="card-tag">Stack · Type</div>
      <h3 class="card-title">Project Name</h3>
      <p class="card-desc">Short description of the project.</p>
      <div class="card-tech">
        <span>Tech 1</span><span>Tech 2</span>
      </div>
      <a href="https://your-link.com" class="card-link" target="_blank">
        View Project →
      </a>
    </div>
    <div class="card-number">06</div>
  </div>
  <div class="card-glow"></div>
</article>
```

### Update Contact Details
In `index.html`, find and replace:
- `rajsinghh135@gmail.com` — your email
- `+91 9508092502` — your phone
- `https://github.com/Rajsingh66` — your GitHub

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `> 1024px` | Full two-column layouts, all effects active |
| `768px – 1024px` | Single column, portrait hidden, timeline stacks left |
| `< 768px` | Mobile nav, single column, cards full width |
| `< 480px` | Stacked CTA buttons, compact stats |

---

## 🌐 Browser Support

Works in all modern browsers:

| Chrome | Firefox | Safari | Edge |
|---|---|---|---|
| ✅ 90+ | ✅ 88+ | ✅ 14+ | ✅ 90+ |

> Custom cursor is automatically hidden on touch devices via CSS `cursor: none` only applying on pointer devices.

---

## 📄 License

This project is open source and free to use for personal portfolios.  
If you use it as a base, a credit or a ⭐ on the repo is appreciated!

---

## 👤 Author

**Raj Singh**  
B.Tech – Computer Science (AI & Data Science), Poornima University  
📧 rajsinghh135@gmail.com  
🐙 [github.com/Rajsingh66](https://github.com/Rajsingh66)  
🌐 [rajsingh66.github.io/psychic-train](https://rajsingh66.github.io/psychic-train)
