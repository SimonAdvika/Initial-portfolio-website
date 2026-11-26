/* ==========================================================
   main.js — renders data from projects.js + all interactions
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICONS = {
  github: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6 7.8-6H4.2Z"/></svg>',
};

/* ---------- Render: static content ---------- */
function renderProfile() {
  document.title = `${PROFILE.name} | Data Scientist Portfolio`;
  $("#heroName").textContent = PROFILE.fullName || PROFILE.name;
  $("#heroRoles").textContent = PROFILE.roles;
  $("#heroTag").textContent = "\u201C" + PROFILE.tagline + "\u201D";
  $("#heroText").textContent = PROFILE.summary;
  $("#aboutLocation").textContent = PROFILE.location + ", India";
  $("#year").textContent = new Date().getFullYear();

  ["navResume", "heroResume"].forEach((id) => {
    const a = $("#" + id);
    a.href = PROFILE.resume;
    a.setAttribute("download", "Simon_V_Resume.pdf");
  });

  const soc = $("#heroSocials");
  [
    ["github", PROFILE.github, "GitHub"],
    ["linkedin", PROFILE.linkedin, "LinkedIn"],
    ["mail", "mailto:" + PROFILE.email, "Email"],
  ].forEach(([k, href, label]) => {
    const a = el("a", "social", ICONS[k]);
    a.href = href; a.setAttribute("aria-label", label); a.title = label;
    if (k !== "mail") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    soc.append(a);
  });

  const ca = $("#contactActions");
  ca.innerHTML = `
    <a class="btn btn-primary" href="mailto:${PROFILE.email}?subject=Opportunity%20for%20Data%20Scientist%20role">Email Me</a>
    <a class="btn btn-ghost" href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <a class="btn btn-ghost" href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a class="btn btn-ghost" href="${PROFILE.resume}" download="Simon_V_Resume.pdf">Download Resume</a>`;
  $("#contactMeta").innerHTML = `
    <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>
    <a href="tel:${PROFILE.phoneLink}">${PROFILE.phone}</a>
    <span>${PROFILE.location}</span>`;
}

function renderMetrics() {
  const box = $("#metrics");
  METRICS.forEach((m) => {
    const d = el("div", "metric reveal",
      `<strong data-target="${m.value}" data-dec="${m.decimals}">0</strong><span>${m.label}</span>`);
    box.append(d);
  });
}

function renderSkills() {
  const g = $("#skills-grid");
  SKILLS.forEach((s) => {
    const c = el("div", "glass skill-card reveal", `<h3>${s.title}</h3>`);
    const chips = el("div", "chips");
    s.items.forEach((i) => chips.append(el("span", "chip", i)));
    c.append(chips);
    g.append(c);
  });
}

function renderProjects() {
  const fWrap = $("#filters");
  const grid = $("#projects-grid");

  FILTERS.forEach((f, i) => {
    const b = el("button", "filter" + (i === 0 ? " active" : ""), f.label);
    b.dataset.key = f.key;
    b.setAttribute("role", "tab");
    b.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      document.querySelectorAll(".card-wrap").forEach((w) => {
        const show = f.key === "all" || w.dataset.cats.split(" ").includes(f.key);
        w.classList.toggle("hide", !show);
      });
    });
    fWrap.append(b);
  });

  PROJECTS.forEach((p) => {
    const wrap = el("div", "card-wrap reveal");
    wrap.dataset.cats = p.categories.join(" ");
    const links = [];
    if (p.github) links.push(`<a class="btn btn-ghost btn-sm" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    if (p.demo) links.push(`<a class="btn btn-primary btn-sm" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);

    wrap.innerHTML = `
      <article class="glass project-card">
        <div class="proj-top">
          <div>
            <div class="proj-sub">${p.subtitle}</div>
            <h3 class="proj-title">${p.title}</h3>
          </div>
          <div class="proj-metric"><strong>${p.metric.value}</strong><span>${p.metric.label}</span></div>
        </div>
        <p class="proj-desc">${p.description}</p>
        <div class="proj-tools">${p.tools.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <div class="proj-links">${links.join("")}</div>
      </article>`;
    grid.append(wrap);
  });
}

