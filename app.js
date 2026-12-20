/* ==========================================================================
   BSR-KINEFORCE Controller
   Scroll-aware hairline navbar, floating dock, EN (default) / ZH toggle,
   verified README.md quick-load examples, C1–C6 taxonomy & 6-run QC table
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    lang: 'en',
    taxonomyVer: 'taxonomy',
    activeStage: 0,
    activeLayer: 0,
    activeCode: 'parquet',
    fullscreen: false
  };

  const CODE_SNIPPETS = {
    parquet: `# A. Load 100 Hz 50-Pt Mocap + 1000 Hz Total Force (LeRobot v3.0-style Parquet)
import numpy as np
import pyarrow.parquet as pq

tbl = pq.read_table("C1_locomotion/S01_walk_normal/data_raw_50pt/chunk-000/file-000.parquet")
df = tbl.to_pandas()
print(df[["episode_index", "frame_index", "timestamp", "l1.contact_mode", "l1.shared_plate_flag"]].head())

# 1000 Hz net GRF, flattened: (29882, 10, 3) -> (298820, 3) N; NaN = LRDT missing sample
grf_1000hz = tbl["observation.ft_total_grf_1000hz"].combine_chunks().values.to_numpy(zero_copy_only=False).reshape(-1, 3)
grf_1000hz_valid = np.asarray(tbl["observation.ft_total_grf_1000hz_valid"].to_pylist(), dtype=bool).reshape(-1)`,

    smpl: `# B. Load SMPL Universal Format (50 Hz, exact 2:1 aligned)
import pyarrow.parquet as pq

tbl_smpl = pq.read_table("C1_locomotion/S01_walk_normal/data_smpl/chunk-000/file-000.parquet")
print(tbl_smpl.schema)

# Example: 50 Hz rows eligible for complete-step left-foot force analysis.
# Keep unknown/shared flags visible; do not read unknown contact as definite swing.
smpl = tbl_smpl.to_pandas()
eligible_left = (~smpl["l1.unknown_left"]) & smpl["l1.step_force_valid_left"]`,

    amass: `# C. Load AMASS-Compatible .npz (frozen S01 betas across all 6 actions)
import numpy as np

amass = np.load("C1_locomotion/S01_walk_normal/data_smpl/amass_npz/S01_C1_walk_normal_RUN002_0kg_20261216.npz")
trans = amass["trans"]       # (14941, 3) m, global FLU
poses = amass["poses"]       # (14941, 72) axis-angle
betas = amass["betas"]       # (10,) frozen subject shape
ft_left = amass["ft_left"]   # (14941, 6) exclusive-plate foot GRF/GRM (may be partial or 0 on shared frames)`,

    c3d: `# D. Load Full 1000 Hz C3D (100 Hz Markers + 1000 Hz x 40 Type-2 Platforms)
import ezc3d

c3d = ezc3d.c3d("C1_locomotion/S01_walk_normal/data_c3d/S01_C1_walk_normal_RUN002_0kg_20261216.c3d", extract_forceplat_data=True)
points_mm = c3d["data"]["points"]      # (4, 50, 29882) mm @ 100 Hz
platforms = c3d["data"]["platform"]    # 40 Type-2 platforms @ 1000 Hz
print(platforms[0]["force"].shape, platforms[0]["center_of_pressure"].shape)
# All 6 C3Ds contain full native 40-plate x 1000 Hz calibrated waveforms from raw/force-raw.bin`,

    video: `# E. Load Synchronized Head-Blurred Reference RGB Video
import imageio.v3 as iio

path = "C1_locomotion/S01_walk_normal/videos/observation.images.ref_cam/chunk-000/file-000.mp4"
meta = iio.immeta(path)
frame0 = iio.imread(path, index=0)
print(frame0.shape, meta)`,

    bib: `@dataset{bsr_kineforce_2026,
  author    = {{BSR Intelligence Technology Company, Ltd.}},
  title     = {{BSR-KINEFORCE}: Humanoid Mocap, 6D Foot Force \\& Synchronized Video Dataset},
  year      = {2026},
  publisher = {BSR Intelligence Technology Company, Ltd.},
  url       = {https://257687572qq-dev.github.io/bsr-kineforce-demo/},
  note      = {License: CC BY-NC 4.0}
}`
  };

  function getDict() {
    return window.BSR_I18N[state.lang] || window.BSR_I18N.en;
  }

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* Live Hardware Sync Rail & Monochrome/Lime 40-Plate Cross Array */
  function initHardwareInstrument() {
    const mocapEl = document.getElementById('mocapTicks');
    const forceEl = document.getElementById('forceTicks');
    const crossEl = document.getElementById('crossArrayMini');
    if (!mocapEl || !forceEl || !crossEl) return;

    mocapEl.innerHTML = Array.from({ length: 4 }, () => `<div class="rail-tick-m"></div>`).join('');
    forceEl.innerHTML = Array.from({ length: 4 }, (_, g) => {
      const bars = Array.from({ length: 10 }, (__, i) => {
        const delay = ((g * 10 + i) * 0.055).toFixed(2);
        return `<div class="rail-tick-f" style="animation-delay:${delay}s"></div>`;
      }).join('');
      return `<div class="rail-tick-fgrp">${bars}</div>`;
    }).join('');

    const cells = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isPlate = (r >= 2 && r <= 5) || (c === 3 || c === 4);
        cells.push(`<div class="cg-cell ${isPlate ? 'plate' : ''}" data-r="${r}" data-c="${c}"></div>`);
      }
    }
    crossEl.innerHTML = cells.join('');

    const path = [
      { l: [2, 1], r: [3, 0] }, { l: [2, 2], r: [3, 1] }, { l: [2, 3], r: [3, 2] },
      { l: [2, 4], r: [3, 3] }, { l: [3, 4], r: [4, 4] }, { l: [4, 3], r: [5, 4] },
      { l: [5, 3], r: [6, 4] }, { l: [6, 3], r: [7, 4] }, { l: [5, 4], r: [4, 5] },
      { l: [3, 5], r: [4, 6] }, { l: [2, 6], r: [3, 7] }, { l: [1, 4], r: [0, 3] }
    ];
    let idx = 0;
    setInterval(() => {
      crossEl.querySelectorAll('.plate').forEach(el => el.classList.remove('hot-l', 'hot-r'));
      const step = path[idx % path.length];
      crossEl.querySelector(`.plate[data-r="${step.l[0]}"][data-c="${step.l[1]}"]`)?.classList.add('hot-l');
      crossEl.querySelector(`.plate[data-r="${step.r[0]}"][data-c="${step.r[1]}"]`)?.classList.add('hot-r');
      idx++;
    }, 520);
  }

  function renderTaxonomy() {
    const d = getDict().taxonomy;
    const grid = document.getElementById('taxonomyGrid');
    const chip = document.getElementById('subjectChip');
    if (!grid) return;

    const isEpisodes = state.taxonomyVer === 'episodes';
    if (chip) chip.textContent = isEpisodes ? d.v2Subjects : d.v1Subjects;

    const list = isEpisodes ? d.episodes : d.items;
    grid.innerHTML = list.map(item => {
      const badgeHtml = isEpisodes
        ? `<span class="${item.grade.includes('A') ? 'tax-status-avail' : 'tax-status-upcoming'}">${item.grade}</span>`
        : `<span class="${item.status === 'avail' ? 'tax-status-avail' : 'tax-status-upcoming'}">${item.status === 'avail' ? d.availLabel : d.upcomingLabel}</span>`;

      return `
        <article class="tax-cell">
          <div class="tax-top">
            <span class="tax-code">/ ${item.code}</span>
            ${badgeHtml}
          </div>
          <h3 class="tax-name">${item.title}</h3>
          <div class="tax-slug">${item.slug}</div>
          <ul class="tax-list">${item.tags.map(t => `<li>${t}</li>`).join('')}</ul>
          <div class="tax-foot">
            <span class="mono-meta" style="font-size:10.5px;">${d.epMetaLabel}</span>
            <button type="button" class="tax-jump" data-jump-viewer>${d.previewBtn}</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-jump-viewer]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('viewer')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderPipeline() {
    const d = getDict().pipeline;
    const rail = document.getElementById('pipelineRail');
    const detail = document.getElementById('pipelineDetail');
    if (!rail || !detail) return;

    rail.innerHTML = d.stages.map((st, idx) => `
      <button type="button" class="pipe-tab ${idx === state.activeStage ? 'active' : ''}" data-stage="${idx}">
        <div class="pipe-num">/ ${st.num}</div>
        <div class="pipe-short">${st.short}</div>
      </button>
    `).join('');

    rail.querySelectorAll('.pipe-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeStage = Number(btn.dataset.stage);
        renderPipeline();
      });
    });

    const cur = d.stages[state.activeStage];
    detail.innerHTML = `
      <div>
        <div class="kicker" style="margin-bottom:14px;">STAGE ${cur.num}</div>
        <h3 class="trinity-title" style="font-size:1.55rem;margin-bottom:14px;">${cur.title}</h3>
        <p class="body-copy">${cur.desc}</p>
        <div class="io-pair">
          <div class="io-cell">
            <div class="mono-meta" style="font-size:10px;margin-bottom:6px;">${d.inLabel}</div>
            <div style="font-size:0.86rem;color:var(--text-secondary);">${cur.input}</div>
          </div>
          <div class="io-cell">
            <div class="mono-meta" style="font-size:10px;margin-bottom:6px;color:var(--accent);">${d.outLabel}</div>
            <div style="font-size:0.86rem;color:var(--text-primary);">${cur.output}</div>
          </div>
        </div>
      </div>
      <div class="step-list">
        ${cur.steps.map(s => `
          <div class="step-row">
            <div class="step-code">${s.tag}</div>
            <div>
              <h4>${s.title}</h4>
              <p>${s.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderAnnotations() {
    const d = getDict().annotations;
    const stack = document.getElementById('layerStack');
    const detail = document.getElementById('layerDetail');
    if (!stack || !detail) return;

    stack.innerHTML = d.layers.map((ly, idx) => `
      <button type="button" class="layer-item ${idx === state.activeLayer ? 'active' : ''}" data-layer="${idx}">
        <span class="layer-item-left">
          <span class="layer-code">${ly.id}</span>
          <span>
            <strong style="display:block;font-family:var(--font-display);font-weight:400;font-size:0.98rem;">${ly.name}</strong>
            <span class="mono-meta" style="font-size:10px;">${ly.short}</span>
          </span>
        </span>
        <span class="mono-meta">→</span>
      </button>
    `).join('');

    stack.querySelectorAll('.layer-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeLayer = Number(btn.dataset.layer);
        renderAnnotations();
      });
    });

    const cur = d.layers[state.activeLayer];
    detail.innerHTML = `
      <div>
        <div class="kicker" style="margin-bottom:14px;">${cur.id} · CONTRACT SPECIFICATION</div>
        <h3 class="trinity-title" style="font-size:1.5rem;margin-bottom:12px;">${cur.title}</h3>
        <p class="body-copy">${cur.desc}</p>
        <div class="schema-fields">
          ${cur.fields.map(f => `<span class="schema-field">${f}</span>`).join('')}
        </div>
      </div>
      <div class="layer-specs">
        <div>
          <div class="mono-meta" style="font-size:10px;margin-bottom:5px;">${d.granularityLbl}</div>
          <div style="font-size:0.84rem;color:var(--text-primary);">${cur.granularity}</div>
        </div>
        <div>
          <div class="mono-meta" style="font-size:10px;margin-bottom:5px;">${d.methodLbl}</div>
          <div style="font-size:0.84rem;color:var(--text-primary);">${cur.method}</div>
        </div>
        <div>
          <div class="mono-meta" style="font-size:10px;margin-bottom:5px;">${d.pathLbl}</div>
          <div class="cell-mono" style="color:var(--accent);">${cur.path}</div>
        </div>
      </div>
    `;
  }

  function renderQcTable() {
    const d = getDict().qc;
    const sumEl = document.getElementById('qcSummaryStrip');
    const el = document.getElementById('qcTable');
    const notesEl = document.getElementById('qcNotesBar');
    if (sumEl) {
      sumEl.innerHTML = d.summary.map(s => `
        <div class="qc-sum-cell">
          <span class="qc-sum-k">${s.k}</span>
          <span class="qc-sum-v ${s.accent ? 'accent' : ''}">${s.v}</span>
        </div>
      `).join('');
    }
    if (el) {
      el.innerHTML = `
        <thead>
          <tr>
            ${d.headers.map((h, i) => `<th${i === 4 ? ' style="color:var(--accent);"' : ''}>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${d.rows.map(r => `
            <tr>
              <td style="font-weight:500;">${r[0]}</td>
              <td class="cell-mono" style="color:var(--text-secondary);">${r[1]}</td>
              <td class="cell-mono">${r[2]}</td>
              <td class="cell-mono">${r[3]}</td>
              <td class="${r[4] === 'A' ? 'cell-a' : 'cell-b'}" style="font-weight:600;">${r[4]}</td>
              <td class="cell-mono">${r[5]}</td>
              <td class="cell-mono">${r[6]}</td>
              <td class="cell-mono">${r[7]}</td>
            </tr>
          `).join('')}
        </tbody>
      `;
    }
    if (notesEl) {
      notesEl.innerHTML = `
        <div class="qc-note-cell">
          <div class="mono-meta" style="color:var(--accent);margin-bottom:6px;">${d.note1Title}</div>
          <div>${d.note1Body}</div>
        </div>
        <div class="qc-note-cell">
          <div class="mono-meta" style="color:var(--text-primary);margin-bottom:6px;">${d.note2Title}</div>
          <div>${d.note2Body}</div>
        </div>
      `;
    }
  }

  function renderCompareTable() {
    const d = getDict().compare;
    const el = document.getElementById('compareTable');
    if (!el) return;
    const fmt = (txt) => {
      if (txt.startsWith('✓')) return `<span class="cmp-yes">${txt}</span>`;
      if (txt.startsWith('△')) return `<span class="cmp-warn">${txt}</span>`;
      return `<span class="cmp-no">${txt}</span>`;
    };
    el.innerHTML = `
      <thead>
        <tr>
          <th>${d.hFeat}</th>
          <th class="col-ours">${d.hBsr}</th>
          <th>${d.hBones}</th>
          <th>${d.hAmass}</th>
          <th>${d.hMotionX}</th>
          <th>${d.hAgibot}</th>
        </tr>
      </thead>
      <tbody>
        ${d.rows.map(r => `
          <tr>
            <td style="font-weight:500;">${r[0]}</td>
            <td class="col-ours">${fmt(r[1])}</td>
            <td>${fmt(r[2])}</td>
            <td>${fmt(r[3])}</td>
            <td>${fmt(r[4])}</td>
            <td>${fmt(r[5])}</td>
          </tr>
        `).join('')}
      </tbody>
    `;
  }

  function renderAccessNotes() {
    const d = getDict().access;
    const callout = document.getElementById('compatCallout');
    if (!callout) return;
    callout.innerHTML = `
      <div class="compat-callout-item">
        <div class="mono-meta" style="color:var(--accent);margin-bottom:6px;">${d.compatTitle}</div>
        <div>${d.compatBody}</div>
      </div>
      <div class="compat-callout-item">
        <div class="mono-meta" style="color:var(--text-primary);margin-bottom:6px;">${d.namingTitle}</div>
        <div>${d.namingBody}</div>
      </div>
    `;
  }

  function renderCode() {
    const el = document.getElementById('codeDisplay');
    if (el) el.textContent = CODE_SNIPPETS[state.activeCode] || CODE_SNIPPETS.parquet;
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = getDict();
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.setLang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = resolveKey(dict, el.dataset.i18n);
      if (val !== null) el.textContent = val;
    });

    const m = dict.modal;
    const setPh = (id, text) => { const e = document.getElementById(id); if (e) e.placeholder = text; };
    setPh('fName', m.namePh);
    setPh('fOrg', m.orgPh);
    setPh('fEmail', m.emailPh);
    setPh('fNotes', m.notesPh);

    const fsLbl = document.getElementById('fullscreenBtnLabel');
    if (fsLbl) fsLbl.textContent = state.fullscreen ? dict.viewer.btnExitFullscreen : dict.viewer.btnFullscreen;

    renderTaxonomy();
    renderPipeline();
    renderAnnotations();
    renderQcTable();
    renderCompareTable();
    renderAccessNotes();
    renderCode();
  }

  function initScrollAndNav() {
    const progressEl = document.getElementById('scrollProgress');
    const navbar = document.getElementById('navbar');
    const dock = document.getElementById('floatingDock');
    let lastY = window.scrollY;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const h = document.documentElement;
      const pct = (y / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
      if (progressEl) progressEl.style.width = `${Math.min(100, pct)}%`;

      if (navbar) {
        if (y > 140 && y > lastY + 4) {
          navbar.classList.add('nav-hidden');
        } else if (y < lastY - 4 || y <= 140) {
          navbar.classList.remove('nav-hidden');
        }
      }
      if (dock) {
        const viewerRect = document.getElementById('viewer')?.getBoundingClientRect();
        const accessRect = document.getElementById('access')?.getBoundingClientRect();
        const overViewer = viewerRect && viewerRect.top < window.innerHeight - 60 && viewerRect.bottom > 100;
        const atOrPastAccess = accessRect && accessRect.top < window.innerHeight - 80;
        dock.classList.toggle('visible', y > 620 && !overViewer && !atOrPastAccess);
      }
      lastY = y;
    }, { passive: true });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  function initEvents() {
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang));
    });

    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.taxonomyVer = btn.dataset.ver;
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderTaxonomy();
      });
    });

    document.querySelectorAll('.code-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.activeCode = tab.dataset.code;
        document.querySelectorAll('.code-tab').forEach(t => t.classList.toggle('active', t === tab));
        renderCode();
      });
    });

    document.getElementById('copyCodeBtn')?.addEventListener('click', async () => {
      const code = CODE_SNIPPETS[state.activeCode] || '';
      try { await navigator.clipboard.writeText(code); } catch (_) {}
      const lbl = document.getElementById('copyCodeLabel');
      const d = getDict().access;
      if (lbl) lbl.textContent = d.copied;
      showToast(d.copied);
      setTimeout(() => { if (lbl) lbl.textContent = getDict().access.copyBtn; }, 1600);
    });

    const shell = document.getElementById('workbenchShell');
    const toggleFs = (val) => {
      state.fullscreen = typeof val === 'boolean' ? val : !state.fullscreen;
      shell?.classList.toggle('is-fullscreen', state.fullscreen);
      document.body.style.overflow = state.fullscreen ? 'hidden' : '';
      const lbl = document.getElementById('fullscreenBtnLabel');
      if (lbl) lbl.textContent = state.fullscreen ? getDict().viewer.btnExitFullscreen : getDict().viewer.btnFullscreen;
    };
    document.getElementById('btnToggleFullscreen')?.addEventListener('click', () => toggleFs());
    document.getElementById('btnScrollTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.getElementById('btnExportSpec')?.addEventListener('click', () => {
      const txt = [
        '# BSR-KINEFORCE — Humanoid Mocap, 6D Foot Force & Synchronized Video Dataset',
        'BSR Intelligence Technology Company, Ltd. | 南京佰赛睿智能科技有限公司',
        'Homepage: https://257687572qq-dev.github.io/bsr-kineforce-demo/ | Contact: contact@bsr-robotics.com',
        '',
        '- Scope (C1_locomotion, S01 75 kg / 183 cm): 6 episodes, 181,314 frames @ 100 Hz, 30.21 min',
        '- Authoritative Source: LRDT lrdt-processed-v1.1 (ca8d6e2, projection_cop_temporal_v7) in right-handed FLU',
        '- Modalities: 50-marker optical mocap (100 Hz), 60-bone skeleton (100 Hz), SMPL (50 Hz, 2:1 aligned),',
        '  40-plate x 1000 Hz 6D GRF/GRM & Type-2 C3D (0.0 N ezc3d round-trip diff), head-blurred MP4 video',
        '- Force Verification: 250,977 valid 1000 Hz per-foot records match 100 Hz force_feet means within 4.88e-5',
        '- C1 QC Summary: S=0, A=3, B=3, C=0, Reject=0 | 3/6 Full-Episode S/A | 95.05% Mean 5s Clean Window',
        '- Layered License: CC BY-NC 4.0 (data/C3D/video/meta), CC BY-NC 4.0 + SMPL/Meshcapade (data_smpl/, 0 .pkl),',
        '  Apache-2.0 (scripts/ in separate code repo)',
        '- Acknowledgments: FZMotion (https://ymate3d.com/) & NBIT FP (http://www.nbit6d.com/)'
      ].join('\n');
      const blob = new Blob([txt], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'BSR-KINEFORCE-Spec.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast(state.lang === 'zh' ? '已导出数据集技术规格 (.md)' : 'EXPORTED BSR-KINEFORCE-SPEC.MD');
    });

    const modal = document.getElementById('inquiryModal');
    const openM = () => modal?.classList.add('open');
    const closeM = () => modal?.classList.remove('open');
    document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', openM));
    document.getElementById('closeModalBtn')?.addEventListener('click', closeM);
    document.getElementById('cancelModalBtn')?.addEventListener('click', closeM);
    modal?.addEventListener('click', e => { if (e.target === modal) closeM(); });

    document.getElementById('inquiryForm')?.addEventListener('submit', e => {
      e.preventDefault();
      closeM();
      e.target.reset();
      showToast(getDict().modal.successToast);
    });

    window.addEventListener('message', e => {
      if (!e.data || e.data.type !== 'bsr-viewer-wheel' || state.fullscreen) return;
      const y0 = window.scrollY;
      const dy = Number(e.data.dy) || 0;
      const dx = Number(e.data.dx) || 0;
      requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - y0) < 1) {
          window.scrollBy({ top: dy, left: dx, behavior: 'auto' });
        }
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (state.fullscreen) toggleFs(false);
        closeM();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHardwareInstrument();
    applyLanguage('en');
    initScrollAndNav();
    initEvents();
  });
})();
