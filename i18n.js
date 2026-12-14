/* ==========================================================================
   BSR-KineForce v2.0 Bilingual Dictionary (Default: English 'en', Toggle: 'zh')
   Concise, authoritative, industrial editorial copywriting (Zero fluff)
   ========================================================================== */

window.BSR_I18N = {
  en: {
    pageTitle: 'BSR-KineForce — Whole-Body Humanoid Motion & 6-Axis Force Dataset | BSR Intelligence',
    nav: {
      viewer: '01 Viewer',
      overview: '02 Architecture',
      taxonomy: '03 Taxonomy',
      pipeline: '04 Pipeline',
      qc: '05 QC & Compare',
      access: '06 Access',
      ctaHf: 'HUGGING FACE'
    },
    hero: {
      pill: 'OPEN FOR RESEARCH & COMMERCIAL DEPLOYMENT · CC BY 4.0',
      titleLine1: 'Humanoid Motion,',
      titleBox: 'Synced to Force',
      subtitle: 'An industrial-grade multimodal dataset pairing 50-point sub-millimeter optical motion capture (100 Hz) with a 40-plate cross 6-axis force array (1000 Hz) at strict 1:10 hardware frame-lock — natively engineered for Hugging Face Hub & LeRobot v3.0.',
      btnDownload: 'DOWNLOAD ON HUGGING FACE',
      btnDownloadSub: '50-Pt + 6-Axis F/T (CC BY 4.0) · Apache-2.0 · SMPL',
      btnViewer: 'INSPECT 3D WORKBENCH',
      btnCustom: 'CUSTOM CAPTURE',
      trust1: 'CC BY 4.0 COMMERCIAL CORE',
      trust2: 'ZERO BUNDLED SMPL .PKL',
      trust3: 'LEROBOT V3.0 PARQUET',
      annMocap: '50-PT MOCAP · 100 HZ',
      annForce: '40-PLATE 6D F/T · 1000 HZ',
      figCaption: '38K LASER POINTS · MOCAP & 6D FORCE',
      m1Val: '40 PLATES · 1000 Hz',
      m1Lbl: 'Cross 6-Axis Array (0.4m × 0.4m/plate)',
      m2Val: '1 : 10 LOCKED',
      m2Lbl: '100 Hz 50-Pt Optical : 1000 Hz Force · 0 Drift',
      m3Val: '< 0.02 m/s · < 8%',
      m3Lbl: 'Dual-Checked Foot Slip & Dynamics Closure',
      m4Val: 'CC BY 4.0',
      m4Lbl: 'Unrestricted Commercial Core + Apache-2.0 Tools'
    },
    viewer: {
      kicker: 'LIVE MULTIMODAL SHOWCASE · AUTO-LOOP PLAYBACK',
      titleA: 'INSPECT',
      titleBox: '40-PLATE 6D PHYSICS',
      titleB: 'IN REAL TIME.',
      desc: 'Live synchronized playback of a curated Grade-A locomotion sequence — pairing 50-point optical kinematics with 40-plate 6-axis ground reaction forces and foot moments. Move cursor over the 3D canvas for subtle perspective sway.',
      sampleLabel: 'SAMPLE 01 // OMNIDIRECTIONAL LOCOMOTION · 50 HZ / 40-PLATE 6D SYNC',
      btnFullscreen: 'FULLSCREEN',
      btnExitFullscreen: 'EXIT FULLSCREEN',
      wb1k: 'FORCE-PLATE ARRAY',
      wb1v: '40× Cross Array (0.4m × 0.4m @ 1000 Hz)',
      wb2k: 'HARDWARE SYNC',
      wb2v: '50-Pt Optical (100 Hz) : Force (1000 Hz) · 1:10',
      wb3k: 'QUALITY GATE',
      wb3v: 'Grade A · Slip < 0.02 m/s · Closure < 8%',
      wb4k: 'STANDARD FORMAT',
      wb4v: 'LeRobot v3.0 Parquet · CC BY 4.0 Core'
    },
    trinity: {
      kicker: 'DATASET OVERVIEW · TRINITY DELIVERY',
      titleA: 'DECOUPLED FOR',
      titleBox: 'COMMERCIAL PHYSICS',
      desc: 'Unlike kinematics-only archives gated behind non-commercial clauses, BSR-KineForce isolates native 50-point + 6-axis physical precision, open cleaning scripts, and ready-to-use SMPL formats into three transparent layers.',
      c1Title: 'Raw 50-Pt Skeleton + Sync 6-Axis Force/Torque',
      c1Desc: 'Preserves sub-millimeter optical accuracy (<2 mm RMSE) locked 1:10 with 40-plate 6-axis GRF/torque, global right-hand Z-up coordinates, zero-phase filtering, and ground-truth L1 contact masks.',
      c2Title: 'Open 7-Step Cleaning & Retargeting Toolchain',
      c2Desc: 'Deterministic Python scripts for 7-step preprocessing, 50-point to SMPL fitting, LeRobot v3.0 Parquet streaming loaders, and local 3D visualizers. Strictly zero bundled SMPL .pkl weights.',
      c3Title: 'Ready-to-Use SMPL (AMASS-Compatible)',
      c3Desc: 'Drop-in trans, poses, betas, gender, and mocap_framerate (fixed subject-level betas), frame-locked with 6-axis force and foot contact masks for immediate RL motion-tracking ingestion.',
      syncKicker: 'HARDWARE SYNCHRONIZATION · 1:10 LOCK',
      syncTitle: '40-Plate Cross Array + 100 Hz Optical Clock Lock',
      syncDesc: 'Every single optical skeleton frame maps deterministically to exactly 10 high-frequency force-plate sub-frames (N_force = 10 × N_mocap), eliminating contact lag during high-impact sprints, jumps, and push recovery.',
      r1: 'OPTICAL MOCAP',
      r2: '40-PLATE 6D FORCE',
      dvKicker: 'DUAL-VIEW STORAGE + ×2 MIRRORING',
      c4Title: 'Uncut 1–3 Min Long Episodes + Subtask Frame Index',
      c4Desc: 'Underlying 100–500 MB LeRobot v3.0 Parquet shards preserve full continuous 1–3 min sequences (with 2 s static standing buffers), while metadata indexes frame-accurate subtask intervals [start_frame, end_frame, action_label] plus sagittal ×2 mirror augmentation swapping L/R joints and 6-axis force channels.'
    },
    taxonomy: {
      kicker: 'ACTION TAXONOMY & RELEASE SCALE',
      title: 'SIX WHOLE-BODY CONTROL DIMENSIONS.',
      desc: 'Curated specifically for humanoid whole-body control (WBC), RL tracking, external push recovery, and loaded loco-manipulation across balanced subject anthropometrics.',
      v1Btn: 'V1 STARTER (1–3H)',
      v2Btn: 'V2 BENCHMARK (5–15H)',
      v1Subjects: '3–5 SUBJECTS · 1.60–1.85 M · 50–85 KG · FULL ANTHROPOMETRY',
      v2Subjects: '10–15 SUBJECTS · 1.60–1.85 M · 50–85 KG · BALANCED DOMINANCE',
      previewBtn: 'VIEW IN WORKBENCH →',
      seqUnit: 'SEQUENCES',
      items: [
        { code: 'C1', slug: 'locomotion', title: 'Omnidirectional Locomotion', v1: '15–30', v2: '60–120', tags: ['Slow/Norm/Fast Walk', 'Backward', 'Side-Step', '90°/180° Turn', 'Figure-8', 'Accel/Decel'] },
        { code: 'C2', slug: 'transition', title: 'Posture Transitions & Balance', v1: '8–15', v2: '35–70', tags: ['Stand ↔ Deep Squat', 'Sit-to-Stand', 'Single-Leg Hold', 'Bend & Pick', 'CoM Shift'] },
        { code: 'C3', slug: 'agility', title: 'Dynamic & Agile Gaits', v1: '5–10', v2: '30–60', tags: ['Jog / Sprint', 'Sudden Cut', 'Bipedal Jump', 'Single-Leg Hop', 'Obstacle Stride'] },
        { code: 'C4', slug: 'terrain', title: 'Complex Terrain Traversal', v1: '5 SEL.', v2: '40–100', tags: ['5°–15° Slope', 'Stairs Up/Down', 'Uneven Ground', 'Rigid-to-Soft Mat'] },
        { code: 'C5', slug: 'perturbation', title: 'External Perturbation Recovery', v1: '3–8', v2: '30–60', tags: ['Standing Push', 'Walking Impulse', 'Cross-Step Recovery', 'Torque Stabilization'] },
        { code: 'C6', slug: 'loco_manipulation', title: 'Loco-Manipulation & Payload', v1: '4–10', v2: '30–90', tags: ['Box Carry 3/5/10 kg', 'Single-Hand Load', 'Push / Pull', 'Upper-Lower Decoupled'] }
      ]
    },
    pipeline: {
      kicker: 'END-TO-END PRODUCTION CLOSED LOOP',
      title: 'SIX-STAGE INDUSTRIAL DATA PIPELINE.',
      desc: 'Traceable from sub-millimeter optical/force-plate calibration to automated 7-step cleaning, SMPL fitting, quantitative QC gatekeeping, and clean-room Hugging Face Hub verification.',
      inLabel: 'STAGE INPUT',
      outLabel: 'STANDARD OUTPUT',
      stages: [
        {
          num: '01', short: 'Planning',
          title: 'Stage 01 · Capture Planning & Anthropometrics',
          desc: 'Defines phased dataset volume (V1 Starter / V2 Benchmark), C1–C6 motion taxonomy, subject demographic balance, and full-body anthropometric profiling.',
          input: 'Whole-body control specs & hardware parameters',
          output: 'Motion capture matrix, subject quota & anthropometric logs',
          steps: [
            { tag: 'SPEC 01', title: 'Continuous Long-Horizon Protocol', desc: 'All captures recorded as 1–3 minute uncut sequences with 2 s static standing buffers at start and end.' },
            { tag: 'SPEC 02', title: 'Balanced Subject Demographics', desc: 'Covers 1.60–1.85 m height, 50–85 kg mass, and balanced left/right dominant profiles.' },
            { tag: 'SPEC 03', title: 'Segment-Level Anthropometry', desc: 'Logs height, mass, lower-limb segment lengths, and foot geometry for accurate kinematic scaling.' }
          ]
        },
        {
          num: '02', short: 'Capture SOP',
          title: 'Stage 02 · Standardized On-Site Capture SOP',
          desc: 'Executes optical + 40-plate spatial calibration, hardware taring, strict 1:10 hardware frame-locking, and immediate on-site replay verification.',
          input: 'Capture checklist & calibration SOP',
          output: 'Standardized raw 1:10 hardware-locked MoCap & 6D force archives',
          steps: [
            { tag: 'SOP 01', title: 'Space Calibration & Hardware Tare', desc: 'Optical calibration residual < 1.0 mm; unloaded force-plate drift < 1 N; strict 1:10 hardware clock lock.' },
            { tag: 'SOP 02', title: 'Subject Start Calibration', desc: '2–3 s static T-Pose / I-Pose followed by independent L/R foot stomps verifying foot-to-plate mapping.' },
            { tag: 'SOP 03', title: 'Deterministic Naming Schema', desc: 'Strict archive naming: S{SubjectID}_{Terrain}_{Category}_{SubAction}_{LoadKg}_{DateSeq}.' },
            { tag: 'SOP 04', title: 'Instant On-Site QC Replay', desc: 'Every 1–3 takes replayed immediately: zero >0.2 s keypoint occlusion, zero 6D saturation, zero missed plates.' }
          ]
        },
        {
          num: '03', short: '7-Step Clean',
          title: 'Stage 03 · Automated 7-Step Cleaning & Preprocessing',
          desc: 'Read-only raw archives flow through a deterministic 7-step preprocessing pipeline eliminating phase lag, foot penetration, quaternion flips, and sensor drift.',
          input: 'High-frame-rate raw 1:10 optical & 40-plate force streams',
          output: 'raw_aligned_1to10/ archive + processed_50hz/ RL training standard',
          steps: [
            { tag: 'STEP 1–2', title: 'Global Z-Up Alignment & Zero-Phase Filtering', desc: 'Unified right-hand Z-up frame, static tare removal, zero-phase low-pass (6–10 Hz MoCap / 15–20 Hz 6D Force).' },
            { tag: 'STEP 3', title: '1:10 Integrity Check & Dual-Rate Export', desc: 'Verifies exact N_force = 10 × N_mocap zero drift; archives 1:10 raw data & anti-aliased 50 Hz split.' },
            { tag: 'STEP 4–5', title: 'GRF Ground-Lock & Quaternion Continuity', desc: 'Vertical GRF contact masks snap support feet without sliding; unit quaternions sign-aligned & normalized.' },
            { tag: 'STEP 6–7', title: 'Anomaly Scan & ×2 Sagittal Mirroring', desc: 'Automated NaN/saturation/slip profiling + sagittal reflection swapping L/R joints & 6D force channels for 2× scale.' }
          ]
        },
        {
          num: '04', short: 'SMPL & 5-Layer',
          title: 'Stage 04 · Universal Retargeting & 5-Layer Annotation',
          desc: 'Retains raw 50-point precision while fitting AMASS-compatible SMPL models and synthesizing 5 hierarchical metadata layers from raw mechanics to control commands.',
          input: 'Cleaned, frame-aligned standard sequences',
          output: 'Dual-format (50-Pt + SMPL) data, 5-layer metadata & subtask slice table',
          steps: [
            { tag: 'RETARGET', title: '50-Pt → SMPL (Fixed Subject Betas)', desc: 'Exports trans, poses, betas, gender, mocap_framerate frame-locked with 6-axis force & contact masks.' },
            { tag: 'L1 + L2', title: 'Auto Physics Labels & Root Velocity Commands', desc: 'Auto-computes CoP, ZMP, 8-phase gait, friction cone utilization, plus smoothed (vx, vy, ωz, h_com) & subtasks.' },
            { tag: 'L3–L5', title: 'Context, Feasibility & Anthropometric Registry', desc: 'Links terrain geometry, payload mass, perturbation windows, A/B/C QC grades, and anonymized biometrics.' }
          ]
        },
        {
          num: '05', short: 'QC Gate',
          title: 'Stage 05 · Quantitative Quality Gate & Grading',
          desc: 'Every episode passes a zero-compromise physics & schema verification suite before packaging—automatically isolating non-compliant data from default training sets.',
          input: 'Dual-format kinematic/force sequences & 5-layer labels',
          output: 'Grade A (Core), Grade B (Extended), Grade C (Quarantined) registry',
          steps: [
            { tag: 'GATE 01', title: 'Hard Blockers (Zero Tolerance)', desc: 'Any NaN/Inf, 1:10 frame mismatch, or Parquet Arrow Schema deviation immediately blocks repository admission.' },
            { tag: 'GATE 02', title: 'Kinematic & Retargeting Precision', desc: 'Grade A requires <1% marker drop, <2 mm RMSE, <15 mm SMPL MPJPE, and <0.02 m/s dual-checked foot slip.' },
            { tag: 'GATE 03', title: 'Newtonian Dynamics Closure Check', desc: 'Cross-checks dual-foot vertical GRF against body inertial gravity; Grade A requires mean relative residual < 8%.' }
          ]
        },
        {
          num: '06', short: 'Hub Release',
          title: 'Stage 06 · LeRobot v3.0 Packaging & Hub Release',
          desc: 'Packs passing episodes into 100–500 MB consolidated Parquet shards, configures stratified open licenses, and verifies live streaming & visualization on Hugging Face.',
          input: 'QC-certified A/B dataset & open-source toolchain',
          output: 'Public Hugging Face Hub repository, Dataset Viewer & v1.0 release tag',
          steps: [
            { tag: 'PACK 01', title: 'Stratified License Isolation', desc: 'CC BY 4.0 for raw 50-Pt + 6D F/T, Apache-2.0 for scripts (0 SMPL .pkl), clear Meshcapade notice for data_smpl/.' },
            { tag: 'PACK 02', title: 'Consolidated Parquet Sharding', desc: 'Aggregates episodes into 100–500 MB Parquet chunks for peak download throughput and streaming efficiency.' },
            { tag: 'PACK 03', title: 'Clean-Room Release Verification', desc: 'Verifies Dataset Viewer rendering, 1-click streaming=True loading, subtask slicing & synchronized previews.' }
          ]
        }
      ]
    },
    annotations: {
      kicker: 'FIVE-LAYER HIERARCHICAL SCHEMA (L1–L5)',
      title: 'FROM GROUND PHYSICS TO CONTROL COMMANDS.',
      desc: 'Every Parquet frame links raw 6-axis contact mechanics, smoothed root velocity targets, terrain/load metadata, A/B/C quality scores, and anthropometric calibration tables.',
      granularityLbl: 'GRANULARITY',
      methodLbl: 'PRODUCTION METHOD',
      pathLbl: 'STORAGE PATH',
      layers: [
        {
          id: 'L1', name: 'Physical Contact & Dynamics', short: 'FRAME-LEVEL · 100% AUTO',
          title: 'L1 · Physical Contact & Force Dynamics',
          desc: 'Derived directly from synchronized 40-plate 6-axis force readings rather than kinematic heuristics — eliminating false contact labels during high-speed impacts and terrain transitions.',
          fields: ['foot_plate_id_map', 'contact_state_lr', 'contact_mode', 'support_topology (SS/DS/Flight)', 'gait_8phase_events', 'local_cop_xy', 'zmp_world', 'friction_cone_util', 'slip_impact_flags'],
          granularity: 'Frame-Level (50 Hz & 1:10 Raw)',
          method: '100% Automated from 6-Axis Force Plates',
          path: 'data_*/chunk-*/file-*.parquet'
        },
        {
          id: 'L2', name: 'Action Semantics & Commands', short: 'EPISODE / FRAME · AUTO + QA',
          title: 'L2 · Action Semantics & Root Control Commands',
          desc: 'Bridges natural language intent with low-level RL tracking targets: smoothed root velocity commands alongside frame-accurate subtask segment indices and upper/lower-body decoupling flags.',
          fields: ['primary_category (C1–C6)', 'global_task_prompt', 'subtasks [start, end, label]', 'cmd_vx / cmd_vy', 'cmd_omega_z', 'cmd_com_height', 'upper_lower_decoupled_flag'],
          granularity: 'Episode & Frame Intervals',
          method: 'Velocity Inversion + Auto Subtask & QA',
          path: 'meta/tasks.parquet · meta/subtasks.parquet'
        },
        {
          id: 'L3', name: 'Terrain, Environment & Load', short: 'EPISODE / INTERVAL · REGISTRY',
          title: 'L3 · Terrain Geometry, Perturbation & Payload',
          desc: 'Explicitly parameterizes non-flat geometry, external force interaction windows, and carried mass so policies train conditioned on real environmental complexity.',
          fields: ['terrain_class', 'slope_angle_deg (5°–15°)', 'stair_riser_tread_m', 'external_interaction_type', 'perturbation_window_frames', 'payload_mass_kg (3/5/10 kg)'],
          granularity: 'Episode & Event Interval',
          method: 'Capture Log Auto-Association & QA',
          path: 'meta/episodes.parquet'
        },
        {
          id: 'L4', name: 'Physical Quality & Feasibility', short: 'EPISODE-LEVEL · QC GATE',
          title: 'L4 · Quantitative Physics Quality & Feasibility',
          desc: 'Every sequence carries machine-verifiable accuracy metrics and an A/B/C tier label, allowing researchers to filter strictly for Grade-A training splits in one line of code.',
          fields: ['frame_lock_1to10_pass', 'mocap_reproj_rmse_mm', 'smpl_mpjpe_mm', 'foot_slip_vel_mps', 'dynamics_closure_residual_pct', 'qc_grade (A / B / C)', 'robot_retarget_feasibility (V2)'],
          granularity: 'Episode-Level Metadata',
          method: 'Automated QC Gate & Sim Verification',
          path: 'meta/episodes.parquet'
        },
        {
          id: 'L5', name: 'Anthropometrics & System Meta', short: 'GLOBAL / EPISODE · CONFIG',
          title: 'L5 · Subject Anthropometrics & System Calibration',
          desc: 'Anonymized biometric profiles, sampling frequencies, 1:10 alignment ratios, 40-plate spatial layout coordinates, and per-channel normalization statistics.',
          fields: ['subject_id_anonymized', 'height_m / mass_kg', 'lower_limb_segment_lengths', 'foot_geometry_dims', 'mocap_ft_fps_1to10', 'world_zup_plate_layout', 'channel_mean_std_min_max'],
          granularity: 'Global & Per-Episode',
          method: 'System Config & Auto Statistics',
          path: 'meta/info.json · meta/stats.json'
        }
      ]
    },
    qc: {
      kicker: 'QUANTITATIVE QUALITY GATE',
      titleA: 'ZERO-COMPROMISE',
      titleBox: 'A / B / C GATE',
      desc: 'Every episode is mechanically audited across 7 physical and structural dimensions prior to packaging. Non-compliant samples are hard-blocked from default training sets.',
      hDim: 'Audit Dimension',
      hMetric: 'Evaluation Metric',
      hA: 'Grade A (Core Set)',
      hB: 'Grade B (Extended)',
      hC: 'Grade C (Blocked)',
      rows: [
        ['Numerical Integrity', 'NaN / Inf & Quaternion Norm Error', '0 anomalies · err < 10⁻⁴', '0 anomalies', 'Any NaN/Inf (BLOCKED)'],
        ['Multimodal Frame-Lock', 'MoCap & Force Plate 1:10 Integrity', 'N_force = 10 × N_mocap · 0 drop', 'Zero ratio drift', 'Count mismatch / drift (BLOCKED)'],
        ['MoCap Reconstruction', 'Marker Drop Rate & Reproj. RMSE', 'Drop < 1% · RMSE < 2 mm', 'Drop 1%–5%', 'Continuous drop > 0.3 s'],
        ['SMPL Retargeting', '50-Pt → SMPL Keypoint Error (MPJPE)', '< 15 mm · fixed subject betas', '15–25 mm', '> 25 mm or joint twist'],
        ['Anti-Foot-Slip', 'Support Horizontal Slip (50-Pt & SMPL)', 'Mean < 0.02 m/s', '0.02–0.05 m/s', '> 0.05 m/s'],
        ['Dynamics Closure', 'Unloaded Vertical GRF vs Inertial Gravity', 'Mean relative residual < 8%', '8%–15%', '> 15% or saturation / missed plate'],
        ['Schema Consistency', 'Parquet Shard Columns & Arrow Types', '100% strict identity', 'Zero divergence', 'Type mismatch (BLOCKED)']
      ]
    },
    compare: {
      kicker: 'GLOBAL BENCHMARK COMPARISON',
      title: 'KINEMATICS ALONE IS NOT ENOUGH.',
      desc: 'Everything leading motion capture datasets offer — unified with 40-plate hardware-locked 6-axis ground reaction forces, dynamics closure verification, and commercial CC BY 4.0 raw licensing.',
      hFeat: 'Capability / Standard',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['Synchronized 6-Axis Foot GRF/Torque', '✓ 40-Plate · 1:10 Lock', '✗ Kinematics Only', '✗ Kinematics Only', '✗ Kinematics Only', '△ Arm Teleop Force'],
        ['Physics-Closed Dynamics QC (< 8%)', '✓ Auto A/B/C Gate', '✗ Visual/Semantic', '✗ Optical Only', '✗ Pose Estimation', '△ Policy Filter'],
        ['Support-Phase Anti-Slip Audit', '✓ Dual < 0.02 m/s', '△ Retarget Cleanup', '✗ Sliding Present', '✗ Pseudo-3D Drift', '— Wheeled Base'],
        ['Commercial-Friendly Raw License', '✓ CC BY 4.0 + Apache-2.0', '△ Academic/Startup', '✗ Non-Commercial', '✗ Academic Only', '△ Platform Terms'],
        ['Uncut Long Seq + Subtask Slices', '✓ 1–3m + Dual View', '✓ Timestamps', '△ Short Clips', '△ Short Clips', '✓ Long Teleop'],
        ['LeRobot v3.0 / HF Parquet Streaming', '✓ 100–500 MB Shards', '✓ HF Gated (BVH)', '✗ Legacy .npz', '✗ Custom .pkl', '✓ HF / Custom'],
        ['Dual-Format Skeleton Output', '✓ 50-Pt + SMPL/AMASS', '✓ SOMA + Unitree G1', '△ SMPL Only', '△ SMPL-X Only', '△ Robot Joints']
      ]
    },
    access: {
      kicker: 'DEVELOPER ACCESS · LEROBOT V3.0',
      title: 'STREAM DIRECTLY INTO YOUR RL STACK.',
      desc: 'Three lines of Python for zero-download Hugging Face Parquet streaming, instant Grade-A & subtask filtering, and clean stratified IP boundaries.',
      repoHeader: 'REPOSITORY LAYOUT · LEROBOT V3.0',
      copyBtn: 'COPY',
      copied: 'COPIED',
      tabs: { hf: 'HF STREAMING', slice: 'SUBTASK SLICE', smpl: 'SMPL + 6D', bib: 'BIBTEX' },
      lic1Title: 'Raw 50-Pt Skeleton + 6-Axis F/T',
      lic1Desc: 'Full commercial and academic freedom with attribution. Direct access to highest-fidelity raw aligned kinematics, 6-axis GRF/torque, and L1 contact annotations.',
      lic2Title: 'Cleaning, Retargeting & Loader Scripts',
      lic2Desc: 'Permissive enterprise software license covering 7-step preprocessing, 50pt-to-SMPL conversion, and visualization tools. Zero SMPL .pkl weights stored in repository.',
      lic3Title: 'Converted SMPL / AMASS Assets',
      lic3Desc: 'Clearly isolated under data_smpl/ with explicit README boundary notices adhering to SMPL / Meshcapade licensing terms for risk-free compliance auditing.'
    },
    cta: {
      kicker: 'LOOKING FOR CUSTOM EMBODIED DATA?',
      titleA: 'CUSTOM TERRAINS, PAYLOADS &',
      titleBox: 'TARGET URDF',
      titleB: 'DATA COLLECTION.',
      desc: 'BSR Intelligence Technology delivers enterprise-grade 50-point optical + 40-plate 6-axis force capture tailored to your humanoid robot, dynamic stability benchmarks, and commercial IP requirements.',
      btnPrimary: 'REQUEST CUSTOM CAPTURE',
      btnPrimarySub: 'Enterprise DaaS · Commercial Licensing',
      btnSecondary: 'EXPORT TECHNICAL SPEC (.MD)'
    },
    dock: {
      download: 'DOWNLOAD ON HUGGING FACE'
    },
    modal: {
      title: 'Request Custom Dataset / Commercial Partnership',
      nameLbl: 'Name / Role',
      namePh: 'e.g., Dr. Alex Chen — Lead WBC Engineer',
      orgLbl: 'Organization / Company',
      orgPh: 'e.g., Embodied AI Robotics Lab',
      emailLbl: 'Work Email',
      emailPh: 'name@company.com',
      scopeLbl: 'Primary Interest',
      opt1: 'Full V1/V2 BSR-KineForce Dataset Early Access',
      opt2: 'Custom Terrain / Perturbation / Payload Capture',
      opt3: 'Target Humanoid URDF Retargeting & Feasibility Audit',
      opt4: 'Enterprise Commercial Licensing & DaaS Partnership',
      notesLbl: 'Technical Requirements (Optional)',
      notesPh: 'Target robot platform, action categories (C1–C6), frame rate, or force-plate setup...',
      submit: 'SUBMIT INQUIRY',
      cancel: 'CANCEL',
      successToast: 'INQUIRY STAGED LOCALLY — BSR TEAM READY'
    },
    footer: {
      companyEn: 'BSR Intelligence Technology Co., Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: 'Engineering physics-grounded multimodal motion & contact dynamics infrastructure for next-generation humanoid robots.',
      col1: '/ DATASET',
      col2: '/ STANDARDS',
      col3: '/ CONNECT',
      lViewer: 'Live 3D Workbench',
      lOverview: 'Trinity Architecture',
      lTaxonomy: 'C1–C6 Taxonomy',
      lPipeline: '6-Stage Pipeline',
      lSchema: '5-Layer Metadata',
      lQc: 'A/B/C Quality Gate',
      lCompare: 'Benchmark Matrix',
      lLicense: 'CC BY 4.0 / Apache-2.0',
      lHf: 'Hugging Face Hub',
      lGithub: '3D Showcase Viewport',
      lInquiry: 'Enterprise Capture',
      lLocation: 'Nanjing, Jiangsu, China',
      copyright: '© 2026 BSR Intelligence Technology Co., Ltd. (南京佰赛睿智能科技有限公司). All rights reserved.'
    }
  },

  zh: {
    pageTitle: 'BSR-KineForce — 人形机器人全身运控与同步六维力数据库 | 南京佰赛睿智能科技',
    nav: {
      viewer: '01 实时视口',
      overview: '02 核心架构',
      taxonomy: '03 动作体系',
      pipeline: '04 生产闭环',
      qc: '05 门禁与对比',
      access: '06 开发者接入',
      ctaHf: 'HUGGING FACE'
    },
    hero: {
      pill: '科研与商业全场景友好开源 · CC BY 4.0',
      titleLine1: '人形机器人全身运控',
      titleBox: '力-动捕数据库',
      subtitle: '基于「50 点亚毫米级光学动捕（100 Hz）+ 40 块十字六维测力台阵列（1000 Hz）」严格 1:10 硬件帧锁采集的工业级多模态数据库，原生遵循 Hugging Face Hub / LeRobot v3.0 规范。',
      btnDownload: '前往 HUGGING FACE 获取',
      btnDownloadSub: '50 点 + 六维力（CC BY 4.0）· Apache-2.0 · SMPL',
      btnViewer: '检视实时 3D 工作台',
      btnCustom: '企业定制采数',
      trust1: 'CC BY 4.0 商业友好核心',
      trust2: '零打包 SMPL .PKL',
      trust3: 'LEROBOT V3.0 流式分片',
      annMocap: '50 点光学动捕 · 100 HZ',
      annForce: '40 块六维力台 · 1000 HZ',
      figCaption: '38,000 3D 激光点云 · 光学动捕与六维力场',
      m1Val: '40 块力台 · 1000 Hz',
      m1Lbl: '十字阵列同步六维力（0.4m × 0.4m/块）',
      m2Val: '1 : 10 硬件锁频',
      m2Lbl: '100 Hz 50 点动捕 : 1000 Hz 力台 · 零漂移',
      m3Val: '< 0.02 m/s · < 8%',
      m3Lbl: 'A 级双检足底滑步与牛顿动力学闭合残差',
      m4Val: 'CC BY 4.0',
      m4Lbl: '商业友好原始资产 + Apache-2.0 开源脚本'
    },
    viewer: {
      kicker: '多模态实时演示视口 · 自动循环回放',
      titleA: '实时检视',
      titleBox: '40 块力台六维物理',
      titleB: '与三维骨架。',
      desc: '自动循环展示脱敏精选的 A 级全向移动序列——同步呈现 50 点光学骨架、40 块十字测力台激活热力与六维地反力/力矩实时波形。鼠标轻移至左侧 3D 视口即可柔和晃动视角，全页滚轮零卡顿。',
      sampleLabel: 'SAMPLE 01 // 全向行走脱敏示例 · 50 HZ / 40 块力台六维同步',
      btnFullscreen: '全屏展开',
      btnExitFullscreen: '退出全屏',
      wb1k: '测力台阵列规模',
      wb1v: '40 块十字阵列（0.4m × 0.4m @ 1000 Hz）',
      wb2k: '多模态硬件同步',
      wb2v: '50 点光学动捕（100 Hz）: 力台（1000 Hz）· 1:10',
      wb3k: 'A 级质量门禁',
      wb3v: 'A 级核心集 · 滑步 < 0.02 m/s · 闭合残差 < 8%',
      wb4k: '标准发布规范',
      wb4v: 'LeRobot v3.0 Parquet · CC BY 4.0 核心协议'
    },
    trinity: {
      kicker: '数据集总览 · 三位一体交付架构',
      titleA: '面向',
      titleBox: '商业级物理闭环',
      desc: '不同于仅限非商学术使用的纯运动学数据集，BSR-KineForce 将原始高精度物理资产、开源清洗转换工具链与通用 SMPL 格式清晰解耦，实现科研与商业工程开箱即用。',
      c1Title: '原始 50 点骨骼 + 同步六维力资产',
      c1Desc: '完整保留亚毫米级光学精度（RMSE < 2 mm）与 40 块力台 1:10 同步六维力，统一全局右手 Z-up 坐标系、零相位滤波与 L1 真实触地掩码。',
      c2Title: '开源 7 步清洗与通用骨骼转换工具链',
      c2Desc: '确定性 Python 脚本覆盖 7 步清洗、50 点转 SMPL 拟合、LeRobot v3.0 流式加载与本地可视化；仓库严格零打包任何 SMPL 官方 .pkl 权重。',
      c3Title: '转换后 SMPL（AMASS 兼容）通用格式',
      c3Desc: '标准输出 trans、poses、betas、gender、mocap_framerate（同被试恒定 betas），并与同步六维力及接触掩码严格逐帧对齐。',
      syncKicker: '硬件帧锁同步机制 · 1:10 锁频',
      syncTitle: '40 块十字测力台阵列 + 100 Hz 光学时钟锁定',
      syncDesc: '每一帧光学骨骼严格对应 10 帧高帧率测力台子帧（N_力台 = 10 × N_动捕），彻底消除冲刺、跳跃与突发推搡恢复瞬间的接触时延。',
      r1: '光学动捕骨骼',
      r2: '40 块六维力台',
      dvKicker: '双视图存储架构 + ×2 对称镜像增广',
      c4Title: '1–3 分钟连续长序列 + 帧级子动作索引',
      c4Desc: '底层 100–500 MB LeRobot v3.0 Parquet 分片完整保留 1–3 分钟连续长序列（首尾各留 2 秒静止站立缓冲），元数据层同步索引 [start_frame, end_frame, action_label] 切片并沿矢状面互换左右关节与六维力通道实现 ×2 对称增广。'
    },
    taxonomy: {
      kicker: '动作体系与分期建设规模',
      title: '覆盖六大人形全身运控核心维度。',
      desc: '专为人形机器人全身运控（WBC）、强化学习追踪、外力抗扰与负重移动操作设计，同步覆盖均衡体型配比与完整脱敏测量学档案。',
      v1Btn: 'V1 起步版（1–3 小时）',
      v2Btn: 'V2 标杆版（5–15 小时）',
      v1Subjects: '3–5 名被试 · 身高 1.60–1.85 M · 体重 50–85 KG · 全套测量学建档',
      v2Subjects: '10–15 名被试 · 身高 1.60–1.85 M · 体重 50–85 KG · 均衡习惯发力侧',
      previewBtn: '在视口中预览 →',
      seqUnit: '段连续序列',
      items: [
        { code: 'C1', slug: 'locomotion', title: '基础全向移动', v1: '15–30', v2: '60–120', tags: ['慢/常/快走', '倒走', '侧移', '90°/180° 转弯', '8 字绕行', '启停变速'] },
        { code: 'C2', slug: 'transition', title: '姿态过渡与平衡', v1: '8–15', v2: '35–70', tags: ['站立 ↔ 深蹲', '坐站起步', '单脚平衡', '弯腰拾物', '重心转移'] },
        { code: 'C3', slug: 'agility', title: '动态与敏捷步态', v1: '5–10', v2: '30–60', tags: ['慢跑 / 快跑', '急停急转', '双脚纵跳/前跳', '单脚跳', '跨步越障'] },
        { code: 'C4', slug: 'terrain', title: '复杂地形通行', v1: '选采 5', v2: '40–100', tags: ['5°–15° 上下坡', '上下楼梯', '离散不平地', '硬地/软垫切换'] },
        { code: 'C5', slug: 'perturbation', title: '外力抗扰恢复', v1: '3–8', v2: '30–60', tags: ['站立多向推搡', '行走突发扰动', '跨步平衡恢复', '动态抗扰稳定'] },
        { code: 'C6', slug: 'loco_manipulation', title: '移动操作与负重', v1: '4–10', v2: '30–90', tags: ['抱箱 3/5/10 kg', '单手负重', '推拉外物', '上下肢解耦'] }
      ]
    },
    pipeline: {
      kicker: '端到端工业级数据生产闭环',
      title: '六大标准化建设阶段全流程管控。',
      desc: '从亚毫米级光学与力台空间标定，到自动化 7 步清洗、SMPL 拟合标注、量化门禁分级与 Hugging Face 洁净环境验收，全链路可追溯。',
      inLabel: '阶段输入',
      outLabel: '阶段标准输出',
      stages: [
        {
          num: '01', short: '采集规划',
          title: '阶段一 · 采集规划与人体测量体系',
          desc: '确立 V1/V2 分期体量目标、C1–C6 六大动作维度、均衡被试配比与完整人体测量建档规范。',
          input: '人形运控项目需求与光学/力台硬件参数',
          output: '动作采集清单、被试配比表与人体测量记录表',
          steps: [
            { tag: '规范 01', title: '连续长序列录制范式', desc: '所有序列统一录制为 1–3 分钟连续长序列，首尾各留 2 秒静止站立缓冲，完整保留启停变速过渡。' },
            { tag: '规范 02', title: '均衡被试体型覆盖', desc: '覆盖身高 1.60–1.85 m、体重 50–85 kg 及不同习惯发力侧，保障策略跨体型泛化。' },
            { tag: '规范 03', title: '高精度人体测量建档', desc: '同步记录身高、体重、下肢节段长与足部几何尺寸，为骨骼缩放与动力学建模提供基准。' }
          ]
        },
        {
          num: '02', short: '现场采集',
          title: '阶段二 · 标准化现场采集 SOP',
          desc: '严格执行光学与 40 块力台空间标定、硬件归零去皮、1:10 硬件帧锁定与现场即刻回放初验。',
          input: '动作采集清单与标准化标定 SOP',
          output: '规范命名的原始 1:10 硬件帧对齐动捕与六维力数据',
          steps: [
            { tag: 'SOP 01', title: '空间标定与力台归零去皮', desc: '光学标定残差 < 1.0 mm；力台空载漂移 < 1 N；动捕与力台严格锁定 1:10 硬件帧比例。' },
            { tag: 'SOP 02', title: '被试开拍基准标定', desc: '执行 2–3 秒静态 T-Pose / I-Pose，随后左右脚分别独立踩踏力台核验足-板映射。' },
            { tag: 'SOP 03', title: '100% 合规文件命名', desc: '按 S{被试ID}_{地形}_{大类}_{子动作}_{负载kg}_{日期序号} 规范落盘。' },
            { tag: 'SOP 04', title: '现场即刻初验重录', desc: '每 1–3 段即刻回放：无连续 > 0.2 s 遮挡丢帧、无六维力削顶饱和、无踩空失效。' }
          ]
        },
        {
          num: '03', short: '7 步清洗',
          title: '阶段三 · 自动化 7 步数据清洗与预处理',
          desc: '原始采集文件全程只读归档，标准化脚本依次执行 7 道确定性工序，输出高保真双帧率训练资产。',
          input: '高帧率原始 1:10 光学与 40 块力台采集数据',
          output: 'raw_aligned_1to10/ 原始存档 + processed_50hz/ 训练标准版',
          steps: [
            { tag: 'STEP 1–2', title: 'Z-up 坐标统一与零相位滤波', desc: '统一右手 Z-up 坐标系并扣除力台零漂；零相位低通滤波（动捕 6–10 Hz / 六维力 15–20 Hz）。' },
            { tag: 'STEP 3', title: '1:10 对齐校验与双帧率导出', desc: '严格校验 N_力台 = 10 × N_动捕 无漂移；保留原始 1:10 存档并抗混叠导出 50 Hz 训练版。' },
            { tag: 'STEP 4–5', title: '真实触地贴地与四元数校正', desc: '基于垂直地反力生成真实接触掩码消除穿地滑步；单位四元数逐帧消除符号跳变并归一化。' },
            { tag: 'STEP 6–7', title: '异常指标扫描与 ×2 镜像增广', desc: '自动输出质检报告；沿矢状面翻转坐标并互换左右肢体关节与左右脚六维力通道，规模翻倍。' }
          ]
        },
        {
          num: '04', short: '转换标注',
          title: '阶段四 · 通用骨骼转换与五层标签构建',
          desc: '保留原始 50 点基准精度，自动拟合 AMASS 兼容 SMPL 通用格式，并构建 L1–L5 五层结构化标签。',
          input: '清洗对齐后的标准运动学与力学序列',
          output: '50 点 + SMPL 双格式数据、五层元数据与子动作切片索引表',
          steps: [
            { tag: '骨骼转换', title: '50 点 → SMPL（恒定被试 betas）', desc: '输出 trans、poses、betas、gender、mocap_framerate，并与六维力及接触掩码逐帧对齐。' },
            { tag: 'L1 + L2', title: '动力学自动标注与速度指令反演', desc: '由六维力自动生成 CoP/ZMP/8 相步态/摩擦锥利用率，并反演平滑 (vx, vy, ωz, h_com) 与子动作区间。' },
            { tag: 'L3–L5', title: '地形负载、质量分级与系统元信息', desc: '关联地形坡度/台阶尺寸、扰动区间、负载质量、A/B/C 门禁分级与全通道统计量。' }
          ]
        },
        {
          num: '05', short: '质量门禁',
          title: '阶段五 · 自动化质量门禁（QC Gate）与分级',
          desc: '所有序列入库前须通过 7 大硬核物理与结构维度量化校验，自动评定 A / B / C 级并隔离不合格数据。',
          input: '双格式骨骼/力学数据与五层标签集',
          output: '带 A 级（核心推荐）/ B 级（扩展）/ C 级（隔离）标识的合规数据集',
          steps: [
            { tag: '硬阻断', title: '零容忍数值与帧对齐校验', desc: '存在 NaN/Inf、四元数模长偏差、1:10 帧数错位或 Arrow Schema 不一致直接阻断入库。' },
            { tag: '精度关', title: '动捕、SMPL 与防滑步双检', desc: 'A 级要求丢帧 < 1%、RMSE < 2 mm、SMPL MPJPE < 15 mm、双格式足底滑步均 < 0.02 m/s。' },
            { tag: '物理关', title: '牛顿动力学闭合性验证', desc: '校验无外载平地双脚垂直地反力与惯性重力残差，A 级要求平均相对误差 < 8%。' }
          ]
        },
        {
          num: '06', short: '打包上线',
          title: '阶段六 · LeRobot v3.0 打包与 Hugging Face 上线',
          desc: '按 LeRobot v3.0 规范聚合 100–500 MB Parquet 分片，完成分层合规协议配置与洁净环境线上验收。',
          input: '通过质量门禁的合格数据集与开源工具链',
          output: 'Hugging Face 开源仓库、可视化预览、加载示例与 v1.0 正式标签',
          steps: [
            { tag: '合规配置', title: '三层清晰开源协议隔离', desc: '原始 50 点+六维力 CC BY 4.0，脚本 Apache-2.0（零 SMPL .pkl），data_smpl/ 独立声明协议边界。' },
            { tag: '分片聚合', title: '100–500 MB Parquet 聚合打包', desc: '多条 Episode 聚合写入共享分片，杜绝海量零碎文件拖慢下载、索引与流式吞吐。' },
            { tag: '线上验收', title: '洁净环境四项实测通过后公开', desc: '验收 Dataset Viewer 渲染、streaming=True 整段/切片加载、SMPL 读取与同步预览后切换 Public。' }
          ]
        }
      ]
    },
    annotations: {
      kicker: '五层递进式多模态标签体系（L1–L5）',
      title: '从毫秒级足底动力学到高层控制指令。',
      desc: '每一帧 Parquet 数据均与底层物理接触、平滑根速度控制指令、地形负载上下文、质量门禁分级及被试测量参数严格关联。',
      granularityLbl: '标注粒度',
      methodLbl: '生产方式',
      pathLbl: '落盘路径',
      layers: [
        {
          id: 'L1', name: '物理接触与动力学', short: '帧级 · 六维力全自动生成',
          title: 'L1 · 物理接触与足底动力学层',
          desc: '直接基于同步 40 块六维力台实时物理读数自动生成，彻底摆脱纯视觉/运动学启发式误判，精准捕捉冲击、打滑与支撑拓扑切换。',
          fields: ['左右脚-力台 ID 映射', '左右脚接触状态与模式', '单撑/双撑/腾空拓扑', '8 相步态与事件', '局部 CoP 压力中心', '全局 ZMP 零力矩点', '摩擦锥利用率', '打滑与冲击标志'],
          granularity: '帧级（50 Hz 标准版 & 1:10 原始存档）',
          method: '基于六维力台物理信号 100% 全自动生成',
          path: 'data_*/chunk-*/file-*.parquet'
        },
        {
          id: 'L2', name: '动作语义与控制指令', short: 'EPISODE / 帧级 · 自动 + 复核',
          title: 'L2 · 动作语义与根速度控制指令层',
          desc: '打通自然语言任务描述与底层强化学习控制目标，提供平滑根速度指令、帧级子动作区间索引与上下肢解耦标识。',
          fields: ['一级动作大类 (C1–C6)', '全局任务文本描述', '帧级子动作区间 subtasks', '平滑根速度 (vx, vy)', '偏航角速度 ωz', '质心高度 h_com', '上下肢解耦标识'],
          granularity: 'Episode 级 & 帧级子区间',
          method: '控制指令全自动反演；子动作自动初分 + 人工复核',
          path: 'meta/tasks.parquet · meta/subtasks.parquet'
        },
        {
          id: 'L3', name: '地形环境与负载', short: 'EPISODE / 区间 · 台账关联',
          title: 'L3 · 地形几何、外力扰动与负载层',
          desc: '完整记录非平地几何参数、外部推搡扰动起止帧区间与手部负重质量，支持面向复杂环境与抗扰能力的条件化策略训练。',
          fields: ['地形类别标签', '斜坡坡度 (5°–15°)', '台阶几何尺寸', '外力交互类型', '扰动起止帧区间', '负载质量 (3/5/10 kg)'],
          granularity: 'Episode 级 & 扰动事件区间',
          method: '采集台账自动关联与复核',
          path: 'meta/episodes.parquet'
        },
        {
          id: 'L4', name: '物理质量与可行性', short: 'EPISODE 级 · 门禁脚本生成',
          title: 'L4 · 物理质量指标与机型重定向可行性层',
          desc: '为每条序列附带可机读的重建误差、SMPL 拟合误差、滑步速度、动力学闭合残差及 A/B/C 分级，一行代码即可筛选 A 级黄金训练集。',
          fields: ['1:10 帧对齐完整性标志', '动捕重建 RMSE (mm)', 'SMPL 拟合 MPJPE (mm)', '支撑期滑步速度 (m/s)', '动力学闭合残差 (%)', '综合质量分级 (A/B/C)', '机型重定向可行性 (V2)'],
          granularity: 'Episode 级元数据',
          method: '自动质量门禁脚本与仿真验测生成',
          path: 'meta/episodes.parquet'
        },
        {
          id: 'L5', name: '测量学与系统元信息', short: '全局 / EPISODE · 系统统计',
          title: 'L5 · 脱敏人体测量学与全局系统配置层',
          desc: '沉淀脱敏被试人体参数、动捕与力台帧率比例、全局坐标系与 40 块力台空间布局坐标及全通道均值方差统计量。',
          fields: ['脱敏被试 ID', '身高 / 体重档案', '下肢节段长度', '足部几何尺寸', '动捕/力台帧率与 1:10 比例', '全局坐标系与力台布局', '全通道均值/方差/极值统计'],
          granularity: '全局级 & Episode 级',
          method: '系统配置与统计脚本全自动生成',
          path: 'meta/info.json · meta/stats.json'
        }
      ]
    },
    qc: {
      kicker: '自动化质量门禁与数据分级',
      titleA: '零妥协',
      titleBox: 'A / B / C 物理门禁',
      desc: '所有序列在打包发布前必须通过 7 大硬核物理与结构维度量化检验，不合格样本直接拦截隔离，确保默认训练集达到工业级物理可信度。',
      hDim: '检验维度',
      hMetric: '核心考核指标',
      hA: 'A 级（核心训练集）',
      hB: 'B 级（扩展集）',
      hC: 'C 级（隔离阻断）',
      rows: [
        ['数值完整性', 'NaN / Inf 与四元数模长偏差', '0 异常 · 模长误差 < 10⁻⁴', '0 异常', '存在 NaN/Inf（阻断入库）'],
        ['多模态帧对齐', '动捕与力台 1:10 帧对齐完整性', '严格 N_力台 = 10 × N_动捕 · 零缺帧', '不允许帧比例偏差', '帧数错位或偏差（阻断入库）'],
        ['动捕重建精度', 'Marker 丢帧率与重投影 RMSE', '丢帧 < 1% · RMSE < 2 mm', '丢帧 1%–5%', '连续丢帧 > 0.3 s'],
        ['SMPL 转换精度', '50 点至 SMPL 关键点误差（MPJPE）', '< 15 mm · 同被试 betas 恒定', '15–25 mm', '> 25 mm 或关节扭曲'],
        ['防滑步质量', '支撑期足底水平滑步（双格式检验）', '均值 < 0.02 m/s', '0.02–0.05 m/s', '> 0.05 m/s'],
        ['动力学闭合性', '无外载平地双脚垂直力与惯性残差', '平均相对误差 < 8%', '8%–15%', '> 15% 或削顶/踩空'],
        ['Schema 一致性', '全量 Parquet 分片列名与数据类型', '100% 严格一致', '不允许存在差异', '类型不一致（阻断上传）']
      ]
    },
    compare: {
      kicker: '全球标杆数据库横向对比',
      title: '仅靠纯运动学远远不够。',
      desc: '别人该有的全部具备，更建立 40 块十字力台 1:10 同步六维地反力、牛顿动力学闭合门禁与 CC BY 4.0 商业友好协议三大不可替代壁垒。',
      hFeat: '核心能力与规范维度',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['双脚同步六维地反力 / 力矩', '✓ 40 块力台 · 1:10 锁频', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '△ 侧重手臂遥操力'],
        ['物理动力学闭合质检（< 8%）', '✓ 自动 A/B/C 门禁', '✗ 视觉/语义质检', '✗ 仅光学重建', '✗ 视频姿态估计', '△ 策略级筛选'],
        ['支撑期防滑步量化校验', '✓ 双检 < 0.02 m/s', '△ 重定向清理', '✗ 存在明显滑步', '✗ 存在漂移伪影', '— 轮式底盘为主'],
        ['原始核心数据商业友好协议', '✓ CC BY 4.0 + Apache-2.0', '△ 仅限学术/初创', '✗ 非商业协议', '✗ 仅限学术研究', '△ 平台定制条款'],
        ['连续长序列 + 帧级切片双视图', '✓ 1–3 分钟 + 双视图', '✓ 时间轴分段', '△ 零碎短片段', '△ 短语义片段', '✓ 长时程遥操'],
        ['LeRobot v3.0 / HF 流式 Parquet', '✓ 100–500 MB 分片', '✓ HF 审批 (BVH)', '✗ 传统 .npz', '✗ 自定义 .pkl', '✓ HF / 自定义'],
        ['双格式骨骼交付架构', '✓ 原始 50 点 + SMPL', '✓ SOMA + Unitree G1', '△ 仅 SMPL', '△ 仅 SMPL-X', '△ 机器人关节态']
      ]
    },
    access: {
      kicker: '开发者快速接入 · LEROBOT V3.0',
      title: '三行代码接入您的强化学习管线。',
      desc: '直接从 Hugging Face Hub 流式加载，一行代码按 A 级质检或子动作区间切片，清晰三层协议隔离保障科研与商业化部署零顾虑。',
      repoHeader: '标准仓库目录结构 · LEROBOT V3.0',
      copyBtn: '复制',
      copied: '已复制',
      tabs: { hf: 'HF 流式加载', slice: '子动作切片', smpl: 'SMPL + 六维力', bib: 'BIBTEX 引用' },
      lic1Title: '原始 50 点骨骼 + 同步六维力',
      lic1Desc: '商业友好型开源协议，仅需署名即可用于科研与商业产品开发，直接获取最高精度原始对齐运动学、六维力与 L1 物理接触标注。',
      lic2Title: '清洗、转换与可视化工具链',
      lic2Desc: '企业友好型软件开源协议，完整覆盖 7 步清洗、50 点转 SMPL、加载器与可视化脚本；仓库严格零打包任何 SMPL 官方 .pkl 权重。',
      lic3Title: '转换后 SMPL / AMASS 资产',
      lic3Desc: '独立存放于 data_smpl/ 目录，并在 README.md 中清晰声明遵循 SMPL / Meshcapade 使用边界，保障企业级 IP 合规审计无风险。'
    },
    cta: {
      kicker: '需要企业级定制具身智能数据？',
      titleA: '定制复杂地形、特定负载与',
      titleBox: '专属机型 URDF',
      titleB: '专项采集。',
      desc: '南京佰赛睿智能科技有限公司提供企业级「50 点光学动捕 + 40 块十字六维力台」定制采集、目标机型重定向可行性验测及工业级 A 级质量门禁交付服务。',
      btnPrimary: '预约企业级定制采集',
      btnPrimarySub: '企业级 DaaS · 商业授权合作',
      btnSecondary: '导出技术规格摘要 (.MD)'
    },
    dock: {
      download: '前往 HUGGING FACE 获取'
    },
    modal: {
      title: '预约定制采数 / 商业合作咨询',
      nameLbl: '您的姓名 / 职位',
      namePh: '例如：张工 — 全身运控算法负责人',
      orgLbl: '机构 / 企业名称',
      orgPh: '例如：某某具身智能科技有限公司',
      emailLbl: '工作邮箱',
      emailPh: 'name@company.com',
      scopeLbl: '主要合作需求',
      opt1: '申请 V1/V2 全量 BSR-KineForce 数据集抢先体验',
      opt2: '定制复杂地形 / 外力抗扰 / 负重专项采集',
      opt3: '目标人形机器人 URDF 重定向与可行性验测',
      opt4: '企业级商业授权与 DaaS 数据服务合作',
      notesLbl: '具体技术需求（选填）',
      notesPh: '目标机器人构型、所需动作大类（C1–C6）、帧率或力台配置需求...',
      submit: '提交合作意向',
      cancel: '取消',
      successToast: '咨询意向已在本地暂存 — 随时可联系佰赛睿团队'
    },
    footer: {
      companyEn: 'BSR Intelligence Technology Co., Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: '致力于打造物理可信、商业友好的人形机器人全身运控多模态力-动捕基础设施。',
      col1: '/ 数据库',
      col2: '/ 标准规范',
      col3: '/ 联系生态',
      lViewer: '实时 3D 力学工作台',
      lOverview: '三位一体交付架构',
      lTaxonomy: 'C1–C6 动作体系',
      lPipeline: '六阶段生产闭环',
      lSchema: 'L1–L5 五层标注',
      lQc: 'A/B/C 量化门禁',
      lCompare: '全球竞品对比矩阵',
      lLicense: 'CC BY 4.0 / Apache-2.0',
      lHf: 'Hugging Face 开源仓',
      lGithub: '3D 实时展示视口',
      lInquiry: '企业定制采数服务',
      lLocation: '中国 · 江苏省南京市',
      copyright: '© 2026 南京佰赛睿智能科技有限公司 (BSR Intelligence Technology Co., Ltd.). 保留所有权利。'
    }
  }
};