function renderExperience() {
  const t = $("#timeline");
  EXPERIENCE.forEach((e) => {
    t.append(el("div", "glass t-item reveal", `
      <div class="t-head">
        <div><h3>${e.role}</h3><div class="company">${e.company}</div></div>
        <span class="t-period">${e.period}</span>
      </div>
      <ul>${e.points.map((x) => `<li>${x}</li>`).join("")}</ul>`));
  });
}

function renderEducation() {
  const eList = $("#education-list");
  eList.append(el("div", "edu-label reveal", "// education"));
  EDUCATION.forEach((e) => {
    eList.append(el("div", "glass edu-card reveal", `
      <h3>${e.degree}</h3>
      <div class="school">${e.school}</div>
      <div class="meta">${e.period} · ${e.note}</div>`));
  });

  const cList = $("#cert-list");
  cList.append(el("div", "edu-label reveal", "// certifications"));
  CERTIFICATIONS.forEach((c) => {
    cList.append(el("div", "glass edu-card reveal", `
      <span class="badge">${c.status}</span>
      <h3>${c.title}</h3>
      <div class="school">${c.issuer}</div>
      <div class="meta">${c.period}</div>
      <p class="meta" style="margin-top:10px">${c.covers}</p>`));
  });
}

/* ---------- Terminal "whoami" typing ---------- */
function runTerminal() {
  const out = $("#terminal");
  const lines = [
    ["cmd", "whoami"],
    ["out", `<span class="v">${PROFILE.name}</span> — ${PROFILE.role}`],
    ["cmd", "cat about.json"],
    ["out", `{\n  <span class="k">"education"</span>: <span class="v">"BCA Data Science @ SRM IST"</span>,\n  <span class="k">"rank"</span>: <span class="v">"Department Rank Holder"</span>,\n  <span class="k">"gpa"</span>: <span class="v">8.5</span>,\n  <span class="k">"focus"</span>: [<span class="v">"ML"</span>, <span class="v">"Deep Learning"</span>, <span class="v">"GenAI"</span>],\n  <span class="k">"deploys"</span>: [<span class="v">"Streamlit"</span>, <span class="v">"Docker"</span>, <span class="v">"AWS"</span>],\n  <span class="k">"open_to_work"</span>: <span class="v">true</span>\n}`],
    ["cmd", "echo $MISSION"],
    ["out", "Turn complex data into decisions that matter."],
  ];

  if (reduceMotion) {
    out.innerHTML = lines.map(([t, x]) => (t === "cmd" ? `<span class="p">$</span> ${x}` : x)).join("\n");
    return;
  }

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    let html = "", li = 0;
    const next = () => {
      if (li >= lines.length) { out.innerHTML = html + '<span class="p">$</span> <span class="caret"></span>'; return; }
      const [type, text] = lines[li];
      if (type === "cmd") {
        let i = 0;
        const typeChar = () => {
          out.innerHTML = html + `<span class="p">$</span> ${text.slice(0, i)}<span class="caret"></span>`;
          if (i++ < text.length) setTimeout(typeChar, 45);
          else { html += `<span class="p">$</span> ${text}\n`; li++; setTimeout(next, 260); }
        };
        typeChar();
      } else {
        html += text + "\n\n"; li++;
        out.innerHTML = html;
        setTimeout(next, 380);
      }
    };
    next();
  };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { start(); o.disconnect(); } }, { threshold: 0.35 })
    .observe($(".terminal"));
}

/* ---------- Hero typing ---------- */
function runTyping() {
  const target = $("#typed");
  if (reduceMotion) { target.textContent = PROFILE.typing[0]; return; }
  let w = 0, c = 0, del = false;
  const tick = () => {
    const word = PROFILE.typing[w];
    target.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1500); }
    if (del && c === 0) { del = false; w = (w + 1) % PROFILE.typing.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  };
  tick();
}

