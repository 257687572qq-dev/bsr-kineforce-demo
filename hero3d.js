/* ==========================================================================
   BSR-KineForce Real-Time GPU WebGL 3D Laser Point-Cloud Engine (v4.0)
   - 38,000 sculpted 8-head heroic Olympic sprinter 3D points (peak toe-off biomechanics)
   - True volumetric front/back depth attenuation + crisp Fresnel rim (translucent, never blown out)
   - 17 high-visibility Optical-Laser MoCap Beacons (pure-white core + lime ring + 4-pt laser cross-flare)
   - Dual-layer 3D Kinetic Wake: 220 live 3D photonic speed streaks + 9,600 luminous micro-sparkle particles
   - Studio obsidian ground light pool + lit 3D calibration grid + lower-leg glossy floor reflection
   - Silky effortless mouse-move 3D camera perspective sway (NO dragging, preserves editorial framing)
   ========================================================================== */

(function () {
  'use strict';

  function decodeB64(b64, TypedCtor) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TypedCtor(bytes.buffer);
  }

  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mat4LookAt(eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1
    ]);
  }

  function compileProgram(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  function initHero3D() {
    const canvas = document.getElementById('hero3dCanvas');
    const heroEl = document.getElementById('heroSection');
    const cloud = window.BSR_LASER_CLOUD_3D;
    if (!canvas || !heroEl || !cloud) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    // Decode 38,000 sculpted 8-head athletic 3D surface points + normals + sparkle seeds
    const N_BODY = cloud.nBody;
    const posQ = decodeB64(cloud.posB64, Int16Array);
    const nrmQ = decodeB64(cloud.nrmB64, Int8Array);
    const spkQ = decodeB64(cloud.spkB64, Uint8Array);

    const bodyPos = new Float32Array(N_BODY * 3);
    const bodyNrm = new Float32Array(N_BODY * 3);
    const bodySpk = new Float32Array(N_BODY);
    const invP = 1.0 / cloud.posScale;
    const invN = 1.0 / 127.0;
    const invS = 1.0 / 255.0;
    for (let i = 0; i < N_BODY; i++) {
      bodyPos[i * 3] = posQ[i * 3] * invP;
      bodyPos[i * 3 + 1] = posQ[i * 3 + 1] * invP;
      bodyPos[i * 3 + 2] = posQ[i * 3 + 2] * invP;
      bodyNrm[i * 3] = nrmQ[i * 3] * invN;
      bodyNrm[i * 3 + 1] = nrmQ[i * 3 + 1] * invN;
      bodyNrm[i * 3 + 2] = nrmQ[i * 3 + 2] * invN;
      bodySpk[i] = spkQ[i] * invS;
    }

    // Subsampled lower-leg reflection points (y < 0.78, every 2nd point -> ~90% GPU saving in reflection pass)
    const reflIdx = [];
    for (let i = 0; i < N_BODY; i += 2) {
      if (bodyPos[i * 3 + 1] < 0.78) reflIdx.push(i);
    }
    const N_REFL = reflIdx.length;
    const reflPos = new Float32Array(N_REFL * 3);
    const reflNrm = new Float32Array(N_REFL * 3);
    const reflSpk = new Float32Array(N_REFL);
    for (let k = 0; k < N_REFL; k++) {
      const i = reflIdx[k];
      reflPos[k * 3] = bodyPos[i * 3]; reflPos[k * 3 + 1] = bodyPos[i * 3 + 1]; reflPos[k * 3 + 2] = bodyPos[i * 3 + 2];
      reflNrm[k * 3] = bodyNrm[i * 3]; reflNrm[k * 3 + 1] = bodyNrm[i * 3 + 1]; reflNrm[k * 3 + 2] = bodyNrm[i * 3 + 2];
      reflSpk[k] = bodySpk[i];
    }

    let rngState = 20260808;
    const rand = () => {
      rngState = (rngState * 1664525 + 1013904223) >>> 0;
      return rngState / 4294967296;
    };

    // Build trailing/silhouette-biased body index pool so EVERY wake streak & particle emits directly from the runner!
    const wakePool = [];
    for (let i = 0; i < N_BODY; i++) {
      // Favor trailing side & silhouette rim (n.x < 0.38) so trails stream authentically off the skin
      if (bodyNrm[i * 3] < 0.38) wakePool.push(i);
    }
    const pickWakeIdx = () => wakePool.length
      ? wakePool[Math.floor(rand() * wakePool.length)]
      : Math.floor(rand() * N_BODY);

    // Layer A: 260 Body-Anchored Multi-Segment 3D Photonic Laser Filaments (rooted directly on the runner's skin!)
    const N_STREAKS = 260;
    const STREAK_SEGS = 6;
    const STREAK_VERTS = N_STREAKS * STREAK_SEGS * 2;
    const streakOrig = new Float32Array(STREAK_VERTS * 3);
    const streakMeta = new Float32Array(STREAK_VERTS * 4); // [phase0, speed, totalLength, isLime]
    const streakFrac = new Float32Array(STREAK_VERTS);     // s in [0.0 (on skin) -> 1.0 (fading tail)]
    let sk = 0;
    for (let i = 0; i < N_STREAKS; i++) {
      const idx = pickWakeIdx();
      const ox = bodyPos[idx * 3];
      const oy = bodyPos[idx * 3 + 1];
      const oz = bodyPos[idx * 3 + 2];
      const phase0 = rand();
      const speed = 0.42 + rand() * 0.72;
      const len = 0.42 + Math.pow(rand(), 1.25) * 1.45;
      const isLime = rand() < 0.34 ? 1.0 : 0.0;
      for (let seg = 0; seg < STREAK_SEGS; seg++) {
        const s0 = seg / STREAK_SEGS;
        const s1 = (seg + 1) / STREAK_SEGS;
        for (const sVal of [s0, s1]) {
          streakOrig[sk * 3] = ox;
          streakOrig[sk * 3 + 1] = oy;
          streakOrig[sk * 3 + 2] = oz;
          streakMeta[sk * 4] = phase0;
          streakMeta[sk * 4 + 1] = speed;
          streakMeta[sk * 4 + 2] = len;
          streakMeta[sk * 4 + 3] = isLime;
          streakFrac[sk] = sVal;
          sk++;
        }
      }
    }

    // Layer B: 11,000 Skin-Emitted Flowing 3D Micro-Sparkle Wake Particles (densest right at body edge!)
    const N_TRAIL = 7200;
    const trailOrig = new Float32Array(N_TRAIL * 3);
    const trailMeta = new Float32Array(N_TRAIL * 4); // [phase0, speed, spreadY, isLime]
    for (let i = 0; i < N_TRAIL; i++) {
      const idx = pickWakeIdx();
      trailOrig[i * 3] = bodyPos[idx * 3];
      trailOrig[i * 3 + 1] = bodyPos[idx * 3 + 1];
      trailOrig[i * 3 + 2] = bodyPos[idx * 3 + 2];
      trailMeta[i * 4] = rand();
      trailMeta[i * 4 + 1] = 0.24 + rand() * 0.66;
      trailMeta[i * 4 + 2] = (rand() - 0.5) * 0.16;
      trailMeta[i * 4 + 3] = rand() < 0.30 ? 1.0 : 0.0;
    }

    // Ground Studio Light-Pool Quad on Y = -0.002
    const groundQuad = new Float32Array([
      -4.2, -0.002, -4.2,   4.2, -0.002, -4.2,   4.2, -0.002,  4.2,
      -4.2, -0.002, -4.2,   4.2, -0.002,  4.2,  -4.2, -0.002,  4.2
    ]);

    // Fine 3D Optical Calibration Floor Grid
    const gridVerts = [];
    const gridSpan = 3.8;
    const gridStep = 0.36;
    for (let g = -gridSpan; g <= gridSpan + 0.001; g += gridStep) {
      gridVerts.push(g, 0.001, -gridSpan, g, 0.001, gridSpan);
      gridVerts.push(-gridSpan, 0.001, g, gridSpan, 0.001, g);
    }

    // 3D Concentric Force-Plate Contact Rings + 3D Skeleton
    const fc = cloud.footCenter;
    const accentLineVerts = [];
    for (const r of [0.11, 0.19, 0.29]) {
      const segs = 56;
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        if (r > 0.25 && s % 2 === 1) continue;
        accentLineVerts.push(
          fc[0] + Math.cos(a0) * r, 0.003, fc[2] + Math.sin(a0) * r,
          fc[0] + Math.cos(a1) * r, 0.003, fc[2] + Math.sin(a1) * r
        );
      }
    }

    // Dedicated High-Visibility 3D Volumetric Ground Reaction Force (GRF) Laser Arrow
    function buildVolumetricArrow(p0, pTip, rShaft, rHead, headLen, segs) {
      const dx = pTip[0] - p0[0], dy = pTip[1] - p0[1], dz = pTip[2] - p0[2];
      const L = Math.hypot(dx, dy, dz) || 1;
      const ux = dx / L, uy = dy / L, uz = dz / L;
      // Orthonormal basis (u along arrow, b1 & b2 perpendicular)
      const refX = Math.abs(ux) < 0.8 ? 1 : 0, refY = Math.abs(ux) < 0.8 ? 0 : 1, refZ = 0;
      let b1x = uy * refZ - uz * refY, b1y = uz * refX - ux * refZ, b1z = ux * refY - uy * refX;
      const b1l = Math.hypot(b1x, b1y, b1z) || 1;
      b1x /= b1l; b1y /= b1l; b1z /= b1l;
      const b2x = uy * b1z - uz * b1y, b2y = uz * b1x - ux * b1z, b2z = ux * b1y - uy * b1x;

      const shaftEnd = Math.max(0.05, L - headLen);
      const fracMid = shaftEnd / L;
      const pMid = [p0[0] + ux * shaftEnd, p0[1] + uy * shaftEnd, p0[2] + uz * shaftEnd];
      const ringPt = (c, r, ang) => {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        return [
          c[0] + (b1x * ca + b2x * sa) * r,
          c[1] + (b1y * ca + b2y * sa) * r,
          c[2] + (b1z * ca + b2z * sa) * r
        ];
      };
      const verts = [];
      const fracs = [];
      const pushTri = (a, fa, b, fb, c, fc_) => {
        verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
        fracs.push(fa, fb, fc_);
      };
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        // 3D cylindrical laser shaft
        const s00 = ringPt(p0, rShaft, a0), s01 = ringPt(p0, rShaft, a1);
        const s10 = ringPt(pMid, rShaft * 0.88, a0), s11 = ringPt(pMid, rShaft * 0.88, a1);
        pushTri(s00, 0.0, s01, 0.0, s11, fracMid);
        pushTri(s00, 0.0, s11, fracMid, s10, fracMid);
        // 3D sharp conical arrowhead
        const h0 = ringPt(pMid, rHead, a0), h1 = ringPt(pMid, rHead, a1);
        pushTri(h0, fracMid, h1, fracMid, pTip, 1.0);
        // Underside cap of arrowhead
        pushTri(pMid, fracMid, h1, fracMid, h0, fracMid);
      }
      return { verts: new Float32Array(verts), fracs: new Float32Array(fracs), count: verts.length / 3 };
    }
    // Propulsive Ground Reaction Force (GRF) vector: pushes UP & FORWARD (+X, +Y) directly toward the runner's CoM!
    const grfBase = [fc[0], 0.005, fc[2]];
    const grfTip  = [fc[0] + 0.22, 0.56, fc[2] + 0.02];
    const grfCore = buildVolumetricArrow(grfBase, grfTip, 0.0095, 0.035, 0.12, 14);
    const grfGlow = buildVolumetricArrow(grfBase, grfTip, 0.022,  0.058, 0.135, 14);

    const joints = cloud.joints;
    const links = [
      [0,1],[1,2],[2,3],[3,4],[4,5],[5,15],
      [1,6],[6,7],[7,8],[2,9],[9,10],
      [10,11],[11,16],[1,12],[12,13],[13,14]
    ];
    for (const [u, v] of links) {
      if (!joints[u] || !joints[v]) continue;
      accentLineVerts.push(
        joints[u][0], joints[u][1], joints[u][2],
        joints[v][0], joints[v][1], joints[v][2]
      );
    }

    // 15 Connected Optical-Laser MoCap Beacons (12 primary kinematic joints + C7 neck + L/R toes — ZERO stray floating dots!)
    const jointPos = [];
    const jointMeta = []; // [tierScale, phaseSeed]
    const hiddenJ = new Set([3, 9]); // Hide internal hip-socket centers to keep pelvis clean
    const secondaryJ = new Set([1, 15, 16]); // C7 neck, L-toe, R-toe
    for (let i = 0; i < joints.length; i++) {
      if (hiddenJ.has(i)) continue;
      jointPos.push(joints[i][0], joints[i][1], joints[i][2]);
      jointMeta.push(secondaryJ.has(i) ? 0.72 : 1.0, i * 0.43);
    }

    // ---- Shader 0: Studio Obsidian Ground Light Pool & Soft Contact Shadow ----
    const groundProg = compileProgram(gl, `
      attribute vec3 aPos;
      uniform mat4 uProj;
      uniform mat4 uView;
      varying vec3 vWorld;
      void main() {
        vWorld = aPos;
        gl_Position = uProj * uView * vec4(aPos, 1.0);
      }
    `, `
      precision mediump float;
      uniform vec3 uFoot;
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        float pulse = 0.90 + 0.10 * sin(uTime * 2.1);
        float dFoot = length(vWorld.xz - uFoot.xz);
        float footCore = exp(-dFoot * dFoot * 12.5) * 0.56 * pulse;
        float footHalo = exp(-dFoot * dFoot * 1.75) * 0.20 * pulse;

        float dBody = length((vWorld.xz - vec2(0.0, 0.02)) * vec2(0.75, 1.05));
        float bodySpill = exp(-dBody * dBody * 0.78) * 0.21;

        float dFront = length((vWorld.xz - vec2(0.42, 0.0)) * vec2(1.00, 1.30));
        float frontMist = exp(-dFront * dFront * 1.25) * 0.11;

        float dShadow = length((vWorld.xz - vec2(-0.05, 0.0)) * vec2(1.25, 1.75));
        float occlusion = 1.0 - exp(-dShadow * dShadow * 3.6) * 0.42;

        vec3 shadowCol = vec3(0.060, 0.145, 0.285);
        vec3 oceanBlue = vec3(0.000, 0.443, 0.890);
        float edgeFade = 1.0 - smoothstep(1.8, 3.8, length(vWorld.xz));
        float castShadow = exp(-dShadow * dShadow * 2.1) * 0.38 + exp(-dFoot * dFoot * 9.0) * 0.46;
        float bluePool = (footCore * 0.42 + footHalo * 0.26) * pulse;
        vec3 col = mix(shadowCol, oceanBlue, clamp(bluePool * 1.45, 0.0, 0.72));
        float alpha = clamp((castShadow + bluePool * 0.52 + bodySpill * 0.18) * edgeFade, 0.0, 0.58);
        gl_FragColor = vec4(col, alpha);
      }
    `);

    // ---- Shader 1: 38,000 Razor-Crisp Apple Ocean-Blue Laser Points (+ Soft Floor Reflection) ----
    const bodyProg = compileProgram(gl, `
      attribute vec3 aPos;
      attribute vec3 aNrm;
      attribute float aSpk;
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform vec3 uCamPos;
      uniform float uTime;
      uniform float uDpr;
      uniform float uReflect;
      varying float vBright;
      varying float vScan;
      varying float vHeight;
      varying float vRef;
      void main() {
        vec3 p = aPos;
        p.y += sin(uTime * 1.2 + p.x * 1.6) * 0.0025;
        float origY = p.y;
        if (uReflect > 0.5) {
          p.y = -p.y * 0.54 - 0.005;
        }
        vec4 mvPos = uView * vec4(p, 1.0);
        gl_Position = uProj * mvPos;

        vec3 viewDir = normalize(uCamPos - p);
        vec3 n = normalize(aNrm);
        if (uReflect > 0.5) n.y = -n.y;

        float ndotvRaw = dot(n, viewDir);
        float sideVis = ndotvRaw >= -0.08 ? 1.0 : 0.24;
        float ndotv = abs(ndotvRaw);

        float rim = pow(1.0 - ndotv, 2.0) * 1.35;
        float key = pow(max(0.0, dot(n, normalize(vec3(0.68, 0.58, 0.42)))), 1.15) * 0.65;
        float scan = exp(-pow(fract(uTime * 0.11 - origY * 0.34) - 0.5, 2.0) * 100.0) * 0.42;

        float spark = pow(aSpk, 2.2);
        float baseLum = (0.28 + key + rim + scan) * (0.46 + spark * 1.45) * sideVis;

        if (uReflect > 0.5) {
          vBright = baseLum * exp(-origY * 3.4) * 0.42;
        } else {
          vBright = baseLum;
        }
        vScan = smoothstep(0.18, 0.42, scan);
        vHeight = clamp(origY / 1.72, 0.0, 1.0);
        vRef = uReflect;

        float dist = max(1.4, -mvPos.z);
        float sz = (uReflect > 0.5)
          ? (1.55 + spark * 1.15) * uDpr * (3.8 / dist)
          : (1.52 + spark * 1.55 + rim * 0.48) * uDpr * (3.8 / dist);
        gl_PointSize = clamp(sz, 1.25, 3.8 * uDpr);
      }
    `, `
      precision mediump float;
      varying float vBright;
      varying float vScan;
      varying float vHeight;
      varying float vRef;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float core = exp(-d2 * 26.0);
        float halo = exp(-d2 * 7.5) * (vRef > 0.5 ? 0.24 : 0.20);
        float shape = core + halo;
        // Apple Ocean-Blue ("超拉风") vertical gradient: deep #024F97 -> sapphire #0071E3 -> luminous sky #1D9BF0
        vec3 deepBlue = vec3(0.008, 0.310, 0.592);
        vec3 midBlue  = vec3(0.000, 0.443, 0.890);
        vec3 skyCyan  = vec3(0.114, 0.608, 0.941);
        vec3 col = mix(deepBlue, midBlue, smoothstep(0.08, 0.88, vHeight));
        col = mix(col, skyCyan, clamp(vScan * 0.72 + (1.0 - vHeight) * 0.08, 0.0, 0.85));
        float alpha = clamp(shape * vBright * (vRef > 0.5 ? 0.55 : 0.88), 0.0, 0.90);
        gl_FragColor = vec4(col, alpha);
      }
    `);

    // ---- Shader 2A: 260 Body-Anchored BSR-Logo Rainbow-Gradient Laser Filaments ----
    const streakProg = compileProgram(gl, `
      attribute vec3 aOrig;
      attribute vec4 aMeta; // [phase0, speed, totalLength, seed]
      attribute float aFrac; // 0.0 = anchored directly on runner skin -> 1.0 = fading tail
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform float uTime;
      varying float vAlpha;
      varying float vBand;
      varying float vFrac;
      void main() {
        float breathe = 0.86 + 0.14 * sin(uTime * aMeta.y * 2.1 + aMeta.x * 6.283);
        float dx = aFrac * aMeta.z * breathe;
        vec3 p = aOrig;
        p.x -= dx;
        p.y += dx * 0.020 + sin(uTime * 1.2 + aOrig.x * 1.6) * 0.0025;

        gl_Position = uProj * uView * vec4(p, 1.0);
        float rootEnvelope = pow(1.0 - aFrac, 1.45);
        float energyWave = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(aFrac * 9.5 - uTime * aMeta.y * 7.5 + aMeta.x * 6.283), 1.5);
        float leftGuard = smoothstep(-2.05, -0.78, p.x);
        vAlpha = rootEnvelope * energyWave * leftGuard * 0.88;
        // Map vertical body height + slight tail shift into BSR Logo spectrum [0..1]
        vBand = clamp(1.0 - (aOrig.y / 1.72) + aFrac * 0.22 + (aMeta.x - 0.5) * 0.14, 0.0, 1.0);
        vFrac = aFrac;
      }
    `, `
      precision mediump float;
      varying float vAlpha;
      varying float vBand;
      varying float vFrac;
      vec3 bsrSpectrum(float t) {
        // BSR Logo authentic 4-stop gradient: Sky Cyan -> Emerald Green -> Golden Amber -> Coral Orange
        vec3 c0 = vec3(0.000, 0.510, 0.880); // #0094E6
        vec3 c1 = vec3(0.055, 0.655, 0.380); // #1CB873
        vec3 c2 = vec3(0.910, 0.640, 0.000); // #F1B90D
        vec3 c3 = vec3(0.935, 0.340, 0.090); // #F06620
        if (t < 0.333) return mix(c0, c1, t / 0.333);
        if (t < 0.666) return mix(c1, c2, (t - 0.333) / 0.333);
        return mix(c2, c3, (t - 0.666) / 0.334);
      }
      void main() {
        vec3 blueRoot = vec3(0.008, 0.380, 0.820);
        vec3 col = mix(blueRoot, bsrSpectrum(vBand), smoothstep(0.0, 0.14, vFrac));
        gl_FragColor = vec4(col, vAlpha);
      }
    `);

    // ---- Shader 2B: 11,000 Skin-Emitted Flowing BSR-Logo Spectrum Micro-Particles ----
    const trailProg = compileProgram(gl, `
      attribute vec3 aOrig;
      attribute vec4 aMeta;
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform float uTime;
      uniform float uDpr;
      varying float vAlpha;
      varying float vBand;
      varying float vT;
      void main() {
        float t = fract(aMeta.x + uTime * aMeta.y * 0.28);
        float dist = pow(t, 1.45) * 1.95;
        vec3 p = aOrig;
        p.x -= dist;
        p.y += dist * 0.022 + aMeta.z * pow(t, 1.25) * 0.36;
        p.z += sin(aMeta.x * 42.0 + uTime * 1.3) * 0.024 * t;

        vec4 mvPos = uView * vec4(p, 1.0);
        gl_Position = uProj * mvPos;
        float d = max(1.4, -mvPos.z);
        gl_PointSize = clamp((1.65 + (1.0 - t) * 1.85) * uDpr * (3.8 / d), 1.35, 3.8 * uDpr);
        float leftGuard = smoothstep(-2.10, -0.78, p.x);
        float emitEnv = smoothstep(0.0, 0.03, t) * exp(-dist * 1.45) * (1.0 - smoothstep(0.80, 1.0, t));
        vAlpha = emitEnv * leftGuard * 1.35;
        vBand = clamp(1.0 - (aOrig.y / 1.72) + t * 0.28 + (aMeta.w - 0.5) * 0.12, 0.0, 1.0);
        vT = t;
      }
    `, `
      precision mediump float;
      varying float vAlpha;
      varying float vBand;
      varying float vT;
      vec3 bsrSpectrum(float t) {
        vec3 c0 = vec3(0.000, 0.510, 0.880);
        vec3 c1 = vec3(0.055, 0.655, 0.380);
        vec3 c2 = vec3(0.910, 0.640, 0.000);
        vec3 c3 = vec3(0.935, 0.340, 0.090);
        if (t < 0.333) return mix(c0, c1, t / 0.333);
        if (t < 0.666) return mix(c1, c2, (t - 0.333) / 0.333);
        return mix(c2, c3, (t - 0.666) / 0.334);
      }
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float falloff = exp(-d2 * 14.5) + exp(-d2 * 4.8) * 0.26;
        vec3 blueRoot = vec3(0.008, 0.420, 0.860);
        vec3 col = mix(blueRoot, bsrSpectrum(vBand), smoothstep(0.0, 0.14, vT));
        float a = clamp(falloff * vAlpha, 0.0, 0.94);
        gl_FragColor = vec4(col, a);
      }
    `);

    // ---- Shader 3: Fine 3D Optical Calibration Floor Grid & Contact Rings ----
    const lineProg = compileProgram(gl, `
      attribute vec3 aPos;
      uniform mat4 uProj;
      uniform mat4 uView;
      varying vec3 vWorld;
      void main() {
        vWorld = aPos;
        gl_Position = uProj * uView * vec4(aPos, 1.0);
      }
    `, `
      precision mediump float;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uFadeRadius;
      uniform vec3 uFoot;
      varying vec3 vWorld;
      void main() {
        float a = uOpacity;
        vec3 col = uColor;
        if (uFadeRadius > 0.0) {
          float r = length(vWorld.xz) / uFadeRadius;
          float radial = clamp(1.0 - smoothstep(0.18, 1.0, r), 0.0, 1.0);
          float dFoot = length(vWorld.xz - uFoot.xz);
          float lit = exp(-dFoot * dFoot * 1.8);
          col = mix(uColor, vec3(0.00, 0.44, 0.89), lit * 0.65);
          a = (uOpacity + lit * 0.16) * radial;
        }
        gl_FragColor = vec4(col, a);
      }
    `);

    // ---- Shader 4: Crisp Optical-Sapphire MoCap Star Beacons ----
    const jointProg = compileProgram(gl, `
      attribute vec3 aPos;
      attribute vec2 aMeta; // [tierScale, phaseSeed]
      uniform mat4 uProj;
      uniform mat4 uView;
      uniform float uTime;
      uniform float uDpr;
      varying float vPulse;
      varying float vTier;
      void main() {
        vec4 mvPos = uView * vec4(aPos, 1.0);
        gl_Position = uProj * mvPos;
        float d = max(1.4, -mvPos.z);
        float pulse = 0.88 + 0.16 * sin(uTime * 3.0 + aMeta.y);
        vPulse = pulse;
        vTier = aMeta.x;
        float basePx = 28.0 * aMeta.x;
        gl_PointSize = clamp(basePx * (0.94 + 0.08 * pulse) * uDpr * (3.9 / d), 15.0, 40.0 * uDpr);
      }
    `, `
      precision mediump float;
      varying float vPulse;
      varying float vTier;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c);
        if (r > 0.5) discard;

        float core = exp(-r * r * 140.0);
        float ring = smoothstep(0.21, 0.16, r) * smoothstep(0.095, 0.13, r) * 0.95;
        float flareH = exp(-abs(c.y) * 32.0) * exp(-abs(c.x) * 5.2) * 0.72;
        float flareV = exp(-abs(c.x) * 32.0) * exp(-abs(c.y) * 5.2) * 0.60;
        float flare = (flareH + flareV) * vPulse;
        float halo = exp(-r * r * 15.0) * 0.34 * vPulse;

        vec3 sapphire = vec3(0.000, 0.443, 0.890);
        vec3 deepBlue = vec3(0.008, 0.310, 0.592);
        vec3 white    = vec3(1.0, 1.0, 1.0);
        vec3 col = mix(sapphire, deepBlue, ring * 0.55);
        col = mix(col, white, clamp(core * 0.92, 0.0, 1.0));
        float a = clamp((halo + ring + flare * 0.78 + core) * (0.84 + 0.16 * vTier), 0.0, 0.96);
        gl_FragColor = vec4(col, a);
      }
    `);

    // ---- Shader 5: Crisp 3D Volumetric Ocean-Blue GRF Force Arrow ----
    const arrowProg = compileProgram(gl, `
      attribute vec3 aPos;
      attribute float aFrac;
      uniform mat4 uProj;
      uniform mat4 uView;
      varying float vFrac;
      void main() {
        vFrac = aFrac;
        gl_Position = uProj * uView * vec4(aPos, 1.0);
      }
    `, `
      precision mediump float;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uCoreMix;
      varying float vFrac;
      void main() {
        float surge = exp(-pow(fract(uTime * 0.85 - vFrac * 0.95) - 0.5, 2.0) * 28.0);
        float tipBoost = smoothstep(0.68, 1.0, vFrac) * 0.35;
        vec3 deep = vec3(0.008, 0.310, 0.592);
        vec3 bright = vec3(0.114, 0.608, 0.941);
        vec3 col = mix(deep, bright, clamp(vFrac * 0.65 + surge * 0.45 + tipBoost * 0.3, 0.0, 1.0));
        float a = clamp(uOpacity * (0.84 + 0.22 * surge + tipBoost * 0.3), 0.0, 0.96);
        gl_FragColor = vec4(col, a);
      }
    `);

    const mkBuf = (arr) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      return b;
    };
    const bufGround = mkBuf(groundQuad);
    const bufBodyPos = mkBuf(bodyPos);
    const bufBodyNrm = mkBuf(bodyNrm);
    const bufBodySpk = mkBuf(bodySpk);
    const bufReflPos = mkBuf(reflPos);
    const bufReflNrm = mkBuf(reflNrm);
    const bufReflSpk = mkBuf(reflSpk);
    const bufStreakOrig = mkBuf(streakOrig);
    const bufStreakMeta = mkBuf(streakMeta);
    const bufStreakFrac = mkBuf(streakFrac);
    const bufTrailOrig = mkBuf(trailOrig);
    const bufTrailMeta = mkBuf(trailMeta);
    const bufGrid = mkBuf(new Float32Array(gridVerts));
    const bufAccentLines = mkBuf(new Float32Array(accentLineVerts));
    const bufJointPos = mkBuf(new Float32Array(jointPos));
    const bufJointMeta = mkBuf(new Float32Array(jointMeta));
    const bufGrfCorePos = mkBuf(grfCore.verts);
    const bufGrfCoreFrac = mkBuf(grfCore.fracs);
    const bufGrfGlowPos = mkBuf(grfGlow.verts);
    const bufGrfGlowFrac = mkBuf(grfGlow.fracs);

    // Silky, Effortless Mouse-Move 3D Camera Perspective Sway (NO Dragging, Preserves Editorial Framing)
    const baseYaw = 0.03;
    const basePitch = 0.11;
    let targetYaw = baseYaw, targetPitch = basePitch;
    let curYaw = baseYaw, curPitch = basePitch;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroEl.addEventListener('mousemove', (e) => {
        const rect = heroEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetYaw = baseYaw - nx * 0.33;
        targetPitch = basePitch + ny * 0.15;
      }, { passive: true });

      heroEl.addEventListener('mouseleave', () => {
        targetYaw = baseYaw;
        targetPitch = basePitch;
      });
    }

    let W = 1, H = 1, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let inView = true;
    let lastScrollTs = 0;
    let skipToggle = 0;
    window.addEventListener('scroll', () => { lastScrollTs = performance.now(); }, { passive: true });
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }).observe(heroEl);

    const t0 = performance.now();
    let lastDrawTs = 0;
    function frame(now) {
      requestAnimationFrame(frame);
      if (!inView) return;
      if (now - lastScrollTs < 160 && (now - lastDrawTs < 85)) return;
      lastDrawTs = now;

      const t = (now - t0) * 0.001;
      const idleYaw = Math.sin(t * 0.38) * 0.026;
      const idlePitch = Math.cos(t * 0.28) * 0.010;

      curYaw += ((targetYaw + idleYaw) - curYaw) * 0.06;
      curPitch += ((targetPitch + idlePitch) - curPitch) * 0.06;

      // Architectural Framing for the wider 1.14m Heroic Olympic Sprint Stride
      const isWide = W > 980;
      const targetX = isWide ? -0.94 : 0.0;
      const targetY = 0.76;
      const targetZ = 0.0;
      const dist = isWide ? 4.48 : 4.65;

      const cp = Math.cos(curPitch), sp = Math.sin(curPitch);
      const camPos = [
        targetX + Math.sin(curYaw) * cp * dist,
        targetY + sp * dist,
        targetZ + Math.cos(curYaw) * cp * dist
      ];

      const proj = mat4Perspective(36 * Math.PI / 180, W / H, 0.1, 30.0);
      const view = mat4LookAt(camPos, [targetX, targetY, targetZ], [0, 1, 0]);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);

      // 1. Soft Ice-Blue Ground Light Pool & Contact Shadow (Normal Alpha for Light Canvas)
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(groundProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(groundProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(groundProg, 'uView'), false, view);
      gl.uniform3f(gl.getUniformLocation(groundProg, 'uFoot'), fc[0], fc[1], fc[2]);
      gl.uniform1f(gl.getUniformLocation(groundProg, 'uTime'), t);
      const gPos = gl.getAttribLocation(groundProg, 'aPos');
      gl.bindBuffer(gl.ARRAY_BUFFER, bufGround);
      gl.enableVertexAttribArray(gPos);
      gl.vertexAttribPointer(gPos, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.disableVertexAttribArray(gPos);

      // 2. Fine 3D Optical Calibration Floor Grid (Cool Slate-Blue)
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(lineProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(lineProg, 'uView'), false, view);
      gl.uniform3f(gl.getUniformLocation(lineProg, 'uFoot'), fc[0], fc[1], fc[2]);
      const lPos = gl.getAttribLocation(lineProg, 'aPos');
      gl.enableVertexAttribArray(lPos);

      gl.bindBuffer(gl.ARRAY_BUFFER, bufGrid);
      gl.vertexAttribPointer(lPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniform3f(gl.getUniformLocation(lineProg, 'uColor'), 0.16, 0.25, 0.38);
      gl.uniform1f(gl.getUniformLocation(lineProg, 'uOpacity'), 0.56);
      gl.uniform1f(gl.getUniformLocation(lineProg, 'uFadeRadius'), 3.6);
      gl.drawArrays(gl.LINES, 0, gridVerts.length / 3);

      // 3. Soft Floor Mirror Reflection
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(bodyProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(bodyProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(bodyProg, 'uView'), false, view);
      gl.uniform3fv(gl.getUniformLocation(bodyProg, 'uCamPos'), camPos);
      gl.uniform1f(gl.getUniformLocation(bodyProg, 'uTime'), t);
      gl.uniform1f(gl.getUniformLocation(bodyProg, 'uDpr'), dpr);

      const bPos = gl.getAttribLocation(bodyProg, 'aPos');
      const bNrm = gl.getAttribLocation(bodyProg, 'aNrm');
      const bSpk = gl.getAttribLocation(bodyProg, 'aSpk');
      gl.bindBuffer(gl.ARRAY_BUFFER, bufReflPos);
      gl.enableVertexAttribArray(bPos);
      gl.vertexAttribPointer(bPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufReflNrm);
      gl.enableVertexAttribArray(bNrm);
      gl.vertexAttribPointer(bNrm, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufReflSpk);
      gl.enableVertexAttribArray(bSpk);
      gl.vertexAttribPointer(bSpk, 1, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(bodyProg, 'uReflect'), 1.0);
      gl.drawArrays(gl.POINTS, 0, N_REFL);

      // 4. Crisp 3D Foot Contact Rings (Apple Sapphire Blue)
      gl.useProgram(lineProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufAccentLines);
      gl.enableVertexAttribArray(lPos);
      gl.vertexAttribPointer(lPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniform3f(gl.getUniformLocation(lineProg, 'uColor'), 0.00, 0.443, 0.890);
      gl.uniform1f(gl.getUniformLocation(lineProg, 'uOpacity'), 0.78);
      gl.uniform1f(gl.getUniformLocation(lineProg, 'uFadeRadius'), 0.0);
      gl.drawArrays(gl.LINES, 0, accentLineVerts.length / 3);
      gl.disableVertexAttribArray(lPos);

      // 5A. 260 Body-Anchored BSR-Logo Rainbow-Gradient Filaments
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(streakProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(streakProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(streakProg, 'uView'), false, view);
      gl.uniform1f(gl.getUniformLocation(streakProg, 'uTime'), t);
      const sOrig = gl.getAttribLocation(streakProg, 'aOrig');
      const sMeta = gl.getAttribLocation(streakProg, 'aMeta');
      const sFrac = gl.getAttribLocation(streakProg, 'aFrac');
      gl.bindBuffer(gl.ARRAY_BUFFER, bufStreakOrig);
      gl.enableVertexAttribArray(sOrig);
      gl.vertexAttribPointer(sOrig, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufStreakMeta);
      gl.enableVertexAttribArray(sMeta);
      gl.vertexAttribPointer(sMeta, 4, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufStreakFrac);
      gl.enableVertexAttribArray(sFrac);
      gl.vertexAttribPointer(sFrac, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.LINES, 0, STREAK_VERTS);
      gl.disableVertexAttribArray(sOrig);
      gl.disableVertexAttribArray(sMeta);
      gl.disableVertexAttribArray(sFrac);

      // 5B. 11,000 Flowing BSR-Logo Spectrum Micro-Particles
      gl.useProgram(trailProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(trailProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(trailProg, 'uView'), false, view);
      gl.uniform1f(gl.getUniformLocation(trailProg, 'uTime'), t);
      gl.uniform1f(gl.getUniformLocation(trailProg, 'uDpr'), dpr);
      const tOrig = gl.getAttribLocation(trailProg, 'aOrig');
      const tMeta = gl.getAttribLocation(trailProg, 'aMeta');
      gl.bindBuffer(gl.ARRAY_BUFFER, bufTrailOrig);
      gl.enableVertexAttribArray(tOrig);
      gl.vertexAttribPointer(tOrig, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufTrailMeta);
      gl.enableVertexAttribArray(tMeta);
      gl.vertexAttribPointer(tMeta, 4, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, N_TRAIL);
      gl.disableVertexAttribArray(tOrig);
      gl.disableVertexAttribArray(tMeta);

      // 6. Main 38,000 Apple Ocean-Blue Laser Points
      gl.useProgram(bodyProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufBodyPos);
      gl.enableVertexAttribArray(bPos);
      gl.vertexAttribPointer(bPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufBodyNrm);
      gl.enableVertexAttribArray(bNrm);
      gl.vertexAttribPointer(bNrm, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufBodySpk);
      gl.enableVertexAttribArray(bSpk);
      gl.vertexAttribPointer(bSpk, 1, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(bodyProg, 'uReflect'), 0.0);
      gl.drawArrays(gl.POINTS, 0, N_BODY);
      gl.disableVertexAttribArray(bPos);
      gl.disableVertexAttribArray(bNrm);
      gl.disableVertexAttribArray(bSpk);

      // 7. 15 Optical-Sapphire MoCap Star Beacons
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(jointProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(jointProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(jointProg, 'uView'), false, view);
      gl.uniform1f(gl.getUniformLocation(jointProg, 'uTime'), t);
      gl.uniform1f(gl.getUniformLocation(jointProg, 'uDpr'), dpr);
      const jLoc = gl.getAttribLocation(jointProg, 'aPos');
      const jMeta = gl.getAttribLocation(jointProg, 'aMeta');
      gl.bindBuffer(gl.ARRAY_BUFFER, bufJointPos);
      gl.enableVertexAttribArray(jLoc);
      gl.vertexAttribPointer(jLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufJointMeta);
      gl.enableVertexAttribArray(jMeta);
      gl.vertexAttribPointer(jMeta, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, jointPos.length / 3);
      gl.disableVertexAttribArray(jLoc);
      gl.disableVertexAttribArray(jMeta);

      // 8. 3D Volumetric Ocean-Blue GRF Force Arrow
      gl.useProgram(arrowProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(arrowProg, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(arrowProg, 'uView'), false, view);
      gl.uniform1f(gl.getUniformLocation(arrowProg, 'uTime'), t);
      const aPosLoc = gl.getAttribLocation(arrowProg, 'aPos');
      const aFracLoc = gl.getAttribLocation(arrowProg, 'aFrac');
      gl.enableVertexAttribArray(aPosLoc);
      gl.enableVertexAttribArray(aFracLoc);

      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufGrfGlowPos);
      gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufGrfGlowFrac);
      gl.vertexAttribPointer(aFracLoc, 1, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(arrowProg, 'uOpacity'), 0.22);
      gl.uniform1f(gl.getUniformLocation(arrowProg, 'uCoreMix'), 0.2);
      gl.drawArrays(gl.TRIANGLES, 0, grfGlow.count);

      gl.bindBuffer(gl.ARRAY_BUFFER, bufGrfCorePos);
      gl.vertexAttribPointer(aPosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufGrfCoreFrac);
      gl.vertexAttribPointer(aFracLoc, 1, gl.FLOAT, false, 0, 0);
      gl.uniform1f(gl.getUniformLocation(arrowProg, 'uOpacity'), 0.96);
      gl.uniform1f(gl.getUniformLocation(arrowProg, 'uCoreMix'), 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, grfCore.count);

      gl.disableVertexAttribArray(aPosLoc);
      gl.disableVertexAttribArray(aFracLoc);
    }

    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', initHero3D);
})();
