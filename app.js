import React, { useState, useEffect, useMemo, useRef } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import htm from "https://esm.sh/htm@3.1.1";
const html = htm.bind(React.createElement);

/* ------------------------------------------------------------------
   EDIT ME: put your own name here. Everything else updates itself.
   ------------------------------------------------------------------ */
const NAME = "Your Name"; // <-- owner: replace with your real name
const GITHUB = "akshatgade28"; // GitHub username, used for every link below

const PROFILE_URL = `https://github.com/${GITHUB}`;
const HEADLINE = "AI student at Shah & Anchor Kutchhi Engineering College (SAKEC), Mumbai";

// Lines that the hero "types" one after another.
const ROLES = [
  "Student developer",
  "Frontend: HTML, CSS, JavaScript, React",
  "Java and Python",
];

const SKILLS = [
  { name: "HTML", group: "Frontend" },
  { name: "CSS", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "React", group: "Frontend" },
  { name: "Java", group: "Languages" },
  { name: "Python", group: "Languages" },
  { name: "Git", group: "Tools" },
];

// web: true means the repo is a web page, so it also gets a "Live demo" link.
const PROJECTS = [
  { repo: "portfolio", desc: "This site: a single-page portfolio with a dark/light theme.", tags: ["React", "CSS"], web: true },
  { repo: "student-result-manager", desc: "Java console app for marks and grades.", tags: ["Java"], web: false },
  { repo: "weather-dashboard", desc: "City weather, 24-hour chart and 7-day forecast from Open-Meteo.", tags: ["React", "Open-Meteo API"], web: true },
  { repo: "expense-tracker", desc: "Track expenses in the browser with filters and a category chart.", tags: ["React", "localStorage", "SVG chart"], web: true },
  { repo: "iris-classifier", desc: "k-nearest neighbours written from scratch to classify Iris flowers.", tags: ["Python", "k-NN"], web: false },
  { repo: "spam-sms-detector", desc: "Naive Bayes classifier that flags spam text messages.", tags: ["Python", "Naive Bayes"], web: false },
  { repo: "digit-recogniser", desc: "Draw a digit and a model trained in Python reads it in the browser.", tags: ["Python", "JavaScript"], web: true },
  { repo: "movie-recommender", desc: "Pick a film and get similar ones, computed in Python, shown in React.", tags: ["Python", "React"], web: true },
  { repo: "college-faq-chatbot", desc: "Chatbot that answers college FAQs using TF-IDF matching.", tags: ["React", "TF-IDF"], web: true },
  { repo: "resume-screener", desc: "Scores a resume against a job description with TF-IDF.", tags: ["Python", "JavaScript", "TF-IDF"], web: true },
];

/* ---------- small hooks ---------- */

