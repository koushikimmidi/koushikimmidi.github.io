/* Renders the whole portfolio from window.PORTFOLIO and wires up the interactions. */
(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    mail: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zm2 2v.5l8 5 8-5V7zm16 2.8-8 5-8-5V17h16z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24"><path d="M13.5 2.3 5.4 10.4a2.4 2.4 0 0 0 0 3.4l4.8 4.8a2.4 2.4 0 0 0 3.4 0l2.6-2.6a1 1 0 0 0-1.4-1.4l-2.6 2.6a.4.4 0 0 1-.6 0l-4.8-4.8a.4.4 0 0 1 0-.6l8.1-8.1a1 1 0 0 0-1.4-1.4zM9.5 11.2a1 1 0 0 0 0 2H19a1 1 0 0 0 0-2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>'
  };

  /* ---------------- render ---------------- */
  function render() {
    const P = D.profile, C = D.contact;

    // hero
    $("#heroName").innerHTML = `<span>${esc(P.firstName)}</span><span>${esc(P.lastName)}<span class="dot">.</span></span>`;
    $("#heroRole").innerHTML = P.roleLines.map(esc).join("<br>");
    $("#heroTagline").textContent = P.tagline;
    $("#heroPhoto").style.setProperty("--photo", `url("${new URL(P.photo, location.href).href}")`);
    $("#bigWord").innerHTML = [..."PORTFOLIO"].map((c, i) => `<span class="ch" style="transition-delay:${0.05 * i}s">${c}</span>`).join("");
    $("#heroStats").innerHTML = D.heroStats.map((s) => `
      <div class="stat">
        <div class="stat__num" data-count="${s.value}" data-dec="${s.decimals || 0}" data-suffix="${esc(s.suffix || "")}">0</div>
        <div class="stat__label">${esc(s.label)}</div>
      </div>`).join("");

    $("#resumeBtn").href = P.resume;
    $("#resumeBtn").setAttribute("download", "");
    $("#resumeDl").href = P.resume;

    // marquee
    const words = ["Machine Learning", "RAG Pipelines", "Full-Stack", "SIH 2025 Winner", "Java", "Python", "React + Node", "Automation", "AWS Cloud"];
    $("#marquee").innerHTML = [...words, ...words].map((w) => `<span>${esc(w)}</span>`).join("");

    // work
    const stackCount = new Set(D.projects.flatMap((p) => p.stack)).size;
    $("#workStats").innerHTML = [
      [pad2(D.projects.length), "projects built"],
      [stackCount, "technologies used"],
      ["01", "national title"]
    ].map(([v, l]) => `<div><div class="stat__num">${v}</div><div class="stat__label">${l}</div></div>`).join("");

    $("#projects").innerHTML = D.projects.map((p, i) => `
      <article class="project reveal" style="transition-delay:${i * 0.1}s">
        <div class="project__top">
          <div class="project__num">${pad2(i + 1)}</div>
          <div class="project__status">${esc(p.status)} · ${esc(p.year)}</div>
        </div>
        <h3>${esc(p.title)}</h3>
        <div class="project__code">// ${esc(p.codename)}</div>
        <p class="project__summary">${esc(p.summary)}</p>
        <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="project__metrics">${p.metrics.map((m) => `<div><b>${esc(m.value)}</b><small>${esc(m.label)}</small></div>`).join("")}</div>
        <div class="tags">${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="project__links">
          <a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
        </div>
      </article>`).join("");

    // journey
    const big = D.achievements.find((a) => a.big);
    if (big) $("#journeyBig").innerHTML = `<b data-count="${parseInt(big.big.replace(/\D/g, ""), 10)}" data-sep="1" data-suffix="+">0</b><span>${esc(big.bigLabel)}</span>`;
    $("#timeline").innerHTML = D.achievements.map((a) => `
      <li class="reveal">
        <div class="tl-card">
          <div class="tl-head"><span class="tagx">${esc(a.tag)}</span><span>${esc(a.date)}</span></div>
          <h4>${esc(a.role)}</h4>
          <h5>${esc(a.org)}</h5>
          <p>${esc(a.text)}</p>
          ${a.link ? `<a class="tl-link mono" href="${esc(a.link)}" target="_blank" rel="noopener">View profile ↗</a>` : ""}
        </div>
      </li>`).join("");

    // about
    $("#aboutLead").textContent = D.about.lead;
    $("#aboutBody").textContent = D.about.body;
    $("#education").innerHTML = D.education.map((e, i) => `
      <div class="edu-card reveal">
        <span class="edu-card__label">${i === 0 ? "Education · current" : "Education"}</span>
        <h4>${esc(e.degree)}</h4>
        <div class="school">${esc(e.school)}</div>
        <div class="meta"><span>${esc(e.period)}</span><b>${esc(e.score)}</b></div>
        <div class="bar"><i data-w="${e.progress * 100}"></i></div>
      </div>`).join("");
    $("#stickyNote").innerHTML = `<div>${esc(D.about.note)}</div><small>— my rule since SIH '25</small>`;
    $("#stickyNote").classList.add("reveal");

    // skills
    const groups = ["All", ...D.skills.map((s) => s.group)];
    $("#skillFilter").innerHTML = groups.map((g, i) => `<button class="chip${i ? "" : " active"}" data-g="${esc(g)}">${esc(g)}</button>`).join("");
    $("#skillsGrid").innerHTML = D.skills.map((s) => `
      <div class="skill-card reveal" data-g="${esc(s.group)}">
        <div class="skill-card__head">
          <div class="skill-card__icon">${esc(s.icon)}</div>
          <h4>${esc(s.group)}<small>${s.items.length} skills</small></h4>
        </div>
        <div class="tags">${s.items.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>`).join("");

    // certs
    const cg = ["All", ...new Set(D.certificates.map((c) => c.group))];
    $("#certFilter").innerHTML = cg.map((g, i) => {
      const n = g === "All" ? D.certificates.length : D.certificates.filter((c) => c.group === g).length;
      return `<button class="chip${i ? "" : " active"}" data-g="${esc(g)}">${esc(g)} <span style="opacity:.6">${n}</span></button>`;
    }).join("");
    $("#certsGrid").innerHTML = D.certificates.map((c, i) => `
      <article class="cert reveal${c.featured ? " featured" : ""}" data-i="${i}" data-g="${esc(c.group)}" tabindex="0" role="button" aria-label="Open certificate: ${esc(c.title)}">
        <div class="cert__img">
          <img src="${esc(c.thumb)}" alt="${esc(c.title)} certificate" loading="lazy" />
          <span class="cert__badge">${esc(c.group)}</span>
        </div>
        <div class="cert__body">
          <h4>${esc(c.title)}</h4>
          <div class="cert__meta"><span>${esc(c.issuer)}</span><span>${esc(c.date)}</span></div>
        </div>
      </article>`).join("");

    // contact
    $("#availability").textContent = `${P.availability}. Reach out for internships, hackathons or collaborations — I usually reply within a day.`;
    const items = [
      { k: "Email", v: C.email, href: `mailto:${C.email}`, icon: "mail", copy: C.email },
      { k: "Phone", v: C.phone, href: `tel:${C.phoneRaw}`, icon: "phone", copy: C.phoneRaw },
      { k: "LinkedIn", v: C.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: C.linkedin, icon: "linkedin", ext: true },
      { k: "GitHub", v: C.github.replace(/^https?:\/\/(www\.)?/, ""), href: C.github, icon: "github", ext: true },
      { k: "LeetCode", v: C.leetcode.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: C.leetcode, icon: "leetcode", ext: true },
      { k: "Location", v: C.location, icon: "pin" }
    ];
    $("#contactList").innerHTML = items.map((it) => `
      <li>
        <${it.href ? "a" : "div"} class="contact__item reveal" ${it.href ? `href="${esc(it.href)}"` : ""} ${it.ext ? 'target="_blank" rel="noopener"' : ""}>
          <span class="contact__icon">${ICONS[it.icon]}</span>
          <span class="contact__text"><small>${esc(it.k)}</small><span>${esc(it.v)}</span></span>
          ${it.copy ? `<button class="contact__copy" data-copy="${esc(it.copy)}" type="button">copy</button>` : it.ext ? '<span class="contact__copy">↗</span>' : ""}
        </${it.href ? "a" : "div"}>
      </li>`).join("");

    $("#statusLoc").textContent = P.location;
    $("#footer").innerHTML = `
      <span>© ${new Date().getFullYear()} ${esc(P.fullName)}</span>
      <span><a href="${esc(C.github)}" target="_blank" rel="noopener">GitHub</a> · <a href="${esc(C.leetcode)}" target="_blank" rel="noopener">LeetCode</a> · <a href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn</a> · <a href="mailto:${esc(C.email)}">Email</a></span>
      <span>Built from scratch · press <b style="color:var(--red)">?</b> for shortcuts</span>`;

    // split display headings into animated lines
    $$(".display span").forEach((s) => (s.innerHTML = `<span class="line-inner">${s.innerHTML}</span>`));
    $$(".display").forEach((d) => d.classList.add("reveal-lines"));
  }

  /* ---------------- counters ---------------- */
  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const target = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || "", sep = el.dataset.sep;
    const fmt = (v) => (sep ? Math.round(v).toLocaleString("en-IN") : v.toFixed(dec)) + suf;
    if (reduced) return (el.textContent = fmt(target));
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(target * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- observers ---------------- */
  function observe() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("in");
        $$("[data-count]", el).forEach(animateCount);
        if (el.matches("[data-count]")) animateCount(el);
        $$(".bar i", el).forEach((b) => (b.style.width = b.dataset.w + "%"));
        if (el.id === "terminal") runTerminal();
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal, .display, #journeyBig, #terminal").forEach((el) => io.observe(el));

    // active nav
    const links = $$("#navLinks a");
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.sec === en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => navIO.observe(s));
  }

  /* ---------------- typing roles ---------------- */
  function typeRoles() {
    const el = $("#typed"), roles = D.profile.rotatingRoles;
    let r = 0, i = 0, del = false;
    const tick = () => {
      const word = roles[r];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    };
    tick();
  }

  /* ---------------- terminal ---------------- */
  let termRan = false;
  function runTerminal() {
    if (termRan) return; termRan = true;
    const P = D.profile;
    const lines = [
      ['<span class="p">$</span> whoami', 300],
      [`${esc(P.fullName.toLowerCase())}  <span class="c"># AI engineer · full-stack</span>`, 200],
      ['<span class="p">$</span> cat stack.json | jq ".top"', 300],
      ['["Python", "Java", "React", "Node.js", "FAISS", "FastAPI"]', 200],
      ['<span class="p">$</span> leetcode --stats', 300],
      ['<span class="g">✔</span> 150+ problems solved · arrays · trees · graphs · DP', 200],
      ['<span class="p">$</span> git log --oneline -1 achievements', 300],
      ['<span class="g">a1b2c3d</span> feat: win Smart India Hackathon 2025 🏆', 200],
      ['<span class="p">$</span> echo $STATUS', 300],
      [`<span class="g">${esc(P.availability)}</span>`, 0]
    ];
    const el = $("#terminal");
    let idx = 0;
    const next = () => {
      if (idx >= lines.length) return (el.innerHTML += '<i class="caret"></i>');
      const [html, wait] = lines[idx++];
      el.innerHTML += html + "\n";
      setTimeout(next, reduced ? 0 : wait + 250);
    };
    next();
  }

  /* ---------------- your cursor ---------------- */
  function myCursor() {
    const el = $("#myCursor");
    addEventListener("mousemove", (e) => {
      document.body.classList.add("has-mouse");
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, { passive: true });
    document.addEventListener("mouseleave", () => document.body.classList.remove("has-mouse"));
  }

  /* ---------------- interactions ---------------- */
  function interactions() {
    // scroll progress + parallax on big word
    const bar = $("#scrollProgress"), big = $("#bigWord"), photo = $("#heroPhoto");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.height = (scrollY / h) * 100 + "%";
      if (scrollY < innerHeight && !reduced && innerWidth > 860) {
        big.style.translate = `0 ${scrollY * 0.25}px`;
        photo.style.translate = `0 ${scrollY * -0.08}px`;
      }
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // burger
    $("#burger").addEventListener("click", () => $("#nav").classList.toggle("open"));
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));

    // project spotlight + tilt
    $$(".project").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
        if (!reduced) card.style.transform = `perspective(900px) rotateX(${(y / r.height - 0.5) * -4}deg) rotateY(${(x / r.width - 0.5) * 4}deg)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });

    // skill filter
    $("#skillFilter").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$("#skillFilter .chip").forEach((c) => c.classList.toggle("active", c === b));
      $$(".skill-card").forEach((card) => card.classList.toggle("dim", b.dataset.g !== "All" && card.dataset.g !== b.dataset.g));
    });

    // cert filter
    $("#certFilter").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$("#certFilter .chip").forEach((c) => c.classList.toggle("active", c === b));
      $$(".cert").forEach((card) => card.classList.toggle("hide", b.dataset.g !== "All" && card.dataset.g !== b.dataset.g));
    });

    // cert modal
    const openCert = (i) => {
      const c = D.certificates[i];
      openModal(`
        <img src="${esc(c.thumb)}" alt="${esc(c.title)}" />
        <h3>${esc(c.title)}</h3>
        <div class="modal__meta">${esc(c.issuer)} · ${esc(c.date)}${c.detail ? " · " + esc(c.detail) : ""}</div>
        <div class="modal__actions">
          <a class="btn btn--red" href="${esc(c.file)}" target="_blank" rel="noopener">Open PDF ↗</a>
          ${c.verify ? `<a class="btn btn--ghost" href="${esc(c.verify)}" target="_blank" rel="noopener">Verify credential ↗</a>` : ""}
          <a class="btn btn--ghost" href="${esc(c.file)}" download>Download ↓</a>
        </div>`);
    };
    $("#certsGrid").addEventListener("click", (e) => { const c = e.target.closest(".cert"); if (c) openCert(+c.dataset.i); });
    $("#certsGrid").addEventListener("keydown", (e) => { const c = e.target.closest(".cert"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCert(+c.dataset.i); } });

    // resume modal
    const openResume = () => openModal(`
      <iframe src="${esc(D.profile.resume)}#view=FitH" title="Resume"></iframe>
      <div class="modal__actions"><a class="btn btn--red" href="${esc(D.profile.resume)}" download>Download PDF ↓</a>
      <a class="btn btn--ghost" href="${esc(D.profile.resume)}" target="_blank" rel="noopener">Open in new tab ↗</a></div>`);
    $("#resumeView").addEventListener("click", openResume);
    $("#resumePreview").addEventListener("click", openResume);

    // copy buttons
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-copy]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      navigator.clipboard?.writeText(b.dataset.copy).then(() => toast("Copied: " + b.dataset.copy), () => toast(b.dataset.copy));
    });

    // contact form → mailto
    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const subject = `Portfolio enquiry from ${f.get("name")}`;
      const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
      location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast("Opening your mail app…");
    });

    // modal close
    $("#modalClose").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

    // keyboard shortcuts
    const keys = { w: "work", j: "journey", a: "about", s: "skills", c: "certs", r: "resume", h: "home" };
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") return closeModal();
      if (e.target.closest("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "?") return openModal(`<h3>Keyboard shortcuts</h3><div class="modal__meta" style="line-height:2">${Object.entries(keys).map(([k, v]) => `<b style="color:var(--red)">${k}</b> → ${v}`).join("<br>")}<br><b style="color:var(--red)">esc</b> → close</div>`);
      const id = keys[e.key.toLowerCase()];
      if (id) document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    });
  }

  function openModal(html) {
    $("#modalContent").innerHTML = html;
    $("#modal").classList.add("open"); $("#modal").setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function closeModal() {
    $("#modal").classList.remove("open"); $("#modal").setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { if (!$("#modal").classList.contains("open")) $("#modalContent").innerHTML = ""; }, 300);
  }
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------------- status bar ---------------- */
  function statusBar() {
    const timeEl = $("#localTime");
    const fmt = new Intl.DateTimeFormat("en-IN", { timeZone: D.profile.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => (timeEl.textContent = fmt.format(new Date()) + " IST");
    tick(); setInterval(tick, 1000);
  }

  /* ---------------- loader ---------------- */
  function boot() {
    const el = $("#loaderCount"), loader = $("#loader");
    const finish = () => {
      loader.classList.add("done");
      $(".hero").classList.add("in");
      $$(".hero [data-count]").forEach(animateCount);
      setTimeout(() => loader.remove(), 1000);
    };
    if (reduced) return finish();
    let v = 0;
    const iv = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9));
      el.textContent = v;
      if (v >= 100) { clearInterval(iv); setTimeout(finish, 250); }
    }, 28);
  }

  render();
  observe();
  interactions();
  typeRoles();
  myCursor();
  statusBar();
  boot();
})();
