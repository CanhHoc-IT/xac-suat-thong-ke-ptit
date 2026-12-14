(function () {
  "use strict";

  const DATA = window.XSTK_DATA || { chapters: [], tables: {} };
  const chapters = (DATA.chapters || []).slice().sort((a, b) => a.id - b.id);
  const tables = DATA.tables || {};

  const STORAGE_DONE = "xstk_done_exercises_v1";
  const STORAGE_THEME = "xstk_theme_v1";

  const state = {
    route: "overview", // "overview" | "formulas" | "critical" | "tables" | "chapter"
    chapterId: 1,
    tab: "theory", // "theory" | "exercises" | "cheatsheet"
    onlyFormulas: false,
    onlyCriticalTypes: false,
    selectedPtypeId: "all",
    formulaChapterFilter: "all",
    formulaFilterQuery: "",
    formulaCompact: false,
    searchQuery: "",
    doneSet: loadDoneSet(),
    openHints: new Set(),
    openSolutions: new Set(),
    studentFilterN: "all",
    chi2FilterN: "all"
  };

  function loadDoneSet() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveDoneSet() {
    try {
      localStorage.setItem(STORAGE_DONE, JSON.stringify([...state.doneSet]));
    } catch {
      // Ignore storage errors
    }
  }

  function getStats() {
    let totalSections = 0;
    let totalFormulas = 0;
    let totalPtypes = 0;
    let criticalPtypes = 0;
    let totalExercises = 0;
    let doneExercises = 0;

    chapters.forEach((ch) => {
      totalSections += ch.sections.length;
      ch.sections.forEach((s) => {
        totalFormulas += (s.formulas || []).length;
      });
      ch.problemTypes.forEach((pt) => {
        totalPtypes += 1;
        if (pt.priority === "critical") criticalPtypes += 1;
        pt.exercises.forEach((ex) => {
          totalExercises += 1;
          if (state.doneSet.has(ex.id)) doneExercises += 1;
        });
      });
    });

    return { totalSections, totalFormulas, totalPtypes, criticalPtypes, totalExercises, doneExercises };
  }

  function chapterExerciseStats(ch) {
    let total = 0;
    let done = 0;
    ch.problemTypes.forEach((pt) => {
      pt.exercises.forEach((ex) => {
        total += 1;
        if (state.doneSet.has(ex.id)) done += 1;
      });
    });
    return { total, done };
  }

  function priorityBadgeHtml(priority, label) {
    if (priority === "critical") {
      return `<span class="badge badge-critical">${label || "🔥 Đặc biệt cần chú ý"}</span>`;
    }
    if (priority === "important") {
      return `<span class="badge badge-important">⭐ ${label || "Cần chú ý"}</span>`;
    }
    return `<span class="badge badge-standard">📘 ${label || "Cơ bản"}</span>`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(rootEl) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(rootEl || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {
      console.warn("KaTeX render warning:", e);
    }
  }

  // Tính toán chuẩn tắc Phi(z) chính xác tới ~1e-7
  function erf(x) {
    const sign = x >= 0 ? 1 : -1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y =
      1 -
      (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
        t) *
        Math.exp(-ax * ax);
    return sign * y;
  }

  function normalCdf(z) {
    return 0.5 * (1 + erf(z / Math.SQRT2));
  }

  function normalPdf(z) {
    return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  }

  function updateSidebar() {
    const stats = getStats();
    const formulaBadge = document.getElementById("formulaCountBadge");
    if (formulaBadge) formulaBadge.textContent = stats.totalFormulas;
    document.getElementById("criticalCountBadge").textContent = stats.criticalPtypes;
    document.getElementById("sidebarProgressText").textContent = `${stats.doneExercises} / ${stats.totalExercises}`;
    const pct = stats.totalExercises ? Math.round((stats.doneExercises / stats.totalExercises) * 100) : 0;
    document.getElementById("sidebarProgressBar").style.width = `${pct}%`;

    // Active state for top nav buttons
    document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
      const r = btn.getAttribute("data-route");
      btn.classList.toggle("active", !state.searchQuery && state.route === r);
    });

    const listEl = document.getElementById("chapterNavList");
    listEl.innerHTML = chapters
      .map((ch) => {
        const active = !state.searchQuery && state.route === "chapter" && state.chapterId === ch.id;
        const st = chapterExerciseStats(ch);
        return `
          <button class="nav-item ${active ? "active" : ""}" data-ch="${ch.id}">
            <span class="ch-num-tag">C${ch.id}</span>
            <span class="nav-label" title="${escapeHtml(ch.title)}">${escapeHtml(ch.title)}</span>
            <span class="nav-pill">${st.done}/${st.total}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll("button[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        document.getElementById("clearSearchBtn").classList.add("hidden");
        state.route = "chapter";
        state.chapterId = Number(btn.getAttribute("data-ch"));
        state.selectedPtypeId = "all";
        closeMobileSidebar();
        render();
      });
    });
  }

  function updateBreadcrumb() {
    const el = document.getElementById("breadcrumb");
    if (state.searchQuery.trim()) {
      el.textContent = `Kết quả tìm kiếm: "${state.searchQuery.trim()}"`;
      return;
    }
    if (state.route === "overview") {
      el.textContent = "Tổng quan & Lộ trình môn Xác suất Thống kê";
    } else if (state.route === "formulas") {
      el.textContent = "Tổng hợp toàn bộ Công thức (6 Chương)";
    } else if (state.route === "critical") {
      el.textContent = "Tổng hợp các dạng bài đặc biệt cần chú ý (6 chương)";
    } else if (state.route === "tables") {
      el.textContent = "Tra bảng Phân phối & Công cụ tính nhanh";
    } else {
      const ch = chapters.find((c) => c.id === state.chapterId);
      el.textContent = ch ? `${ch.shortTitle}: ${ch.title}` : "Chi tiết chương";
    }
  }

  function renderOverview() {
    const st = getStats();
    const pct = st.totalExercises ? Math.round((st.doneExercises / st.totalExercises) * 100) : 0;

    return `
      <section class="hero-banner">
        <h1>Hệ thống Ôn tập Xác suất &amp; Thống kê</h1>
        <p>
          Tổng hợp chuẩn xác theo giáo trình <strong>Thầy Nguyễn Văn Hưng</strong> (PTIT HCM):
          đầy đủ kiến thức trọng tâm từng mục, hệ thống công thức chuẩn hóa, phân loại 30 dạng bài
          kèm cảnh báo bẫy hay sai và lời giải chi tiết đã kiểm chứng bằng Python.
        </p>
        <div class="hero-stats">
          <div class="hero-stat"><strong>${chapters.length}</strong> Chương</div>
          <div class="hero-stat"><strong>${st.totalSections}</strong> Mục (${st.totalFormulas} cụm công thức)</div>
          <div class="hero-stat"><strong>${st.totalPtypes}</strong> Dạng bài (<strong>${st.criticalPtypes}</strong> 🔥 trọng điểm)</div>
          <div class="hero-stat"><strong>${st.totalExercises}</strong> Bài tập có lời giải chi tiết</div>
          <div class="hero-stat"><strong>${pct}%</strong> Hoàn thành (${st.doneExercises}/${st.totalExercises})</div>
        </div>
      </section>

      <div class="filter-bar" style="justify-content: space-between; margin-bottom: 18px;">
        <h2 style="margin:0; font-size: 18px;">Lộ trình 6 Chương Giáo trình</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="goFormulasBtn">📚 Tổng hợp toàn bộ công thức (${st.totalFormulas})</button>
          <button class="btn btn-sm" id="goCriticalBtn">🔥 ${st.criticalPtypes} dạng đặc biệt chú ý</button>
          <button class="btn btn-sm" id="goTablesBtn">📐 Tra bảng chuẩn / Student / χ²</button>
        </div>
      </div>

      <section class="grid-cards">
        ${chapters
          .map((ch) => {
            const cst = chapterExerciseStats(ch);
            const critCount = ch.problemTypes.filter((p) => p.priority === "critical").length;
            const chPct = cst.total ? Math.round((cst.done / cst.total) * 100) : 0;
            return `
              <article class="card chapter-card" data-open-ch="${ch.id}">
                <div class="chapter-card-top">
                  <span class="section-code">${ch.shortTitle}</span>
                  <span class="badge badge-critical">🔥 ${critCount} dạng trọng điểm</span>
                </div>
                <h3>${escapeHtml(ch.title)}</h3>
                <p>${escapeHtml(ch.overview)}</p>
                <div style="margin-top:4px;">
                  <div class="progress-row" style="font-size:12px; color:var(--text-soft);">
                    <span>Đã làm ${cst.done}/${cst.total} bài</span>
                    <span>${chPct}%</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${chPct}%"></div></div>
                </div>
                <div class="chapter-meta">
                  <span>📑 ${ch.sections.length} mục</span>
                  <span>•</span>
                  <span>🧩 ${ch.problemTypes.length} dạng bài</span>
                  <span>•</span>
                  <span>${escapeHtml(ch.pages)}</span>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>
    `;
  }

  function renderFormulasHub() {
    const st = getStats();
    const q = state.formulaFilterQuery.trim().toLowerCase();
    const filteredChapters = chapters.filter(
      (ch) => state.formulaChapterFilter === "all" || String(ch.id) === state.formulaChapterFilter
    );

    const chHtml = filteredChapters
      .map((ch) => {
        const secsHtml = ch.sections
          .map((sec) => {
            const matchedFormulas = (sec.formulas || []).filter((f) => {
              if (!q) return true;
              const hay = `${ch.shortTitle} ${sec.code} ${sec.title} ${f.name} ${f.explain} ${f.note || ""} ${f.latex}`.toLowerCase();
              return hay.includes(q);
            });
            if (matchedFormulas.length === 0) return "";
            return `
              <section class="section-block ${state.formulaCompact ? "formula-compact" : ""}">
                <div class="section-head" style="justify-content:space-between; flex-wrap:wrap;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="section-code">Mục ${sec.code}</span>
                    <h3 style="margin:0; font-size:16.5px;">${escapeHtml(sec.title)}</h3>
                  </div>
                  <button class="btn btn-sm no-print" data-goto-sec="${ch.id}" data-sec-code="${sec.code}">
                    Xem lý thuyết ${sec.code} →
                  </button>
                </div>
                <div class="formula-grid">
                  ${matchedFormulas
                    .map(
                      (f) => `
                    <div class="formula-card">
                      <div class="formula-title">${f.name}</div>
                      <div class="formula-math">${f.latex}</div>
                      <div class="formula-explain">${f.explain}</div>
                      ${f.note ? `<div class="formula-note">${f.note}</div>` : ""}
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </section>
            `;
          })
          .join("");

        if (!secsHtml) return "";
        return `
          <div class="formula-chapter-banner">
            <h2>${ch.shortTitle}: ${escapeHtml(ch.title)}</h2>
            <span style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(ch.pages)}</span>
          </div>
          ${secsHtml}
        `;
      })
      .join("");

    const summaryTablesHtml =
      !q && state.formulaChapterFilter === "all"
        ? `
        <div class="formula-chapter-banner">
          <h2>Phụ lục Bảng tổng hợp quyết định nhanh (KTC, Kiểm định &amp; Phân phối)</h2>
          <span style="font-size:12.5px; color:var(--text-muted);">Tóm tắt thi cử</span>
        </div>
        ${chapters
          .filter((ch) => [2, 4, 5, 6].includes(ch.id) && ch.cheatSheet)
          .map(
            (ch) => `
          <section class="section-block">
            <div class="section-head">
              <span class="section-code">${ch.shortTitle}</span>
              <h3 style="margin:0; font-size:16.5px;">${escapeHtml(ch.cheatSheet.title)}</h3>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${ch.cheatSheet.columns.map((c) => `<th>${c}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${ch.cheatSheet.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
          )
          .join("")}
      `
        : "";

    return `
      <div class="chapter-header">
        <div class="chapter-header-top">
          <div>
            <span class="section-code">Formula Sheet • 6 Chương</span>
            <h1>Tổng hợp toàn bộ Công thức Xác suất &amp; Thống kê</h1>
            <p style="margin:0; color:var(--text-muted);">
              Đầy đủ <strong>${st.totalFormulas} cụm công thức</strong> thuộc <strong>${st.totalSections} mục</strong> của cả 6 chương giáo trình Thầy Nguyễn Văn Hưng, kèm giải thích biến số, bẫy hay sai và 4 bảng tổng hợp chọn nhanh.
            </p>
          </div>
          <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm ${state.formulaCompact ? "btn-primary" : ""}" id="toggleFormulaCompactBtn">
              ${state.formulaCompact ? "✓ Đang thu gọn để in" : "⚡ Chỉ hiện biểu thức (gọn)"}
            </button>
            <button class="btn btn-primary btn-sm" id="printFormulasBtn">🖨️ In / Xuất PDF</button>
          </div>
        </div>
      </div>

      <div class="filter-bar no-print">
        <button class="filter-chip ${state.formulaChapterFilter === "all" ? "active" : ""}" data-fch="all">
          Tất cả 6 chương
        </button>
        ${chapters
          .map(
            (ch) => `
          <button class="filter-chip ${state.formulaChapterFilter === String(ch.id) ? "active" : ""}" data-fch="${ch.id}">
            ${ch.shortTitle}
          </button>
        `
          )
          .join("")}
        <input
          id="formulaQuickFilterInput"
          type="search"
          placeholder="Lọc công thức (vd: Bayes, Poisson, KTC, hồi quy...)"
          value="${escapeHtml(state.formulaFilterQuery)}"
          style="margin-left:auto; min-width:240px; padding:6px 12px; border-radius:999px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); font-family:inherit; font-size:13px;"
        />
      </div>

      ${chHtml || `<div class="card">Không tìm thấy công thức nào khớp "${escapeHtml(state.formulaFilterQuery)}".</div>`}
      ${summaryTablesHtml}
    `;
  }

  function renderCriticalHub() {
    const items = [];
    chapters.forEach((ch) => {
      ch.problemTypes.forEach((pt) => {
        if (pt.priority === "critical") {
          items.push({ ch, pt });
        }
      });
    });

    return `
      <div class="chapter-header">
        <div class="chapter-header-top">
          <div>
            <span class="badge badge-critical">🔥 Ôn tập nước rút</span>
            <h1>Tổng hợp ${items.length} Dạng bài Đặc biệt Cần chú ý</h1>
            <p style="margin:0; color:var(--text-muted);">
              Đây là các dạng bài xuất hiện với tần suất cao nhất trong đề thi giữa kỳ &amp; cuối kỳ hoặc chứa bẫy công thức dễ mất điểm nhất.
            </p>
          </div>
        </div>
      </div>

      ${items
        .map(
          ({ ch, pt }) => `
        <article class="ptype-block is-critical">
          <div class="ptype-header">
            <div>
              <div style="font-size:12px; font-weight:700; color:var(--primary); margin-bottom:4px;">
                ${ch.shortTitle}: ${escapeHtml(ch.title)}
              </div>
              <h3>${pt.title}</h3>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <span class="badge badge-critical">${pt.exercises.length} bài tập</span>
              <button class="btn btn-primary btn-sm" data-jump-ch="${ch.id}" data-jump-ptype="${pt.id}">
                Mở dạng bài →
              </button>
            </div>
          </div>
          <p style="margin:0 0 10px; color:var(--text-muted); font-size:14px;">
            <strong>Nhận biết:</strong> ${pt.recognition}
          </p>
          <div class="guide-box pitfall-box">
            <div class="guide-box-title">⚠️ Bẫy đặc biệt cần tránh</div>
            <ul>
              ${pt.pitfalls.map((pf) => `<li>${pf}</li>`).join("")}
            </ul>
          </div>
        </article>
      `
        )
        .join("")}
    `;
  }

  function renderTablesView() {
    const zInit = 1.96;
    const nqRows = (tables.normalQuantiles || [])
      .map(
        (r) => `<tr><td>${r.alpha}</td><td>${r.conf2}</td><td>${r.conf1}</td><td><strong>${r.bookU}</strong></td><td>${r.u}</td><td>${r.phi_u}</td></tr>`
      )
      .join("");

    const distRows = (tables.distributionsSummary || [])
      .map(
        (d) => `<tr><td><strong>${d.name}</strong></td><td>${d.domain}</td><td>${d.pmfOrPdf}</td><td>${d.mean}</td><td>${d.variance}</td><td>${d.note}</td></tr>`
      )
      .join("");

    const tFiltered = (tables.studentRows || []).filter((r) => state.studentFilterN === "all" || String(r.n) === state.studentFilterN);
    const cFiltered = (tables.chi2Rows || []).filter((r) => state.chi2FilterN === "all" || String(r.n) === state.chi2FilterN);

    return `
      <div class="chapter-header">
        <span class="section-code">Phụ lục tra cứu nhanh</span>
        <h1>Tra bảng Phân phối &amp; Công cụ tính chuẩn tắc $\\Phi(z)$</h1>
        <p style="margin:0; color:var(--text-muted);">
          Khớp quy ước Phụ lục Bảng 1–5 (tr. 388–392) giáo trình Thầy Nguyễn Văn Hưng: $\\Phi(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{x} e^{-t^2/2}dt$ và phân vị đuôi phải $P(X > q_\\alpha) = \\alpha$.
        </p>
      </div>

      <div class="lookup-grid">
        <section class="card">
          <h3 style="margin-top:0;">1. Máy tính hàm chuẩn tắc $\\Phi(z)$</h3>
          <p style="font-size:13.5px; color:var(--text-muted); margin:0 0 8px;">
            Nhập giá trị $z \\in \\mathbb{R}$ (hỗ trợ cả số âm, ví dụ <code>-1.645</code> hay <code>1.96</code>):
          </p>
          <div class="lookup-input-row">
            <label for="zInput"><strong>$z =$</strong></label>
            <input id="zInput" type="number" step="0.01" value="${zInit}" style="width:130px;" />
            <button class="btn btn-sm" data-zpreset="1.645">1,645</button>
            <button class="btn btn-sm" data-zpreset="1.96">1,96</button>
            <button class="btn btn-sm" data-zpreset="2.33">2,33</button>
            <button class="btn btn-sm" data-zpreset="2.58">2,58</button>
          </div>
          <div id="zResultBox" class="lookup-result"></div>
        </section>

        <section class="card">
          <h3 style="margin-top:0;">2. Các phân vị chuẩn $u_\\alpha$ hay dùng nhất</h3>
          <div class="table-wrap">
            <table class="data-table center">
              <thead>
                <tr><th>$\\alpha$ (đuôi phải)</th><th>KTC 2 phía</th><th>KTC 1 phía</th><th>$u_\\alpha$ (thường dùng)</th><th>$u_\\alpha$ chính xác</th><th>$\\Phi(u_\\alpha)$</th></tr>
              </thead>
              <tbody>${nqRows}</tbody>
            </table>
          </div>
        </section>
      </div>

      <section class="section-block">
        <div class="section-head">
          <span class="section-code">Tổng hợp</span>
          <h2>3. Bảng so sánh 8 Phân phối xác suất thường gặp</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Phân phối</th><th>Miền giá trị</th><th>Hàm XS / Mật độ</th><th>$E[X]$</th><th>$D[X]$</th><th>Ghi chú nhận biết</th></tr>
            </thead>
            <tbody>${distRows}</tbody>
          </table>
        </div>
      </section>

      <div class="lookup-grid">
        <section class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 style="margin:0;">4. Bảng Student $t(n, \\alpha)$: $P(T > t(n,\\alpha)) = \\alpha$</h3>
            <select id="studentNSelect" aria-label="Lọc bậc tự do Student">
              <option value="all">Tất cả bậc n</option>
              ${(tables.studentRows || []).map((r) => `<option value="${r.n}" ${state.studentFilterN === String(r.n) ? "selected" : ""}>n = ${r.n}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table class="data-table center">
              <thead>
                <tr><th>$n \\backslash \\alpha$</th>${(tables.studentColumns || []).map((c) => `<th>${c}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${tFiltered
                  .map(
                    (r) => `<tr><td><strong>${r.n}</strong></td>${r.vals.map((v) => `<td>${v.toFixed(3).replace(".", ",")}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 style="margin:0;">5. Bảng $\\chi^2(n, \\alpha)$: $P(X > \\chi^2(n,\\alpha)) = \\alpha$</h3>
            <select id="chi2NSelect" aria-label="Lọc bậc tự do Chi bình phương">
              <option value="all">Tất cả bậc n</option>
              ${(tables.chi2Rows || []).map((r) => `<option value="${r.n}" ${state.chi2FilterN === String(r.n) ? "selected" : ""}>n = ${r.n}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table class="data-table center">
              <thead>
                <tr><th>$n \\backslash \\alpha$</th>${(tables.chi2Columns || []).map((c) => `<th>${c}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${cFiltered
                  .map(
                    (r) => `<tr><td><strong>${r.n}</strong></td>${r.vals.map((v) => `<td>${v.toFixed(4).replace(".", ",")}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function renderExerciseCard(ex, pt) {
    const isDone = state.doneSet.has(ex.id);
    const hintOpen = state.openHints.has(ex.id);
    const solOpen = state.openSolutions.has(ex.id);

    return `
      <div class="exercise-card ${isDone ? "is-done" : ""}" id="${ex.id}">
        <div class="exercise-top">
          <span class="exercise-source">${escapeHtml(ex.source)}</span>
          <div style="display:flex; gap:6px; align-items:center;">
            ${pt ? priorityBadgeHtml(pt.priority, pt.priorityLabel) : ""}
            ${isDone ? `<span class="badge badge-done">✓ Đã làm</span>` : ""}
          </div>
        </div>
        <div class="exercise-title">${ex.title}</div>
        <div class="exercise-statement">${ex.statement}</div>

        <div class="exercise-actions">
          <button class="btn btn-sm" data-toggle-hint="${ex.id}">
            ${hintOpen ? "🙈 Ẩn gợi ý" : "💡 Gợi ý nhanh"}
          </button>
          <button class="btn btn-primary btn-sm" data-toggle-sol="${ex.id}">
            ${solOpen ? "▲ Ẩn lời giải" : "▼ Xem lời giải chi tiết"}
          </button>
          <label class="done-toggle">
            <input type="checkbox" data-toggle-done="${ex.id}" ${isDone ? "checked" : ""} />
            Đã hoàn thành
          </label>
        </div>

        ${hintOpen ? `<div class="hint-box"><strong>💡 Gợi ý:</strong> ${ex.hint}</div>` : ""}

        ${
          solOpen
            ? `
          <div class="solution-box">
            ${ex.solutionSteps
              .map(
                (st) => `
              <div class="sol-step">
                <div class="sol-step-title">${st.title}</div>
                <div>${st.body}</div>
              </div>
            `
              )
              .join("")}
            <div class="final-answer-box">
              <strong>✅ Đáp số:</strong> ${ex.finalAnswer}
            </div>
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  function renderChapterView() {
    const ch = chapters.find((c) => c.id === state.chapterId);
    if (!ch) return `<div class="card">Không tìm thấy chương.</div>`;

    const cst = chapterExerciseStats(ch);

    let tabBody = "";
    if (state.tab === "theory") {
      tabBody = `
        <div class="toc-pills">
          ${ch.sections
            .map((s) => `<a class="toc-pill" href="#sec-${s.code.replace(".", "-")}">${s.code}. ${escapeHtml(s.title)}</a>`)
            .join("")}
        </div>
        ${ch.sections
          .map(
            (s) => `
          <section class="section-block" id="sec-${s.code.replace(".", "-")}">
            <div class="section-head">
              <span class="section-code">Mục ${s.code}</span>
              <h2>${escapeHtml(s.title)}</h2>
            </div>
            ${
              state.onlyFormulas
                ? ""
                : `
              <p style="margin:6px 0 8px; color:var(--text-muted);">${s.summary}</p>
              <ul class="concept-list">
                ${(s.concepts || []).map((c) => `<li>${c}</li>`).join("")}
              </ul>
            `
            }
            <div class="formula-grid">
              ${(s.formulas || [])
                .map(
                  (f) => `
                <div class="formula-card">
                  <div class="formula-title">${f.name}</div>
                  <div class="formula-math">${f.latex}</div>
                  <div class="formula-explain">${f.explain}</div>
                  ${f.note ? `<div class="formula-note">${f.note}</div>` : ""}
                </div>
              `
                )
                .join("")}
            </div>
          </section>
        `
          )
          .join("")}
      `;
    } else if (state.tab === "exercises") {
      let ptypes = ch.problemTypes;
      if (state.onlyCriticalTypes) {
        ptypes = ptypes.filter((p) => p.priority === "critical");
      }
      if (state.selectedPtypeId !== "all") {
        ptypes = ptypes.filter((p) => p.id === state.selectedPtypeId);
      }

      const visibleExIds = [];
      ptypes.forEach((p) => p.exercises.forEach((e) => visibleExIds.push(e.id)));
      const allVisibleSolOpen = visibleExIds.length > 0 && visibleExIds.every((id) => state.openSolutions.has(id));

      tabBody = `
        <div class="filter-bar">
          <button class="filter-chip ${state.selectedPtypeId === "all" && !state.onlyCriticalTypes ? "active" : ""}" data-ptype="all">
            Tất cả dạng (${ch.problemTypes.length})
          </button>
          <button class="filter-chip critical-chip ${state.onlyCriticalTypes ? "active" : ""}" id="toggleCriticalFilterBtn">
            🔥 Chỉ xem dạng đặc biệt cần chú ý
          </button>
          ${ch.problemTypes
            .map(
              (p) => `
            <button class="filter-chip ${state.selectedPtypeId === p.id ? "active" : ""}" data-ptype="${p.id}">
              Dạng ${p.id} ${p.priority === "critical" ? "🔥" : p.priority === "important" ? "⭐" : ""}
            </button>
          `
            )
            .join("")}
          <button class="btn btn-sm" id="toggleAllSolBtn" style="margin-left:auto;">
            ${allVisibleSolOpen ? "▲ Đóng tất cả lời giải" : "▼ Mở tất cả lời giải"}
          </button>
        </div>

        ${
          ptypes.length === 0
            ? `<div class="card">Không có dạng bài nào khớp bộ lọc hiện tại.</div>`
            : ptypes
                .map(
                  (pt) => `
              <section class="ptype-block ${pt.priority === "critical" ? "is-critical" : ""}" id="ptype-${pt.id.replace(".", "-")}">
                <div class="ptype-header">
                  <div>
                    <h3>${pt.title}</h3>
                    <div style="font-size:13px; color:var(--text-soft); margin-top:2px;">
                      Tần suất thi: <strong>${escapeHtml(pt.frequency)}</strong>
                    </div>
                  </div>
                  ${priorityBadgeHtml(pt.priority, pt.priorityLabel)}
                </div>

                <div class="ptype-guide">
                  <div class="guide-box">
                    <div class="guide-box-title">🎯 Dấu hiệu &amp; Phương pháp</div>
                    <p style="margin:0 0 6px;"><strong>Nhận biết:</strong> ${pt.recognition}</p>
                    <ol>
                      ${pt.steps.map((st) => `<li>${st}</li>`).join("")}
                    </ol>
                  </div>
                  <div class="guide-box pitfall-box">
                    <div class="guide-box-title">⚠️ Lưu ý &amp; Bẫy hay sai</div>
                    <ul>
                      ${pt.pitfalls.map((pf) => `<li>${pf}</li>`).join("")}
                    </ul>
                  </div>
                </div>

                ${pt.exercises.map((ex) => renderExerciseCard(ex, null)).join("")}
              </section>
            `
                )
                .join("")
        }
      `;
    } else {
      const cs = ch.cheatSheet;
      tabBody = `
        <section class="section-block">
          <div class="section-head">
            <span class="section-code">Sơ đồ chọn nhanh</span>
            <h2>${escapeHtml(cs.title)}</h2>
          </div>
          <p style="color:var(--text-muted); margin-top:0;">${escapeHtml(cs.description)}</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${cs.columns.map((c) => `<th>${c}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${cs.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    return `
      <header class="chapter-header">
        <div class="chapter-header-top">
          <div>
            <span class="section-code">${ch.shortTitle}</span>
            <span style="font-size:12.5px; color:var(--text-soft); margin-left:6px;">${escapeHtml(ch.pages)}</span>
            <h1>${escapeHtml(ch.title)}</h1>
          </div>
          <div style="text-align:right;">
            <span class="badge badge-important">${escapeHtml(ch.examWeight)}</span>
            <div style="font-size:12.5px; color:var(--text-soft); margin-top:6px;">
              Tiến độ bài tập: <strong>${cst.done}/${cst.total}</strong>
            </div>
          </div>
        </div>
        <p style="margin:0; color:var(--text-muted);">${escapeHtml(ch.overview)}</p>
        <ul class="key-takeaways">
          ${ch.keyTakeaways.map((k) => `<li>${k}</li>`).join("")}
        </ul>
      </header>

      <div class="tabs-bar">
        <button class="tab-btn ${state.tab === "theory" ? "active" : ""}" data-tab="theory">
          📘 Kiến thức &amp; Công thức (${ch.sections.length} mục)
        </button>
        <button class="tab-btn ${state.tab === "exercises" ? "active" : ""}" data-tab="exercises">
          ✍️ Bài tập theo dạng (${cst.total} bài)
        </button>
        <button class="tab-btn ${state.tab === "cheatsheet" ? "active" : ""}" data-tab="cheatsheet">
          🧭 Sơ đồ chọn công thức
        </button>
        ${
          state.tab === "theory"
            ? `<div class="tab-tools">
                 <button class="btn btn-sm ${state.onlyFormulas ? "btn-primary" : ""}" id="toggleOnlyFormulasBtn">
                   ${state.onlyFormulas ? "✓ Đang chỉ xem Công thức" : "⚡ Chỉ xem bảng Công thức"}
                 </button>
               </div>`
            : ""
        }
      </div>

      ${tabBody}
    `;
  }

  function renderSearchView() {
    const q = state.searchQuery.trim().toLowerCase();
    const sectionHits = [];
    const formulaHits = [];
    const exerciseHits = [];

    chapters.forEach((ch) => {
      ch.sections.forEach((sec) => {
        const secText = `${sec.code} ${sec.title} ${sec.summary} ${(sec.concepts || []).join(" ")}`.toLowerCase();
        if (secText.includes(q)) {
          sectionHits.push({ ch, sec });
        }
        (sec.formulas || []).forEach((f) => {
          const fText = `${f.name} ${f.explain} ${f.latex} ${f.note || ""}`.toLowerCase();
          if (fText.includes(q)) {
            formulaHits.push({ ch, sec, f });
          }
        });
      });
      ch.problemTypes.forEach((pt) => {
        pt.exercises.forEach((ex) => {
          const exText = `${pt.title} ${ex.source} ${ex.title} ${ex.statement} ${ex.finalAnswer}`.toLowerCase();
          if (exText.includes(q)) {
            exerciseHits.push({ ch, pt, ex });
          }
        });
      });
    });

    const totalHits = sectionHits.length + formulaHits.length + exerciseHits.length;

    return `
      <div class="chapter-header">
        <span class="section-code">Tìm kiếm toàn cục</span>
        <h1>Tìm thấy ${totalHits} kết quả cho "${escapeHtml(state.searchQuery.trim())}"</h1>
      </div>

      ${
        totalHits === 0
          ? `<div class="card">Không có nội dung phù hợp. Thử các từ khóa như <code>Bayes</code>, <code>Poisson</code>, <code>Student</code>, <code>hồi quy</code>, <code>phương sai</code>...</div>`
          : ""
      }

      ${
        formulaHits.length
          ? `<section class="section-block">
               <h2 style="margin-top:0;">📐 Công thức phù hợp (${formulaHits.length})</h2>
               <div class="formula-grid">
                 ${formulaHits
                   .slice(0, 12)
                   .map(
                     ({ ch, sec, f }) => `
                   <div class="formula-card">
                     <div style="font-size:11.5px; color:var(--text-soft); margin-bottom:2px;">
                       ${ch.shortTitle} • Mục ${sec.code}
                     </div>
                     <div class="formula-title">${f.name}</div>
                     <div class="formula-math">${f.latex}</div>
                     <div class="formula-explain">${f.explain}</div>
                     <div style="margin-top:8px;">
                       <button class="btn btn-sm" data-goto-sec="${ch.id}" data-sec-code="${sec.code}">Xem trong ${ch.shortTitle} →</button>
                     </div>
                   </div>
                 `
                   )
                   .join("")}
               </div>
             </section>`
          : ""
      }

      ${
        exerciseHits.length
          ? `<section class="section-block">
               <h2 style="margin-top:0;">✍️ Bài tập &amp; Lời giải phù hợp (${exerciseHits.length})</h2>
               ${exerciseHits
                 .slice(0, 15)
                 .map(({ ex, pt }) => renderExerciseCard(ex, pt))
                 .join("")}
             </section>`
          : ""
      }
    `;
  }

  function bindDynamicEvents(container) {
    // Overview links
    const goFormulasBtn = container.querySelector("#goFormulasBtn");
    if (goFormulasBtn) {
      goFormulasBtn.addEventListener("click", () => {
        state.route = "formulas";
        render();
      });
    }
    const goCriticalBtn = container.querySelector("#goCriticalBtn");
    if (goCriticalBtn) {
      goCriticalBtn.addEventListener("click", () => {
        state.route = "critical";
        render();
      });
    }
    const goTablesBtn = container.querySelector("#goTablesBtn");
    if (goTablesBtn) {
      goTablesBtn.addEventListener("click", () => {
        state.route = "tables";
        render();
      });
    }
    container.querySelectorAll("[data-open-ch]").forEach((card) => {
      card.addEventListener("click", () => {
        state.route = "chapter";
        state.chapterId = Number(card.getAttribute("data-open-ch"));
        state.selectedPtypeId = "all";
        render();
      });
    });

    // Formulas Hub controls
    container.querySelectorAll("[data-fch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaChapterFilter = btn.getAttribute("data-fch");
        render();
      });
    });
    const toggleFormulaCompactBtn = container.querySelector("#toggleFormulaCompactBtn");
    if (toggleFormulaCompactBtn) {
      toggleFormulaCompactBtn.addEventListener("click", () => {
        state.formulaCompact = !state.formulaCompact;
        render();
      });
    }
    const printFormulasBtn = container.querySelector("#printFormulasBtn");
    if (printFormulasBtn) {
      printFormulasBtn.addEventListener("click", () => window.print());
    }
    const formulaQuickFilterInput = container.querySelector("#formulaQuickFilterInput");
    if (formulaQuickFilterInput) {
      formulaQuickFilterInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.formulaFilterQuery = e.target.value;
        render();
        const fresh = document.getElementById("formulaQuickFilterInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    // Critical jump
    container.querySelectorAll("[data-jump-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.route = "chapter";
        state.chapterId = Number(btn.getAttribute("data-jump-ch"));
        state.tab = "exercises";
        state.onlyCriticalTypes = false;
        state.selectedPtypeId = btn.getAttribute("data-jump-ptype");
        render();
      });
    });

    // Search jump to section
    container.querySelectorAll("[data-goto-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = Number(btn.getAttribute("data-goto-sec"));
        const sc = btn.getAttribute("data-sec-code");
        state.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        document.getElementById("clearSearchBtn").classList.add("hidden");
        state.route = "chapter";
        state.chapterId = cid;
        state.tab = "theory";
        render();
        const target = document.getElementById(`sec-${sc.replace(".", "-")}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Chapter tabs
    container.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.getAttribute("data-tab");
        render();
      });
    });

    const toggleOnlyFormulasBtn = container.querySelector("#toggleOnlyFormulasBtn");
    if (toggleOnlyFormulasBtn) {
      toggleOnlyFormulasBtn.addEventListener("click", () => {
        state.onlyFormulas = !state.onlyFormulas;
        render();
      });
    }

    // Exercise filters
    container.querySelectorAll(".filter-chip[data-ptype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-ptype");
        state.selectedPtypeId = pid;
        if (pid === "all") state.onlyCriticalTypes = false;
        render();
      });
    });

    const toggleCriticalFilterBtn = container.querySelector("#toggleCriticalFilterBtn");
    if (toggleCriticalFilterBtn) {
      toggleCriticalFilterBtn.addEventListener("click", () => {
        state.onlyCriticalTypes = !state.onlyCriticalTypes;
        state.selectedPtypeId = "all";
        render();
      });
    }

    const toggleAllSolBtn = container.querySelector("#toggleAllSolBtn");
    if (toggleAllSolBtn) {
      toggleAllSolBtn.addEventListener("click", () => {
        const cards = [...container.querySelectorAll(".exercise-card")];
        const ids = cards.map((c) => c.id);
        const allOpen = ids.length > 0 && ids.every((id) => state.openSolutions.has(id));
        ids.forEach((id) => {
          if (allOpen) state.openSolutions.delete(id);
          else state.openSolutions.add(id);
        });
        render();
      });
    }

    // Exercise card actions
    container.querySelectorAll("[data-toggle-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-hint");
        if (state.openHints.has(id)) state.openHints.delete(id);
        else state.openHints.add(id);
        render();
      });
    });

    container.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-sol");
        if (state.openSolutions.has(id)) state.openSolutions.delete(id);
        else state.openSolutions.add(id);
        render();
      });
    });

    container.querySelectorAll("[data-toggle-done]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const id = chk.getAttribute("data-toggle-done");
        if (chk.checked) state.doneSet.add(id);
        else state.doneSet.delete(id);
        saveDoneSet();
        render();
      });
    });

    // Tables view interactive controls
    const zInput = container.querySelector("#zInput");
    const zResultBox = container.querySelector("#zResultBox");
    function updateZCalc() {
      if (!zInput || !zResultBox) return;
      const z = parseFloat(zInput.value);
      if (Number.isNaN(z)) {
        zResultBox.innerHTML = "Vui lòng nhập một số thực hợp lệ.";
        return;
      }
      const phi = normalCdf(z);
      const tail = 1 - phi;
      const dens = normalPdf(z);
      const twoSide = Math.max(0, 2 * normalCdf(Math.abs(z)) - 1);
      zResultBox.innerHTML = `
        <div><strong>$\\Phi(${z}) = P(Z \\le ${z})$</strong> = <code>${phi.toFixed(6)}</code></div>
        <div><strong>$P(Z > ${z}) = 1 - \\Phi(${z})$</strong> = <code>${tail.toFixed(6)}</code></div>
        <div><strong>$P(|Z| \\le ${Math.abs(z)})$</strong> = <code>${twoSide.toFixed(6)}</code></div>
        <div><strong>Hàm mật độ $\\phi(${z})$</strong> = <code>${dens.toFixed(6)}</code></div>
      `;
      renderMath(zResultBox);
    }

    if (zInput) {
      zInput.addEventListener("input", updateZCalc);
      updateZCalc();
    }
    container.querySelectorAll("[data-zpreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!zInput) return;
        zInput.value = btn.getAttribute("data-zpreset");
        updateZCalc();
      });
    });

    const studentNSelect = container.querySelector("#studentNSelect");
    if (studentNSelect) {
      studentNSelect.addEventListener("change", () => {
        state.studentFilterN = studentNSelect.value;
        render();
      });
    }

    const chi2NSelect = container.querySelector("#chi2NSelect");
    if (chi2NSelect) {
      chi2NSelect.addEventListener("change", () => {
        state.chi2FilterN = chi2NSelect.value;
        render();
      });
    }
  }

  function render() {
    updateSidebar();
    updateBreadcrumb();

    const main = document.getElementById("mainContent");
    if (state.searchQuery.trim()) {
      main.innerHTML = renderSearchView();
    } else if (state.route === "overview") {
      main.innerHTML = renderOverview();
    } else if (state.route === "formulas") {
      main.innerHTML = renderFormulasHub();
    } else if (state.route === "critical") {
      main.innerHTML = renderCriticalHub();
    } else if (state.route === "tables") {
      main.innerHTML = renderTablesView();
    } else {
      main.innerHTML = renderChapterView();
    }

    bindDynamicEvents(main);
    renderMath(main);
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "light";
    } catch {
      saved = "light";
    }
    applyTheme(saved);

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_THEME, next);
      } catch {
        // Ignore
      }
    });
  }

  function applyTheme(mode) {
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      document.getElementById("themeIcon").textContent = "☀️";
    } else {
      document.documentElement.removeAttribute("data-theme");
      document.getElementById("themeIcon").textContent = "🌙";
    }
  }

  function initGlobalEvents() {
    document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        document.getElementById("clearSearchBtn").classList.add("hidden");
        state.route = btn.getAttribute("data-route");
        closeMobileSidebar();
        render();
      });
    });

    const searchInput = document.getElementById("globalSearchInput");
    const clearBtn = document.getElementById("clearSearchBtn");

    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearBtn.classList.toggle("hidden", !searchInput.value.trim());
      render();
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearBtn.classList.add("hidden");
      render();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
      }
    });

    document.getElementById("openSidebarBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("open");
    });
    document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
  }

  window.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initGlobalEvents();
    render();
  });
})();
