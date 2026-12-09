(function () {
  "use strict";
  const doc = document.documentElement;
  doc.classList.remove("no-js");

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Header: border on scroll + mobile menu
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const btn = header.querySelector(".menu-btn");
    if (btn) {
      const setOpen = (open) => {
        header.classList.toggle("nav-open", open);
        btn.setAttribute("aria-expanded", String(open));
      };
      btn.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
      header.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
      document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
    }
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }
  // Release notes come from the private repo and may contain `code` spans.
  const inline = (s) => escapeHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>");

  function formatDate(iso) {
    const d = new Date(iso + (iso.length === 10 ? "T00:00:00Z" : ""));
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
  }

  // Latest release → download links + version labels
  async function loadLatest() {
    try {
      const res = await fetch("/version.json", { cache: "no-cache" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.apkUrl) document.querySelectorAll("[data-download]").forEach((el) => el.setAttribute("href", data.apkUrl));
      if (data.version) {
        document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = `v${data.version}`));
      }
    } catch (_) {
      /* keep static fallbacks */
    }
  }

  async function renderChangelog() {
    const root = document.querySelector("[data-changelog]");
    if (!root) return;
    try {
      const res = await fetch("/data/changelog.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      const releases = Array.isArray(data.releases) ? data.releases : [];
      if (!releases.length) {
        root.innerHTML =
          '<p class="lede">The first release notes will appear here soon. Meanwhile, grab the latest build from <a class="accent" href="https://github.com/Naawaal/camdeck-site/releases">GitHub Releases</a>.</p>';
        return;
      }
      root.innerHTML = releases
        .map((r, i) => {
          const notes = (r.notes || []).map((n) => `<li>${inline(n)}</li>`).join("");
          const v = escapeHtml(r.version || "");
          const tag = `https://github.com/Naawaal/camdeck-site/releases/tag/v${v}`;
          return `<article class="release reveal in" id="v${v}">
            <aside>
              ${i === 0 ? '<span class="tag">Latest</span>' : ""}
              <span class="ver">${v}</span>
              <span class="when">${escapeHtml(formatDate(r.date || ""))}${
            r.versionCode != null ? `<br>Build ${escapeHtml(r.versionCode)}` : ""
          }</span>
            </aside>
            <div>
              <ul>${notes}</ul>
              <a class="btn btn-ghost btn-sm dl" href="${tag}">Release on GitHub</a>
            </div>
          </article>`;
        })
        .join("");
    } catch (_) {
      root.innerHTML =
        '<p class="lede">Couldn’t load release notes. See <a class="accent" href="https://github.com/Naawaal/camdeck-site/releases">GitHub Releases</a>.</p>';
    }
  }

  loadLatest();
  renderChangelog();
})();
