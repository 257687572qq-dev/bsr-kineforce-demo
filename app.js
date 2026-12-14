/* ==========================================================================
   BSR-KineForce v2.0 Controller
   Scroll-aware hairline navbar (Figure AI), floating dock (Bones Studio),
   instant EN (default) / ZH switching, live 40-plate cross-array simulation
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    lang: 'en',
    taxonomyVer: 'v1',
    activeStage: 0,
    activeLayer: 0,
    activeCode: 'hf',
    fullscreen: false
  };

  const CODE_SNIPPETS = {
    hf: `# Stream Grade-A 50-Pt Skeleton + 40-Plate 6-Axis Force/Torque (CC BY 4.0)
from datasets import load_dataset

ds = load_dataset(
    "bsr-intelligence/humanoid-mocap-ft-dataset",
    data_dir="data_raw_50pt",
    split="train",
    streaming=True,
)

for frame in ds:
    if frame["qc_grade"] == "A" and frame["frame_lock_1to10_pass"]:
        q_50pt = frame["skeleton_50pt_pos"]       # Global right-hand Z-up (m)
        ft_lr  = frame["foot_6axis_wrench_lr"]    # [Fx, Fy, Fz, Mx, My, Mz] (N, N·m)
        cop_lr = frame["local_cop_xy"]            # L1 Ground-Truth CoP & Contact Mask
        break`,

    slice: `# Dual-View Access: Continuous Episode + Subtask Frame Index (LeRobot v3.0)
import pyarrow.parquet as pq

subtasks = pq.read_table("meta/subtasks.parquet").to_pandas()
episodes = pq.read_table("meta/episodes.parquet").to_pandas()

# Filter Grade-A push recovery slices (C5) with < 0.02 m/s foot-slip velocity
grade_a = episodes.query("qc_grade == 'A' and foot_slip_vel_mps < 0.02")["episode_id"]
slices = subtasks[
    (subtasks["episode_id"].isin(grade_a)) &
    (subtasks["action_label"] == "perturbation_push_recovery")
][["episode_id", "start_frame", "end_frame", "action_label"]]

print(f"Loaded {len(slices)} Grade-A push recovery intervals.")`,

    smpl: `# Drop-in AMASS-Compatible SMPL + Frame-Locked 6-Axis Force Loading
import numpy as np

sample  = np.load("data_smpl/S04_flat_C5_push_recovery_0kg_20261214_01.npz")
trans   = sample["trans"]                 # (T, 3) Root translation (Z-up)
poses   = sample["poses"]                 # (T, 156) Quaternion-cleaned poses
betas   = sample["betas"]                 # (16,) Fixed subject betas
fps     = float(sample["mocap_framerate"])  # 50.0 Hz (or 100 Hz raw 1:10)

grf_lr  = sample["foot_6axis_wrench_lr"]  # (T, 2, 6) Synced 6-axis wrench
contact = sample["contact_state_lr"]      # (T, 2) Ground-truth contact mask`,

    bib: `@dataset{bsr_kineforce_2026,
  title     = {BSR-KineForce: A 50-Point Optical Motion Capture and Synchronized 40-Plate 6-Axis Force Dataset for Humanoid Whole-Body Control},
  author    = {{BSR Intelligence Technology Co., Ltd.}},
  year      = {2026},
  publisher = {Hugging Face Hub},
  version   = {1.0},
  note      = {LeRobot v3.0 compliant; Raw 50-Pt + 6D F/T under CC BY 4.0, Scripts under Apache-2.0},
  url       = {https://huggingface.co/datasets/bsr-intelligence/humanoid-mocap-ft-dataset}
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

  /* 148,000-Point Laser Runner SVG Overlay (Exact j0.csv coords + Live Dust Wake + Parallax) */
  function initLaserHero() {
    const gridEl = document.getElementById('laserGrid');
    const bonesEl = document.getElementById('laserBones');
    const rigEl = document.getElementById('laserRig');
    const heroEl = document.getElementById('heroSection');
    const dustCanvas = document.getElementById('laserDustCanvas');
    if (!gridEl || !bonesEl) return;

    const lime = '#c2e922';
    const mkLine = (a, b, col, w = 1, op = 1) =>
      `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${col}" stroke-width="${w}" opacity="${op}" stroke-linecap="round" fill="none"/>`;
    const mkDot = (a, r, fill, stroke = 'none', sw = 1, cls = '') =>
      `<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${cls ? ` class="${cls}"` : ''}/>`;

    // 1. Perspective optical floor calibration grid
    let gridHtml = '';
    for (let i = -23; i <= 23; i++) {
      gridHtml += mkLine([465 + i * 20, 479], [310 + i * 105, 650], '#9eaf85', 0.8);
    }
    for (let i = 0; i < 16; i++) {
      gridHtml += mkLine([0, 496 + i * i * 0.78], [880, 496 + i * i * 0.78], '#9eaf85', 0.8);
    }
    gridEl.innerHTML = gridHtml;

    // 2. Exact projected 15-joint coordinates from laser-kit/work/j0.csv
    const pts = [
      [557.2, 95.8],  [548.4, 132.5], [475.0, 294.6],
      [464.7, 299.7], [587.0, 339.0], [555.3, 467.7],
      [501.4, 141.6], [439.2, 189.9], [477.2, 258.5],
      [483.8, 306.2], [424.3, 437.8], [326.4, 514.4],
      [580.0, 165.8], [631.2, 224.9], [673.9, 170.2]
    ];
    const links = [
      [0,1],[1,2],[2,3],[3,4],[4,5],
      [1,6],[6,7],[7,8],[2,9],[9,10],
      [10,11],[1,12],[12,13],[13,14]
    ];
    const hiddenJoints = new Set([1, 3, 9]);

    bonesEl.innerHTML =
      links.map(([a, b]) =>
        mkLine(pts[a], pts[b], '#111800', 3, 0.35) +
        mkLine(pts[a], pts[b], lime, 1.5, 0.92)
      ).join('') +
      pts.map((p, idx) => {
        if (hiddenJoints.has(idx)) return '';
        const delay = (idx * 0.21).toFixed(2);
        return (
          `<circle cx="${p[0]}" cy="${p[1]}" r="10.5" fill="#c2e92233" class="laser-halo" style="animation-delay:${delay}s"/>` +
          mkDot(p, 4.8, lime, '#2c3810', 1.4) +
          mkDot(p, 2.1, '#ffffff')
        );
      }).join('');

    // 3. Silky 3D Perspective Camera Sway on Mouse Move (gentle micro-tilt, zero drag, preserves layout!)
    if (heroEl && rigEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let targetRY = 0, targetRX = 0, targetTX = 0, targetTY = 0;
      let curRY = 0, curRX = 0, curTX = 0, curTY = 0;
      let swayActive = true;

      heroEl.addEventListener('mousemove', e => {
        const rect = heroEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetRY = nx * 7.5;   // subtle ±3.75° 3D yaw sway
        targetRX = -ny * 4.2;  // subtle ±2.1° 3D pitch sway
        targetTX = -nx * 14;   // subtle horizontal depth shift
        targetTY = -ny * 8;    // subtle vertical depth shift
      }, { passive: true });

      heroEl.addEventListener('mouseleave', () => {
        targetRY = 0; targetRX = 0; targetTX = 0; targetTY = 0;
      });

      const animateSway = () => {
        if (swayActive) {
          curRY += (targetRY - curRY) * 0.075;
          curRX += (targetRX - curRX) * 0.075;
          curTX += (targetTX - curTX) * 0.075;
          curTY += (targetTY - curTY) * 0.075;
          rigEl.style.transform = `translate3d(${curTX.toFixed(2)}px, ${curTY.toFixed(2)}px, 0) rotateY(${curRY.toFixed(3)}deg) rotateX(${curRX.toFixed(3)}deg)`;
        }
        requestAnimationFrame(animateSway);
      };
      new IntersectionObserver(([entry]) => { swayActive = entry.isIntersecting; }).observe(heroEl);
      requestAnimationFrame(animateSway);
    }

    // 4. Feather-light drifting laser dust wake behind the runner
    if (dustCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ctx = dustCanvas.getContext('2d');
      let W = 0, H = 0;
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const r = dustCanvas.getBoundingClientRect();
        W = Math.max(1, r.width);
        H = Math.max(1, r.height);
        dustCanvas.width = Math.round(W * dpr);
        dustCanvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      const motes = Array.from({ length: 48 }, () => ({
        x: 0.28 + Math.random() * 0.44,
        y: 0.16 + Math.random() * 0.66,
        vx: -(0.0005 + Math.random() * 0.0014),
        vy: -(0.00004 + Math.random() * 0.00018),
        r: 0.7 + Math.random() * 1.4,
        lime: Math.random() < 0.34,
        life: Math.random()
      }));

      let rafId = 0;
      const drawDust = () => {
        ctx.clearRect(0, 0, W, H);
        for (const m of motes) {
          m.x += m.vx;
          m.y += m.vy;
          m.life += 0.006;
          if (m.x < 0.08 || m.life > 1) {
            m.x = 0.44 + Math.random() * 0.24;
            m.y = 0.18 + Math.random() * 0.62;
            m.life = 0;
          }
          const alpha = Math.sin(m.life * Math.PI) * (m.lime ? 0.65 : 0.42);
          ctx.fillStyle = m.lime ? `rgba(194,233,34,${alpha.toFixed(3)})` : `rgba(232,242,255,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x * W, m.y * H, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        rafId = requestAnimationFrame(drawDust);
      };
      new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(rafId);
        if (entry.isIntersecting) rafId = requestAnimationFrame(drawDust);
      }).observe(dustCanvas);
    }
  }

  /* Live 1:10 Hardware Sync Rail & Monochrome/Lime 40-Plate Cross Array */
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

    if (chip) chip.textContent = state.taxonomyVer === 'v1' ? d.v1Subjects : d.v2Subjects;

    grid.innerHTML = d.items.map(item => {
      const qty = state.taxonomyVer === 'v1' ? item.v1 : item.v2;
      return `
        <article class="tax-cell">
          <div class="tax-top">
            <span class="tax-code">/ ${item.code}</span>
            <span class="tax-qty">${qty} ${d.seqUnit}</span>
          </div>
          <h3 class="tax-name">${item.title}</h3>
          <div class="tax-slug">${item.slug}</div>
          <ul class="tax-list">${item.tags.map(t => `<li>${t}</li>`).join('')}</ul>
          <div class="tax-foot">
            <span class="mono-meta" style="font-size:10.5px;">1–3 MIN · 1:10 SYNC</span>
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
        <div class="kicker" style="margin-bottom:14px;">${cur.id} · SCHEMA SPECIFICATION</div>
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
    const el = document.getElementById('qcTable');
    if (!el) return;
    el.innerHTML = `
      <thead>
        <tr>
          <th>${d.hDim}</th>
          <th>${d.hMetric}</th>
          <th style="color:var(--accent);">${d.hA}</th>
          <th>${d.hB}</th>
          <th>${d.hC}</th>
        </tr>
      </thead>
      <tbody>
        ${d.rows.map(r => `
          <tr>
            <td style="font-weight:500;">${r[0]}</td>
            <td style="color:var(--text-secondary);">${r[1]}</td>
            <td class="cell-a">${r[2]}</td>
            <td class="cell-b">${r[3]}</td>
            <td class="cell-c">${r[4]}</td>
          </tr>
        `).join('')}
      </tbody>
    `;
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

  function renderCode() {
    const el = document.getElementById('codeDisplay');
    if (el) el.textContent = CODE_SNIPPETS[state.activeCode] || CODE_SNIPPETS.hf;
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

      // Figure AI scroll-aware navbar behavior
      if (navbar) {
        if (y > 140 && y > lastY + 4) {
          navbar.classList.add('nav-hidden');
        } else if (y < lastY - 4 || y <= 140) {
          navbar.classList.remove('nav-hidden');
        }
      }
      // Bones Studio floating dock appears past viewer & hides over access/footer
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

    // Removed NAS path copy (public desensitized showcase)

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
        '# BSR-KineForce Technical Specification Summary',
        'BSR Intelligence Technology Co., Ltd. | 南京佰赛睿智能科技有限公司',
        '',
        '- Optical MoCap: 50-Point Full-Body Marker Skeleton (100 Hz, <1.0 mm calibration, <2 mm RMSE)',
        '- Force Array: 40-Plate Cross 6-Axis Array (0.4m x 0.4m/plate @ 1000 Hz, drift <1 N)',
        '- Hardware Sync: Strict 1:10 Frame-Lock (N_force = 10 * N_mocap) + 30 fps 1440x1080 RGB',
        '- Trinity Licensing: data_raw_50pt (CC BY 4.0) / scripts (Apache-2.0, 0 .pkl) / data_smpl (SMPL boundary)',
        '- Grade-A QC Gate: 0 NaN, RMSE <2 mm, MPJPE <15 mm, Foot-Slip <0.02 m/s, Dynamics Residual <8%'
      ].join('\n');
      const blob = new Blob([txt], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'BSR-KineForce-Spec.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast(state.lang === 'zh' ? '已导出技术规格书 (.md)' : 'EXPORTED BSR-KINEFORCE-SPEC.MD');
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

    // Seamless wheel fallback from embedded viewer iframe (works over both http:// and file://, never double-scrolls)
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