// Theme is stored on <html data-theme="..."> so plain CSS variables do the rest.
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch (e) { /* private mode */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

// Typewriter: type a line, pause, delete it, move to the next line.
function useTyping(lines) {
  const [text, setText] = useState("");
  const state = useRef({ line: 0, pos: 0, deleting: false });
  useEffect(() => {
    // Respect people who have asked their system for less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(lines[0]);
      return;
    }
    let timer;
    const tick = () => {
      const s = state.current;
      const full = lines[s.line];
      let delay = s.deleting ? 28 : 55;
      if (!s.deleting && s.pos < full.length) {
        s.pos += 1;
        if (s.pos === full.length) delay = 1600; // hold the finished line
      } else if (!s.deleting) {
        s.deleting = true;
      } else if (s.pos > 0) {
        s.pos -= 1;
      } else {
        s.deleting = false;
        s.line = (s.line + 1) % lines.length;
        delay = 350;
      }
      setText(full.slice(0, s.pos));
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [lines]);
  return text;
}

/* ---------- icons (inline SVG, no icon font) ---------- */

const Icon = ({ d, size = 18 }) => html`
  <svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${d.map((p, i) => html`<path key=${i} d=${p} />`)}
  </svg>`;

const ICONS = {
  sun: ["M12 3v2", "M12 19v2", "M3 12h2", "M19 12h2", "M5.6 5.6l1.4 1.4", "M17 17l1.4 1.4", "M5.6 18.4L7 17", "M17 7l1.4-1.4", "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z"],
  moon: ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"],
  repo: ["M5 4h13a1 1 0 0 1 1 1v15H6.5A1.5 1.5 0 0 1 5 18.5z", "M5 18.5A1.5 1.5 0 0 1 6.5 17H19", "M9 8h6"],
  link: ["M14 5h5v5", "M19 5l-8 8", "M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4"],
  code: ["M8 7l-5 5l5 5", "M16 7l5 5l-5 5", "M13.5 5l-3 14"],
};

const GitHubMark = ({ size = 18 }) => html`
  <svg width=${size} height=${size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>`;

/* ---------- sections ---------- */

function Nav({ theme, toggleTheme }) {
  const next = theme === "dark" ? "light" : "dark";
  return html`
    <header class="nav">
      <div class="wrap nav-inner">
        <a class="brand" href="#top">
          <span class="brand-mark"><${Icon} d=${ICONS.code} size=${16} /></span>
          <span>${NAME}</span>
        </a>
        <nav class="nav-links" aria-label="Sections">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button class="icon-btn" onClick=${toggleTheme} aria-label=${`Switch to ${next} theme`} title=${`Switch to ${next} theme`}>
          <${Icon} d=${theme === "dark" ? ICONS.sun : ICONS.moon} />
        </button>
      </div>
    </header>`;
}

function Hero() {
  const typed = useTyping(ROLES);
  return html`
    <section class="hero wrap" id="top">
      <p class="eyebrow">Hello, I am</p>
      <h1>${NAME}</h1>
      <p class="headline">${HEADLINE}</p>
      <p class="typing" aria-label=${ROLES.join(". ")}>
        <span class="prompt" aria-hidden="true">${">"}</span>
        <span aria-hidden="true">${typed}</span>
        <span class="caret" aria-hidden="true"></span>
      </p>
      <div class="hero-actions">
        <a class="btn primary" href="#projects">See my projects</a>
        <a class="btn" href=${PROFILE_URL} target="_blank" rel="noopener">
          <${GitHubMark} /> GitHub
        </a>
      </div>
    </section>`;
}

function About() {
  return html`
    <section class="wrap section" id="about">
      <h2>About</h2>
      <div class="card about">
        <p>
          I am a student in the AI branch at Shah & Anchor Kutchhi Engineering College (SAKEC) in Mumbai.
        </p>
        <p>
          I work with HTML, CSS, JavaScript and React on the frontend, and with Java and Python.
          The projects below are small things I built to practise those skills, from web pages to
          simple machine learning programs.
        </p>
        <p>All the code is public on my GitHub profile.</p>
      </div>
    </section>`;
}

function Skills() {
  const groups = useMemo(() => {
    const out = [];
    SKILLS.forEach((s) => {
      let g = out.find((x) => x.name === s.group);
      if (!g) { g = { name: s.group, items: [] }; out.push(g); }
      g.items.push(s.name);
    });
    return out;
  }, []);
  return html`
    <section class="wrap section" id="skills">
      <h2>Skills</h2>
      <div class="skill-grid">
        ${groups.map((g) => html`
          <div class="card skill-card" key=${g.name}>
            <h3>${g.name}</h3>
            <ul class="chips">
              ${g.items.map((n) => html`<li class="chip" key=${n}>${n}</li>`)}
            </ul>
          </div>`)}
      </div>
    </section>`;
}

function ProjectCard({ p }) {
  return html`
    <article class="card project">
      <h3><${Icon} d=${ICONS.repo} size=${16} /> ${p.repo}</h3>
      <p>${p.desc}</p>
      <ul class="tags">
        ${p.tags.map((t) => html`<li key=${t}>${t}</li>`)}
      </ul>
      <div class="project-links">
        <a href=${`${PROFILE_URL}/${p.repo}`} target="_blank" rel="noopener">
          <${GitHubMark} size=${14} /> Code
        </a>
        ${p.web && html`
          <a href=${`https://${GITHUB}.github.io/${p.repo}/`} target="_blank" rel="noopener">
            <${Icon} d=${ICONS.link} size=${14} /> Live demo
          </a>`}
      </div>
    </article>`;
}

function Projects() {
  return html`
    <section class="wrap section" id="projects">
      <h2>Projects</h2>
      <p class="section-note">${PROJECTS.length} repositories. The web ones have a live demo link.</p>
      <div class="project-grid">
        ${PROJECTS.map((p) => html`<${ProjectCard} key=${p.repo} p=${p} />`)}
      </div>
    </section>`;
}

function Contact() {
  return html`
    <section class="wrap section" id="contact">
      <h2>Contact</h2>
      <div class="card contact">
        <p>The best place to find me and my work is GitHub.</p>
        <a class="btn primary" href=${PROFILE_URL} target="_blank" rel="noopener">
          <${GitHubMark} /> github.com/${GITHUB}
        </a>
      </div>
    </section>`;
}

function App() {
  const [theme, toggleTheme] = useTheme();
  useEffect(() => { document.title = `${NAME} | Portfolio`; }, []);
  return html`
    <${Nav} theme=${theme} toggleTheme=${toggleTheme} />
    <main>
      <${Hero} />
      <${About} />
      <${Skills} />
      <${Projects} />
      <${Contact} />
    </main>
    <footer class="footer wrap">
      <p>Built with React and plain CSS. No build step.</p>
    </footer>`;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
