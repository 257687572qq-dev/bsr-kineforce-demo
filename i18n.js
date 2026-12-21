/* ==========================================================================
   BSR-KINEFORCE Official Bilingual Dictionary (Default: English 'en', Toggle: 'zh')
   Universal, international-standards-oriented official public showcase
   ========================================================================== */

window.BSR_I18N = {
  en: {
    pageTitle: 'BSR-KINEFORCE',
    nav: {
      viewer: '01 Showcase',
      overview: '02 Standards',
      taxonomy: '03 Taxonomy',
      pipeline: '04 Methodology',
      qc: '05 Quality & Compare',
      access: '06 Access',
      ctaHf: 'QUICK START'
    },
    hero: {
      pill: 'BSR-KINEFORCE · CC BY-NC 4.0',
      titleBox: 'Physics-Grounded',
      titleLine2: 'Multimodal Motion Dataset',
      subtitle: 'BSR-KINEFORCE provides temporally synchronized 100 Hz optical motion capture, 1000 Hz six-axis ground reaction forces and moments, AMASS-compatible SMPL kinematics, Type-2 C3D biomechanics data, and privacy-protected reference RGB video, supporting embodied robot training and evaluation as well as biomechanical analysis.',
      btnDownload: 'EXPLORE DATA & QUICK START',
      btnDownloadSub: 'Apache Parquet · AMASS .npz · Type-2 C3D · MP4',
      btnViewer: 'INTERACTIVE 3D SHOWCASE',
      btnCustom: 'LICENSING & PARTNERSHIP',
      trust1: 'RIGHT-HANDED FLU · SI UNITS',
      trust2: 'ZERO BUNDLED SMPL .PKL',
      trust3: 'CC BY-NC 4.0 · APACHE-2.0 TOOLS',
      figCaption: 'MOCAP & 6D FORCE',
      m1Idx: '/ 01 · OPTICAL KINEMATICS',
      m1Val: '50 MARKERS · 100 HZ',
      m1Lbl: 'Full-Body Optical Capture, 60-Bone Skeleton & 50 Hz SMPL',
      m2Idx: '/ 02 · CONTACT DYNAMICS',
      m2Val: 'FORCE PLATES · 1000 HZ',
      m2Lbl: 'Synchronized 6-Axis Ground Reaction Force & Moment',
      m3Idx: '/ 03 · OPEN STANDARDS',
      m3Val: 'PARQUET · AMASS · C3D',
      m3Lbl: 'Apache Arrow Parquet, AMASS .npz, Type-2 C3D & Reference MP4',
      m4Idx: '/ 04 · OPEN LICENSING',
      m4Val: 'CC BY-NC 4.0',
      m4Lbl: 'Academic Research Core · Commercial Authorization Available'
    },
    viewer: {
      kicker: 'SYNCHRONIZED MULTIMODAL DATA PLAYBACK',
      titleA: 'SYNCHRONIZED',
      titleBox: 'MULTIMODAL DATA',
      titleB: '3D REPLAY.',
      desc: 'Pre-rendered synchronized replay of full-body optical kinematics, 40-plate cross-array force activation, 6-axis ground reaction force and moment traces, and head-blurred reference RGB video — all locked to a single timeline.',
      sampleLabel: 'SYNCHRONIZED REPLAY // BIPEDAL LOCOMOTION · 40-PLATE 6D FORCE, MOMENT & RGB SYNC',
      btnFullscreen: 'FULLSCREEN',
      btnExitFullscreen: 'EXIT FULLSCREEN',
      wb1k: 'FORCE-PLATE ARRAY',
      wb1v: 'Multi-Plate 6-Axis Force Array · 1000 Hz Native',
      wb2k: 'MULTIMODAL STREAMS',
      wb2v: '100 Hz Optical · 50 Hz SMPL · 1000 Hz 6D GRF · RGB Video',
      wb3k: 'COORDINATE CONVENTION',
      wb3v: 'Right-Handed FLU (+X Forward, +Y Left, +Z Up) · SI Units',
      wb4k: 'STANDARD FORMATS',
      wb4v: 'Apache Parquet · AMASS .npz · Type-2 C3D · CC BY-NC 4.0'
    },
    trinity: {
      kicker: 'OPEN DATA STANDARDS · MULTI-FORMAT DELIVERY',
      titleA: 'BUILT ON GLOBAL',
      titleBox: 'ROBOTICS & BIOMECHANICS',
      desc: 'Every sequence is delivered in unified right-handed FLU coordinates and SI units across widely adopted robotics, graphics, and biomechanics formats—enabling seamless integration into reinforcement learning, whole-body control, and physical analysis pipelines.',
      c1Title: 'Optical Motion Capture, 6D Force & Reference Video',
      c1Desc: '100 Hz 50-marker trajectories and 60-bone parent-relative skeletal rotations synchronized with 1000 Hz 6-axis ground reaction forces and moments, paired with privacy-protected (head-blurred) reference RGB video.',
      c2Title: 'Standard Biomechanics C3D (1000 Hz Force Plates)',
      c2Desc: 'Industry-standard C3D files combining 100 Hz 3D marker coordinates with native 1000 Hz calibrated 6-axis analog waveforms across Type-2 force platforms, directly compatible with ezc3d, OpenSim, and Visual3D.',
      c3Title: 'Synchronized 50 Hz SMPL & AMASS-Compatible .npz',
      c3Desc: 'Drop-in AMASS-compatible .npz and Parquet files containing global translation, 72-DoF axis-angle poses, consistent subject shape parameters, and synchronized per-foot contact and force channels—with zero bundled .pkl weights.',
      syncKicker: 'HARDWARE SYNCHRONIZATION · 1:10 RATIO',
      syncTitle: '100 Hz Optical Kinematics Locked to 1000 Hz 6D Force',
      syncDesc: 'High-frequency 1000 Hz 6-axis force-plate sampling captures heel-strike impulses, shear friction, and weight-transfer dynamics at 10× the optical frame rate, while preserving exclusive per-foot attribution without synthetic load splitting on shared plates.',
      r1: 'OPTICAL MOCAP & SKELETON',
      r2: '6-AXIS FORCE PLATES',
      syncFoot: 'EXACT 1:10 TEMPORAL ALIGNMENT · SI UNITS (M, N, N·M)',
      dvKicker: 'COORDINATE FRAME & DATA INTEGRITY',
      c4Title: 'Unified FLU Convention & Transparent Missing-Data Masks',
      c4Desc: 'All optical markers, skeletal orientations, force vectors, and centers of pressure are registered into a unified right-handed FLU coordinate frame (+X Forward, +Y Left, +Z Up). Missing optical observations and uncertain contact states are explicitly masked rather than synthetically interpolated, preserving raw physical fidelity.',
      dvLeft: 'FRAME: RIGHT-HANDED FLU (+X, +Y, +Z)',
      dvRight: 'NULLABLE ARROW · NO SYNTHETIC FILL'
    },
    taxonomy: {
      kicker: 'ACTION CATEGORY TAXONOMY (C1–C6)',
      title: 'SIX HUMANOID CONTROL DIMENSIONS.',
      desc: 'Organized around six canonical whole-body control categories sharing one consistent directory layout, FLU coordinate frame, and multi-modal schema. Omnidirectional locomotion (C1) is currently available, with additional categories and subjects expanding continuously.',
      v1Btn: 'ALL CATEGORIES (C1–C6)',
      v2Btn: 'AVAILABLE NOW (C1)',
      v1Subjects: 'UNIFIED SCHEMA ACROSS C1–C6 · C1 LOCOMOTION AVAILABLE · C2–C6 EXPANDING CONTINUOUSLY',
      v2Subjects: 'C1_LOCOMOTION · OMNIDIRECTIONAL WALKING & TURNING · 100 HZ MOCAP · 1000 HZ 6D FORCE · SMPL · C3D · RGB',
      previewBtn: 'VIEW IN SHOWCASE →',
      availLabel: 'AVAILABLE',
      upcomingLabel: 'UPCOMING',
      epMetaLabel: 'PARQUET · AMASS · C3D · RGB',
      items: [
        { code: 'C1', slug: 'C1_locomotion/', status: 'avail', title: 'Omnidirectional Locomotion', tags: ['Slow / Normal / Fast Walking', 'Backward & Sideways Walking', 'In-Place Turning', 'Figure-8 & Start-Stop'] },
        { code: 'C2', slug: 'C2_transition/', status: 'upcoming', title: 'Posture Transition & Balance', tags: ['Stand-to-Squat', 'Sit-to-Stand', 'Single-Leg Balance', 'Bending & Pick-Up', 'Weight Shifting'] },
        { code: 'C3', slug: 'C3_agility/', status: 'upcoming', title: 'Dynamic & Agile Gaits', tags: ['Jogging & Running', 'Sudden Stop & Sharp Turn', 'Bipedal / Single-Leg Jump', 'Obstacle Stepping'] },
        { code: 'C4', slug: 'C4_terrain/', status: 'upcoming', title: 'Complex Terrain Traversal', tags: ['Up & Down Slopes', 'Up & Down Stairs', 'Discrete Uneven Terrain', 'Rigid-to-Compliant Surfaces'] },
        { code: 'C5', slug: 'C5_perturbation/', status: 'upcoming', title: 'External Perturbation Recovery', tags: ['Multi-Directional Push', 'Standing Balance Recovery', 'Walking Stepping Recovery'] },
        { code: 'C6', slug: 'C6_loco_manipulation/', status: 'upcoming', title: 'Loco-Manipulation & Load Carrying', tags: ['Bimanual Box Carrying', 'Single-Hand Carrying', 'Pushing & Pulling', 'Upper-Limb Manipulation'] }
      ]
    },
    pipeline: {
      kicker: 'STANDARDIZED DATA METHODOLOGY',
      title: 'END-TO-END VERIFIED PIPELINE.',
      desc: 'From synchronized optical and force-plate acquisition to coordinate unification, outlier masking, multi-format packaging, quantitative physical auditing, and cryptographic release verification.',
      inLabel: 'STAGE INPUT',
      outLabel: 'STANDARD DELIVERABLE',
      stages: [
        {
          num: '01', short: 'Acquisition',
          title: 'Stage 01 · Synchronized Multi-Modal Acquisition',
          desc: 'Captures 100 Hz 50-marker optical kinematics, 60-bone skeletal motion, 1000 Hz 6-axis force-plate signals, and reference RGB video under unified spatial calibration.',
          input: 'Calibrated optical capture volume, 6-axis force plates & RGB camera',
          output: 'Time-synchronized multi-modal optical, force, and reference video streams',
          steps: [
            { tag: 'OPTICAL', title: 'Full-Body 50-Marker & 60-Bone Capture (100 Hz)', desc: 'Records sub-millimeter 3D optical marker trajectories and complete hierarchical body kinematics.' },
            { tag: 'FORCE', title: '6-Axis Force Plates (1000 Hz)', desc: 'Captures full-resolution vertical, anterior-posterior, and mediolateral forces alongside 3-axis moments.' },
            { tag: 'PRIVACY', title: 'Privacy-Protected Reference Video', desc: 'Provides synchronized head-blurred RGB video for visual verification while protecting subject identity.' }
          ]
        },
        {
          num: '02', short: 'FLU & SI Units',
          title: 'Stage 02 · Coordinate Registration & Unit Standardization',
          desc: 'Registers all optical trajectories, skeletal rotations, force vectors, and centers of pressure into a single right-handed FLU coordinate frame using standard SI units.',
          input: 'Raw multi-sensor coordinate streams & calibration parameters',
          output: 'FLU-aligned kinematics and plate-surface-calibrated 6D wrenches (m, N, N·m)',
          steps: [
            { tag: 'FLU', title: 'Right-Handed FLU Coordinate Frame', desc: 'Standardizes all modalities to +X Forward, +Y Left, and +Z Up with parent-relative local skeleton quaternions.' },
            { tag: 'SURFACE', title: 'Force-Plate Surface Alignment', desc: 'Transforms calibrated 6-axis force and moment measurements to the force-plate surface (z = 0) using standard parallel-axis mechanics.' },
            { tag: 'FIDELITY', title: 'No Artificial Smoothing or Load Splitting', desc: 'Preserves native physical dynamics without artificial low-pass distortion or synthetic splitting on shared force plates.' }
          ]
        },
        {
          num: '03', short: 'Cleaning',
          title: 'Stage 03 · Optical Artifact Removal & Mask Preservation',
          desc: 'Identifies transient optical ghost spikes and reciprocal marker-label swaps prior to retargeting and packaging, explicitly masking missing observations without synthetic interpolation.',
          input: 'FLU-registered 100 Hz 50-marker optical trajectories',
          output: 'Label-consistent markers with explicit validity masks',
          steps: [
            { tag: 'SWAPS', title: 'Reciprocal Marker-Swap Restoration', desc: 'Detects simultaneous reciprocal marker jumps and restores anatomically consistent marker assignments.' },
            { tag: 'MASKING', title: 'Strict Non-Interpolated Missing Masks', desc: 'Flags occluded or rejected marker samples via explicit boolean validity masks rather than fabricating positions.' },
            { tag: 'AUDIT', title: 'Transparent Cleanup Logging', desc: 'Documents pre- and post-cleanup statistics inside each action package quality report.' }
          ]
        },
        {
          num: '04', short: 'Multi-Format',
          title: 'Stage 04 · Open-Standard Multi-Format Packaging',
          desc: 'Exports synchronized datasets simultaneously in Apache Parquet (LeRobot-style layout), AMASS-compatible SMPL (.npz & Parquet), Type-2 C3D, and MP4 video.',
          input: 'Cleaned FLU kinematics, 1000 Hz 6D forces & reference video',
          output: 'Parquet, SMPL/AMASS .npz, Type-2 C3D & MP4 packages',
          steps: [
            { tag: 'PARQUET', title: 'Apache Arrow / Parquet Columnar Storage', desc: 'Stores 100 Hz kinematics and 1000 Hz 6D wrenches with nullable Arrow semantics for high-throughput ML loading.' },
            { tag: 'AMASS', title: 'Exact 2:1 Aligned 50 Hz SMPL & AMASS .npz', desc: 'Fits consistent subject shape parameters with 72-DoF axis-angle poses synchronized frame-by-frame with contact states.' },
            { tag: 'C3D', title: 'Standard Type-2 Biomechanics C3D', desc: 'Packages 100 Hz 3D markers alongside calibrated 1000 Hz force-plate analog channels for standard biomechanics tools.' }
          ]
        },
        {
          num: '05', short: 'Verification',
          title: 'Stage 05 · Multi-Dimensional Physical Quality Auditing',
          desc: 'Audits every sequence across structural, kinematic, contact-force, and retargeting dimensions, accompanying every action package with bilingual human- and machine-readable reports.',
          input: 'Packaged multimodal sequences & synchronized metadata',
          output: 'Bilingual QC reports (EN / ZH) & JSON audit summaries',
          steps: [
            { tag: 'PHYSICS', title: 'Dynamics Closure & Foot-Slip Verification', desc: 'Evaluates vertical ground-reaction-force dynamics closure, center-of-pressure registration, and stance-phase foot slip.' },
            { tag: 'KINEMATICS', title: 'Quaternion Continuity & SMPL Fit Accuracy', desc: 'Checks unit quaternion norms, anatomical joint limits, ground penetration, and SMPL marker-reprojection error.' },
            { tag: 'REPORTS', title: 'Per-Action Transparent Documentation', desc: 'Bundles bilingual markdown and JSON quality summaries alongside every action package for reproducible filtering.' }
          ]
        },
        {
          num: '06', short: 'Release',
          title: 'Stage 06 · Cryptographic Integrity & Layered Compliance',
          desc: 'Publishes per-file SHA-256 checksums, clean provenance metadata, and clear intellectual-property boundaries separating open research data, SMPL derivatives, and Apache-2.0 software.',
          input: 'Verified multimodal archives & bilingual documentation',
          output: 'SHA-256 release manifest & layered-license distribution',
          steps: [
            { tag: 'SHA-256', title: 'End-to-End File Integrity Manifest', desc: 'Provides SHA-256 hashes for every packaged file in RELEASE_MANIFEST.json for automated download verification.' },
            { tag: 'LICENSING', title: 'Clear Layered IP Isolation', desc: 'Separates CC BY-NC 4.0 core data/C3D/video, SMPL/Meshcapade non-commercial derivatives (0 .pkl), and Apache-2.0 tooling.' },
            { tag: 'PRIVACY', title: 'Responsible-Use Governance', desc: 'Enforces anonymization, head-blurred reference video, and strict prohibition against subject re-identification.' }
          ]
        }
      ]
    },
    annotations: {
      kicker: 'MULTIMODAL DATA REPRESENTATION',
      title: 'KINEMATICS, CONTACT & METADATA.',
      desc: 'Structured around internationally recognized robotics and biomechanics abstractions—from raw 3D markers and 6-axis ground reaction wrenches to contact states, task semantics, and cryptographic manifests.',
      granularityLbl: 'SAMPLING / SCOPE',
      methodLbl: 'STANDARD CONVENTION',
      pathLbl: 'STANDARD FORMAT',
      layers: [
        {
          id: '01', name: 'Optical Kinematics & Skeleton', short: '100 HZ · 50 MARKERS / 60 BONES',
          title: '01 · 3D Optical Markers & Hierarchical Skeleton',
          desc: 'Full-body 50-marker 3D positions paired with a 60-bone kinematic hierarchy represented in parent-relative local unit quaternions, registered in right-handed FLU coordinates with explicit validity masks.',
          fields: ['50-Marker 3D Positions (m)', '60-Bone Local Quaternions', 'Global Root Pose (FLU)', 'Explicit Marker & Bone Validity Masks', 'Zero Synthetic Interpolation'],
          granularity: '100 Hz Frame-Level',
          method: 'Right-Handed FLU (+X Forward, +Y Left, +Z Up) · SI Units',
          path: 'data_raw_50pt/*.parquet · data_c3d/*.c3d'
        },
        {
          id: '02', name: '6-Axis Ground Reaction Force & CoP', short: '1000 HZ · 6-AXIS FORCE PLATES',
          title: '02 · Synchronized 6-Axis GRF, Moments & Contact States',
          desc: 'Native 1000 Hz net and per-foot 3D forces and moments calibrated to the plate surface, paired with stance indicators, support center of pressure (CoP), gait phase, friction ratio, and nullable uncertainty flags.',
          fields: ['1000 Hz Net GRF (N)', '1000 Hz Per-Foot 6D Wrench (N, N·m)', 'Type-2 Force Platforms', 'Support & Foot CoP (m)', 'Stance, Gait & Contact Mode Masks'],
          granularity: '1000 Hz Analog / Force + 100 Hz Contact States',
          method: 'Exclusive Plate Attribution · Nullable Arrow Semantics',
          path: 'data_raw_50pt/*.parquet · data_c3d/*.c3d'
        },
        {
          id: '03', name: 'SMPL & AMASS-Compatible Kinematics', short: '50 HZ · EXACT 2:1 ALIGNED',
          title: '03 · Parametric Body Model (AMASS / SMPL)',
          desc: 'Standard parametric human body representation aligned 2:1 with the 100 Hz optical stream, providing global translation, 72-DoF axis-angle joint poses, consistent subject shape parameters, and synced foot forces.',
          fields: ['Global Translation trans (T, 3)', 'Axis-Angle Poses (T, 72)', 'Subject Shape betas (10,)', 'Synced Per-Foot GRF/GRM', 'Zero Bundled .pkl Weights'],
          granularity: '50 Hz Exact 2:1 Subsampled Alignment',
          method: 'AMASS .npz & Apache Parquet · SMPL / Meshcapade Boundary',
          path: 'data_smpl/*.parquet · data_smpl/amass_npz/*.npz'
        },
        {
          id: '04', name: 'Reference Video & Action Metadata', short: 'SYNCHRONIZED MP4 · PARQUET',
          title: '04 · Privacy-Protected Reference RGB & Task Labels',
          desc: 'Time-aligned head-blurred RGB reference video paired with structured episode, task, and subtask tables to support visual inspection, semantic indexing, and multi-task policy training.',
          fields: ['Head-Blurred Reference RGB (MP4)', 'Category & Action Labels (C1–C6)', 'Episode & Subtask Tables', 'Channel Statistics (Mean / Std / Min / Max)', 'Force-Plate Geometry Metadata'],
          granularity: 'Episode, Subtask & Frame-Synchronized Video',
          method: 'LeRobot-Style Metadata Layout (JSON + Parquet)',
          path: 'videos/*.mp4 · meta/info.json · meta/*.parquet'
        },
        {
          id: '05', name: 'Quality Reports & Release Integrity', short: 'BILINGUAL REPORTS · SHA-256',
          title: '05 · Reproducible Quality Audits & Cryptographic Manifests',
          desc: 'Every action package contains bilingual (English & Chinese) quality reports and JSON audit summaries, complemented by dataset-wide SHA-256 checksums for reliable archival verification.',
          fields: ['Per-Action QC Report (EN / ZH)', 'Machine-Readable Audit JSON', 'Per-File SHA-256 Manifest', 'Layered License Declarations', 'Responsible-Use Compliance'],
          granularity: 'Per-Action & Dataset-Wide',
          method: 'SHA-256 Checksums · Automated Multi-Gate Verification',
          path: 'QC_REPORT.md · QC_REPORT-zh.md · RELEASE_MANIFEST.json'
        }
      ]
    },
    qc: {
      kicker: 'PHYSICAL QUALITY ASSURANCE FRAMEWORK',
      titleA: 'QUANTITATIVE',
      titleBox: 'PHYSICS VERIFICATION',
      desc: 'Every released action package ships with transparent bilingual quality reports and machine-readable metadata verifying temporal synchronization, kinematic consistency, contact mechanics, and cross-format integrity.',
      summary: [
        { k: 'COORDINATE & UNIT STANDARD', v: 'Right-Handed FLU · SI (m, N, N·m)', accent: true },
        { k: 'TEMPORAL SYNCHRONIZATION', v: '100 Hz Optical : 1000 Hz 6D Force', accent: false },
        { k: 'BIOMECHANICS & ML FORMATS', v: 'Parquet · AMASS .npz · Type-2 C3D', accent: true },
        { k: 'INTEGRITY & DOCUMENTATION', v: 'SHA-256 Manifest · EN/ZH Reports', accent: false }
      ],
      headers: ['Verification Dimension', 'Standard Scope', 'Physical & Engineering Check', 'Deliverable Reference'],
      rows: [
        ['Temporal Synchronization', '100 Hz Optical ↔ 1000 Hz Force', 'Deterministic frame-lock ratio and cross-modal timestamp alignment across kinematics, 6D wrenches, and RGB video', 'meta/info.json · QC_REPORT.md'],
        ['Optical Kinematic Fidelity', '50-Marker & 60-Bone Skeleton', 'Marker occlusion tracking, ghost-spike masking without synthetic interpolation, and unit quaternion norm continuity', 'data_raw_50pt/ · QC_REPORT.md'],
        ['6D Force & Contact Validity', 'Type-2 Force Plate Array', 'Calibrated plate-surface wrenches (z = 0), exclusive per-foot attribution, and nullable unknown-contact guards', 'data_c3d/ · data_raw_50pt/'],
        ['Dynamics & Contact Physics', 'Ground Reaction Mechanics', 'Vertical dynamics closure between measured GRF and body inertia, CoP plate registration, and stance-phase anti-slip', 'QC_REPORT.md · meta/qc_report.json'],
        ['Parametric Body Fitting', '50 Hz SMPL / AMASS .npz', 'Consistent subject shape parameters, marker-reprojection error verification, anatomical joint limits, and ground contact', 'data_smpl/ · QC_REPORT.md'],
        ['Schema & Archive Integrity', 'Full Release Package', 'Strict Apache Arrow / Parquet schema consistency, C3D round-trip validation, and per-file SHA-256 checksums', 'RELEASE_MANIFEST.json']
      ],
      note1Title: 'TRANSPARENT QUALITY DOCUMENTATION',
      note1Body: 'Every action directory includes bilingual human-readable reports (QC_REPORT.md / QC_REPORT-zh.md) and machine-readable summaries (meta/qc_report.json) so researchers can apply task-specific filtering criteria reproducibly.',
      note2Title: 'STRICT NON-FABRICATION PRINCIPLE',
      note2Body: 'BSR-KINEFORCE prioritizes physical truthfulness over cosmetic smoothing: missing optical markers, uncertain contact intervals, and shared force-plate contacts are explicitly flagged using standard nullable masks rather than synthetically interpolated or split.'
    },
    compare: {
      kicker: 'GLOBAL BENCHMARK COMPARISON',
      title: 'KINEMATICS ALONE IS NOT ENOUGH.',
      desc: 'Bridging mainstream motion-capture benchmarks with synchronized 1000 Hz 6-axis foot forces, biomechanics Type-2 C3D export, and quantitative physical validation.',
      hFeat: 'Capability / International Standard',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['Synchronized 6-Axis Foot GRF & Moment', '✓ Force Plates · 1000 Hz Native', '✗ Kinematics Only', '✗ Kinematics Only', '✗ Kinematics Only', '△ Arm Teleop Force'],
        ['Physical Dynamics & Contact Verification', '✓ Dynamics Closure & Anti-Slip', '✗ Visual / Semantic', '✗ Optical Only', '✗ Pose Estimation', '△ Policy Filter'],
        ['Standard Biomechanics C3D Support', '✓ Type-2 C3D (1000 Hz Analog)', '✗ BVH / FBX', '✗ .npz Only', '✗ .pkl Only', '✗ HDF5 / Parquet'],
        ['Multi-Modal Delivery Stack', '✓ 50-Pt + SMPL/AMASS + C3D + RGB', '✓ SOMA + Robot', '△ SMPL Only', '△ SMPL-X Only', '△ Robot Joints + RGB'],
        ['Columnar ML Storage (Apache Parquet)', '✓ LeRobot-Style Parquet', '✓ HF Gated (BVH)', '✗ Legacy .npz', '✗ Custom .pkl', '✓ HF / Custom'],
        ['Open Licensing & Commercial Path', '✓ CC BY-NC 4.0 + Apache-2.0 Tools', '△ Academic / Startup', '✗ Non-Commercial', '✗ Academic Only', '△ Platform Terms'],
        ['Cryptographic Integrity & Reports', '✓ SHA-256 Manifest + EN/ZH Reports', '△ Metadata Logs', '△ MoSh++ Fits', '✗ Unaudited Web', '△ Platform Logs']
      ]
    },
    access: {
      kicker: 'QUICK START · STANDARD PYTHON ECOSYSTEM',
      title: 'LOAD WITH PYARROW, NUMPY, EZC3D & IMAGEIO.',
      desc: 'Standard open-source formats designed for immediate ingestion across Python machine learning, reinforcement learning, and biomechanics workflows under clear layered licensing.',
      repoHeader: 'STANDARD ARCHIVE LAYOUT · BSR-KINEFORCE/',
      copyBtn: 'COPY',
      copied: 'COPIED',
      tabs: {
        parquet: 'PARQUET',
        smpl: 'SMPL 50HZ',
        amass: 'AMASS .NPZ',
        c3d: 'TYPE-2 C3D',
        video: 'RGB VIDEO',
        bib: 'BIBTEX'
      },
      compatTitle: 'STANDARD PYTHON DEPENDENCIES & ECOSYSTEM',
      compatBody: 'Install standard open-source libraries via: pip install numpy pyarrow pandas ezc3d "imageio[ffmpeg]". The archive follows a LeRobot-style chunked Parquet layout extended for multimodal biomechanics with nullable Arrow columns; use pyarrow directly or a thin adapter when integrating with downstream robotics frameworks.',
      namingTitle: 'CONVENTIONS & RESPONSIBLE USE',
      namingBody: 'All spatial signals use right-handed FLU coordinates (+X Forward, +Y Left, +Z Up) and SI units (m, N, N·m). Reference videos are head-blurred for privacy protection, and users must not attempt to re-identify any recorded subject. Verify archive integrity via RELEASE_MANIFEST.json (SHA-256).',
      lic1Title: 'Core Multimodal Data, C3D & Video',
      lic1Desc: 'Optical motion capture Parquet, Type-2 C3D force files, reference videos, metadata, and reports are released under CC BY-NC 4.0 for academic and non-commercial research. Commercial deployment requires separate written authorization via contact@bsr-robotics.com.',
      lic2Title: 'SMPL & AMASS-Compatible Assets',
      lic2Desc: 'Isolated under data_smpl/ strictly for non-commercial research in compliance with SMPL / Meshcapade licensing terms. Zero official .pkl model weights are bundled. Re-identification of any recorded subject is strictly prohibited.',
      lic3Title: 'Processing & Verification Tooling',
      lic3Desc: 'Open-source data processing, export, and verification scripts are maintained separately under the Apache-2.0 license, with SHA-256 checksums published in RELEASE_MANIFEST.json for end-to-end integrity checks.'
    },
    cta: {
      kicker: 'ABOUT BSR INTELLIGENCE · VISION',
      titleBox: 'Physical Ground-Truth Data',
      titleA: '& Evaluation Infrastructure',
      titleB: 'for Physical AI.',
      desc: 'BSR Intelligence develops physics-grounded multimodal datasets and quantitative evaluation infrastructure to advance motion capabilities in Physical AI and biomechanics.',
      btnPrimary: 'REQUEST AUTHORIZATION OR CUSTOM DATA',
      btnPrimarySub: 'contact@bsr-robotics.com · BSR-KINEFORCE',
      btnSecondary: 'EXPORT TECHNICAL OVERVIEW (.MD)'
    },
    dock: {
      sections: {
        viewer: '01 / SHOWCASE',
        overview: '02 / STANDARDS',
        taxonomy: '03 / TAXONOMY',
        pipeline: '04 / METHODOLOGY',
        qc: '05 / QUALITY & COMPARE',
        access: '06 / ACCESS',
        about: '07 / ABOUT BSR'
      }
    },
    modal: {
      title: 'Commercial Licensing & Custom Capture Inquiry',
      nameLbl: 'Name / Role',
      namePh: 'e.g., Dr. Alex Chen — Robotics Research Lead',
      orgLbl: 'Organization / Company',
      orgPh: 'e.g., Robotics Lab / Co., Ltd.',
      emailLbl: 'Work Email',
      emailPh: 'name@company.com',
      scopeLbl: 'Primary Interest',
      opt1: 'Commercial License Authorization (Beyond CC BY-NC 4.0)',
      opt2: 'Upcoming Categories (C2–C6) & Dataset Expansion',
      opt3: 'Custom Optical Motion Capture & 6-Axis Force Acquisition',
      opt4: 'Privacy, Takedown & Compliance Inquiry',
      opt5: 'Dataset Feedback, Errata & Suggestions',
      notesLbl: 'Technical Requirements (Optional)',
      notesPh: 'Intended deployment, action categories (C1–C6), format requirements (Parquet / AMASS / C3D), or custom capture setup...',
      submit: 'SUBMIT INQUIRY',
      sending: 'SENDING...',
      cancel: 'CANCEL',
      successToast: 'INQUIRY SENT TO CONTACT@BSR-ROBOTICS.COM',
      errorToast: 'SEND FAILED — PLEASE EMAIL CONTACT@BSR-ROBOTICS.COM DIRECTLY',
      emailCopiedToast: 'COPIED EMAIL: CONTACT@BSR-ROBOTICS.COM'
    },
    footer: {
      ackText: 'Acknowledgments: We gratefully acknowledge the hardware and technical support provided by FZMotion (optical motion capture system) and NBIT FP (6-axis force plate array) in enabling synchronized multi-modal data acquisition.',
      homepageLink: 'Official Homepage ↗',
      companyEn: 'BSR Intelligence Technology Company, Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: 'Advancing physics-grounded multimodal motion capture and contact dynamics infrastructure for humanoid robotics, whole-body control, and biomechanics.',
      col1: '/ DATASET',
      col2: '/ QUALITY & ACCESS',
      col3: '/ CONTACT',
      lViewer: 'Interactive 3D Showcase',
      lOverview: 'Open Standards & Formats',
      lTaxonomy: 'C1–C6 Action Taxonomy',
      lPipeline: 'Standardized Methodology',
      lSchema: 'Multimodal Representation',
      lQc: 'Quality Assurance',
      lCompare: 'Benchmark Comparison',
      lLicense: 'CC BY-NC 4.0 / Apache-2.0',
      lHf: 'Official Project Homepage',
      lInquiry: 'Commercial & Custom Inquiry',
      lFeedback: 'Dataset Feedback & Suggestions',
      copyEmail: 'COPY',
      lLocation: 'Nanjing, Jiangsu, China',
      copyright: '© 2026 BSR Intelligence Technology Company, Ltd. (南京佰赛睿智能科技有限公司). License: CC BY-NC 4.0.'
    }
  },

  zh: {
    pageTitle: 'BSR-KINEFORCE',
    nav: {
      viewer: '01 实时演示',
      overview: '02 国际标准',
      taxonomy: '03 动作体系',
      pipeline: '04 方法规范',
      qc: '05 质量与对比',
      access: '06 快速接入',
      ctaHf: '快速接入'
    },
    hero: {
      pill: 'BSR-KINEFORCE · CC BY-NC 4.0',
      titleBox: '面向物理真值的',
      titleLine2: '多模态运动数据集',
      subtitle: 'BSR-KINEFORCE 同步提供 100 Hz 光学动作捕捉、1000 Hz 六维地面反作用力与力矩、AMASS 兼容 SMPL 运动学、Type-2 C3D 生物力学数据，以及隐私保护参考 RGB 视频，支持具身机器人训练与评测以及生物力学分析。',
      btnDownload: '浏览数据规范与快速接入',
      btnDownloadSub: 'Apache Parquet · AMASS .npz · Type-2 C3D · MP4',
      btnViewer: '检视实时 3D 演示',
      btnCustom: '商业授权与定制合作',
      trust1: '右手 FLU 坐标系 · 国际单位制 (SI)',
      trust2: '零打包 SMPL .PKL 权重',
      trust3: 'CC BY-NC 4.0 数据 · APACHE-2.0 工具',
      figCaption: '光学动捕与六维力场',
      m1Idx: '/ 01 · 光学运动学',
      m1Val: '50 标记点 · 100 HZ',
      m1Lbl: '全身光学动捕、60 骨骼层级骨架与 50 Hz 拟合 SMPL',
      m2Idx: '/ 02 · 接触动力学',
      m2Val: '六维测力台 · 1000 HZ',
      m2Lbl: '硬件同步六维地面反作用力与力矩采集',
      m3Idx: '/ 03 · 国际通用格式',
      m3Val: 'PARQUET · AMASS · C3D',
      m3Lbl: 'Apache Arrow Parquet、AMASS .npz、Type-2 C3D 与参考 MP4',
      m4Idx: '/ 04 · 清晰开源协议',
      m4Val: 'CC BY-NC 4.0',
      m4Lbl: '学术与非商业研究开放 · 支持商业书面授权合作'
    },
    viewer: {
      kicker: '同步多模态数据回放',
      titleA: '同步三维回放',
      titleBox: '多模态数据',
      titleB: '与六维力学。',
      desc: '同步回放全身光学骨架运动、40 块十字测力台激活热力、六维地面反作用力与力矩波形，以及经头部隐私模糊处理的参考 RGB 视频——全模态严格锁定于同一时间轴。',
      sampleLabel: '同步回放 // 双足移动全身运动学 · 40 块力台六维力、力矩与参考视频同步',
      btnFullscreen: '全屏展开',
      btnExitFullscreen: '退出全屏',
      wb1k: '测力台阵列规格',
      wb1v: '多板六维测力台阵列 · 原生 1000 Hz 采样',
      wb2k: '多模态同步流',
      wb2v: '100 Hz 光学动捕 · 50 Hz SMPL · 1000 Hz 六维力 · RGB 视频',
      wb3k: '空间坐标规范',
      wb3v: '右手 FLU 坐标系（+X 前，+Y 左，+Z 上）· SI 国际单位',
      wb4k: '国际通用格式',
      wb4v: 'Apache Parquet · AMASS .npz · Type-2 C3D · CC BY-NC 4.0'
    },
    trinity: {
      kicker: '国际通用标准 · 多格式同步交付',
      titleA: '全面对齐国际',
      titleBox: '机器人与生物力学标准',
      desc: '全量数据统一采用右手 FLU 坐标系与国际单位制（SI），同步提供机器人学习、计算机图形学与生物力学领域广泛采纳的开放格式，助力强化学习、全身运控与物理动力学研究开箱即用。',
      c1Title: '光学动捕、六维力与参考视频（Parquet）',
      c1Desc: '提供 100 Hz 全身 50 标记点轨迹与 60 骨骼父节点局部四元数姿态，与 1000 Hz 六维地反力及力矩严格同步，并配套经头部模糊隐私处理的参考 RGB 视频。',
      c2Title: '国际标准生物力学 C3D（1000 Hz 力台）',
      c2Desc: '遵循行业通用 Type-2 测力台规范的 C3D 文件，整合 100 Hz 三维标记点与原生 1000 Hz 校准模拟波形，可直接接入 ezc3d、OpenSim 与 Visual3D 等工具链。',
      c3Title: '严格对齐 50 Hz SMPL 与 AMASS 兼容 .npz',
      c3Desc: '提供与 AMASS 兼容的 .npz 及 Parquet 格式，包含全局平移、72 自由度轴角姿态、恒定体型参数及同步足底接触与力学通道，仓库严格零打包任何 .pkl 模型权重。',
      syncKicker: '硬件级同步采集 · 1:10 采样比例',
      syncTitle: '100 Hz 光学运动学与 1000 Hz 六维力精确对齐',
      syncDesc: '1000 Hz 高频六维力采样以 10 倍于光学帧率的分辨率完整记录足跟着地冲击、切向摩擦与重心转移过程，同时坚持足-板独占归因原则，不在共踩测力台上进行人工合成拆解。',
      r1: '光学动捕与骨架',
      r2: '六维测力台',
      syncFoot: '严格 1:10 时间对齐 · SI 国际单位（M, N, N·M）',
      dvKicker: '坐标规范与数据保真原则',
      c4Title: '统一 FLU 坐标系与透明缺失掩码机制',
      c4Desc: '所有光学标记点、骨骼朝向、力学矢量及压力中心（CoP）均统一注册至右手 FLU 坐标系（+X 向前，+Y 向左，+Z 向上）。缺失观测点与不确定接触区间均以显式掩码标注，绝不进行人工插值伪造，最大限度保留原始物理真实性。',
      dvLeft: '坐标系：右手 FLU（+X 前，+Y 左，+Z 上）',
      dvRight: 'ARROW 可空掩码 · 零合成插值'
    },
    taxonomy: {
      kicker: '动作大类体系（C1–C6）',
      title: '覆盖六大人形全身运控核心维度。',
      desc: '围绕人形机器人全身运控六大核心运动类别构建统一目录结构、FLU 坐标系与多模态数据规范。当前已开放全向基础移动（C1）数据，其余类别与多被试数据将持续扩充发布。',
      v1Btn: '全部动作大类（C1–C6）',
      v2Btn: '当前已开放（C1）',
      v1Subjects: 'C1–C6 统一多模态数据规范 · C1 全向移动已开放 · C2–C6 持续扩充中',
      v2Subjects: 'C1_LOCOMOTION · 全向行走与转向 · 100 HZ 光学动捕 · 1000 HZ 六维力 · SMPL · C3D · RGB',
      previewBtn: '查看实时演示 →',
      availLabel: '已开放',
      upcomingLabel: '规划中',
      epMetaLabel: 'PARQUET · AMASS · C3D · RGB',
      items: [
        { code: 'C1', slug: 'C1_locomotion/', status: 'avail', title: '全向基础移动', tags: ['慢走 / 常速走 / 快走', '倒走与侧移走', '原地转身', '8 字绕行与启停'] },
        { code: 'C2', slug: 'C2_transition/', status: 'upcoming', title: '姿态过渡与平衡', tags: ['站立 ↔ 深蹲', '坐站起身', '单脚平衡', '弯腰拾物', '重心转移'] },
        { code: 'C3', slug: 'C3_agility/', status: 'upcoming', title: '动态与敏捷步态', tags: ['慢跑与奔跑', '急停急转', '双脚跳 / 单脚跳', '跨步越障'] },
        { code: 'C4', slug: 'C4_terrain/', status: 'upcoming', title: '复杂地形通行', tags: ['上下斜坡', '上下楼梯', '离散不平地形', '硬地-软垫切换'] },
        { code: 'C5', slug: 'C5_perturbation/', status: 'upcoming', title: '外力抗扰恢复', tags: ['多方向推力扰动', '站立抗扰恢复', '行走跨步平衡恢复'] },
        { code: 'C6', slug: 'C6_loco_manipulation/', status: 'upcoming', title: '移动操作与负重', tags: ['双手搬箱行走', '单手提物', '推拉重物', '伴随上肢操作行走'] }
      ]
    },
    pipeline: {
      kicker: '标准化数据生产方法论',
      title: '全链路可验证数据处理闭环。',
      desc: '贯穿同步多模态采集、空间坐标与单位统一、光学异常清理与掩码保真、多格式开放封装、定量物理质检与加密哈希校验全流程。',
      inLabel: '阶段输入',
      outLabel: '标准产出',
      stages: [
        {
          num: '01', short: '同步采集',
          title: '阶段 01 · 硬件同步多模态数据采集',
          desc: '在统一空间标定体系下，同步采集 100 Hz 50 标记点光学动捕、60 骨骼运动、1000 Hz 六维测力台信号与参考 RGB 视频。',
          input: '标定光学动捕空间、六维测力台阵列与参考相机',
          output: '时间严格同步的多模态光学、力学与视频原始流',
          steps: [
            { tag: '光学动捕', title: '全身 50 标记点与 60 骨骼捕捉（100 Hz）', desc: '高精度记录全身三维标记点轨迹与完整层级骨骼运动学信息。' },
            { tag: '六维力学', title: '六维测力台阵列（1000 Hz）', desc: '以 1000 Hz 高采样率完整捕捉三轴地面反作用力与三轴力矩动态。' },
            { tag: '隐私保护', title: '同步脱敏参考 RGB 视频', desc: '提供经头部模糊处理的参考视频，在兼顾可视化核验的同时保护被试隐私。' }
          ]
        },
        {
          num: '02', short: '坐标统一',
          title: '阶段 02 · 统一 FLU 坐标系与国际单位制转换',
          desc: '将光学轨迹、骨骼姿态、力矢量及压力中心统一配准至右手 FLU 坐标系，并采用国际单位制（SI）进行标准化表达。',
          input: '多传感器原始坐标流与空间标定参数',
          output: 'FLU 对齐运动学与板面校准六维力（m, N, N·m）',
          steps: [
            { tag: 'FLU 规范', title: '右手 FLU 坐标系标准', desc: '全局统一为 +X 向前、+Y 向左、+Z 向上，骨骼采用父节点相对局部单位四元数。' },
            { tag: '板面校准', title: '测力台板面力矩归算', desc: '依据标准刚体平行轴定理将六维力矩准确归算至测力台表面（z = 0）。' },
            { tag: '物理保真', title: '拒绝人为过度平滑与共踩拆解', desc: '保留真实高频接触冲击特性，不对共踩测力台载荷进行合成切分。' }
          ]
        },
        {
          num: '03', short: '异常清理',
          title: '阶段 03 · 光学异常清理与非插值掩码保留',
          desc: '在模型拟合与封装前自动识别瞬态光学飞点与并发标记互换，对缺失样本采用显式掩码标记而不进行合成插值。',
          input: 'FLU 配准后的 100 Hz 50 标记点光学轨迹',
          output: '标签一致的标记点轨迹与显式有效性掩码',
          steps: [
            { tag: '标签恢复', title: '并发标记互换区间还原', desc: '识别成对标记点的并发跳变并在互换区间内准确恢复解剖学对应关系。' },
            { tag: '显式掩码', title: '严格非插值缺失标注', desc: '对遮挡或剔除的光学样本以布尔有效性掩码显式标出，杜绝虚构轨迹点。' },
            { tag: '透明记录', title: '处理统计随包留档', desc: '在各动作配套质量报告中完整记录清理前后的统计信息以供审计。' }
          ]
        },
        {
          num: '04', short: '多格式封装',
          title: '阶段 04 · 国际通用多格式开放封装',
          desc: '同一序列同步封装为 Apache Parquet（LeRobot 风格分片）、AMASS 兼容 SMPL（.npz 与 Parquet）、Type-2 C3D 及 MP4 视频。',
          input: '清理后的 FLU 运动学、1000 Hz 六维力与参考视频',
          output: 'Parquet、SMPL/AMASS .npz、Type-2 C3D 与 MP4 数据包',
          steps: [
            { tag: 'PARQUET', title: 'Apache Arrow / Parquet 列式存储', desc: '基于可空 Arrow 列高效存储 100 Hz 运动学与 1000 Hz 六维力，适配主流 ML 训练管线。' },
            { tag: 'AMASS', title: '严格 2:1 对齐 50 Hz SMPL 与 AMASS .npz', desc: '保持同被试恒定体型参数，输出 72 自由度轴角姿态并与足底接触状态逐帧同步。' },
            { tag: 'C3D', title: '国际标准 Type-2 生物力学 C3D', desc: '封装 100 Hz 三维标记点与 1000 Hz 校准模拟波形，无缝衔接专业生物力学分析软件。' }
          ]
        },
        {
          num: '05', short: '物理质检',
          title: '阶段 05 · 多维度定量物理质量验证',
          desc: '围绕时间同步、运动学连续性、足底接触力学与模型拟合精度开展系统化定量检验，并为每个动作包提供中英双语质检报告。',
          input: '多模态封装数据包与同步元数据',
          output: '中英双语质量报告与机读 JSON 审计摘要',
          steps: [
            { tag: '接触力学', title: '动力学闭合性与防滑步核验', desc: '量化检验实测垂向地反力与人体惯性的动力学闭合残差、CoP 配准及支撑期足底滑步。' },
            { tag: '运动学', title: '四元数规范与 SMPL 拟合精度', desc: '校验单位四元数模长、解剖学关节限位、足地穿插及 SMPL 标记重投影误差。' },
            { tag: '双语报告', title: '透明可复现的质量文档', desc: '各动作包均内置中英文 Markdown 与 JSON 质量摘要，方便研究者按需筛选训练子集。' }
          ]
        },
        {
          num: '06', short: '校验发布',
          title: '阶段 06 · 完整性哈希校验与分层合规发布',
          desc: '随发布包提供全文件 SHA-256 校验清单与清晰的三层开源授权隔离，保障学术研究与企业合规审查透明无忧。',
          input: '通过验证的多模态数据包与中英文档',
          output: 'SHA-256 发布清单与分层合规发行版',
          steps: [
            { tag: 'SHA-256', title: '全文件加密完整性校验', desc: '通过 RELEASE_MANIFEST.json 提供全部打包文件的 SHA-256 校验值，确保下载与归档一致。' },
            { tag: '合规隔离', title: '清晰分层知识产权边界', desc: '明确区分 CC BY-NC 4.0 核心数据与 C3D/视频、SMPL 非商业边界（0 .pkl）及 Apache-2.0 工具仓。' },
            { tag: '隐私治理', title: '负责任数据使用规范', desc: '全流程执行去标识化与视频头部模糊处理，严禁任何针对被试的身份重识别尝试。' }
          ]
        }
      ]
    },
    annotations: {
      kicker: '多模态数据表示体系',
      title: '运动学、接触力学与标准元数据。',
      desc: '依据国际机器人与生物力学通用抽象分层组织，涵盖原始三维标记点、六维地反力与力矩、参数化人体模型、任务语义及加密完整性清单。',
      granularityLbl: '采样率 / 粒度',
      methodLbl: '遵循国际规范',
      pathLbl: '标准格式',
      layers: [
        {
          id: '01', name: '光学运动学与层级骨架', short: '100 HZ · 50 标记点 / 60 骨骼',
          title: '01 · 三维光学标记点与层级人体骨架',
          desc: '提供 100 Hz 全身 50 个三维标记点坐标及 60 骨骼父节点相对局部单位四元数姿态，统一配准至右手 FLU 坐标系并附带显式有效性掩码。',
          fields: ['50 标记点三维坐标 (m)', '60 骨骼局部四元数', '全局根位姿 (FLU)', '显式标记与骨骼有效性掩码', '零合成插值'],
          granularity: '100 Hz 帧级',
          method: '右手 FLU 坐标系（+X 前，+Y 左，+Z 上）· SI 国际单位',
          path: 'data_raw_50pt/*.parquet · data_c3d/*.c3d'
        },
        {
          id: '02', name: '六维地面反作用力与压力中心', short: '1000 HZ · 六维测力台阵列',
          title: '02 · 同步六维地反力、力矩与接触状态',
          desc: '提供归算至测力台表面的原生 1000 Hz 总力与单脚六维力/力矩，配套支撑状态、压力中心（CoP）、步态相位、摩擦利用比及可空不确定接触标志。',
          fields: ['1000 Hz 总地反力 (N)', '1000 Hz 单脚六维力/力矩 (N, N·m)', 'Type-2 测力台通道', '支撑与足底 CoP (m)', '支撑/步态与接触模式掩码'],
          granularity: '1000 Hz 力学波形 + 100 Hz 接触状态',
          method: '足-板独占归因 · Apache Arrow 可空语义',
          path: 'data_raw_50pt/*.parquet · data_c3d/*.c3d'
        },
        {
          id: '03', name: 'SMPL 与 AMASS 兼容运动学', short: '50 HZ · 严格 2:1 对齐',
          title: '03 · 参数化人体模型（AMASS / SMPL）',
          desc: '与 100 Hz 光学数据严格 2:1 对齐的国际通用人体运动表示，包含全局平移、72 自由度轴角姿态、恒定被试体型参数与同步足底力学通道。',
          fields: ['全局平移 trans (T, 3)', '轴角姿态 poses (T, 72)', '体型参数 betas (10,)', '同步单脚六维力/力矩', '零打包 .pkl 模型权重'],
          granularity: '50 Hz 严格 2:1 对齐',
          method: 'AMASS .npz & Apache Parquet · SMPL / Meshcapade 协议边界',
          path: 'data_smpl/*.parquet · data_smpl/amass_npz/*.npz'
        },
        {
          id: '04', name: '参考视频与任务语义元数据', short: '同步 MP4 · PARQUET 元数据',
          title: '04 · 隐私保护参考 RGB 视频与动作语义表',
          desc: '提供时间对齐的头部打码参考 RGB 视频，以及标准化的 Episode、Task、Subtask 元数据表与通道统计量，便于可视化核验与多任务策略训练。',
          fields: ['头部模糊参考 RGB (MP4)', '动作大类与标签 (C1–C6)', 'Episode 与子动作索引表', '全通道均值/方差/极值统计', '测力台空间几何定义'],
          granularity: 'Episode / 子动作级与同步视频流',
          method: 'LeRobot 风格标准元数据布局（JSON + Parquet）',
          path: 'videos/*.mp4 · meta/info.json · meta/*.parquet'
        },
        {
          id: '05', name: '质量报告与加密完整性清单', short: '中英双语报告 · SHA-256',
          title: '05 · 可复现质量审计文档与 SHA-256 清单',
          desc: '每个动作包均附带中英双语质量报告与机读 JSON 摘要，并配合全仓库 SHA-256 校验清单，确保科研复现与归档分发安全可靠。',
          fields: ['单动作双语质检报告 (EN / ZH)', '机读 JSON 审计摘要', '全文件 SHA-256 校验清单', '分层授权声明', '负责任使用合规条款'],
          granularity: '单动作包级与全局仓库级',
          method: 'SHA-256 完整性校验 · 自动化多维物理审计',
          path: 'QC_REPORT.md · QC_REPORT-zh.md · RELEASE_MANIFEST.json'
        }
      ]
    },
    qc: {
      kicker: '物理质量保障体系',
      titleA: '定量化',
      titleBox: '物理一致性验证',
      desc: '所有发布的动作数据包均随附中英双语质量报告与机读元数据，从时间同步、运动学保真度、接触力学闭合性及跨格式一致性等维度提供透明可查的质量基准。',
      summary: [
        { k: '空间坐标与单位制', v: '右手 FLU 坐标系 · SI (m, N, N·m)', accent: true },
        { k: '跨模态硬件同步', v: '100 Hz 光学动捕 : 1000 Hz 六维力', accent: false },
        { k: '国际通用开放格式', v: 'Parquet · AMASS .npz · Type-2 C3D', accent: true },
        { k: '完整性与文档规范', v: 'SHA-256 清单 · 中英双语报告', accent: false }
      ],
      headers: ['验证维度', '适用范围', '核心物理与工程校验要点', '交付参考文档'],
      rows: [
        ['跨模态时间同步', '100 Hz 光学 ↔ 1000 Hz 力台', '校验光学动捕、六维力台与参考视频之间的严格 1:10 采样比例与时间戳对齐', 'meta/info.json · QC_REPORT.md'],
        ['光学运动学保真度', '50 标记点与 60 骨骼骨架', '核验标记遮挡统计、非插值飞点掩码处理与骨骼单位四元数模长连续性', 'data_raw_50pt/ · QC_REPORT.md'],
        ['六维力学与接触有效性', 'Type-2 测力台阵列', '核验板面（z = 0）力矩校准、足-板独占归因及未知接触可空保护机制', 'data_c3d/ · data_raw_50pt/'],
        ['接触动力学物理验证', '地面反作用力学特性', '检验实测垂向地反力与人体惯性的动力学闭合度、CoP 入板配准与支撑期防滑步', 'QC_REPORT.md · meta/qc_report.json'],
        ['参数化人体拟合精度', '50 Hz SMPL / AMASS .npz', '验证恒定被试体型参数、标记重投影误差、解剖学关节限位与足地穿插控制', 'data_smpl/ · QC_REPORT.md'],
        ['数据结构与归档校验', '全量发布数据包', '保证 Apache Arrow / Parquet 列结构一致、C3D 往返读写无损及全文件 SHA-256 校验', 'RELEASE_MANIFEST.json']
      ],
      note1Title: '透明可复现的质量文档',
      note1Body: '每个动作目录均随附中英文质量报告（QC_REPORT.md / QC_REPORT-zh.md）及机读 JSON 摘要（meta/qc_report.json），便于研究者依据自身任务需求开展可复现的数据筛选。',
      note2Title: '坚持物理真实与零虚构原则',
      note2Body: 'BSR-KINEFORCE 坚持物理真实性优先于表面平滑：缺失光学标记、不确定接触区间及共踩测力台帧均采用国际通用的可空掩码显式标示，不进行人工插值或合成载荷拆分。'
    },
    compare: {
      kicker: '全球主流数据集横向对比',
      title: '仅靠纯运动学远远不够。',
      desc: '在兼容主流动作捕捉生态格式的基础上，进一步补齐硬件同步 1000 Hz 六维足底力、国际标准 Type-2 C3D 与定量物理一致性验证。',
      hFeat: '核心能力与国际标准维度',
      hBsr: 'BSR-KINEFORCE',
      hBones: 'BONES-SEED',
      hAmass: 'AMASS',
      hMotionX: 'MOTION-X',
      hAgibot: 'AGIBOT WORLD',
      rows: [
        ['同步六维足底地反力与力矩', '✓ 六维测力台 · 1000 Hz 原生', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '✗ 仅运动学骨架', '△ 侧重手臂遥操力'],
        ['物理动力学与防滑步验证', '✓ 动力学闭合与支撑防滑校验', '✗ 视觉 / 语义质检', '✗ 仅光学重建', '✗ 视频姿态估计', '△ 策略级筛选'],
        ['国际标准生物力学 C3D 支持', '✓ Type-2 C3D（1000 Hz 模拟量）', '✗ BVH / FBX', '✗ 仅 .npz', '✗ 仅 .pkl', '✗ HDF5 / Parquet'],
        ['多模态同步交付体系', '✓ 50 点 + SMPL/AMASS + C3D + RGB', '✓ SOMA + 机器人', '△ 仅 SMPL', '△ 仅 SMPL-X', '△ 机器人关节态 + RGB'],
        ['列式机器学习存储（Parquet）', '✓ LeRobot 风格 Parquet', '✓ HF 审批 (BVH)', '✗ 传统 .npz', '✗ 自定义 .pkl', '✓ HF / 自定义'],
        ['开源授权与商业合作路径', '✓ CC BY-NC 4.0 + Apache-2.0 工具', '△ 仅限学术 / 初创', '✗ 非商业协议', '✗ 仅限学术研究', '△ 平台定制条款'],
        ['加密校验与双语质检报告', '✓ SHA-256 清单 + 中英报告', '△ 元数据日志', '△ MoSh++ 拟合', '✗ 未审计网络源', '△ 平台内部日志']
      ]
    },
    access: {
      kicker: '快速接入 · 国际通用 PYTHON 生态',
      title: '使用 PYARROW、NUMPY、EZC3D 与 IMAGEIO 即刻读取。',
      desc: '全面采用开放标准数据格式，可直接接入 Python 机器学习、强化学习与生物力学分析工具链，并配套清晰的分层知识产权授权边界。',
      repoHeader: '标准仓库目录结构 · BSR-KINEFORCE/',
      copyBtn: '复制',
      copied: '已复制',
      tabs: {
        parquet: 'PARQUET',
        smpl: 'SMPL 50HZ',
        amass: 'AMASS .NPZ',
        c3d: 'TYPE-2 C3D',
        video: '参考视频',
        bib: 'BIBTEX 引用'
      },
      compatTitle: '标准 PYTHON 依赖与生态兼容性',
      compatBody: '安装国际通用开源依赖：pip install numpy pyarrow pandas ezc3d "imageio[ffmpeg]"。仓库采用面向多模态生物力学扩展的 LeRobot 风格分片 Parquet 布局与可空 Arrow 列，推荐直接使用 pyarrow 或通过薄适配层接入下游机器人框架。',
      namingTitle: '空间规范与负责任使用声明',
      namingBody: '全部空间与力学数据均遵循右手 FLU 坐标系（+X 前，+Y 左，+Z 上）及 SI 国际单位制（m, N, N·m）。参考视频已进行头部模糊隐私保护，严禁对任何被试进行身份重识别；请通过 RELEASE_MANIFEST.json 核验文件 SHA-256 完整性。',
      lic1Title: '核心多模态数据、C3D 与视频',
      lic1Desc: '光学动捕 Parquet、Type-2 C3D 力学文件、参考视频、元数据与质检报告遵循 CC BY-NC 4.0 协议，面向学术与非商业研究开放；商业使用请联系 contact@bsr-robotics.com 获取书面授权。',
      lic2Title: 'SMPL 与 AMASS 兼容衍生资产',
      lic2Desc: '独立存放于 data_smpl/ 目录，仅限非商业研究用途并严格遵守 SMPL / Meshcapade 协议边界，仓库零打包任何官方 .pkl 权重；严禁对被试进行任何身份重识别尝试。',
      lic3Title: '数据处理与校验工具链',
      lic3Desc: '数据处理、格式导出与自动化校验脚本在独立代码仓库中遵循 Apache-2.0 开源协议维护，所有发行文件均在 RELEASE_MANIFEST.json 中提供 SHA-256 校验值。'
    },
    cta: {
      kicker: '关于 BSR 佰赛睿 · 机构愿景',
      titleBox: '物理真值数据',
      titleA: '与评测基础设施',
      titleB: '面向 Physical AI。',
      desc: '南京佰赛睿智能科技有限公司致力于构建物理可信的多模态数据集与量化评测基础设施，推动 Physical AI 与生物力学领域的运动能力发展。',
      btnPrimary: '申请商业授权或定制采集',
      btnPrimarySub: 'contact@bsr-robotics.com · BSR-KINEFORCE',
      btnSecondary: '导出技术概览 (.MD)'
    },
    dock: {
      sections: {
        viewer: '01 / 实时演示',
        overview: '02 / 国际标准',
        taxonomy: '03 / 动作体系',
        pipeline: '04 / 方法规范',
        qc: '05 / 质量与对比',
        access: '06 / 快速接入',
        about: '07 / 关于 BSR'
      }
    },
    modal: {
      title: '商业授权申请与定制采数咨询',
      nameLbl: '您的姓名 / 职位',
      namePh: '例如：张工 — 机器人算法研发负责人',
      orgLbl: '机构 / 企业名称',
      orgPh: '例如：某某智能科技有限公司',
      emailLbl: '工作邮箱',
      emailPh: 'name@company.com',
      scopeLbl: '主要合作方向',
      opt1: '申请 CC BY-NC 4.0 之外的商业书面授权',
      opt2: '了解 C2–C6 后续动作大类与数据集扩展计划',
      opt3: '定制同步光学动捕与六维测力台专项采集',
      opt4: '隐私保护、下架处理与合规审查对接',
      opt5: '数据集建议、问题纠错与使用反馈',
      notesLbl: '具体技术需求（选填）',
      notesPh: '预期应用场景、所需动作大类（C1–C6）、数据格式需求（Parquet / AMASS / C3D）或定制采集工况...',
      submit: '提交咨询意向',
      sending: '发送中...',
      cancel: '取消',
      successToast: '已成功发送至 contact@bsr-robotics.com，我们将尽快回复',
      errorToast: '发送失败 — 请直接致信 contact@bsr-robotics.com',
      emailCopiedToast: '已复制联系邮箱：contact@bsr-robotics.com'
    },
    footer: {
      ackText: '致谢：衷心感谢 FZMotion（光学动作捕捉系统）与 NBIT FP（六维测力台阵列）在同步多模态数据采集中提供的硬件与技术支持。',
      homepageLink: '官方主页 ↗',
      companyEn: 'BSR Intelligence Technology Company, Ltd.',
      companyZh: '南京佰赛睿智能科技有限公司',
      tagline: '致力于构建物理可信、遵循国际标准的人形机器人多模态动作捕捉与接触动力学数据基础设施。',
      col1: '/ 数据集概览',
      col2: '/ 质量与接入',
      col3: '/ 联系我们',
      lViewer: '实时 3D 交互演示',
      lOverview: '国际标准与格式',
      lTaxonomy: 'C1–C6 动作体系',
      lPipeline: '标准化生产方法',
      lSchema: '多模态数据表示',
      lQc: '物理质量保障',
      lCompare: '全球基准对比',
      lLicense: 'CC BY-NC 4.0 / Apache-2.0',
      lHf: '官方项目主页',
      lInquiry: '商业授权与定制咨询',
      lFeedback: '数据集建议与问题反馈',
      copyEmail: '复制',
      lLocation: '中国 · 江苏省南京市',
      copyright: '© 2026 南京佰赛睿智能科技有限公司 (BSR Intelligence Technology Company, Ltd.). 协议：CC BY-NC 4.0。'
    }
  }
};
