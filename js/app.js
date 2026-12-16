{
  const S = window.SITO || {};
  /* ordine di rilevanza: rilevanza 1 = in alto */
  const P = (window.PROGETTI || []).slice().sort((a, b) => (a.rilevanza || 99) - (b.rilevanza || 99));
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = q => document.querySelector(q);
  const iniziali = t => esc(String(t).split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase());
  const num = (v, alt) => v ? esc(v) : `<span class="slot">${alt || "da inserire"}</span>`;

  /* contatti ovunque ci sia data-sito */
  document.querySelectorAll("[data-sito]").forEach(el => {
    const k = el.dataset.sito, v = S[k];
    if (!v) return;
    if (el.tagName === "A") el.href = k === "email" ? "mailto:" + v : k === "telefono" ? "tel:" + v.replace(/\s/g, "") : v;
    if (!el.dataset.keep) el.textContent = v;
  });

  /* telefono con la cattura del profilo instagram */
  const phone = (p, cls) => `<div class="phone ${cls || ""}"><img src="${esc(p.screenshot)}" alt="Profilo Instagram di @${esc(p.handle)}" loading="lazy"></div>`;
  const avatar = p => `<div class="av" ${p.avatar ? `style="background-image:url('${esc(p.avatar)}')"` : ""}>${p.avatar ? "" : iniziali(p.cliente)}</div>`;
  const card = p => `
    <a class="card${p.inEvidenza ? " big" : ""}" href="progetto.html#${esc(p.slug)}">
      <div class="thumb">
        ${p.inEvidenza && p.evento ? `<div class="feat"><small>${esc(p.evento.fatti[0][1])} · Monte-Carlo</small><b>${esc(p.evento.titolo)}</b></div>` : ""}
        ${p.cover ? `<div class="cover" style="background-image:url('${esc(p.cover)}')"></div>`
          : p.screenshot ? `<div class="blur" style="background-image:url('${esc(p.screenshot)}')"></div>${phone(p)}`
          : `<div class="initials">${iniziali(p.cliente)}</div>`}
        ${p.screenshot && !p.cover ? "" : `<div class="ig">${avatar(p)}<div><b>@${esc(p.handle)}</b><small>Instagram</small></div></div>`}
      </div>
      <div class="meta"><h3>${esc(p.cliente)}</h3><small>${[p.titolo, p.anno].filter(Boolean).map(esc).join(" · ")}</small></div>
    </a>`;
  const g = $("#griglia");
  if (g) g.innerHTML = P.slice(0, +g.dataset.max || P.length).map(card).join("");

  /* pagina di dettaglio: legge il progetto dall'indirizzo (progetto.html#slug) */
  const det = $("#dettaglio");
  const mostra = () => {
    const p = P.find(x => x.slug === location.hash.slice(1)) || P[0];
    if (!p) return;
    document.title = p.cliente + " · " + (S.nome || "Portfolio");
    const emb = u => `<blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}" data-instgrm-version="14"><a href="${esc(u)}">Guarda il post su Instagram</a></blockquote>`;
    const ev = p.evento;
    const evento = ev ? `
      <section class="band wrap evento" style="padding-top:0">
        <div class="ev-head">
          <p class="caps mute" style="font-size:13px;margin:0">L'evento</p>
          <h2>${esc(ev.titolo)}</h2>
          <span class="rule"></span>
        </div>
        <dl class="ev-fatti">${ev.fatti.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="ev-testo">${ev.testo.map(t => `<p>${esc(t)}</p>`).join("")}
          ${ev.fonte ? `<p class="mute" style="font-size:14px">Fonte: <a href="${esc(ev.fonte.url)}" target="_blank" rel="noopener">${esc(ev.fonte.nome)}</a></p>` : ""}</div>
        <div class="head" style="margin:56px 0 32px"><h3>La serata raccontata sui social</h3></div>
        <div class="reels">${ev.post.map(emb).join("")}</div>
      </section>` : "";
    const reel = p.reel.map(u => `<blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}" data-instgrm-version="14"><a href="${esc(u)}">Guarda il reel su Instagram</a></blockquote>`).join("");
    const stats = p.risultati.filter(r => r.n);
    det.innerHTML = `
      <section class="band wrap p-top">
        <div>
          <a class="back" href="progetti.html">← Tutti i progetti</a>
          <p class="caps mute" style="margin:28px 0 0;font-size:13px">${[p.categoria, p.anno].filter(Boolean).map(esc).join(" · ")}</p>
          <h1 style="font-size:clamp(48px,7vw,96px)">${esc(p.cliente)}</h1>
          <span class="rule"></span>
          <h3 style="margin-bottom:20px">${esc(p.titolo)}</h3>
          <p class="mute">${esc(p.intro)}</p>
          <ul class="tags">${p.lavoro.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        <aside class="profile">
          ${p.screenshot ? phone(p, "big") : `<div class="row">${avatar(p)}<div><b style="font-size:18px;font-weight:500">@${esc(p.handle)}</b></div></div>`}
          ${stats.length ? `<div class="stats">${stats.map(r => `<div><b>${esc(r.n)}</b>${esc(r.l)}</div>`).join("")}</div>` : ""}
          <a class="btn fill" href="${esc(p.profilo)}" target="_blank" rel="noopener">Apri @${esc(p.handle)} su Instagram</a>
        </aside>
      </section>
      ${evento}
      ${reel ? `<section class="band wrap" style="padding-top:0">
        <div class="head"><h2>Alcuni dei video realizzati</h2></div>
        <div class="reels">${reel}</div>
      </section>` : ""}`;
    if (p.reel.length || (ev && ev.post.length)) {
      if (window.instgrm) window.instgrm.Embeds.process();
      else { const s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js"; document.body.appendChild(s); }
    }
    scrollTo(0, 0);
  };
  if (det) { mostra(); addEventListener("hashchange", mostra); }

  /* anno nel footer */
  document.querySelectorAll(".anno").forEach(e => e.textContent = new Date().getFullYear());
}
