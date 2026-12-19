/* BRF Glasbruksgatan – gemensamt skript för alla sidor */
(function () {
  "use strict";
  const data = window.BRF || { newcomerDocs: [], forms: [], pages: [] };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const months = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];
  const fmtDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${months[m - 1]} ${y}`;
  };
  const strip = (html) => html.replace(/<[^>]+>/g, "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Lokalt test (VS Code Live Server) ----------
     Länkarna pekar på korta adresser som /kontakt. På riktiga sajten sköter .htaccess
     det, men Live Server förstår inte .htaccess. Därför läggs .html till på interna
     länkar när sidan INTE körs på brfglasbruksgatan.se. Påverkar inte den riktiga sajten. */
  if (!/(^|\.)brfglasbruksgatan\.se$/.test(location.hostname)) {
    const fixLink = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.origin !== location.origin) return;
      const m = a.pathname.match(/^\/([a-z0-9-]+)$/i);
      if (m) a.pathname = "/" + m[1] + ".html";
    };
    ["pointerdown", "focusin", "click"].forEach((t) => document.addEventListener(t, fixLink, true));
  }

  const icons = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'
  };

  /* ---------- Header ---------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      if (open) header.classList.add("scrolled"); else onScroll();
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
  }

  /* ---------- Nyheter ----------
     Varje nyhet är en egen fil i data/nyheter/ (redigeras i Pages CMS) och hämtas här.
     body är HTML från Pages CMS. Äldre format med en lista av stycken fungerar också. */
  let revealObserve = null;          // sätts när animationsobservatören finns (längre ner)
  const revealPending = [];
  const revealLater = (els) => els.forEach((el) => (revealObserve ? revealObserve(el) : revealPending.push(el)));
  const slug = (s) => String(s).toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/é/g, "e")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "nyhet";
  const bodyHtml = (b) => Array.isArray(b) ? b.map((p) => /^\s*<(ul|ol)\b/i.test(p) ? p : `<p>${p}</p>`).join("") : String(b || "");
  const searchIndexNews = [];        // fylls när nyheterna laddats, används av sökningen

  const prepNews = (raw) => {
    const used = {};
    return (Array.isArray(raw) ? raw : [])
      .filter((n) => n && n.title && /^\d{4}-\d{2}-\d{2}/.test(String(n.date || "")))
      .map((n) => {
        const date = String(n.date).slice(0, 10);
        const body = bodyHtml(n.body);
        let id = String(n.id || "").trim().replace(/[^A-Za-z0-9-]/g, "") || String(n.fil || "").replace(/[^A-Za-z0-9-]/g, "") || slug(n.title);
        if (used[id]) id += "-" + (++used[id]); else used[id] = 1;
        const excerpt = (n.excerpt || "").trim() || (() => {
          const t = strip(body).replace(/\s+/g, " ").trim();
          return t.length > 160 ? t.slice(0, 157).replace(/\s+\S*$/, "") + "…" : t;
        })();
        const image = /^\/?bilder\/[^"'<>]+\.(jpe?g|png|webp)$/i.test(String(n.image || "").trim()) ? "/" + String(n.image).trim().replace(/^\//, "") : "";
        return { id, date, title: n.title, excerpt, body, image, imageAlt: (n.imageAlt || "").trim(), author: (n.author || "").trim() || "Styrelsen" };
      })
      .sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));
  };

  const renderNews = (news) => {
    const latest = $("#latest-news");
    if (latest) {
      latest.innerHTML = news.length ? news.slice(0, 3).map((n) => `
        <a class="news-card reveal" href="/nyheter#${n.id}">
          <time datetime="${n.date}">${fmtDate(n.date)}</time>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
          <span class="more">Läs mer →</span>
        </a>`).join("") : '<p class="news-empty">Inga nyheter just nu.</p>';
      const cards = $$(".news-card", latest);
      cards.forEach((c, i) => c.style.setProperty("--stagger", i * 90 + "ms"));
      revealLater(cards);
    }

    const list = $("#news-list");
    if (list) {
      list.innerHTML = news.map((n) => `
        <article class="post" id="${n.id}" data-month="${n.date.slice(0, 7)}">
          <div class="post-meta"><time datetime="${n.date}">${fmtDate(n.date)}</time><span>${esc(n.author)}</span></div>
          <h2>${esc(n.title)}</h2>
          ${n.image ? `<figure class="post-image"><img src="${esc(n.image)}" alt="${esc(n.imageAlt)}" loading="lazy"></figure>` : ""}
          ${n.body}
          <p class="signature">Med vänliga hälsningar,<br>${esc(n.author)}</p>
        </article>`).join("") || "<p>Inga nyheter just nu.</p>";

      const counts = {};
      news.forEach((n) => { const k = n.date.slice(0, 7); counts[k] = (counts[k] || 0) + 1; });
      const archive = $("#news-archive");
      if (archive) {
        archive.innerHTML = `<li><a href="#" data-month="" class="active">Alla nyheter <small>${news.length}</small></a></li>` +
          Object.keys(counts).map((k) => {
            const [y, m] = k.split("-").map(Number);
            const label = months[m - 1].charAt(0).toUpperCase() + months[m - 1].slice(1) + " " + y;
            return `<li><a href="#" data-month="${k}">${label} <small>${counts[k]}</small></a></li>`;
          }).join("");
        archive.addEventListener("click", (e) => {
          const a = e.target.closest("a"); if (!a) return;
          e.preventDefault();
          $$("a", archive).forEach((x) => x.classList.toggle("active", x === a));
          const m = a.dataset.month;
          $$(".post", list).forEach((p) => { p.hidden = m && p.dataset.month !== m; });
          list.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 50); }
    }

    searchIndexNews.length = 0;
    news.forEach((n) => searchIndexNews.push({ type: "Nyhet · " + fmtDate(n.date), title: n.title, url: "/nyheter#" + n.id, text: strip(n.body), snip: n.excerpt }));
  };

  const newsFailed = () => {
    const msg = '<p class="news-empty">Nyheterna kunde inte laddas just nu. Försök att ladda om sidan.</p>';
    const latest = $("#latest-news"), list = $("#news-list");
    if (latest) latest.innerHTML = msg;
    if (list) list.innerHTML = msg;
  };

  // På hemsidan: data/nyheter.json, som byggs vid publiceringen av alla filer i data/nyheter/.
  // Lokalt (Live Server) finns inte den filen, så då läses filerna i mappen direkt.
  const getJson = (url) => fetch(url, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const loadFolder = () => fetch("/data/nyheter/", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then((html) => {
      const urls = [...new Set([...html.matchAll(/href="([^"]+?\.json)"/gi)].map((m) => new URL(m[1], location.origin + "/data/nyheter/").pathname))];
      return Promise.all(urls.map((u) => getJson(u).then((n) => Object.assign({}, n, { fil: decodeURIComponent(u.split("/").pop()).replace(/\.json$/i, "") }))));
    });
  const onSite = /(^|\.)brfglasbruksgatan\.se$/.test(location.hostname);
  (onSite ? getJson("/data/nyheter.json") : loadFolder().catch(() => getJson("/data/nyheter.json")))
    .then((raw) => renderNews(prepNews(raw)))
    .catch(newsFailed);

  /* ---------- Vanliga frågor: filter och direktlänkar ---------- */
  const faqFilter = $("#faq-filter");
  if (faqFilter) {
    const items = $$(".faq-item");
    const groups = $$(".faq-group");
    const empty = $("#faq-empty");
    const toc = $(".faq-main .mk-toc");
    items.forEach((d) => { d.dataset.text = d.textContent.toLowerCase(); });
    faqFilter.addEventListener("input", () => {
      const words = faqFilter.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const hits = items.filter((d) => words.every((w) => d.dataset.text.includes(w)));
      items.forEach((d) => {
        const hit = hits.includes(d);
        d.hidden = !hit;
        // Fäll ut träffarna när de är få, och fäll ihop dem igen när sökningen töms.
        if (words.length && hit && hits.length <= 3) {
          if (!d.open) { d.dataset.auto = "1"; d.open = true; }
        } else if (d.dataset.auto === "1") {
          d.dataset.auto = "";
          d.open = false;
        }
      });
      groups.forEach((g) => { g.hidden = !$$(".faq-item", g).some((d) => !d.hidden); });
      if (empty) empty.hidden = hits.length > 0;
      if (toc) toc.hidden = words.length > 0;
    });
    // Direktlänk till en fråga, t.ex. /vanliga-fragor#tvattstuga, fäller ut svaret.
    const openFromHash = () => {
      const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t && t.classList.contains("faq-item")) { t.open = true; setTimeout(() => t.scrollIntoView({ block: "start" }), 60); }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    items.forEach((d) => d.addEventListener("toggle", () => {
      if (d.open && d.id && d.dataset.auto !== "1") history.replaceState(null, "", "#" + d.id);
    }));
  }

  /* ---------- Dokumentlistor ---------- */
  const docRow = (d) => `
    <li><a class="doc" href="${d.file}" target="_blank" rel="noopener">
      <span class="doc-icon">PDF</span>
      <span><span class="doc-title">${esc(d.title)}</span>${d.desc ? `<span class="doc-desc">${esc(d.desc)}</span>` : ""}</span>
      <span class="doc-dl">${icons.download}<span>Öppna</span></span>
    </a></li>`;
  const newcomer = $("#newcomer-docs");
  if (newcomer) newcomer.innerHTML = data.newcomerDocs.map(docRow).join("");

  const forms = $("#forms");
  if (forms) {
    forms.innerHTML = data.forms.map((f) => `
      <article class="form-card reveal">
        <span class="tag">${esc(f.tag)}</span>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.desc)}</p>
        <a class="btn btn-dark" href="${f.file}" target="_blank" rel="noopener">${icons.download} Ladda ner PDF</a>
      </article>`).join("");
  }

  /* ---------- Galleri med ljuslåda ---------- */
  const gallery = $(".gallery");
  if (gallery) {
    const items = $$("button", gallery);
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Bildvisning");
    lb.innerHTML = `
      <img alt="">
      <button class="lb-close" aria-label="Stäng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <button class="lb-prev" aria-label="Föregående bild"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg></button>
      <button class="lb-next" aria-label="Nästa bild"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg></button>`;
    document.body.appendChild(lb);
    const img = $("img", lb);
    let idx = 0;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const src = $("img", items[idx]);
      img.src = src.dataset.full || src.currentSrc || src.src;
      img.alt = src.alt;
    };
    const close = () => { lb.classList.remove("open"); items[idx].focus(); };
    items.forEach((b, i) => b.addEventListener("click", () => { show(i); lb.classList.add("open"); $(".lb-close", lb).focus(); }));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------- Sök ---------- */
  const baseIndex = [
    ...data.pages.map((p) => ({ type: "Sida", title: p.title, url: p.url, text: p.text, snip: "", ext: p.ext })),
    ...data.newcomerDocs.map((d) => ({ type: "Dokument", title: d.title, url: d.file, text: d.desc, snip: d.desc, ext: true })),
    ...data.forms.map((f) => ({ type: "Blankett", title: f.title, url: f.file, text: f.desc + " " + f.tag, snip: f.desc, ext: true })),
    { type: "Dokument", title: "Stadgar", url: "dokument/Stadgar.pdf", text: "stadgar föreningens regler", snip: "Föreningens stadgar som PDF", ext: true }
  ];
  const norm = (s) => s.toLowerCase().normalize("NFC");

  const dialog = document.createElement("div");
  dialog.className = "search-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Sök på webbplatsen");
  dialog.innerHTML = `
    <div class="search-panel">
      <label class="search-field">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span class="sr-only" style="position:absolute;left:-9999px">Sök</span>
        <input type="search" placeholder="Sök nyheter, blanketter, dokument…" autocomplete="off">
        <kbd>Esc</kbd>
      </label>
      <ul class="search-results"></ul>
    </div>`;
  document.body.appendChild(dialog);
  const input = $("input", dialog);
  const results = $(".search-results", dialog);
  let active = -1;

  const render = () => {
    const q = norm(input.value.trim());
    active = -1;
    if (!q) {
      results.innerHTML = '<li class="search-empty">Skriv för att söka, t.ex. "tvättstuga" eller "andrahand".</li>';
      return;
    }
    const terms = q.split(/\s+/);
    const hits = [...baseIndex, ...searchIndexNews]
      .map((it) => {
        const t = norm(it.title), b = norm(it.text);
        let score = 0;
        for (const term of terms) {
          if (t.includes(term)) score += 3;
          else if (b.includes(term)) score += 1;
          else return null;
        }
        return { it, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    results.innerHTML = hits.length
      ? hits.map(({ it }) => `<li><a href="${it.url}"${it.ext ? ' target="_blank" rel="noopener"' : ""}><span class="type">${esc(it.type)}</span><span class="title">${esc(it.title)}</span>${it.snip ? `<span class="snip">${esc(it.snip)}</span>` : ""}</a></li>`).join("")
      : `<li class="search-empty">Inga träffar för "${esc(input.value)}".</li>`;
  };
  const openSearch = () => { dialog.classList.add("open"); input.value = ""; render(); setTimeout(() => input.focus(), 10); };
  const closeSearch = () => dialog.classList.remove("open");

  $$("[data-search]").forEach((b) => b.addEventListener("click", openSearch));
  input.addEventListener("input", render);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeSearch(); });
  results.addEventListener("click", (e) => { if (e.target.closest("a")) closeSearch(); });
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); openSearch(); }
    if (!dialog.classList.contains("open")) return;
    if (e.key === "Escape") closeSearch();
    const links = $$("a", results);
    if (!links.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach((l, i) => l.classList.toggle("active", i === active));
      links[active].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter" && document.activeElement === input) {
      e.preventDefault();
      (links[active] || links[0]).click();
    }
  });

  /* ---------- Kontaktformulär (Formspree via fetch) ---------- */
  const cform = $("#contact-form");
  if (cform) {
    // Länk från mäklarsidan (/kontakt?arende=maklare) väljer rätt ärende i förväg
    const topic = cform.elements.arende;
    if (topic && new URLSearchParams(location.search).get("arende") === "maklare") topic.value = "Köpa eller sälja lägenhet";
    const status = $(".form-status", cform);
    const btn = $("button[type=submit]", cform);
    const btnLabel = $("span", btn);
    const msgs = {
      namn: "Skriv ditt namn.",
      email: "Skriv en giltig e-postadress.",
      message: "Skriv ett meddelande.",
      samtycke: "Du behöver godkänna att vi sparar dina uppgifter."
    };
    const setErr = (name, text) => {
      const el = cform.elements[name];
      const box = $(`[data-error-for="${name}"]`, cform);
      if (el) el.setAttribute("aria-invalid", text ? "true" : "false");
      if (box) box.textContent = text || "";
    };
    const validate = () => {
      let first = null;
      Object.keys(msgs).forEach((name) => {
        const el = cform.elements[name];
        const bad = el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity();
        setErr(name, bad ? msgs[name] : "");
        if (bad && !first) first = el;
      });
      if (first) first.focus();
      return !first;
    };
    Object.keys(msgs).forEach((name) => {
      const el = cform.elements[name];
      el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
        if (el.getAttribute("aria-invalid") === "true") setErr(name, "");
      });
    });

    cform.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status"; status.textContent = "";
      if (!validate()) return;
      btn.disabled = true; btnLabel.textContent = "Skickar…";
      try {
        const res = await fetch(cform.action, { method: "POST", body: new FormData(cform), headers: { Accept: "application/json" } });
        if (res.ok) {
          const name = esc(cform.elements.namn.value.trim().split(" ")[0]);
          cform.innerHTML = `<div class="form-sent" role="status">
            <div class="ok-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7"/></svg></div>
            <h3>Tack ${name}!</h3>
            <p>Ditt meddelande har skickats till styrelsen. Vi återkommer till dig via e-post.</p>
          </div>`;
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (data.errors && data.errors.length) {
          data.errors.forEach((er) => { if (er.field && msgs[er.field]) setErr(er.field, msgs[er.field]); });
        }
        throw new Error();
      } catch (_) {
        status.className = "form-status err";
        status.innerHTML = 'Något gick fel och meddelandet kunde inte skickas. Försök igen eller mejla <a href="mailto:styrelsen@brfglasbruksgatan.se">styrelsen@brfglasbruksgatan.se</a>.';
        btn.disabled = false; btnLabel.textContent = "Skicka meddelande";
      }
    });
  }

  /* ---------- Karta laddas först vid klick (GDPR) ---------- */
  $$("[data-load-map]").forEach((btn) => btn.addEventListener("click", () => {
    const frame = btn.closest("[data-map-src]");
    const ifr = document.createElement("iframe");
    ifr.src = frame.dataset.mapSrc;
    ifr.title = "Karta över Glasbruksgatan 2B i Limhamn";
    ifr.referrerPolicy = "no-referrer-when-downgrade";
    frame.innerHTML = "";
    frame.appendChild(ifr);
  }));

  /* ---------- Bilder som saknas: dölj snyggt ---------- */
  $$("img[data-optional]").forEach((im) => {
    const hide = () => { im.style.visibility = "hidden"; };
    if (im.complete && im.naturalWidth === 0) hide();
    im.addEventListener("error", hide);
  });

  /* ---------- Årtal i sidfot ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ==========================================================
     ANIMATIONER
     ========================================================== */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Dela upp rubriker i ord (behåller t.ex. <em> inuti)
  const splitWords = (el) => {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((ch) => {
        if (ch.nodeType === 3) {
          const parts = ch.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const wi = document.createElement("span"); wi.className = "wi"; wi.textContent = part;
            wi.style.setProperty("--i", i++);
            w.appendChild(wi); frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && !ch.classList.contains("w")) walk(ch);
      });
    };
    walk(el);
    el.classList.add("split-text");
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  };
  $$(".hero h1, .page-hero h1, .section-head h2, .split h2, .map-info h2, .contact-form-intro h2").forEach(splitWords);
  const heroH1 = $(".hero h1");
  if (heroH1) heroH1.style.setProperty("--d", "250ms");
  $$(".page-hero h1").forEach((h) => h.style.setProperty("--d", "150ms"));

  // Förskjutning för element i samma rutnät
  $$(".quick-grid, .news-grid, .form-grid, .contact-grid, .howto, .facts ul, .distance-list").forEach((grid) => {
    Array.from(grid.children).forEach((c, idx) => c.style.setProperty("--stagger", idx * 90 + "ms"));
  });
  $$(".facts li").forEach((li) => li.classList.add("reveal-facts"));

  // Räkna upp siffror
  const countUp = (el) => {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m || reduce) return;
    const end = +m[1], suffix = m[2], start = end > 1000 ? end - 75 : 0, dur = 1600, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(start + (end - start) * e) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Gemensam observatör: lägger till .in när något syns
  const targets = $$(".reveal, .split-text, .eyebrow, .reveal-facts");
  const show = (el) => {
    el.classList.add("in");
    if (el.classList.contains("reveal-facts")) { const st = $("strong", el); if (st) setTimeout(() => countUp(st), parseInt(getComputedStyle(el).getPropertyValue("--stagger")) || 0); }
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    targets.forEach((el) => io.observe(el));
    revealObserve = (el) => io.observe(el);
  } else revealObserve = show;
  revealPending.splice(0).forEach(revealObserve);
  // Rubriker högst upp visas direkt när sidan laddats
  requestAnimationFrame(() => $$(".hero h1, .page-hero h1").forEach((h) => h.classList.add("in")));

  // Läsförlopp överst + parallax på startbilden
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  const heroMedia = $(".hero-media");
  const heroContent = $(".hero-content");
  let ticking = false;
  const onScrollFx = () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (heroMedia && !reduce && y < innerHeight * 1.2) {
      heroMedia.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
      heroContent.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      heroContent.style.opacity = String(Math.max(0, 1 - y / (innerHeight * 0.75)));
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScrollFx); ticking = true; } }, { passive: true });
  onScrollFx();

  // Ljuskägla som följer muspekaren
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".quick-card, .news-card, .form-card, .contact-card, .doc");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  /* ---------- Karta: laddas först när besökaren klickar (inga Google-kakor innan) ---------- */
  $$(".map-frame[data-map-src]").forEach((frame) => {
    const btn = $("[data-map-load]", frame);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = frame.dataset.mapSrc;
      iframe.title = "Karta över Glasbruksgatan 2B i Limhamn";
      iframe.setAttribute("allowfullscreen", "");
      frame.replaceChildren(iframe);
      iframe.focus();
    });
  });
})();
