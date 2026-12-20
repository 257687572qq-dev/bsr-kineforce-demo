/* ==========================================================================
   BSR-KINEFORCE Bilingual Dictionary (Default: English 'en', Toggle: 'zh')
   Grounded 100% in BSR-KINEFORCE README.md (LRDT lrdt-processed-v1.1)
   ========================================================================== */

window.BSR_I18N = {
  en: {
    pageTitle: 'BSR-KINEFORCE — Humanoid Mocap, 6D Foot Force & Synchronized Video Dataset | BSR Intelligence',
    nav: {
      viewer: '01 Viewer',
      overview: '02 Architecture',
      taxonomy: '03 Taxonomy',
      pipeline: '04 Contract & Schema',
      qc: '05 QC & Compare',
      access: '06 Quick Load',
      ctaHf: 'QUICK LOAD'
    },
    hero: {
      pill: 'LEROBOT V3.0-STYLE · AMASS & C3D MULTIMODAL DATASET · CC BY-NC 4.0',
      titleLine1: 'Humanoid Mocap,',
      titleBox: '6D Force & Video',
      subtitle: 'Six synchronized locomotion actions from subject S01 (181,314 frames @ 100 Hz, 30.21 min): 50-marker optical motion capture, 60-bone skeleton, fitted 50 Hz SMPL, native 1000 Hz 40-plate 6D GRF & Type-2 C3D, and head-blurred reference RGB video.',
      btnDownload: 'QUICK LOAD & REPO CONTRACT',
      btnDownloadSub: 'Parquet · AMASS .npz · 1000 Hz C3D · MP4 (CC BY-NC 4.0)',
      btnViewer: 'INSPECT 3D WORKBENCH',
      btnCustom: 'COMMERCIAL LICENSE & CUSTOM',
      trust1: 'LRDT LRDT-PROCESSED-V1.1 · FLU',
      trust2: 'ZERO BUNDLED SMPL .PKL',
      trust3: 'CC BY-NC 4.0 · APACHE-2.0 SCRIPTS',
      figCaption: '38K LASER POINTS · MOCAP & 6D FORCE',
      m1Idx: '/ 01 · C1_LOCOMOTION SCOPE',
      m1Val: '6 EPISODES · 181,314 F',
      m1Lbl: '30.21 Min @ 100 Hz · Subject S01 (75 kg / 183 cm)',
      m2Idx: '/ 02 · NATIVE 1000 HZ FORCE',
      m2Val: '40 PLATES · 250,977 REC',
      m2Lbl: 'raw/force-raw.bin Decode · 0 Inconsistencies (≤ 4.88e-5)',
      m3Idx: '/ 03 · MEASURED C1 QC',
      m3Val: '3/6 GRADE A · 95.05%',
      m3Lbl: 'Mean 5s Clean Window · SMPL MPMPE 8.93–10.00 mm',
      m4Idx: '/ 04 · LAYERED LICENSE',
      m4Val: 'CC BY-NC 4.0',
      m4Lbl: 'Data & C3D (CC BY-NC 4.0) · SMPL Boundary · Apache-2.0 Repo'
    },
    viewer: {
      kicker: 'LIVE MULTIMODAL SHOWCASE · SYNCHRONIZED 3D REPLAY',
      titleA: 'INSPECT',
      titleBox: '40-PLATE 6D PHYSICS',
      titleB: 'IN REAL TIME.',
      desc: 'Synchronized 3D replay pairing optical skeleton kinematics with 40-plate cross-array activation and 6-axis ground reaction forces & foot moments. Move cursor over the 3D canvas for subtle perspective sway.',
      sampleLabel: 'DESENSITIZED SHOWCASE // LOCOMOTION SKELETON · 40-PLATE 6D GRF/GRM SYNC',
      btnFullscreen: 'FULLSCREEN',
      btnExitFullscreen: 'EXIT FULLSCREEN',
      wb1k: 'FORCE-PLATE & C3D',
      wb1v: '40× Type-2 Array · Full 1000 Hz raw/force-raw.bin',
      wb2k: 'MULTIMODAL RATES',
      wb2v: '100 Hz 50-Pt/60-Bone · 50 Hz SMPL · 1000 Hz 6D · RGB',
      wb3k: 'COORDINATES & SOURCE',
      wb3v: 'FLU Frame · LRDT lrdt-processed-v1.1 (ca8d6e2)',
      wb4k: 'FORMAT & LICENSE',
      wb4v: 'LeRobot v3.0-Style Parquet · AMASS · C3D · CC BY-NC 4.0'
    },
    trinity: {
      kicker: 'MULTI-FORMAT DELIVERY · LRDT AUTHORITATIVE SOURCE',
      titleA: 'UNIFIED IN FLU,',
      titleBox: 'FOUR MODAL FORMATS',
      desc: 'Derived from LRDT lrdt-processed-v1.1 (program ca8d6e2, projection_cop_temporal_v7) in unified right-handed FLU coordinates (+X North, +Y West, +Z Up), with zero synthetic interpolation and layered license boundaries.',
      c1Title: '50-Pt Mocap + 60-Bone + 1000 Hz Force + RGB',
      c1Desc: '100 Hz FLU-registered 50-marker positions (ghost-cleaned via marker-despike-v1, no interpolation), parent-relative 60-bone local quats, nullable 1000 Hz net/per-foot GRF, and head-blurred MP4 video.',
      c2Title: 'Full Native 40-Plate × 1000 Hz Type-2 C3D',
      c2Desc: '100 Hz markers plus calibrated 1000 Hz analog waveforms decoded directly from raw/force-raw.bin with −28 mm parallel-axis moment shift to plate surface z=0 (ezc3d round-trip max GRF diff 0.0 N).',
      c3Title: 'Exact 2:1 Aligned 50 Hz SMPL & AMASS .npz',
      c3Desc: 'Same-subject betas (10,) and 50-marker skin offsets frozen from trial 1 across all 6 actions; poses (T,72), trans (T,3), and sampled L1 filter states aligned at frame_index = 2*i. Zero bundled .pkl weights.',
      syncKicker: 'FORCE-PLATE & C3D SCOPE · RAW/FORCE-RAW.BIN',
      syncTitle: 'Full 1000 Hz Decode & Exclusive Attribution',
      syncDesc: 'Both per-foot signals (observation.ft_left/right_1000hz via force_feet.plates, shifted to midfoot_m) and 40-plate C3D waveforms decode at native 1000 Hz from raw/force-raw.bin — matching all 250,977 valid 100 Hz records within 4.88e-5. Rare packet losses (RUN-002: 34, RUN-004: 2, RUN-006: 391 of ~12.2M samples/run; RUN-001/003/005: 0) are zero-filled in C3D.',
      r1: 'OPTICAL MOCAP & BONES',
      r2: '40-PLATE NATIVE 6D',
      syncFoot: 'NO 100 HZ TOTAL-FORCE AGGREGATE · MAX DIFF ≤ 4.88E-5',
      dvKicker: 'LRDT PROVENANCE · FLU & NULLABLE SEMANTICS',
      c4Title: 'No Extra Filtering, No Synthetic Splitting',
      c4Desc: 'Optical mocap registers to FLU and LRDT RFU forces/CoP/CoM rotate to FLU with zero extra smoothing. Shared/unknown plates follow exclusive attribution without synthetic load splitting; NULL force_feet.in_stance rows stay null (never false/0) with explicit _valid masks, and l1.support_cop_global_xy is LRDT support CoP rather than classic ZMP.',
      dvLeft: 'FRAME: FLU (+X N, +Y W, +Z UP)',
      dvRight: 'ALG: PROJECTION_COP_TEMPORAL_V7'
    },
    taxonomy: {
      kicker: 'ACTION CATEGORY TAXONOMY (C1–C6)',
      title: 'C1 AVAILABLE NOW · SIX CONTROL DIMENSIONS.',
      desc: 'Designed around six top-level humanoid motion categories sharing the exact same FLU frame, schema, and multi-modal structure. C1_locomotion is live with 6 verified episodes from subject S01; C2–C6 expand continuously.',
      v1Btn: 'C1–C6 TAXONOMY (C1 LIVE)',
      v2Btn: 'C1 AVAILABLE EPISODES (6 RUNS)',
      v1Subjects: 'C1_LOCOMOTION AVAILABLE (6 ACTIONS) · C2–C6 UPCOMING · SUBJECT S01 (75 KG / 183 CM)',
      v2Subjects: 'SUBJECT S01 · 181,314 FRAMES @ 100 HZ · 30.21 MIN · S=0, A=3, B=3, C=0, REJECT=0',
      previewBtn: 'VIEW IN WORKBENCH →',
      availLabel: 'AVAILABLE (6 ACTIONS)',
      upcomingLabel: 'UPCOMING',
      epMetaLabel: '100 HZ + 1000 HZ + SMPL + C3D + RGB',
      items: [
        { code: 'C1', slug: 'C1_locomotion/', status: 'avail', title: 'Omnidirectional Locomotion', tags: ['Slow/Normal/Fast Walk', 'Backward & Sideways Walk', 'In-Place Turning', 'Figure-8 & Start-Stop'] },
        { code: 'C2', slug: 'C2_transition/', status: 'upcoming', title: 'Posture Transition & Balance', tags: ['Stand-to-Squat', 'Sit-to-Stand', 'Single-Leg Balance', 'Bending / Pick-Up', 'Weight Shifting'] },
        { code: 'C3', slug: 'C3_agility/', status: 'upcoming', title: 'Dynamic & Agile Gaits', tags: ['Jogging / Running', 'Sudden Stop & Sharp Turn', 'Bipedal / Single-Leg Jump', 'Obstacle Stepping'] },
        { code: 'C4', slug: 'C4_terrain/', status: 'upcoming', title: 'Complex Terrain Traversal', tags: ['Up / Down Slopes', 'Up / Down Stairs', 'Discrete Uneven Terrain', 'Rigid-to-Compliant Surface'] },
        { code: 'C5', slug: 'C5_perturbation/', status: 'upcoming', title: 'External Perturbation Recovery', tags: ['Multi-Directional Push', 'Standing Balance Recovery', 'Walking Stepping Recovery'] },
        { code: 'C6', slug: 'C6_loco_manipulation/', status: 'upcoming', title: 'Loco-Manipulation & Load Carrying', tags: ['Bimanual Box Carrying', 'Single-Hand Carrying', 'Pushing / Pulling', 'Upper-Limb Manipulation'] }
      ],
      episodes: [
        { code: 'RUN-001', slug: 'C1_locomotion/S01_walk_slow/', grade: 'GRADE B', title: 'S01_walk_slow', tags: ['29,958 frames @ 100 Hz', 'Steps: 347 / 333 (96.0%)', 'CoM Closure: 1.55%', 'SMPL MPMPE: 8.93 mm', 'Slip: 0.0031 m/s', 'Note: CoP in-plate 99.35%'] },
        { code: 'RUN-002', slug: 'C1_locomotion/S01_walk_normal/', grade: 'GRADE A', title: 'S01_walk_normal', tags: ['29,882 frames @ 100 Hz', 'Steps: 418 / 397 (95.0%)', 'CoM Closure: 1.75%', 'SMPL MPMPE: 9.46 mm', 'Slip: 0.0046 m/s', 'Full S/A Train-Eligible'] },
        { code: 'RUN-003', slug: 'C1_locomotion/S01_walk_fast/', grade: 'GRADE B', title: 'S01_walk_fast', tags: ['30,910 frames @ 100 Hz', 'Steps: 507 / 486 (95.9%)', 'CoM Closure: 2.01%', 'SMPL MPMPE: 10.00 mm', 'Slip: 0.0258 m/s', 'Note: Mid-stance slip 0.0258'] },
        { code: 'RUN-004', slug: 'C1_locomotion/S01_walk_backward/', grade: 'GRADE A', title: 'S01_walk_backward', tags: ['30,488 frames @ 100 Hz', 'Steps: 458 / 451 (98.5%)', 'CoM Closure: 2.92%', 'SMPL MPMPE: 9.67 mm', 'Slip: 0.0120 m/s', 'Full S/A Train-Eligible'] },
        { code: 'RUN-005', slug: 'C1_locomotion/S01_walk_sideways/', grade: 'GRADE A', title: 'S01_walk_sideways', tags: ['30,008 frames @ 100 Hz', 'Steps: 475 / 475 (100.0%)', 'CoM Closure: 2.74%', 'SMPL MPMPE: 9.32 mm', 'Slip: 0.0040 m/s', 'Full S/A Train-Eligible'] },
        { code: 'RUN-006', slug: 'C1_locomotion/S01_turn_in_place/', grade: 'GRADE B', title: 'S01_turn_in_place', tags: ['30,068 frames @ 100 Hz', 'Steps: 240 / 114 (47.5%)', 'CoM Closure: 1.95%', 'SMPL MPMPE: 9.29 mm', 'Slip: 0.0012 m/s', 'Note: Marker gap 0.25 s'] }
      ]
    },
    pipeline: {
      kicker: 'LRDT PROVENANCE & PACKAGING WORKFLOW',
      title: 'SIX-STAGE VERIFIED DATA PIPELINE.',
      desc: 'End-to-end provenance from LRDT lrdt-processed-v1.1 and native 1000 Hz binary force decoding to marker-despike-v1 ghost cleanup, 4-format export, 11-gate QC reports, and SHA-256 manifest verification.',
      inLabel: 'STAGE INPUT',
      outLabel: 'VERIFIED OUTPUT',
      stages: [
        {
          num: '01', short: 'LRDT Capture',
          title: 'Stage 01 · Synchronized Acquisition & LRDT Processing',
          desc: 'Captures 50-marker optical mocap (100 Hz), 60-bone skeleton, 40-plate 6D force array (1000 Hz), and head-blurred reference RGB video via LRDT lrdt-processed-v1.1 (program ca8d6e2).',
          input: '50-marker optical streams, 40-plate raw/force-raw.bin & ref_cam RGB',
          output: 'LRDT lrdt-processed-v1.1 run records & projection_cop_temporal_v7 attribution',
          steps: [
            { tag: 'OPTICAL', title: '50 Markers + 60-Bone Skeleton (100 Hz)', desc: 'Full-body 50-marker trajectories and 60-bone skeleton with subject S01 (75 kg, 183 cm) across C1_locomotion.' },
            { tag: 'FORCE', title: '40-Plate × 1000 Hz Force Array', desc: 'Exclusive per-foot plate mapping computed via LRDT force_feet.plates using algorithm projection_cop_temporal_v7.' },
            { tag: 'PRIVACY', title: 'Head-Blurred Reference RGB Video', desc: 'Synchronized observation.images.ref_cam MP4 stream anonymized with head blurring; re-identification prohibited.' }
          ]
        },
        {
          num: '02', short: 'FLU & 1000Hz',
          title: 'Stage 02 · FLU Alignment & Native 1000 Hz Binary Decode',
          desc: 'Registers optical markers/skeleton and rotates LRDT RFU field forces/CoP/CoM into unified right-handed FLU (+X North, +Y West, +Z Up) without extra smoothing, then decodes full native 1000 Hz waveforms.',
          input: 'LRDT optical/RFU outputs & raw/force-raw.bin',
          output: 'FLU 100 Hz main streams + full native 1000 Hz net/per-foot & C3D forces',
          steps: [
            { tag: 'FLU', title: 'Right-Handed FLU Registration', desc: 'Skeleton quaternions convert from LRDT absolute quats to parent-relative local quats; Hips carries global FLU orientation.' },
            { tag: '1000 HZ', title: 'Full raw/force-raw.bin Decode', desc: 'Applies LRDT baselines, gains, and −28 mm moment-origin shift; all 250,977 valid records match 100 Hz means within 4.88e-5.' },
            { tag: 'HONESTY', title: 'Zero Synthetic Splitting or Interpolation', desc: 'Shared/unknown frames use exclusive attribution only; NULL total force or rare hardware packet losses remain flagged, never fabricated.' }
          ]
        },
        {
          num: '03', short: 'Despike v1',
          title: 'Stage 03 · Marker Ghost-Jump Cleanup (marker-despike-v1)',
          desc: 'Runs after LRDT alignment and before final packaging, SMPL fitting, C3D export, and QC to remove transient optical spikes and label swaps without fabricating trajectories.',
          input: 'FLU-aligned 50-marker 100 Hz streams',
          output: 'Restored swaps, masked ghost samples & meta/marker_despike.json',
          steps: [
            { tag: 'THRESH', title: 'Adaptive Per-Marker Speed Gate', desc: 'Evaluates consecutive speeds against max(3.0 m/s, 2.0 × per-marker p99.5 consecutive-valid speed).' },
            { tag: 'SWAP', title: 'Reciprocal Label-Swap Restoration', desc: 'Simultaneous reciprocal jumps between two markers are restored accurately across the swap interval.' },
            { tag: 'MASK', title: 'Strict Zero-Interpolation Masking', desc: 'Transient ghost peaks are rejected as markers_valid=false (0 sentinel), logged in meta/marker_despike.json & QC_REPORT.md §5.' }
          ]
        },
        {
          num: '04', short: '4-Format Export',
          title: 'Stage 04 · LeRobot-Style Parquet, SMPL, AMASS & C3D Packaging',
          desc: 'Exports unified multimodal directories per S01_C1_<action> episode while preserving nullable Arrow contact semantics and exact 2:1 50 Hz SMPL alignment.',
          input: 'Cleaned FLU kinematics, decoded 1000 Hz forces & head-blurred video',
          output: 'data_raw_50pt/, data_c3d/, data_smpl/ (Parquet + .npz) & videos/',
          steps: [
            { tag: 'PARQUET', title: 'LeRobot v3.0-Style Chunked Parquet', desc: '100 Hz mocap + nullable 1000 Hz ft_total_grf_1000hz and ft_left/right_1000hz (no 100 Hz total-force aggregate exported).' },
            { tag: 'SMPL 2:1', title: '50 Hz SMPL Parquet + AMASS .npz', desc: 'Trial-1 calibrated betas (10,) and 50-marker skin offsets frozen across all 6 actions; SMPL frame i copies main frame 2*i.' },
            { tag: 'C3D', title: '40-Plate × 1000 Hz Type-2 C3D', desc: '100 Hz points (mm) + 40 Type-2 platforms @ 1000 Hz with surface z=0 parallel-axis fix; ezc3d round-trip max GRF diff 0.0 N.' }
          ]
        },
        {
          num: '05', short: '11-Gate QC',
          title: 'Stage 05 · Eleven-Gate Quantitative Quality Audit',
          desc: 'Evaluates every episode, subtask, and 5-second sliding window across 11 physical and structural gates, outputting bilingual QC_REPORT files and machine-readable metadata.',
          input: 'Packaged multimodal trial data & L1–L5 annotations',
          output: 'QC_REPORT.md, QC_REPORT-zh.md, meta/qc_report.json & episodes.parquet',
          steps: [
            { tag: '11 GATES', title: 'Structural, Sync & Physical Audits', desc: 'Checks engineering redlines, hardware sync, force health, optical gaps/spikes, quat norm, closure, CoP, slip, penetration, SMPL & joint limits.' },
            { tag: 'WINDOWS', title: 'Episode, Subtask & 5s Clean Ratios', desc: 'Records l4_train_eligible_full and l4_clean_window5s_ratio_pct (mean 95.05% across all 6 C1 runs).' },
            { tag: 'RESULTS', title: 'C1 Measured Outcomes (3/6 Grade A)', desc: 'C1 yields S=0, A=3 (walk_normal, backward, sideways), B=3 (walk_slow, fast, turn_in_place), C=0, Reject=0.' }
          ]
        },
        {
          num: '06', short: 'Manifest & IP',
          title: 'Stage 06 · Provenance, Semantic Audit & Layered Release',
          desc: 'Binds cryptographic integrity and LRDT semantic verification across the entire archive alongside clear CC BY-NC 4.0 and SMPL/Meshcapade license isolation.',
          input: 'All packaged C1 episodes, metadata & QC reports',
          output: 'RELEASE_MANIFEST.json, lrdt_provenance.json & lrdt_semantic_audit.json',
          steps: [
            { tag: 'SHA-256', title: 'Per-File RELEASE_MANIFEST.json', desc: 'Lists the SHA-256 hash of every packaged file in the release (excluding the manifest itself; sidecar kept next to zip).' },
            { tag: 'AUDIT', title: 'LRDT Provenance & Semantic Audit', desc: 'meta/lrdt_provenance.json & lrdt_semantic_audit.json store logical run hashes and six-run world-force checks (no local paths).' },
            { tag: 'LICENSE', title: 'Layered CC BY-NC 4.0 Compliance', desc: 'Isolates CC BY-NC 4.0 raw/C3D/video, non-commercial SMPL boundary (0 .pkl), and separate Apache-2.0 tooling repo.' }
          ]
        }
      ]
    },
    annotations: {
      kicker: 'DATASET CONTRACT & FIELD SEMANTICS (L1–L5)',
      title: 'EXACT FLU, FORCE & NULLABLE CONTRACTS.',
      desc: 'Every modality preserves LRDT force_feet exclusive attribution, nullable unknown-contact guards, un-interpolated marker masks, and explicit L1–L5 metadata provenance.',
      granularityLbl: 'SCOPE & RATE',
      methodLbl: 'SOURCE & RULE',
      pathLbl: 'STORAGE PATH',
      layers: [
        {
          id: 'L1', name: 'Contact, CoP & Force Semantics', short: 'FRAME-LEVEL · LRDT FORCE_FEET',
          title: 'L1 · Nullable Contact, Exclusive Plates & Support CoP',
          desc: 'LRDT force_feet drives stance, step_id, shared/unknown flags, and exclusive plate forces. Scalar fields store null (never false/0) where in_stance is NULL; contact_* is a compatibility alias, and l1.support_cop_global_xy is LRDT support CoP (not classic ZMP).',
          fields: ['l1.in_stance_left/right', 'l1.in_stance_*_valid', 'l1.unknown_*', 'l1.shared_plate_flag', 'l1.contact_mode (+_valid)', 'l1.gait_state_* (-1 in NPZ)', 'l1.step_force_valid_*', 'l1.support_cop_global_xy', 'l1.cop_*_local_xy', 'l1.friction_util_* (rcof)', 'l1.slip_flag_* (0.10 m/s)', 'l1.impact_flag_*'],
          granularity: '100 Hz Main Table & 50 Hz 2:1 Sampled SMPL States',
          method: 'LRDT force_feet (exclusive plates, no synthetic load splitting)',
          path: 'data_raw_50pt/*.parquet · data_smpl/*.parquet & .npz'
        },
        {
          id: 'L2', name: 'Action Semantics & Derived Cmds', short: 'EPISODE / SUBTASK · OBSERVED',
          title: 'L2 · Tasks, Subtasks, Derived Root Velocity & Ref Video',
          desc: 'Tracks episode actions and subtask spans alongside observed trajectory derivatives. Note: l2.cmd_root_vel is back-computed from observed trajectories (not an external controller command), and h_com denotes pelvis/root height rather than whole-body CoM.',
          fields: ['episode_index / frame_index', 'meta/tasks.parquet', 'meta/subtasks.parquet', 'l2.cmd_root_vel (back-computed)', 'h_com (pelvis/root height)', 'videos/observation.images.ref_cam'],
          granularity: '100 Hz Frames, Episode & Subtask Intervals + Head-Blurred MP4',
          method: 'Observed trajectory inversion + synchronized reference camera',
          path: 'meta/tasks.parquet · meta/subtasks.parquet · videos/'
        },
        {
          id: 'L3', name: '1000 Hz Force, C3D & Despike', short: '1000 HZ RAW DECODE · CLEANUP',
          title: 'L3 · Native 1000 Hz Streams, Type-2 C3D & Despike Logs',
          desc: 'observation.ft_total_grf_1000hz is nullable net force (no 100 Hz aggregate exported). Per-foot 1000 Hz wrenches shift −28 mm to plate surface / midfoot_m; C3D exports 40 × 1000 Hz Type-2 platforms (0.0 N ezc3d round-trip diff).',
          fields: ['observation.ft_total_grf_1000hz (+_valid)', 'observation.ft_left/right_1000hz', 'observation.markers_pos (+_valid)', 'observation.bones_valid', 'data_c3d/*.c3d (40 Type-2 @ 1kHz)', 'meta/marker_despike.json'],
          granularity: '1000 Hz (Force/C3D Analog) & 100 Hz (Markers/Skeleton)',
          method: 'raw/force-raw.bin native decode + marker-despike-v1',
          path: 'data_raw_50pt/ · data_c3d/ · meta/marker_despike.json'
        },
        {
          id: 'L4', name: '11-Gate QC & Train Eligibility', short: 'EPISODE / 5S WINDOW · QC REPORT',
          title: 'L4 · Quantitative Grading & Clean-Window Filtering',
          desc: 'B/C/Reject are quality grades, not license status. Filter train splits via meta/episodes.parquet (l4_train_eligible_full, l4_clean_window5s_ratio_pct) and inspect QC_REPORT.md / meta/qc_report.json for all 11 gate details.',
          fields: ['l4_train_eligible_full (3/6)', 'l4_clean_window5s_ratio_pct (95.05%)', 'QC Grade (S / A / B / C / Reject)', 'Steady closure (root / CoM)', 'SMPL MPMPE (mm)', 'Non-pivot mid-stance slip (m/s)', 'QC_REPORT.md / QC_REPORT-zh.md'],
          granularity: 'Episode, Subtask & 5-Second Sliding Windows',
          method: '11-Gate Automated QC + Despike Pre-Clean Context (§5)',
          path: 'meta/episodes.parquet · meta/qc_report.json · QC_REPORT*.md'
        },
        {
          id: 'L5', name: 'Subject S01, FLU & Provenance', short: 'GLOBAL / RUN · SHA-256 AUDIT',
          title: 'L5 · Subject Calibration, Coordinate Frame & Provenance',
          desc: 'Documents subject S01 (75 kg / 183 cm), frozen trial-1 SMPL betas (10,), FLU coordinate transforms, 40-plate geometry, LRDT ca8d6e2 run hashes, and per-file SHA-256 checksums with zero local host paths.',
          fields: ['subject S01 (75 kg / 183 cm)', 'FLU frame (+X N, +Y W, +Z Up)', 'betas (10,) frozen on trial 1', 'source_main_frame_index (2*i)', 'meta/info.json & stats.json', 'meta/lrdt_provenance.json', 'meta/lrdt_semantic_audit.json', 'RELEASE_MANIFEST.json (SHA-256)'],
          granularity: 'Dataset-Wide & Per-Action Registry',
          method: 'LRDT ca8d6e2 provenance & clean-room SHA-256 hashing',
          path: 'meta/info.json · meta/lrdt_*.json · RELEASE_MANIFEST.json'
        }
      ]
    },
    qc: {
      kicker: 'DATASET SUMMARY & 11-GATE QC STATUS',
      titleA: 'VERIFIED',
      titleBox: 'C1 EPISODE QC',
      desc: 'Measured results across all six S01 locomotion actions (RUN-001 to RUN-006), audited across eleven quantitative quality gates with episode, subtask, and 5-second clean-window grading.',
      summary: [
        { k: 'TOTAL C1 VOLUME (S01)', v: '6 Episodes · 181,314 F @ 100 Hz', accent: true },
        { k: 'DURATION & SUBJECT', v: '30.21 Min · 75 kg / 183 cm', accent: false },
        { k: 'QC GRADE DISTRIBUTION', v: 'S=0 · A=3 · B=3 · C=0 · Reject=0', accent: true },
        { k: 'TRAIN ELIGIBLE & CLEAN 5S', v: '3/6 Full S/A · 95.05% Mean 5s Clean', accent: false }
      ],
      headers: ['Action', 'Source RUN', 'Frames @100 Hz', 'Complete / Force-Valid Steps', 'QC Grade', 'Steady Closure (Root / CoM)', 'SMPL MPMPE', 'Mid-Stance Slip'],
      rows: [
        ['walk_slow', 'RUN-001', '29,958', '347 / 333 (96.0%)', 'B', '1.90% / 1.55%', '8.93 mm', '0.0031 m/s'],
        ['walk_normal', 'RUN-002', '29,882', '418 / 397 (95.0%)', 'A', '2.26% / 1.75%', '9.46 mm', '0.0046 m/s'],
        ['walk_fast', 'RUN-003', '30,910', '507 / 486 (95.9%)', 'B', '2.60% / 2.01%', '10.00 mm', '0.0258 m/s'],
        ['walk_backward', 'RUN-004', '30,488', '458 / 451 (98.5%)', 'A', '3.27% / 2.92%', '9.67 mm', '0.0120 m/s'],
        ['walk_sideways', 'RUN-005', '30,008', '475 / 475 (100.0%)', 'A', '2.76% / 2.74%', '9.32 mm', '0.0040 m/s'],
        ['turn_in_place', 'RUN-006', '30,068', '240 / 114 (47.5%)', 'B', '2.07% / 1.95%', '9.29 mm', '0.0012 m/s']
      ],
      note1Title: 'WHY 3 EPISODES ARE GRADE B & TRAIN FILTERING',
      note1Body: 'walk_fast is Grade B due to non-pivot mid-stance slip (0.0258 m/s); walk_slow is B due to CoP in-plate ratio (99.35%); turn_in_place is B due to a critical marker gap (0.25 s). Grades B/C/Reject are quality tiers—not license status. Filter full S/A eligibility via meta/episodes.parquet (l4_train_eligible_full, l4_clean_window5s_ratio_pct).',
      note2Title: '11 QUALITY GATES & MARKER-DESPIKE-V1 CLEANUP',
      note2Body: 'QC_REPORT.md audits: (1) engineering redlines, (2) hardware sync, (3) force health, (4) optical gaps/spikes, (5) quaternion norm, (6) vertical dynamics closure, (7) CoP registration, (8) non-pivot foot slip (z <= z_min+2.5 cm, 0.10 m/s flag), (9) ground penetration, (10) SMPL accuracy, and (11) joint limits, plus pre-clean marker-despike-v1 context.'
    },
    compare: {
      kicker: 'CAPABILITY & MODALITY COMPARISON',
      title: 'KINEMATICS ALONE IS NOT ENOUGH.',
      desc: 'Standard AMASS/LeRobot-style biomechanics unified with full native 1000 Hz 40-plate 6D foot wrenches, 1000 Hz Type-2 C3D export, marker-despike-v1 audit, and 11-gate vertical dynamics closure.',
      hFeat: 'Capability / Verified Spec',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['Synchronized 6D Foot GRF/Torque', '✓ 40-Plate · 1000 Hz Native (≤ 4.88e-5)', '✗ Kinematics Only', '✗ Kinematics Only', '✗ Kinematics Only', '△ Arm Teleop Force'],
        ['Dynamics Closure & 11-Gate QC', '✓ 1.55%–2.92% CoM Closure · S/A/B/C/Rej', '✗ Visual/Semantic', '✗ Optical Only', '✗ Pose Estimation', '△ Policy Filter'],
        ['Mid-Stance Anti-Slip Audit', '✓ Measured 0.0012–0.0258 m/s', '△ Retarget Cleanup', '✗ Sliding Present', '✗ Pseudo-3D Drift', '— Wheeled Base'],
        ['Native Biomechanics C3D Export', '✓ 40×1000 Hz Type-2 (0.0 N ezc3d diff)', '✗ BVH / FBX', '✗ .npz Only', '✗ .pkl Only', '✗ HDF5 / Parquet'],
        ['Multi-Modal Delivery Stack', '✓ 50-Pt/60-Bone + SMPL/AMASS + C3D + RGB', '✓ SOMA + Unitree G1', '△ SMPL Only', '△ SMPL-X Only', '△ Robot Joints + RGB'],
        ['Licensing & Attribution Model', '✓ CC BY-NC 4.0 Core + Apache-2.0 Repo', '△ Academic/Startup', '✗ Non-Commercial', '✗ Academic Only', '△ Platform Terms'],
        ['Provenance & Marker Audit', '✓ LRDT ca8d6e2 + SHA-256 + despike-v1', '△ Metadata Logs', '△ MoSh++ Fits', '✗ Unaudited Web', '△ Platform Logs']
      ]
    },
    access: {
      kicker: 'QUICK LOAD EXAMPLES · REPOSITORY LAYOUT',
      title: 'VERIFIED PARQUET, SMPL, C3D & VIDEO LOADERS.',
      desc: 'Uses a LeRobot v3.0-style chunked Parquet layout extended for multimodal biomechanics. Load directly with verified pyarrow, numpy, ezc3d, and imageio examples under explicit CC BY-NC 4.0 and SMPL compliance boundaries.',
      repoHeader: 'REPOSITORY STRUCTURE · BSR-KINEFORCE/',
      copyBtn: 'COPY',
      copied: 'COPIED',
      tabs: {
        parquet: 'PARQUET 100+1000HZ',
        smpl: 'SMPL 50HZ',
        amass: 'AMASS .NPZ',
        c3d: '1000HZ C3D',
        video: 'REF VIDEO',
        bib: 'BIBTEX'
      },
      compatTitle: 'FORMAT & LEROBOT ADAPTER COMPATIBILITY',
      compatBody: 'Uses a LeRobot v3.0-style chunked Parquet layout extended for biomechanics (data_raw_50pt/, data_smpl/, data_c3d/, flat meta/episodes.parquet, nullable Arrow columns). Not intended for direct loading with official lerobot\'s LeRobotDataset without a thin adapter. Dependencies: pip install numpy pyarrow pandas ezc3d "imageio[ffmpeg]".',
      namingTitle: 'DERIVED FEATURE & INTEGRITY NOTES',
      namingBody: 'l2.cmd_root_vel is back-computed from observed trajectories (not an external command); h_com in that vector is pelvis/root height rather than whole-body CoM; l1.friction_util_* stores LRDT rcof (|F_xy|/F_z), not divided by mu; l1.support_cop_global_xy is LRDT support CoP, not classic ZMP. Every packaged file hash is in RELEASE_MANIFEST.json.',
      lic1Title: 'Raw 50-Pt, C3D, Video, Meta & Reports',
      lic1Desc: 'Covers data_raw_50pt/, data_c3d/, videos/, meta/, assets/, and QC_REPORT*.md under CC BY-NC 4.0 (no SA, no ND). Academic & non-commercial research friendly; commercial use requires separate written authorization via contact@bsr-robotics.com.',
      lic2Title: 'Converted SMPL Parquet & AMASS .npz',
      lic2Desc: 'Isolated under data_smpl/ for non-commercial research only, preserving SMPL / Meshcapade boundaries. Strictly zero .pkl model weights are bundled. Users must not attempt to re-identify any recorded subject.',
      lic3Title: 'Processing, Export & Verification Scripts',
      lic3Desc: 'Archived separately in the code repository under Apache-2.0. Per-run LRDT hashes and six-run force validation live in meta/lrdt_provenance.json and meta/lrdt_semantic_audit.json.'
    },
    cta: {
      kicker: 'COMMERCIAL LICENSING · C2–C6 EXPANSION · CUSTOM CAPTURE',
      titleA: 'COMMERCIAL AUTHORIZATION &',
      titleBox: 'CUSTOM CAPTURE',
      titleB: 'INQUIRIES.',
      desc: 'Contact BSR Intelligence Technology Company, Ltd. (contact@bsr-robotics.com) for commercial licensing authorization, privacy/takedown requests, or custom multi-modal 50-point optical + 40-plate 6D force acquisition.',
      btnPrimary: 'COMMERCIAL LICENSE & CUSTOM CAPTURE',
      btnPrimarySub: 'contact@bsr-robotics.com · BSR-KINEFORCE',
      btnSecondary: 'EXPORT DATASET SPEC (.MD)'
    },
    dock: {
      download: 'QUICK LOAD & DATASET CARD'
    },
    modal: {
      title: 'Commercial Licensing & Custom Capture Inquiry',
      nameLbl: 'Name / Role',
      namePh: 'e.g., Dr. Alex Chen — Lead WBC Engineer',
      orgLbl: 'Organization / Company',
      orgPh: 'e.g., Embodied AI Robotics Lab',
      emailLbl: 'Work Email',
      emailPh: 'name@company.com',
      scopeLbl: 'Primary Interest',
      opt1: 'Commercial License Authorization (Beyond CC BY-NC 4.0)',
      opt2: 'C2–C6 Upcoming Categories & Multi-Subject Access',
      opt3: 'Custom 50-Pt + 40-Plate 6D Acquisition / URDF Retargeting',
      opt4: 'Privacy, Takedown & Compliance Inquiry',
      notesLbl: 'Technical Requirements (Optional)',
      notesPh: 'Intended commercial deployment, C1–C6 categories, C3D/SMPL/Parquet format needs, or custom terrain setup...',
      submit: 'SUBMIT INQUIRY',
      cancel: 'CANCEL',
      successToast: 'STAGED LOCALLY — PLEASE ALSO EMAIL CONTACT@BSR-ROBOTICS.COM'
    },
    footer: {
      ackText: 'Acknowledgments: We gratefully acknowledge the hardware and technical support provided by FZMotion (optical motion capture system) and NBIT FP (6-axis force plate array) in enabling synchronized multi-modal data acquisition.',
      homepageLink: 'Project Homepage ↗',
      companyEn: 'BSR Intelligence Technology Company, Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: 'Synchronized 50-marker optical mocap, 60-bone skeleton, fitted SMPL, 40-plate 1000 Hz 6D foot force/C3D, and reference RGB video for humanoid WBC & RL tracking.',
      col1: '/ DATASET',
      col2: '/ CONTRACT & QC',
      col3: '/ CONTACT & HARDWARE',
      lViewer: 'Live 3D Workbench',
      lOverview: '4-Format Architecture',
      lTaxonomy: 'C1–C6 Taxonomy & S01',
      lPipeline: 'Provenance Workflow',
      lSchema: 'L1–L5 Field Semantics',
      lQc: 'C1 QC & 11 Gates',
      lCompare: 'Capability Comparison',
      lLicense: 'CC BY-NC 4.0 / SMPL',
      lHf: 'Official Demo Homepage',
      lInquiry: 'Commercial & Custom Inquiry',
      lLocation: 'Nanjing, Jiangsu, China',
      copyright: '© 2026 BSR Intelligence Technology Company, Ltd. (南京佰赛睿智能科技有限公司). License: CC BY-NC 4.0.'
    }
  },

  zh: {
    pageTitle: 'BSR-KINEFORCE — 人形机器人光学动捕、六维足底力与同步视频多模态数据集 | 南京佰赛睿智能科技',
    nav: {
      viewer: '01 实时视口',
      overview: '02 交付架构',
      taxonomy: '03 动作与样本',
      pipeline: '04 流程与契约',
      qc: '05 质检与对比',
      access: '06 加载与协议',
      ctaHf: '快速加载'
    },
    hero: {
      pill: 'LEROBOT V3.0 风格 · AMASS & C3D 多模态数据集 · CC BY-NC 4.0',
      titleLine1: '人形机器人光学动捕、',
      titleBox: '六维足底力与同步视频',
      subtitle: '源自被试 S01（75 kg / 183 cm）的 6 段全向移动同步序列，总计 181,314 帧 @ 100 Hz（30.21 分钟）：完整包含 50 点光学动捕、60 骨骼骨架、2:1 拟合 50 Hz SMPL、原生 1000 Hz 40 块六维力台与 Type-2 C3D，以及头部打码参考 RGB 视频。',
      btnDownload: '快速加载与仓库规范',
      btnDownloadSub: 'Parquet · AMASS .npz · 1000 Hz C3D · MP4 (CC BY-NC 4.0)',
      btnViewer: '检视实时 3D 工作台',
      btnCustom: '商业授权与定制采数',
      trust1: 'LRDT LRDT-PROCESSED-V1.1 · FLU 坐标系',
      trust2: '零打包 SMPL .PKL 权重',
      trust3: 'CC BY-NC 4.0 数据 · APACHE-2.0 脚本',
      figCaption: '38,000 3D 激光点云 · 光学动捕与六维力场',
      m1Idx: '/ 01 · C1 首发数据规模',
      m1Val: '6 段序列 · 181,314 帧',
      m1Lbl: '100 Hz 同步 30.21 分钟 · 被试 S01（75 kg / 183 cm）',
      m2Idx: '/ 02 · 原生 1000 HZ 六维力',
      m2Val: '40 块力台 · 250,977 条校验',
      m2Lbl: 'raw/force-raw.bin 原生解码 · 零不一致（≤ 4.88e-5）',
      m3Idx: '/ 03 · 实测 C1 质检表现',
      m3Val: '3/6 A 级 · 95.05% 洁净窗',
      m3Lbl: '5 秒洁净窗口均值 · SMPL MPMPE 8.93–10.00 mm',
      m4Idx: '/ 04 · 分层合规协议',
      m4Val: 'CC BY-NC 4.0',
      m4Lbl: '非商研究核心 · SMPL 独立边界 · Apache-2.0 独立代码仓'
    },
    viewer: {
      kicker: '多模态实时演示视口 · 同步三维回放',
      titleA: '实时检视',
      titleBox: '40 块力台六维物理',
      titleB: '与三维骨架。',
      desc: '同步展示脱敏步行示例序列——串联光学骨架追踪、40 块十字测力台踩踏激活及六维地反力/力矩实时波形。鼠标轻移至左侧 3D 视口即可柔和晃动视角。',
      sampleLabel: '脱敏展示示例 // 行走三维骨架 · 40 块力台六维地反力/力矩同步',
      btnFullscreen: '全屏展开',
      btnExitFullscreen: '退出全屏',
      wb1k: '测力台与 C3D 规模',
      wb1v: '40 块 Type-2 十字阵列 · 原生 1000 Hz 解码',
      wb2k: '多模态采样率',
      wb2v: '100 Hz 50 点/60 骨 · 50 Hz SMPL · 1000 Hz 力台 · RGB',
      wb3k: '坐标系与权威数据源',
      wb3v: 'FLU 坐标系 · LRDT lrdt-processed-v1.1 (ca8d6e2)',
      wb4k: '交付格式与协议',
      wb4v: 'LeRobot v3.0 风格 Parquet · AMASS · C3D · CC BY-NC 4.0'
    },
    trinity: {
      kicker: '多格式交付体系 · LRDT 权威溯源',
      titleA: '统一 FLU 坐标系，',
      titleBox: '四大同步交付模态',
      desc: '全程以 LRDT lrdt-processed-v1.1（程序 ca8d6e2，分脚算法 projection_cop_temporal_v7）为权威源，统一旋转至右手 FLU 坐标系（+X 北/前，+Y 西/左，+Z 上），严禁合成插值或人工分摊。',
      c1Title: '50 点动捕 + 60 骨 + 1000 Hz 力 + RGB',
      c1Desc: '100 Hz FLU 50 点标记（经 marker-despike-v1 清理毛刺但不插值）、父节点局部四元数 60 骨、可空 1000 Hz 总力与单脚六维力，及头部打码 MP4。',
      c2Title: '原生 40 块 × 1000 Hz Type-2 C3D',
      c2Desc: '包含 100 Hz 标记点与直接从 raw/force-raw.bin 解码校准的 1000 Hz 模拟波形，施加 −28 mm 平行轴移轴至板面 z=0（ezc3d 往返 GRF 最大误差 0.0 N）。',
      c3Title: '严格 2:1 对齐 50 Hz SMPL 与 AMASS .npz',
      c3Desc: '首段试次标定的同被试体型参数 betas (10,) 与 50 点皮肤偏置冻结复用于全 6 动作；poses (T,72)、trans (T,3) 及采样 L1 状态对齐 frame_index = 2*i，零打包 .pkl。',
      syncKicker: '测力台与 C3D 解码范围 · RAW/FORCE-RAW.BIN',
      syncTitle: '全量原生 1000 Hz 解码与独占板归因',
      syncDesc: '单脚 1000 Hz 信号（ft_left/right_1000hz 依 force_feet.plates 独占归因移轴至 midfoot_m）与 40 块 C3D 均从 raw/force-raw.bin 解码——与全部 250,977 条 100 Hz 有效记录在 4.88e-5 内完全一致；罕见硬件丢包（RUN-002: 34、RUN-004: 2、RUN-006: 391 / ~1220 万样本；其余为 0）在 C3D 中以零填充占位。',
      r1: '光学动捕与骨骼',
      r2: '40 块原生 1000 Hz 六维力',
      syncFoot: '不导出 100 HZ 总力聚合列 · 最大差值 ≤ 4.88E-5',
      dvKicker: 'LRDT 语义保真 · FLU 与可空未知接触规则',
      c4Title: '无额外低通滤波 · 不合成拆解共踩力',
      c4Desc: '光学点位配准至 FLU、LRDT RFU 力学量旋转至 FLU，不额外施加平滑滤波。共踩/未知板遵循 LRDT 独占归因绝不合成切分；in_stance 为 NULL 时标量保持 null（非 false/0）并配 _valid 掩码；l1.support_cop_global_xy 为 LRDT 支撑 CoP，非传统 ZMP。',
      dvLeft: '坐标系：FLU（+X 北，+Y 西，+Z 上）',
      dvRight: '分脚算法：PROJECTION_COP_TEMPORAL_V7'
    },
    taxonomy: {
      kicker: '动作大类体系（C1–C6）与实采序列',
      title: 'C1 已开源发布 · 统一架构持续扩展。',
      desc: '围绕六大人类全身运控核心类别设计统一目录、FLU 坐标系与多模态格式。当前 C1_locomotion 已上线被试 S01 的 6 段完整实测数据，C2–C6 将按相同规范持续扩充。',
      v1Btn: 'C1–C6 动作体系（C1 已上线）',
      v2Btn: 'C1 实测 6 段序列详情（S01）',
      v1Subjects: 'C1_LOCOMOTION 已开放 6 个动作 · C2–C6 持续规划中 · 被试 S01（75 KG / 183 CM）',
      v2Subjects: '被试 S01 · 181,314 帧 @ 100 HZ · 30.21 分钟 · S=0, A=3, B=3, C=0, REJECT=0',
      previewBtn: '在视口中查看 →',
      availLabel: '已开放（6 个动作）',
      upcomingLabel: '规划中',
      epMetaLabel: '100 HZ + 1000 HZ + SMPL + C3D + RGB',
      items: [
        { code: 'C1', slug: 'C1_locomotion/', status: 'avail', title: '全向基础移动', tags: ['慢走 / 常速走 / 快走', '倒走与侧移走', '原地转身', '8字绕行与启停（规划）'] },
        { code: 'C2', slug: 'C2_transition/', status: 'upcoming', title: '姿态过渡与平衡', tags: ['站立 ↔ 深蹲', '坐站起身', '单脚平衡', '弯腰拾物', '重心转移'] },
        { code: 'C3', slug: 'C3_agility/', status: 'upcoming', title: '动态与敏捷步态', tags: ['慢跑 / 奔跑', '急停急转', '双脚跳 / 单脚跳', '跨步越障'] },
        { code: 'C4', slug: 'C4_terrain/', status: 'upcoming', title: '复杂地形通行', tags: ['上下斜坡', '上下楼梯', '离散不平地形', '硬地-软垫过渡'] },
        { code: 'C5', slug: 'C5_perturbation/', status: 'upcoming', title: '外力抗扰恢复', tags: ['多方向推力扰动', '站立抗扰恢复', '行走跨步平衡恢复'] },
        { code: 'C6', slug: 'C6_loco_manipulation/', status: 'upcoming', title: '移动操作与负重', tags: ['双手搬箱行走', '单手提物', '推拉重物', '伴随上肢操作行走'] }
      ],
      episodes: [
        { code: 'RUN-001', slug: 'C1_locomotion/S01_walk_slow/', grade: 'B 级', title: 'S01_walk_slow（慢走）', tags: ['29,958 帧 @ 100 Hz', '步数: 347 / 333 (96.0%)', 'CoM 闭合: 1.55%', 'SMPL MPMPE: 8.93 mm', '滑步: 0.0031 m/s', '降 B 原因: CoP 入板率 99.35%'] },
        { code: 'RUN-002', slug: 'C1_locomotion/S01_walk_normal/', grade: 'A 级', title: 'S01_walk_normal（常速走）', tags: ['29,882 帧 @ 100 Hz', '步数: 418 / 397 (95.0%)', 'CoM 闭合: 1.75%', 'SMPL MPMPE: 9.46 mm', '滑步: 0.0046 m/s', '整段 S/A 可直接训练'] },
        { code: 'RUN-003', slug: 'C1_locomotion/S01_walk_fast/', grade: 'B 级', title: 'S01_walk_fast（快走）', tags: ['30,910 帧 @ 100 Hz', '步数: 507 / 486 (95.9%)', 'CoM 闭合: 2.01%', 'SMPL MPMPE: 10.00 mm', '滑步: 0.0258 m/s', '降 B 原因: 支撑中期滑步 0.0258'] },
        { code: 'RUN-004', slug: 'C1_locomotion/S01_walk_backward/', grade: 'A 级', title: 'S01_walk_backward（倒走）', tags: ['30,488 帧 @ 100 Hz', '步数: 458 / 451 (98.5%)', 'CoM 闭合: 2.92%', 'SMPL MPMPE: 9.67 mm', '滑步: 0.0120 m/s', '整段 S/A 可直接训练'] },
        { code: 'RUN-005', slug: 'C1_locomotion/S01_walk_sideways/', grade: 'A 级', title: 'S01_walk_sideways（侧移）', tags: ['30,008 帧 @ 100 Hz', '步数: 475 / 475 (100.0%)', 'CoM 闭合: 2.74%', 'SMPL MPMPE: 9.32 mm', '滑步: 0.0040 m/s', '整段 S/A 可直接训练'] },
        { code: 'RUN-006', slug: 'C1_locomotion/S01_turn_in_place/', grade: 'B 级', title: 'S01_turn_in_place（原地转）', tags: ['30,068 帧 @ 100 Hz', '步数: 240 / 114 (47.5%)', 'CoM 闭合: 1.95%', 'SMPL MPMPE: 9.29 mm', '滑步: 0.0012 m/s', '降 B 原因: 关键点缺失 0.25 s'] }
      ]
    },
    pipeline: {
      kicker: 'LRDT 溯源与多模态打包全流程',
      title: '六阶段可追溯工业生产闭环。',
      desc: '从 LRDT lrdt-processed-v1.1 采集与原生 1000 Hz 二进制力解码，到 marker-despike-v1 清理、四格式导出、十一维质检报告及全文件 SHA-256 清单校验。',
      inLabel: '阶段输入',
      outLabel: '标准产出',
      stages: [
        {
          num: '01', short: 'LRDT 采集',
          title: '阶段 01 · 同步多模态采集与 LRDT 平台处理',
          desc: '经由 LRDT lrdt-processed-v1.1（程序 ca8d6e2）同步获取 50 点光学动捕（100 Hz）、60 骨骼骨架、40 块十字六维测力台（1000 Hz）及头部打码参考 RGB 视频。',
          input: '50 点光学流、40 块力台 raw/force-raw.bin 与 ref_cam RGB',
          output: 'LRDT lrdt-processed-v1.1 序列记录与 projection_cop_temporal_v7 分脚归因',
          steps: [
            { tag: '光学', title: '50 点标记 + 60 骨骼骨架（100 Hz）', desc: '覆盖被试 S01（75 kg / 183 cm）C1_locomotion 六大移动动作完整轨迹。' },
            { tag: '测力台', title: '40 块六维测力台（1000 Hz）', desc: '通过 LRDT force_feet.plates 与 projection_cop_temporal_v7 实现足-板独占归因。' },
            { tag: '隐私', title: '头部打码参考 RGB 视频', desc: '同步导出 observation.images.ref_cam MP4，严格禁止对被试进行任何身份重识别尝试。' }
          ]
        },
        {
          num: '02', short: 'FLU 与 1kHz',
          title: '阶段 02 · FLU 坐标系配准与原生 1000 Hz 解码',
          desc: '将光学标记/骨骼及 LRDT RFU 力学场统一转换至右手 FLU 坐标系（+X 北，+Y 西，+Z 上），不施加额外低通滤波，并从二进制流解码原生 1000 Hz 波形。',
          input: 'LRDT 光学/RFU 输出与 raw/force-raw.bin',
          output: 'FLU 100 Hz 主表与原生 1000 Hz 总力/单脚力及 C3D 模拟波形',
          steps: [
            { tag: 'FLU', title: '右手 FLU 配准与局部四元数转换', desc: '绝对四元数转为父节点相对局部四元数，Hips 承载全局 FLU 根朝向。' },
            { tag: '1000 HZ', title: 'raw/force-raw.bin 全量解码', desc: '应用 LRDT 基线、增益与 −28 mm 力矩原点移轴；全部 250,977 条单脚有效记录与 100 Hz 均值误差 ≤ 4.88e-5。' },
            { tag: '真实性', title: '严禁人工插值或共踩拆解', desc: '共踩/未知帧仅用独占板归因；缺失总力或罕见硬件丢包保留标空占位，绝不合成填充。' }
          ]
        },
        {
          num: '03', short: '去毛刺 v1',
          title: '阶段 03 · 光学标记飞点清理（marker-despike-v1）',
          desc: '在 LRDT 对齐之后、最终打包 / SMPL 拟合 / C3D 导出与 QC 之前执行，剔除瞬态飞点并恢复并发标签互换。',
          input: 'FLU 配准后的 50 点 100 Hz 标记轨迹',
          output: '互换标签恢复结果、置空掩码与 meta/marker_despike.json',
          steps: [
            { tag: '阈值', title: '自适应标记速度门限', desc: '按 max(3.0 m/s, 2.0 × 单点 p99.5 连续有效速度) 逐样本扫描。' },
            { tag: '互换', title: '并发互换区间精确重标记', desc: '两标记同时发生对称跳变视为标签互换并在互换区间内精确恢复。' },
            { tag: '掩码', title: '零插值剔除飞点并完整留痕', desc: '其余飞点设为 markers_valid=false（0 占位）不插值，详见 QC_REPORT.md §5 与 marker_despike.json。' }
          ]
        },
        {
          num: '04', short: '四格式打包',
          title: '阶段 04 · LeRobot 风格 Parquet、SMPL、AMASS 与 C3D 导出',
          desc: '按统一目录结构输出四大模态格式，保留可空 Arrow 接触语义与严格的 50 Hz 2:1 SMPL 对齐关系。',
          input: '清理后的 FLU 运动学、1000 Hz 力学与打码参考视频',
          output: 'data_raw_50pt/、data_c3d/、data_smpl/ (Parquet + .npz) 与 videos/',
          steps: [
            { tag: 'PARQUET', title: 'LeRobot v3.0 风格分片 Parquet', desc: '100 Hz 动捕 + 可空 1000 Hz 总力与单脚力（不导出 100 Hz 总力聚合列）。' },
            { tag: 'SMPL 2:1', title: '50 Hz SMPL Parquet + AMASS .npz', desc: '首段试次冻结标定 betas (10,) 与皮肤偏置；第 i 帧准确对应主表 2*i（source_main_frame_index）。' },
            { tag: 'C3D', title: '40 块 × 1000 Hz Type-2 C3D', desc: '100 Hz 标记点 + 40 块 Type-2 力台 @ 1000 Hz 移轴至板面 z=0（ezc3d 往返 GRF 最大误差 0.0 N）。' }
          ]
        },
        {
          num: '05', short: '11 维质检',
          title: '阶段 05 · 十一道量化质量门禁与分级报告',
          desc: '围绕工程红线、硬件同步、力学健康度等 11 项指标开展 Episode、Subtask 与 5 秒窗口分级，并输出中英双语质检报告。',
          input: '各动作多模态数据包与 L1–L5 标注字段',
          output: 'QC_REPORT.md、QC_REPORT-zh.md、meta/qc_report.json 与 episodes.parquet',
          steps: [
            { tag: '11 门禁', title: '全物理与结构十一重审校', desc: '覆盖工程红线、同步、力健康、飞点/遮挡、四元数模长、垂向闭合、CoP、滑步、穿地、SMPL 与关节限位。' },
            { tag: '洁净窗', title: '整段与 5 秒洁净窗口比例', desc: '输出 l4_train_eligible_full 与 l4_clean_window5s_ratio_pct（C1 六段均值 95.05%）。' },
            { tag: '实测态', title: 'C1 六段实测分级（3/6 A 级）', desc: '最终分布 S=0、A=3（常速/倒走/侧移）、B=3（慢走/快走/原地转）、C=0、Reject=0。' }
          ]
        },
        {
          num: '06', short: '清单与合规',
          title: '阶段 06 · 溯源审计、SHA-256 清单与分层授权',
          desc: '提供全仓库逐文件 SHA-256 校验、LRDT 语义审计证据，以及清晰隔离的 CC BY-NC 4.0 与 SMPL 合规边界。',
          input: '全部打包的 C1 动作包、元数据与报告',
          output: 'RELEASE_MANIFEST.json、lrdt_provenance.json 与 lrdt_semantic_audit.json',
          steps: [
            { tag: 'SHA-256', title: 'RELEASE_MANIFEST.json 清单', desc: '记录除清单自身外全部打包文件的 SHA-256 摘要，压缩包旁另附侧车清单。' },
            { tag: '审计', title: 'LRDT 溯源与语义审计 JSON', desc: 'meta/lrdt_provenance.json 与 lrdt_semantic_audit.json 仅留存逻辑相对 ID，无本地主机路径。' },
            { tag: '授权', title: 'CC BY-NC 4.0 三层合规边界', desc: '区分 CC BY-NC 4.0 核心数据、SMPL/Meshcapade 非商边界（0 .pkl）及独立 Apache-2.0 脚本仓。' }
          ]
        }
      ]
    },
    annotations: {
      kicker: '数据契约与字段语义规范（L1–L5）',
      title: '精确的 FLU、力学归因与可空约束。',
      desc: '所有模态严格保留 LRDT force_feet 独占板归因、可空未知接触保护、非插值标记掩码及完整的 L1–L5 元数据溯源。',
      granularityLbl: '范围与采样率',
      methodLbl: '数据来源与规则',
      pathLbl: '落盘路径',
      layers: [
        {
          id: 'L1', name: '接触状态、CoP 与力学语义', short: '帧级 · LRDT FORCE_FEET 权威源',
          title: 'L1 · 可空接触状态、独占板与支撑 CoP',
          desc: 'LRDT force_feet 决定支撑、步序、共踩/未知标志及单脚力学；in_stance 为 NULL 时标量保持 null（非 false/0），contact_* 仅作兼容别名；support_cop_global_xy 为 LRDT 支撑 CoP 而非经典 ZMP。',
          fields: ['l1.in_stance_left/right', 'l1.in_stance_*_valid', 'l1.unknown_*', 'l1.shared_plate_flag', 'l1.contact_mode (+_valid)', 'l1.gait_state_* (NPZ 为 -1)', 'l1.step_force_valid_*', 'l1.support_cop_global_xy', 'l1.cop_*_local_xy', 'l1.friction_util_* (rcof)', 'l1.slip_flag_* (0.10 m/s)', 'l1.impact_flag_*'],
          granularity: '100 Hz 主表与 50 Hz 2:1 采样 SMPL 状态表',
          method: 'LRDT force_feet（独占板归因，绝不合成拆解共踩力）',
          path: 'data_raw_50pt/*.parquet · data_smpl/*.parquet & .npz'
        },
        {
          id: 'L2', name: '动作语义、反演速度与参考视频', short: 'EPISODE / 子动作 · 实测反演',
          title: 'L2 · 任务清单、子动作与实测反演速度',
          desc: '索引动作标签与子动作区间；须注意 l2.cmd_root_vel 由实测轨迹反演得到（非外部控制器命令），向量中的 h_com 指代骨盆/根部高度而非全身质心，配套头部打码参考 MP4。',
          fields: ['episode_index / frame_index', 'meta/tasks.parquet', 'meta/subtasks.parquet', 'l2.cmd_root_vel（轨迹反演）', 'h_com（骨盆/根部高度）', 'videos/observation.images.ref_cam'],
          granularity: '100 Hz 帧级、Episode/Subtask 区间与参考 MP4',
          method: '实测轨迹反演 + 同步参考 RGB 相机',
          path: 'meta/tasks.parquet · meta/subtasks.parquet · videos/'
        },
        {
          id: 'L3', name: '1000 Hz 力流、C3D 与去毛刺', short: '1000 HZ 原生解码 · 飞点清理',
          title: 'L3 · 原生 1000 Hz 力学、Type-2 C3D 与去毛刺日志',
          desc: 'observation.ft_total_grf_1000hz 为可空总地反力（不导出 100 Hz 聚合）；单脚 1000 Hz 移轴 −28 mm 至板面及 midfoot_m；C3D 包含 40 块 Type-2 1000 Hz 模拟波形（ezc3d 往返误差 0.0 N）。',
          fields: ['observation.ft_total_grf_1000hz (+_valid)', 'observation.ft_left/right_1000hz', 'observation.markers_pos (+_valid)', 'observation.bones_valid', 'data_c3d/*.c3d (40 Type-2 @ 1kHz)', 'meta/marker_despike.json'],
          granularity: '1000 Hz（六维力与 C3D 模拟量）& 100 Hz（标记点与骨骼）',
          method: 'raw/force-raw.bin 原生解码 + marker-despike-v1',
          path: 'data_raw_50pt/ · data_c3d/ · meta/marker_despike.json'
        },
        {
          id: 'L4', name: '11 维质检报告与训练筛选', short: 'EPISODE / 5 秒窗口 · QC REPORT',
          title: 'L4 · 量化质量分级与洁净窗口筛选字段',
          desc: 'B/C/Reject 属于质量分级而非协议状态；训练筛选请直接读取 meta/episodes.parquet（l4_train_eligible_full、l4_clean_window5s_ratio_pct）并查阅双语 QC_REPORT.md 与 meta/qc_report.json。',
          fields: ['l4_train_eligible_full (3/6)', 'l4_clean_window5s_ratio_pct (95.05%)', 'QC 分级 (S / A / B / C / Reject)', '稳态动力学闭合 (root / CoM)', 'SMPL MPMPE (mm)', '非支点支撑中期滑步 (m/s)', 'QC_REPORT.md / QC_REPORT-zh.md'],
          granularity: 'Episode 级、Subtask 级与 5 秒滑动窗口',
          method: '十一项量化质量门禁 + 去毛刺前背景记录（§5）',
          path: 'meta/episodes.parquet · meta/qc_report.json · QC_REPORT*.md'
        },
        {
          id: 'L5', name: '被试 S01、FLU 与溯源清单', short: '全局 / 试次 · SHA-256 审计',
          title: 'L5 · 被试参数、FLU 坐标系与全局溯源',
          desc: '沉淀被试 S01（75 kg / 183 cm）、首段冻结 SMPL betas (10,)、FLU 旋转定义、40 块力台空间布局、LRDT ca8d6e2 哈希与全文件 SHA-256 清单（不含本地主机路径）。',
          fields: ['被试 S01 (75 kg / 183 cm)', 'FLU 坐标系 (+X 北, +Y 西, +Z 上)', '首段冻结 betas (10,)', 'source_main_frame_index (2*i)', 'meta/info.json & stats.json', 'meta/lrdt_provenance.json', 'meta/lrdt_semantic_audit.json', 'RELEASE_MANIFEST.json (SHA-256)'],
          granularity: '全局级与单动作目录级元数据',
          method: 'LRDT ca8d6e2 溯源与洁净校验脚本',
          path: 'meta/info.json · meta/lrdt_*.json · RELEASE_MANIFEST.json'
        }
      ]
    },
    qc: {
      kicker: '数据集摘要与十一道质量门禁实测',
      titleA: '全量实测',
      titleBox: 'C1 质检汇总',
      desc: '公开展示 S01 六大移动试次（RUN-001 至 RUN-006）的真实量化质检成绩，覆盖十一项物理与结构门禁及 5 秒洁净窗口比例统计。',
      summary: [
        { k: 'C1 总帧数与序列', v: '6 段序列 · 181,314 帧 @ 100 Hz', accent: true },
        { k: '时长与被试体型', v: '30.21 分钟 · S01（75 kg / 183 cm）', accent: false },
        { k: '实测质量分级分布', v: 'S=0 · A=3 · B=3 · C=0 · Reject=0', accent: true },
        { k: '整段 S/A 与洁净窗', v: '3/6 整段 S/A · 95.05% 5 秒洁净均值', accent: false }
      ],
      headers: ['动作名称', '来源 RUN', '帧数 @100 Hz', '完整步 / 力有效步', 'QC 等级', '稳态闭合 (root / CoM)', 'SMPL MPMPE', '支撑中期滑步'],
      rows: [
        ['walk_slow（慢走）', 'RUN-001', '29,958', '347 / 333 (96.0%)', 'B', '1.90% / 1.55%', '8.93 mm', '0.0031 m/s'],
        ['walk_normal（常速走）', 'RUN-002', '29,882', '418 / 397 (95.0%)', 'A', '2.26% / 1.75%', '9.46 mm', '0.0046 m/s'],
        ['walk_fast（快走）', 'RUN-003', '30,910', '507 / 486 (95.9%)', 'B', '2.60% / 2.01%', '10.00 mm', '0.0258 m/s'],
        ['walk_backward（倒走）', 'RUN-004', '30,488', '458 / 451 (98.5%)', 'A', '3.27% / 2.92%', '9.67 mm', '0.0120 m/s'],
        ['walk_sideways（侧移）', 'RUN-005', '30,008', '475 / 475 (100.0%)', 'A', '2.76% / 2.74%', '9.32 mm', '0.0040 m/s'],
        ['turn_in_place（原地转）', 'RUN-006', '30,068', '240 / 114 (47.5%)', 'B', '2.07% / 1.95%', '9.29 mm', '0.0012 m/s']
      ],
      note1Title: 'B 级判定细因与训练集筛选建议',
      note1Body: 'walk_fast 因非支点支撑中期滑步 0.0258 m/s 判 B；walk_slow 因 CoP 入板率 99.35% 判 B；turn_in_place 因关键标记缺口 0.25 s 判 B。B/C/Reject 属于质量分级而非授权限制，请使用 meta/episodes.parquet（l4_train_eligible_full、l4_clean_window5s_ratio_pct）筛选。',
      note2Title: '十一项质量门禁与 MARKER-DESPIKE-V1 清理说明',
      note2Body: 'QC_REPORT.md 涵盖：(1) 工程红线、(2) 硬件同步、(3) 力台健康度、(4) 光学缺口与飞点、(5) 四元数模长、(6) 垂向动力学闭合、(7) CoP 配准、(8) 非支点滑步（z <= z_min+2.5 cm，0.10 m/s 标记）、(9) 穿地、(10) SMPL 精度及 (11) 关节限位，并附去毛刺前审计对比。'
    },
    compare: {
      kicker: '多模态能力与数据规范横向对比',
      title: '仅靠纯运动学远远不够。',
      desc: '兼具标准 AMASS / LeRobot 风格工程易用性，更叠加原生 1000 Hz 40 块六维力台、Type-2 C3D 生物力学文件、marker-despike-v1 审计与十一道动力学闭合校验。',
      hFeat: '核心能力与实测规范',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['双脚同步六维地反力 / 力矩', '✓ 40 块力台 · 1000 Hz 原生 (≤ 4.88e-5)', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '△ 侧重手臂遥操力'],
        ['动力学闭合与 11 维质检', '✓ CoM 闭合 1.55%–2.92% · S/A/B/C/Rej', '✗ 视觉/语义质检', '✗ 仅光学重建', '✗ 视频姿态估计', '△ 策略级筛选'],
        ['支撑中期防滑步实测表现', '✓ 实测 0.0012–0.0258 m/s', '△ 重定向清理', '✗ 存在滑步', '✗ 伪 3D 漂移', '— 轮式底盘为主'],
        ['原生生物力学 C3D 交付', '✓ 40×1000 Hz Type-2 (0.0 N 误差)', '✗ BVH / FBX', '✗ 仅 .npz', '✗ 仅 .pkl', '✗ HDF5 / Parquet'],
        ['四模态同步交付架构', '✓ 50 点/60 骨 + SMPL/AMASS + C3D + RGB', '✓ SOMA + Unitree G1', '△ 仅 SMPL', '△ 仅 SMPL-X', '△ 机器人关节态 + RGB'],
        ['分层授权与规范边界', '✓ CC BY-NC 4.0 核心 + Apache-2.0 代码仓', '△ 仅限学术/初创', '✗ 非商业协议', '✗ 仅限学术研究', '△ 平台定制条款'],
        ['溯源哈希与去毛刺审计', '✓ LRDT ca8d6e2 + SHA-256 + despike-v1', '△ 元数据日志', '△ MoSh++ 拟合', '✗ 未审计网络源', '△ 平台内部日志']
      ]
    },
    access: {
      kicker: '快速加载示例 · 仓库目录结构',
      title: '可直接运行的 PARQUET、SMPL、C3D 与视频加载。',
      desc: '采用面向多模态生物力学扩展的 LeRobot v3.0 风格分片 Parquet 布局；使用经过验证的 pyarrow、numpy、ezc3d 与 imageio 代码加载，并明确标注 CC BY-NC 4.0 与 SMPL 协议边界。',
      repoHeader: '标准仓库目录结构 · BSR-KINEFORCE/',
      copyBtn: '复制',
      copied: '已复制',
      tabs: {
        parquet: 'PARQUET 100+1kHz',
        smpl: 'SMPL 50HZ',
        amass: 'AMASS .NPZ',
        c3d: '1000HZ C3D',
        video: '参考视频',
        bib: 'BIBTEX 引用'
      },
      compatTitle: '格式与 LEROBOT 适配器兼容性说明',
      compatBody: '采用为生物力学扩展的 LeRobot v3.0 风格分片布局（含 data_raw_50pt/、data_smpl/、data_c3d/、扁平 meta/episodes.parquet 与保留未知/缺失语义的可空 Arrow 列）。不建议在未加薄适配层前直接用官方 lerobot 的 LeRobotDataset 读取。依赖安装：pip install numpy pyarrow pandas ezc3d "imageio[ffmpeg]"。',
      namingTitle: '衍生字段命名与完整性说明',
      namingBody: 'l2.cmd_root_vel 系由观测轨迹反演（非外部控制器指令）；该向量中的 h_com 指骨盆/根部高度而非全身质心；l1.friction_util_* 存储 LRDT rcof（|F_xy|/F_z），未除以静摩擦系数 mu；l1.support_cop_global_xy 为 LRDT 支撑 CoP，非传统 ZMP。全部文件校验值见 RELEASE_MANIFEST.json。',
      lic1Title: '原始 50 点、C3D、视频、元数据与报告',
      lic1Desc: 'data_raw_50pt/、data_c3d/、videos/、meta/、assets/ 及 QC_REPORT*.md 采用 CC BY-NC 4.0（无 SA、无 ND）；学术与非商业研究友好，商业用途须联系 contact@bsr-robotics.com 获取书面授权。',
      lic2Title: '转换后 SMPL Parquet 与 AMASS .npz',
      lic2Desc: '独立存放于 data_smpl/，仅限非商业研究使用，严格遵守 SMPL / Meshcapade 协议边界，仓库零打包任何 .pkl 模型权重；严禁对被试进行任何身份重识别尝试。',
      lic3Title: '处理、导出与校验脚本代码仓',
      lic3Desc: 'scripts/ 于独立代码仓库中按 Apache-2.0 协议存档。各试次 LRDT 哈希与六段世界力校验结果保存在 meta/lrdt_provenance.json 与 lrdt_semantic_audit.json。'
    },
    cta: {
      kicker: '商业书面授权 · C2–C6 扩展 · 企业定制采数',
      titleA: '商业授权合作与',
      titleBox: '定制采数',
      titleB: '咨询。',
      desc: '如需商业使用书面授权、隐私与合规撤回联系，或定制 C2–C6 复杂工况、特定负载及专属人形机器人多模态采集，请联系南京佰赛睿智能科技有限公司（contact@bsr-robotics.com）。',
      btnPrimary: '商业授权与定制采集咨询',
      btnPrimarySub: 'contact@bsr-robotics.com · BSR-KINEFORCE',
      btnSecondary: '导出数据集技术规格 (.MD)'
    },
    dock: {
      download: '快速加载与仓库规范'
    },
    modal: {
      title: '商业授权申请与定制采数咨询',
      nameLbl: '您的姓名 / 职位',
      namePh: '例如：张工 — 全身运控算法负责人',
      orgLbl: '机构 / 企业名称',
      orgPh: '例如：某某具身智能科技有限公司',
      emailLbl: '工作邮箱',
      emailPh: 'name@company.com',
      scopeLbl: '主要咨询方向',
      opt1: '申请 CC BY-NC 4.0 之外的商业书面授权',
      opt2: '获取 C2–C6 后续动作大类与多被试扩展计划',
      opt3: '定制 50 点动捕 + 40 块六维力台专项采数 / URDF 重定向',
      opt4: '隐私保护、下架处理与合规审查对接',
      notesLbl: '具体技术需求（选填）',
      notesPh: '预期商业应用场景、所需动作大类（C1–C6）、Parquet / C3D / SMPL 格式需求或定制地形配置...',
      submit: '提交咨询意向',
      cancel: '取消',
      successToast: '咨询意向已在本地暂存 — 欢迎同步致信 contact@bsr-robotics.com'
    },
    footer: {
      ackText: '致谢：衷心感谢 FZMotion（光学动作捕捉系统）与 NBIT FP（六维测力台阵列）在同步多模态数据采集中提供的硬件与技术支持。',
      homepageLink: '项目主页 ↗',
      companyEn: 'BSR Intelligence Technology Company, Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: '面向人形机器人全身运控、强化学习动作追踪与生物力学研究，提供 50 点光学动捕、60 骨骼、SMPL、40 块 1000 Hz 六维足底力及同步视频基础设施。',
      col1: '/ 数据集概览',
      col2: '/ 契约与质检',
      col3: '/ 联系与硬件支持',
      lViewer: '实时 3D 力学工作台',
      lOverview: '四大同步交付格式',
      lTaxonomy: 'C1–C6 体系与 S01',
      lPipeline: '六阶段溯源流程',
      lSchema: 'L1–L5 契约与语义',
      lQc: 'C1 质检与 11 门禁',
      lCompare: '能力与规范对比',
      lLicense: 'CC BY-NC 4.0 / SMPL',
      lHf: '官方展示主页',
      lInquiry: '商业授权与定制咨询',
      lLocation: '中国 · 江苏省南京市',
      copyright: '© 2026 南京佰赛睿智能科技有限公司 (BSR Intelligence Technology Company, Ltd.). 协议：CC BY-NC 4.0。'
    }
  }
};
