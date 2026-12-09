(function () {
  const downloadBtn = document.querySelector("[data-download]");
  const versionMeta = document.querySelector("[data-version-meta]");

  async function loadLatest() {
    try {
      const res = await fetch("/version.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (downloadBtn && data.apkUrl) {
        downloadBtn.setAttribute("href", data.apkUrl);
        downloadBtn.removeAttribute("aria-disabled");
      }
      if (versionMeta && data.version) {
        const code = data.versionCode != null ? ` (${data.versionCode})` : "";
        versionMeta.textContent = `Latest Android build · v${data.version}${code}`;
      }
      document.querySelectorAll("[data-latest-version]").forEach((el) => {
        el.textContent = data.version ? `v${data.version}` : el.textContent;
      });
    } catch (_) {
      /* keep static href */
    }
  }

  async function renderChangelog() {
    const root = document.querySelector("[data-changelog]");
    if (!root) return;
    try {
      const res = await fetch("/data/changelog.json", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const releases = Array.isArray(data.releases) ? data.releases : [];
      root.innerHTML = releases
        .map((r) => {
          const notes = (r.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("");
          return `<article class="release">
            <h2>v${escapeHtml(String(r.version || ""))}</h2>
            <div class="when">${escapeHtml(String(r.date || ""))}${
              r.versionCode != null ? ` · build ${escapeHtml(String(r.versionCode))}` : ""
            }</div>
            <ul>${notes}</ul>
          </article>`;
        })
        .join("");
    } catch (_) {
      root.innerHTML = "<p>Changelog unavailable right now.</p>";
    }
  }

  function escapeHtml(s) {
    return s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  loadLatest();
  renderChangelog();
})();