/* ---------- Reveal on scroll + counters ---------- */
function setupObservers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const num = e.target.querySelector("[data-target]");
      if (num) countUp(num);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((n, i) => {
    n.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(n);
  });
}

function countUp(node) {
  const target = parseFloat(node.dataset.target);
  const dec = parseInt(node.dataset.dec, 10);
  if (reduceMotion) { node.textContent = target.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }); return; }
  const dur = 1600, t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = (target * eased).toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Nav behaviour ---------- */
function setupNav() {
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks"), bar = $("#scrollProgress");

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 24);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { links.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  const secs = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach((s) => spy.observe(s));
}

/* ---------- Cursor glow + 3D tilt (desktop only) ---------- */
function setupPointerFx() {
  if (!window.matchMedia("(hover: hover)").matches || reduceMotion) return;
  const glow = $("#cursorGlow");
  window.addEventListener("mousemove", (e) => {
    glow.style.opacity = 1;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
  document.addEventListener("mouseleave", () => (glow.style.opacity = 0));

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      const rx = ((y / r.height) - 0.5) * -8;
      const ry = ((x / r.width) - 0.5) * 8;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

/* ---------- Animated neural-network background ---------- */
function setupNetwork() {
  const cv = $("#network");
  const ctx = cv.getContext("2d");
  let W, H, pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
  const mouse = { x: -999, y: -999 };

  const resize = () => {
    W = cv.width = innerWidth * dpr;
    H = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";
    const n = Math.min(Math.floor((innerWidth * innerHeight) / 16000), 90);
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr,
      r: (Math.random() * 1.4 + 0.6) * dpr,
    }));
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; });

  const maxD = 150 * dpr;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 212, 255, 0.75)";
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(47, 123, 255, ${0.22 * (1 - d / maxD)})`;
          ctx.lineWidth = dpr * 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < maxD * 1.3) {
        ctx.strokeStyle = `rgba(0, 212, 255, ${0.35 * (1 - md / (maxD * 1.3))})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  };
  if (reduceMotion) return;
  draw();
}

/* ---------- Init ---------- */
renderProfile();
renderMetrics();
renderSkills();
renderProjects();
renderExperience();
renderEducation();
setupNav();
setupObservers();
setupPointerFx();
runTyping();
runTerminal();
setupNetwork();

/* ---------- Loader ---------- */
(function loader() {
  const L = $("#loader"), t = $("#ldText");
  const steps = ["Initializing model…", "Loading data…", "Training…", "Ready."];
  let i = 0;
  const iv = setInterval(() => { t.textContent = steps[Math.min(++i, 3)]; }, 420);
  window.addEventListener("load", () => setTimeout(() => { clearInterval(iv); L.classList.add("done"); }, reduceMotion ? 0 : 1500));
})();

/* ---------- 3D hero portrait ----------
   Photo card tilts with the pointer (or sways on its own on touch screens),
   glare follows the light, tech chips orbit in real CSS 3D around it. */
(function hero3D() {
  const scene = $("#scene"), stage = $("#stage");
  if (!scene || reduceMotion) return;
  let tx = 0, ty = 0, x = 0, y = 0, hover = false;
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    hover = true; ty = nx * 26; tx = -ny * 20;
    scene.style.setProperty("--gx", (nx + 0.5) * 100 + "%");
    scene.style.setProperty("--gy", (ny + 0.5) * 100 + "%");
  });
  stage.addEventListener("pointerleave", () => (hover = false));
  const loop = (now) => {
    if (!hover) { ty = Math.sin(now / 1800) * 14; tx = Math.cos(now / 2300) * 5; }
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    scene.style.setProperty("--rx", x.toFixed(2) + "deg");
    scene.style.setProperty("--ry", y.toFixed(2) + "deg");
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
