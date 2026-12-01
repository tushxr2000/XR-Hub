(function () {
  const apps = window.XRHUB_APPS || [];
  const grid = document.getElementById("appsGrid");
  const searchInput = document.getElementById("appSearch");
  const pillsWrap = document.getElementById("categoryPills");
  const modalBackdrop = document.getElementById("appModalBackdrop");
  const modalBody = document.getElementById("appModalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  let activeCategory = "All";
  let query = "";

  // Update Hero Stats dynamically
  const liveCount = apps.filter(a => a.status === "LIVE").length;
  const totalCount = apps.length;
  const statLive = document.getElementById("statLiveApps");
  const statTotal = document.getElementById("statTotalApps");
  if (statLive) statLive.textContent = String(liveCount);
  if (statTotal) statTotal.textContent = String(totalCount);

  // Build Category Filter Pills
  const categories = ["All", ...new Set(apps.map(a => a.category))];
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "pill" + (cat === "All" ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      renderApps();
    });
    pillsWrap.appendChild(btn);
  });

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      query = e.target.value.trim().toLowerCase();
      renderApps();
    });
  }

  function copyText(text, btn) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      const orig = btn.textContent;
      btn.textContent = "Copied ✓";
      setTimeout(() => (btn.textContent = orig), 1600);
    });
  }

  function openModal(app) {
    modalBody.innerHTML = `
      <div class="app-top">
        <div class="app-icon-wrap">${app.iconSvg}</div>
        <div class="app-meta">
          <h3>${app.name} <span class="badge badge-ver">${app.version}</span></h3>
          <div class="app-tagline">${app.tagline}</div>
        </div>
      </div>
      <div class="spec-row" style="margin-top:16px">
        <span class="spec-chip">Category: ${app.category}</span>
        <span class="spec-chip">Platform: ${app.platform}</span>
        <span class="spec-chip">Size: ${app.size}</span>
        <span class="spec-chip">Package: ${app.packageId}</span>
        <span class="spec-chip">Updated: ${app.releaseDate}</span>
      </div>
      <div class="modal-section">
        <h4>Key Features</h4>
        <ul>${app.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
      </div>
      <div class="modal-section">
        <h4>Permissions Explained</h4>
        <ul>${app.permissions.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>
      <div class="modal-section">
        <h4>Release History</h4>
        <ul>${app.changelog.map(c => `<li>${c}</li>`).join("")}</ul>
      </div>
      ${app.downloadUrl ? `
        <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${app.downloadUrl}" download="${app.fileName}">Download ${app.name} ${app.version} (${app.size})</a>
          <a class="btn btn-secondary" href="#install" onclick="document.getElementById('appModalBackdrop').classList.remove('open')">How to Install</a>
        </div>` : ""}
    `;
    modalBackdrop.classList.add("open");
  }

  function renderApps() {
    const filtered = apps.filter(app => {
      const catOk = activeCategory === "All" || app.category === activeCategory;
      const hay = `${app.name} ${app.tagline} ${app.category} ${app.highlights.join(" ")}`.toLowerCase();
      const qOk = !query || hay.includes(query);
      return catOk && qOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="app-card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No apps matched "${query}". Try clearing your filter.</div>`;
      return;
    }

    grid.innerHTML = "";
    filtered.forEach(app => {
      const isLive = app.status === "LIVE" && app.downloadUrl;
      const card = document.createElement("article");
      card.className = "app-card" + (app.featured ? " featured" : "");

      card.innerHTML = `
        <div class="app-top">
          <div class="app-icon-wrap">${app.iconSvg}</div>
          <div class="app-meta">
            <h3>
              ${app.name}
              <span class="badge ${isLive ? "badge-live" : "badge-soon"}">${app.status}</span>
              <span class="badge badge-ver">${app.version}</span>
            </h3>
            <p class="app-tagline">${app.tagline}</p>
          </div>
        </div>

        <div class="spec-row">
          <span class="spec-chip">${app.category}</span>
          <span class="spec-chip">${app.platform}</span>
          <span class="spec-chip">Size: ${app.size}</span>
          <span class="spec-chip">${app.releaseDate}</span>
        </div>

        <ul class="feature-list">
          ${app.highlights.map(item => `<li>${item}</li>`).join("")}
        </ul>

        ${app.sha256 ? `
          <div class="checksum-box">
            <span><strong>SHA-256:</strong> ${app.sha256}</span>
            <button type="button" class="btn btn-secondary btn-sm copy-sha-btn">Copy</button>
          </div>` : ""}

        <div class="card-actions">
          ${isLive
            ? `<a class="btn btn-primary" href="${app.downloadUrl}" download="${app.fileName}">⬇ Download APK (${app.size})</a>`
            : `<button type="button" class="btn btn-secondary" disabled style="opacity:0.65;cursor:not-allowed;">Coming Soon</button>`
          }
          <button type="button" class="btn btn-secondary details-btn">Full Details &amp; Changelog</button>
        </div>
      `;

      const detailsBtn = card.querySelector(".details-btn");
      detailsBtn.addEventListener("click", () => openModal(app));

      const copyBtn = card.querySelector(".copy-sha-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => copyText(app.sha256, copyBtn));
      }

      grid.appendChild(card);
    });
  }

  // Modal Close
  closeModalBtn.addEventListener("click", () => modalBackdrop.classList.remove("open"));
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) modalBackdrop.classList.remove("open");
  });

  // Install Guide Tabs (Android vs BlueStacks)
  const guideContent = {
    android: [
      { n: "1", t: "Download Official APK", d: "Tap the Download APK button on XR-Hub to save the verified installation file to your Android Downloads folder." },
      { n: "2", t: "Allow Browser Installs", d: "Open the downloaded APK file. When Android prompts you, tap Settings → enable \"Allow from this source\" for your browser." },
      { n: "3", t: "Tap Install & Open", d: "Confirm Install and wait a few seconds. Grant Audio Access when prompted if you want to play local MP3/FLAC songs." },
      { n: "4", t: "Verify Checksum (Optional)", d: "Compare your file's SHA-256 hash against the checksum shown on XR-Hub to be 100% certain the APK is untouched." }
    ],
    bluestacks: [
      { n: "1", t: "Save APK to Windows Downloads", d: "Click Download APK on XR-Hub so the .apk file saves cleanly into your Windows Downloads folder." },
      { n: "2", t: "Open BlueStacks Installer", d: "Launch BlueStacks on Windows and press Ctrl + Shift + B (or click Install APK on the right-side toolbar)." },
      { n: "3", t: "Select the Downloaded File", d: "Browse to Downloads, select BEAT-XR-v2.0.0-debug.apk, and click Open. BlueStacks installs it automatically." },
      { n: "4", t: "Updating Future Versions", d: "New XR-Hub versions preserve your saved playlists and offline vault automatically via Room database migrations." }
    ]
  };

  const stepsContainer = document.getElementById("installSteps");
  function renderSteps(platform) {
    const list = guideContent[platform] || guideContent.android;
    stepsContainer.innerHTML = list.map(s => `
      <div class="step-card">
        <div class="step-num">${s.n}</div>
        <h3>${s.t}</h3>
        <p>${s.d}</p>
      </div>
    `).join("");
  }

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSteps(btn.dataset.platform);
    });
  });

  renderApps();
  renderSteps("android");
})();
