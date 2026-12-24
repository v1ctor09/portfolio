/* ============================================================
   PORTFÓLIO — interações (JavaScript puro)
   ============================================================ */

(function () {
  "use strict";

  /* ===================== RENDERIZAÇÃO A PARTIR DO config.js ===================== */

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function render() {
    /* -- hero -- */
    document.title = SITE.name + " — " + SITE.role;
    document.getElementById("hero-name").textContent = SITE.name;
    document.getElementById("hero-text").innerHTML = SITE.intro;
    document.getElementById("hero-meta").innerHTML = SITE.meta
      .map((m) => "<span>" + esc(m) + "</span>")
      .join("");

    /* -- sobre -- */
    document.getElementById("about-text").innerHTML = SITE.about
      .map((p) => "<p>" + esc(p) + "</p>")
      .join("");
    document.getElementById("stack").innerHTML = SITE.stack
      .map((t) => "<li>" + esc(t) + "</li>")
      .join("");

    /* -- projetos -- */
    document.getElementById("projects-grid").innerHTML = SITE.projects
      .map(
        (p) => `
        <article class="project reveal">
          <a class="project-thumb" href="${esc(p.demo)}" ${p.demo === "#" ? "data-demo" : 'target="_blank" rel="noopener"'}>
            <img src="${esc(p.thumb)}" alt="Prévia do projeto ${esc(p.title)}" />
          </a>
          <div class="project-body">
            <div class="project-top">
              ${p.destaque ? '<span class="project-tag">Destaque</span>' : ""}
              <h3>${esc(p.title)}</h3>
            </div>
            <p>${esc(p.desc)}</p>
            <div class="project-stack">${p.tags.map((t) => "<span>" + esc(t) + "</span>").join("")}</div>
            <div class="project-links">
              <a href="${esc(p.demo)}" ${p.demo === "#" ? "data-demo" : 'target="_blank" rel="noopener"'}>Demo ↗</a>
              <a href="${esc(p.code)}" ${p.code === "#" ? "data-demo" : 'target="_blank" rel="noopener"'}>Código</a>
            </div>
          </div>
        </article>`
      )
      .join("");

    /* -- contato -- */
    document.getElementById("mail-text").textContent = "✉️ " + SITE.email;
    document.getElementById("socials").innerHTML = SITE.socials
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`)
      .join("");

    /* -- rodapé -- */
    document.getElementById("footer-name").textContent = SITE.name;
    document.getElementById("footer-name-2").textContent = SITE.name;
  }

  render();

  /* ===================== NAV: blur no scroll ===================== */

  const nav = document.getElementById("nav");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ===================== MENU MOBILE ===================== */

  const burger = document.getElementById("burger");
  const links = document.getElementById("nav-links");

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });

  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ===================== LINK ATIVO POR SEÇÃO ===================== */

  const sections = ["sobre", "projetos", "contato"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.querySelectorAll("a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));

  /* ===================== REVEAL AO ROLAR ===================== */

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  /* ===================== EFEITO MÁQUINA DE ESCREVER ===================== */

  const typedEl = document.getElementById("typed");
  const phrases = SITE.typed;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeLoop() {
    const current = phrases[phraseIdx];
    charIdx += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, charIdx);

    let delay = deleting ? 45 : 95;
    if (!deleting && charIdx === current.length) {
      delay = 1900;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) typedEl.textContent = phrases[0];
  else typeLoop();

  /* ===================== TOAST ===================== */

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 2800);
  }

  /* ===================== COPIAR E-MAIL ===================== */

  const EMAIL = SITE.email;
  const copyBtn = document.getElementById("copy-mail");
  const copyLabel = document.getElementById("copy-label");

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyLabel.textContent = "copiado ✓";
      toast("E-mail copiado para a área de transferência");
      setTimeout(() => (copyLabel.textContent = "copiar"), 2200);
    } catch (e) {
      toast(EMAIL);
    }
  });

  /* ===================== FORMULÁRIO DEMO ===================== */

  const form = document.getElementById("contact-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fields = [
      { el: document.getElementById("c-nome"), test: (v) => v.trim().length >= 2 },
      { el: document.getElementById("c-mail"), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      { el: document.getElementById("c-msg"), test: (v) => v.trim().length >= 5 },
    ];

    let valid = true;
    fields.forEach(({ el, test }) => {
      const ok = test(el.value);
      el.closest(".field").classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      toast("Revise os campos destacados ❌");
      return;
    }

    form.reset();
    toast("Mensagem enviada com sucesso! (demonstração) 🎉");
  });

  /* limpa o erro quando o usuário digita */
  form.addEventListener("input", (e) => {
    const field = e.target.closest(".field");
    if (field) field.classList.remove("invalid");
  });

  /* ===================== LINKS DE DEMO ===================== */

  document.querySelectorAll("[data-demo]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Link de demonstração — projeto fictício 🔗");
    });
  });

  /* ===================== ANO DO RODAPÉ ===================== */

  document.getElementById("year").textContent = new Date().getFullYear();
})();
