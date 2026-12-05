/**
 * Generates detailed, stylised 3D sneaker GLB assets matching the four
 * silhouettes showcased on the front page.
 *
 * Each GLB contains twelve separately colourable meshes/materials named after
 * semantic parts:
 *   upper, toeBox, sidePanels, logo, laces, tongue, heel, midsole, outsole,
 *   stitching, eyelets, collar
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Document, NodeIO } from '@gltf-transform/core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../../frontend/public/models');

const PARTS = [
  'upper',
  'toeBox',
  'sidePanels',
  'logo',
  'laces',
  'tongue',
  'heel',
  'midsole',
  'outsole',
  'stitching',
  'eyelets',
  'collar',
];

const MODELS = [
  {
    slug: 'air-force-1',
    length: 4.5,
    width: 1.82,
    outsoleHeight: 0.17,
    midHeight: 0.44,
    collarHeight: 0.92,
    tongueHeight: 1.12,
    highTop: false,
    chunkyRunner: false,
    toeSpring: 0.09,
    colors: {
      upper: '#F4F2EC',
      toeBox: '#F4F2EC',
      sidePanels: '#F4F2EC',
      logo: '#E8E5DC',
      laces: '#FFFFFF',
      tongue: '#F4F2EC',
      heel: '#F4F2EC',
      midsole: '#FFFFFF',
      outsole: '#B97E4B',
      stitching: '#F4F2EC',
      eyelets: '#FFFFFF',
      collar: '#F4F2EC',
    },
  },
  {
    slug: 'air-jordan-1',
    length: 4.45,
    width: 1.74,
    outsoleHeight: 0.15,
    midHeight: 0.34,
    collarHeight: 1.62,
    tongueHeight: 1.72,
    highTop: true,
    chunkyRunner: false,
    toeSpring: 0.08,
    colors: {
      upper: '#F2F0EB',
      toeBox: '#F2F0EB',
      sidePanels: '#F2F0EB',
      logo: '#171717',
      laces: '#171717',
      tongue: '#F2F0EB',
      heel: '#C8102E',
      midsole: '#FFFFFF',
      outsole: '#C8102E',
      stitching: '#F2F0EB',
      eyelets: '#171717',
      collar: '#C8102E',
    },
  },
  {
    slug: 'dunk-low',
    length: 4.4,
    width: 1.76,
    outsoleHeight: 0.14,
    midHeight: 0.32,
    collarHeight: 0.88,
    tongueHeight: 1.06,
    highTop: false,
    chunkyRunner: false,
    toeSpring: 0.08,
    colors: {
      upper: '#F5F5F3',
      toeBox: '#F5F5F3',
      sidePanels: '#F5F5F3',
      logo: '#191919',
      laces: '#191919',
      tongue: '#F5F5F3',
      heel: '#191919',
      midsole: '#191919',
      outsole: '#191919',
      stitching: '#F5F5F3',
      eyelets: '#191919',
      collar: '#191919',
    },
  },
  {
    slug: 'air-max',
    length: 4.55,
    width: 1.88,
    outsoleHeight: 0.18,
    midHeight: 0.56,
    collarHeight: 0.98,
    tongueHeight: 1.16,
    highTop: false,
    chunkyRunner: true,
    toeSpring: 0.15,
    colors: {
      upper: '#2B2B2B',
      toeBox: '#2B2B2B',
      sidePanels: '#2B2B2B',
      logo: '#FF5A1F',
      laces: '#2B2B2B',
      tongue: '#2B2B2B',
      heel: '#2B2B2B',
      midsole: '#F4F4F2',
      outsole: '#111111',
      stitching: '#2B2B2B',
      eyelets: '#2B2B2B',
      collar: '#2B2B2B',
    },
  },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const sample = (keys, t) => {
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[keys.length - 1][0]) return keys[keys.length - 1][1];
  for (let i = 1; i < keys.length; i += 1) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      const k = (t - t0) / (t1 - t0);
      return v0 + (v1 - v0) * k;
    }
  }
  return keys[keys.length - 1][1];
};

const hexToLinear = (hex) => {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((offset) => {
    const channel = parseInt(value.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
};

class Geometry {
  constructor() {
    this.positions = [];
    this.normals = [];
  }

  triangle(a, b, c) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let nx = ab[1] * ac[2] - ab[2] * ac[1];
    let ny = ab[2] * ac[0] - ab[0] * ac[2];
    let nz = ab[0] * ac[1] - ab[1] * ac[0];
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    for (const point of [a, b, c]) {
      this.positions.push(point[0], point[1], point[2]);
      this.normals.push(nx, ny, nz);
    }
  }

  quad(a, b, c, d) {
    this.triangle(a, b, c);
    this.triangle(a, c, d);
  }
}

/**
 * Anatomical foot-last width and medial arch offset along t in [0, 1] (0 = toe, 1 = heel).
 */
function footWidth(t, width) {
  const keys = [
    [0.0, 0.24],
    [0.05, 0.41],
    [0.14, 0.49],
    [0.28, 0.52],
    [0.48, 0.47],
    [0.65, 0.45],
    [0.85, 0.44],
    [0.95, 0.37],
    [1.0, 0.24],
  ];
  return sample(keys, t) * width;
}

function footArchZ(t) {
  // Subtle natural inward arch curve
  return Math.sin(t * Math.PI) * 0.05 - (t > 0.3 && t < 0.7 ? 0.03 * Math.sin(((t - 0.3) / 0.4) * Math.PI) : 0);
}

function toeLift(t, spring) {
  if (t >= 0.22) return 0;
  const k = (0.22 - t) / 0.22;
  return spring * k * k;
}

/**
 * Lofts a closed cross-section along X (t in [tStart, tEnd]) with rounded profile.
 */
function loftCrossSection(geometry, {
  length,
  tStart = 0,
  tEnd = 1,
  stations = 28,
  segments = 24,
  width,
  widthScale = 1,
  bottomFn,
  topFn,
  roundness = 0.35,
  capEnds = true,
  assign,
}) {
  const half = length / 2;
  const rings = [];
  const target = (t, segment) => (assign ? assign(t, segment, segments) : geometry);

  for (let s = 0; s <= stations; s += 1) {
    const u = s / stations;
    const t = tStart + (tEnd - tStart) * u;
    const x = -half + t * length;
    const y0 = bottomFn(t);
    const y1 = topFn(t);
    const cy = (y0 + y1) / 2;
    const ry = Math.max(0.015, (y1 - y0) / 2);
    const rz = Math.max(0.03, footWidth(t, width) * widthScale);
    const cz = footArchZ(t);

    const pts = [];
    for (let i = 0; i < segments; i += 1) {
      const ang = (i / segments) * Math.PI * 2;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      // Superellipse-like cross section for crisp sole walls and smooth upper
      const sgnCos = Math.sign(cos);
      const sgnSin = Math.sign(sin);
      const p = roundness;
      const z = cz + rz * sgnCos * Math.pow(Math.abs(cos), p);
      const y = cy + ry * sgnSin * Math.pow(Math.abs(sin), p);
      pts.push([x, y, z]);
    }
    rings.push({ pts, x, cy, cz });
  }

  for (let s = 0; s < stations; s += 1) {
    const a = rings[s].pts;
    const b = rings[s + 1].pts;
    const t = tStart + (tEnd - tStart) * ((s + 0.5) / stations);
    for (let i = 0; i < segments; i += 1) {
      const j = (i + 1) % segments;
      target(t, i).quad(a[i], b[i], b[j], a[j]);
    }
  }

  if (capEnds) {
    const first = rings[0];
    const last = rings[rings.length - 1];
    const c0 = [first.x, first.cy, first.cz];
    const c1 = [last.x, last.cy, last.cz];
    for (let i = 0; i < segments; i += 1) {
      const j = (i + 1) % segments;
      geometry.triangle(c0, first.pts[j], first.pts[i]);
      geometry.triangle(c1, last.pts[i], last.pts[j]);
    }
  }
}

/**
 * Adds a smooth tube along a 3D polyline (great for laces, collar piping, swoosh).
 */
function addTube(geometry, points, radii, radialSegs = 10) {
  const rings = [];
  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    let tx = next[0] - prev[0];
    let ty = next[1] - prev[1];
    let tz = next[2] - prev[2];
    const tLen = Math.hypot(tx, ty, tz) || 1;
    tx /= tLen; ty /= tLen; tz /= tLen;

    // Pick a stable up vector
    const up = Math.abs(ty) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    // binormal = tangent x up
    let bx = ty * up[2] - tz * up[1];
    let by = tz * up[0] - tx * up[2];
    let bz = tx * up[1] - ty * up[0];
    const bLen = Math.hypot(bx, by, bz) || 1;
    bx /= bLen; by /= bLen; bz /= bLen;
    // normal = binormal x tangent
    const nx = by * tz - bz * ty;
    const ny = bz * tx - bx * tz;
    const nz = bx * ty - by * tx;

    const r = Array.isArray(radii) ? radii[i] : radii;
    const ringPts = [];
    for (let j = 0; j < radialSegs; j += 1) {
      const ang = (j / radialSegs) * Math.PI * 2;
      const c = Math.cos(ang) * r;
      const s = Math.sin(ang) * r;
      ringPts.push([
        p[0] + bx * c + nx * s,
        p[1] + by * c + ny * s,
        p[2] + bz * c + nz * s,
      ]);
    }
    rings.push(ringPts);
  }

  for (let i = 0; i < rings.length - 1; i += 1) {
    const a = rings[i];
    const b = rings[i + 1];
    for (let j = 0; j < radialSegs; j += 1) {
      const k = (j + 1) % radialSegs;
      geometry.quad(a[j], a[k], b[k], b[j]);
    }
  }

  // Cap ends
  const first = rings[0];
  const last = rings[rings.length - 1];
  const p0 = points[0];
  const p1 = points[points.length - 1];
  for (let j = 0; j < radialSegs; j += 1) {
    const k = (j + 1) % radialSegs;
    geometry.triangle(p0, first[j], first[k]);
    geometry.triangle(p1, last[k], last[j]);
  }
}

/**
 * Adds a curved slab/panel wrapping along the shoe surface (for mudguards, eyestays, heel counters).
 */
function addWrappedPanel(geometry, {
  length,
  width,
  tStart,
  tEnd,
  stations = 18,
  yBottomFn,
  yTopFn,
  thickness = 0.045,
  widthScale = 1.01,
  side = 0, // 0 = both sides wrapping front/back, 1 = +Z, -1 = -Z
}) {
  const half = length / 2;
  const rows = [];
  const zSteps = side === 0 ? 14 : 6;

  for (let s = 0; s <= stations; s += 1) {
    const u = s / stations;
    const t = tStart + (tEnd - tStart) * u;
    const x = -half + t * length;
    const y0 = yBottomFn(t, u);
    const y1 = yTopFn(t, u);
    const rz = footWidth(t, width) * widthScale;
    const cz = footArchZ(t);

    const outer = [];
    const inner = [];
    for (let k = 0; k <= zSteps; k += 1) {
      const v = k / zSteps;
      let ang;
      if (side === 0) {
        ang = -Math.PI / 2 + v * Math.PI; // -90 to +90 around front/sides
      } else if (side > 0) {
        ang = 0.15 + v * 1.1;
      } else {
        ang = -0.15 - v * 1.1;
      }
      const zDir = Math.sin(ang);
      const yFrac = Math.cos(ang);
      const y = y0 + (y1 - y0) * (0.2 + 0.8 * Math.abs(yFrac));
      const z = cz + rz * zDir;
      const zIn = cz + (rz - thickness) * zDir;
      outer.push([x, y, z]);
      inner.push([x, y, zIn]);
    }
    rows.push({ outer, inner });
  }

  for (let s = 0; s < stations; s += 1) {
    const a = rows[s];
    const b = rows[s + 1];
    for (let k = 0; k < zSteps; k += 1) {
      geometry.quad(a.outer[k], b.outer[k], b.outer[k + 1], a.outer[k + 1]);
      geometry.quad(a.inner[k], a.inner[k + 1], b.inner[k + 1], b.inner[k]);
    }
    // Side edges
    geometry.quad(a.outer[0], a.inner[0], b.inner[0], b.outer[0]);
    geometry.quad(a.outer[zSteps], b.outer[zSteps], b.inner[zSteps], a.inner[zSteps]);
  }
  // Front/back caps
  const first = rows[0];
  const last = rows[rows.length - 1];
  for (let k = 0; k < zSteps; k += 1) {
    geometry.quad(first.outer[k], first.outer[k + 1], first.inner[k + 1], first.inner[k]);
    geometry.quad(last.outer[k], last.inner[k], last.inner[k + 1], last.outer[k + 1]);
  }
}

/**
 * Dashed piping used for stitched seams. Walks the polyline and emits short
 * tube segments so the result reads as thread rather than a solid rail.
 */
function addStitches(geometry, points, { radius = 0.012, dash = 0.05, gap = 0.035 } = {}) {
  if (points.length < 2) return;
  let carry = 0;
  let drawing = true;
  let segment = [];

  const flush = () => {
    if (segment.length >= 2) addTube(geometry, segment, radius, 5);
    segment = [];
  };

  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    if (len < 1e-6) continue;
    const steps = Math.max(1, Math.ceil(len / 0.02));
    for (let s = 0; s < steps; s += 1) {
      const u0 = s / steps;
      const u1 = (s + 1) / steps;
      const p0 = [a[0] + (b[0] - a[0]) * u0, a[1] + (b[1] - a[1]) * u0, a[2] + (b[2] - a[2]) * u0];
      const p1 = [a[0] + (b[0] - a[0]) * u1, a[1] + (b[1] - a[1]) * u1, a[2] + (b[2] - a[2]) * u1];
      const stepLen = len / steps;
      if (drawing) segment.push(p0);
      carry += stepLen;
      if (drawing && carry >= dash) {
        segment.push(p1);
        flush();
        carry = 0;
        drawing = false;
      } else if (!drawing && carry >= gap) {
        carry = 0;
        drawing = true;
      }
    }
  }
  flush();
}

/**
 * Small flat ring used for metal eyelets around each lace anchor.
 */
function addEyeletRing(geometry, center, radius = 0.045, tube = 0.014, steps = 12) {
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    const ang = (i / steps) * Math.PI * 2;
    pts.push([
      center[0] + Math.cos(ang) * radius,
      center[1],
      center[2] + Math.sin(ang) * radius,
    ]);
  }
  addTube(geometry, pts, tube, 6);
}

function addBox(geometry, center, size, rotateZ = 0, rotateY = 0) {
  const [cx, cy, cz] = center;
  const [sx, sy, sz] = size.map((value) => value / 2);
  const corners = [
    [-sx, -sy, -sz], [sx, -sy, -sz], [sx, sy, -sz], [-sx, sy, -sz],
    [-sx, -sy, sz], [sx, -sy, sz], [sx, sy, sz], [-sx, sy, sz],
  ].map(([x, y, z]) => {
    const y1 = y * Math.cos(rotateZ) - x * Math.sin(rotateZ);
    const x1 = x * Math.cos(rotateZ) + y * Math.sin(rotateZ);
    const x2 = x1 * Math.cos(rotateY) + z * Math.sin(rotateY);
    const z2 = -x1 * Math.sin(rotateY) + z * Math.cos(rotateY);
    return [cx + x2, cy + y1, cz + z2];
  });

  const faces = [
    [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
    [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0],
  ];
  faces.forEach(([a, b, c, d]) => geometry.quad(corners[a], corners[b], corners[c], corners[d]));
}

/**
 * Builds an open U-shaped collar wall around the ankle opening so the shoe
 * looks hollow from above rather than a solid block.
 */
function addCollarWall(geometry, {
  length,
  width,
  tStart = 0.54,
  tEnd = 0.97,
  bottomY,
  topFn,
  wallThickness = 0.13,
  steps = 24,
}) {
  const half = length / 2;
  const outerTop = [];
  const outerBot = [];
  const innerTop = [];
  const innerBot = [];

  for (let i = 0; i <= steps; i += 1) {
    // Angle sweeps from +Z (lateral, u=0) around heel (u=0.5) to -Z (medial, u=1)
    const u = i / steps;
    const ang = Math.PI * u; // 0 = +Z front, PI/2 = heel back, PI = -Z front
    const tCenter = (tStart + tEnd) / 2;
    const tRad = (tEnd - tStart) / 2;
    const t = tCenter + Math.sin(ang) * tRad;
    const x = -half + t * length;

    const rz = footWidth(t, width) * 0.92;
    const cz = footArchZ(t);
    const zDir = Math.cos(ang);

    const zOut = cz + rz * zDir;
    const zIn = cz + Math.max(0.05, rz - wallThickness) * zDir;
    const xIn = x - Math.sin(ang) * (wallThickness * 0.6);

    const yB = bottomY(t);
    const yT = topFn(t, u);

    outerBot.push([x, yB, zOut]);
    outerTop.push([x, yT, zOut]);
    innerBot.push([xIn, yB + 0.04, zIn]);
    innerTop.push([xIn, yT + 0.01, zIn]);
  }

  for (let i = 0; i < steps; i += 1) {
    // Outer wall
    geometry.quad(outerBot[i], outerBot[i + 1], outerTop[i + 1], outerTop[i]);
    // Inner lining wall
    geometry.quad(innerBot[i], innerTop[i], innerTop[i + 1], innerBot[i + 1]);
    // Padded top rim
    geometry.quad(outerTop[i], outerTop[i + 1], innerTop[i + 1], innerTop[i]);
  }

  // Close front ends of collar wall
  geometry.quad(outerBot[0], outerTop[0], innerTop[0], innerBot[0]);
  geometry.quad(outerBot[steps], innerBot[steps], innerTop[steps], outerTop[steps]);
}

function buildModel(config) {
  const geometries = Object.fromEntries(PARTS.map((part) => [part, new Geometry()]));
  const { length, width, outsoleHeight, midHeight, collarHeight, tongueHeight, highTop, chunkyRunner, toeSpring } = config;
  const half = length / 2;
  const midTop = outsoleHeight + midHeight;

  // 1. Outsole
  loftCrossSection(geometries.outsole, {
    length: length + 0.08,
    stations: 30,
    segments: 24,
    width,
    widthScale: 1.03,
    roundness: 0.42,
    bottomFn: (t) => 0.01 + toeLift(t, toeSpring),
    topFn: (t) => outsoleHeight + toeLift(t, toeSpring) + (chunkyRunner ? 0.04 * Math.sin(t * Math.PI) : 0),
  });

  // 2. Midsole
  loftCrossSection(geometries.midsole, {
    length: length + 0.06,
    stations: 32,
    segments: 24,
    width,
    widthScale: chunkyRunner ? 1.08 : 1.02,
    roundness: chunkyRunner ? 0.55 : 0.32,
    bottomFn: (t) => outsoleHeight - 0.01 + toeLift(t, toeSpring),
    topFn: (t) => {
      const wedge = chunkyRunner ? 0.16 * clamp((t - 0.4) / 0.6, 0, 1) : 0.04 * t;
      const archDip = chunkyRunner ? -0.05 * Math.sin(clamp((t - 0.35) / 0.3, 0, 1) * Math.PI) : 0;
      return midTop + wedge + archDip + toeLift(t, toeSpring) * 0.7;
    },
  });

  // 3. Main Upper (toebox + vamp + midfoot shell up to collar base)
  const upperTopProfile = [
    [0.0, 0.18],
    [0.08, 0.32],
    [0.2, 0.42],
    [0.35, 0.5],
    [0.54, 0.66],
    [0.72, 0.64],
    [0.88, 0.62],
    [1.0, 0.56],
  ];

  loftCrossSection(geometries.upper, {
    length: length - 0.06,
    tStart: 0.0,
    tEnd: 0.98,
    stations: 30,
    segments: 24,
    width,
    widthScale: 0.96,
    roundness: 0.68,
    bottomFn: (t) => midTop - 0.04 + toeLift(t, toeSpring) * 0.6,
    topFn: (t) => midTop + sample(upperTopProfile, t) + toeLift(t, toeSpring) * 0.4,
    // Split the side band of the main shell into its own mesh so it can be
    // recoloured independently while keeping the exact same silhouette.
    assign: (t, segment, segments) => {
      const angle = ((segment + 0.5) / segments) * Math.PI * 2;
      const onSide = Math.abs(Math.cos(angle)) > 0.42;
      return onSide && t >= 0.18 && t <= 0.82 ? geometries.sidePanels : geometries.upper;
    },
  });

  // Toe cap / mudguard overlay (wraps around front)
  loftCrossSection(geometries.toeBox, {
    length: length - 0.02,
    tStart: 0.0,
    tEnd: 0.31,
    stations: 14,
    segments: 22,
    width,
    widthScale: 0.99,
    roundness: 0.55,
    bottomFn: (t) => midTop - 0.03 + toeLift(t, toeSpring) * 0.6,
    topFn: (t) => midTop + 0.22 + 0.12 * (t / 0.31) + toeLift(t, toeSpring) * 0.4,
  });

  // Sculpted Tongue
  const tonguePts = [];
  const tongueSteps = 10;
  for (let i = 0; i <= tongueSteps; i += 1) {
    const u = i / tongueSteps;
    const t = 0.28 + u * 0.38;
    const x = -half + t * length;
    const y = midTop + 0.44 + u * (tongueHeight - 0.44);
    const cz = footArchZ(t);
    tonguePts.push([x, y, cz]);
  }
  for (let i = 0; i < tongueSteps; i += 1) {
    const p0 = tonguePts[i];
    const p1 = tonguePts[i + 1];
    const w = width * (0.34 - (i / tongueSteps) * 0.03);
    addBox(
      geometries.tongue,
      [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, p0[2]],
      [Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + 0.06, 0.11, w],
      Math.atan2(p1[1] - p0[1], p1[0] - p0[0]),
      0
    );
  }

  // Eyestay strips (left and right of tongue)
  for (const side of [-1, 1]) {
    const eyestayPts = [];
    for (let i = 0; i <= 8; i += 1) {
      const u = i / 8;
      const t = 0.28 + u * 0.38;
      const x = -half + t * length;
      const y = midTop + 0.45 + u * (collarHeight - 0.55);
      const z = footArchZ(t) + side * (footWidth(t, width) * 0.52);
      eyestayPts.push([x, y, z]);
    }
    addTube(geometries.upper, eyestayPts, 0.065, 8);
  }

  // 4. Hollowed Ankle Collar / Inner Lining (`collar`) & Heel Counter (`heel`)
  addCollarWall(geometries.collar, {
    length,
    width,
    tStart: 0.56,
    tEnd: 0.98,
    bottomY: () => midTop + 0.42,
    topFn: (t, u) => {
      // Slightly dipped at ankle sides, higher at back heel tab
      const backPeak = Math.sin(u * Math.PI);
      return midTop + collarHeight - (highTop ? 0.12 : 0.18) + backPeak * (highTop ? 0.16 : 0.12);
    },
    wallThickness: 0.14,
    steps: 26,
  });

  // Heel counter wrap at the base of the heel
  loftCrossSection(geometries.heel, {
    length: length - 0.02,
    tStart: 0.74,
    tEnd: 0.99,
    stations: 12,
    segments: 20,
    width,
    widthScale: 0.99,
    roundness: 0.52,
    bottomFn: () => midTop - 0.03,
    topFn: (t) => midTop + (highTop ? 0.78 : 0.52) + (t - 0.74) * 0.4,
  });

  // 4b. Stitched seams (`stitching`) — dashed thread along the toe cap edge,
  // side-panel top edge and heel counter seam. Kept subtle so the silhouette
  // and materials read exactly as before.
  {
    const toeSeam = [];
    const seamT = 0.315;
    const seamHalf = (length - 0.06) / 2;
    const seamX = -seamHalf + seamT * (length - 0.06);
    const seamCy = midTop - 0.04 + toeLift(seamT, toeSpring) * 0.6;
    const seamTop = midTop + sample(upperTopProfile, seamT) + toeLift(seamT, toeSpring) * 0.4;
    const seamRy = (seamTop - seamCy) / 2;
    const seamRz = footWidth(seamT, width) * 0.99;
    for (let i = 0; i <= 28; i += 1) {
      const ang = (i / 28) * Math.PI * 2;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const z = footArchZ(seamT) + seamRz * Math.sign(cos) * Math.pow(Math.abs(cos), 0.68);
      const y = seamCy + seamRy + seamRy * Math.sign(sin) * Math.pow(Math.abs(sin), 0.68);
      toeSeam.push([seamX, y, z]);
    }
    addStitches(geometries.stitching, toeSeam, { radius: 0.011, dash: 0.05, gap: 0.04 });

    for (const side of [-1, 1]) {
      const topSeam = [];
      for (let i = 0; i <= 22; i += 1) {
        const t = 0.22 + (i / 22) * 0.56;
        const x = -half + t * (length - 0.06);
        topSeam.push([
          x,
          midTop + sample(upperTopProfile, t) + 0.015,
          footArchZ(t) + side * footWidth(t, width) * 0.9,
        ]);
      }
      addStitches(geometries.stitching, topSeam, { radius: 0.011, dash: 0.05, gap: 0.04 });
    }

    const heelSeam = [];
    const heelT = 0.755;
    const heelX = -half + heelT * (length - 0.02);
    const heelRz = footWidth(heelT, width) * 0.95;
    const heelY = midTop + (highTop ? 0.74 : 0.48);
    for (let i = 0; i <= 18; i += 1) {
      const u = i / 18;
      heelSeam.push([
        heelX - Math.sin(u * Math.PI) * 0.06,
        heelY,
        footArchZ(heelT) - heelRz + u * heelRz * 2,
      ]);
    }
    addStitches(geometries.stitching, heelSeam, { radius: 0.011, dash: 0.05, gap: 0.04 });
  }

  // 5. Criss-cross Laces (`laces`)
  const lacePairs = highTop ? 7 : 5;
  for (let i = 0; i < lacePairs; i += 1) {
    const u = i / (lacePairs - 1);
    const t0 = 0.30 + u * 0.31;
    const t1 = t0 + 0.035;
    const x0 = -half + t0 * length;
    const x1 = -half + t1 * length;
    const y0 = midTop + 0.48 + u * (collarHeight - 0.62);
    const y1 = midTop + 0.48 + (u + 0.08) * (collarHeight - 0.62);
    const z0 = footArchZ(t0) + footWidth(t0, width) * 0.44;
    const z1 = footArchZ(t1) - footWidth(t1, width) * 0.44;
    const zMid = (z0 + z1) / 2;

    addTube(
      geometries.laces,
      [
        [x0, y0, z0],
        [(x0 + x1) / 2, (y0 + y1) / 2 + 0.035, zMid],
        [x1, y1, z1],
      ],
      0.032,
      8
    );
    addTube(
      geometries.laces,
      [
        [x0, y0, -z0 + 2 * footArchZ(t0)],
        [(x0 + x1) / 2, (y0 + y1) / 2 + 0.035, zMid],
        [x1, y1, -z1 + 2 * footArchZ(t1)],
      ],
      0.032,
      8
    );

    // Metal eyelets at each lace anchor (`eyelets`).
    addEyeletRing(geometries.eyelets, [x0, y0 - 0.012, z0], 0.042, 0.013, 10);
    addEyeletRing(geometries.eyelets, [x1, y1 - 0.012, z1], 0.042, 0.013, 10);
    addEyeletRing(geometries.eyelets, [x0, y0 - 0.012, -z0 + 2 * footArchZ(t0)], 0.042, 0.013, 10);
    addEyeletRing(geometries.eyelets, [x1, y1 - 0.012, -z1 + 2 * footArchZ(t1)], 0.042, 0.013, 10);
  }

  // Lace knot / bow at top
  const knotT = 0.64;
  const knotX = -half + knotT * length;
  const knotY = midTop + collarHeight - (highTop ? 0.14 : 0.18) + 0.02;
  const knotZ = footArchZ(knotT);
  addTube(
    geometries.laces,
    [
      [knotX - 0.05, knotY, knotZ - 0.2],
      [knotX + 0.04, knotY + 0.08, knotZ - 0.08],
      [knotX, knotY + 0.03, knotZ],
      [knotX + 0.04, knotY + 0.08, knotZ + 0.08],
      [knotX - 0.05, knotY, knotZ + 0.2],
    ],
    0.034,
    8
  );

  // 6. Curved 3D Swoosh (`logo`) on both sides + Tongue Tag
  const swooshCurve = [
    [0.34, 0.24, 0.032],
    [0.42, 0.17, 0.045],
    [0.52, 0.22, 0.044],
    [0.64, 0.34, 0.036],
    [0.77, 0.48, 0.026],
    [0.89, 0.56, 0.015],
  ];
  for (const side of [-1, 1]) {
    const pts = swooshCurve.map(([t, h]) => [
      -half + t * length,
      midTop + h,
      footArchZ(t) + side * (footWidth(t, width) * 0.96),
    ]);
    const radii = swooshCurve.map(([, , r]) => r);
    addTube(geometries.logo, pts, radii, 10);
  }

  // Tongue woven label patch
  const tagT = 0.64;
  addBox(
    geometries.logo,
    [-half + tagT * length + 0.02, midTop + tongueHeight - 0.06, footArchZ(tagT)],
    [0.14, 0.14, width * 0.24],
    0.4,
    0
  );

  // Air Max visible Air unit pods in the heel midsole
  if (chunkyRunner) {
    for (const side of [-1, 1]) {
      for (const tPod of [0.74, 0.83, 0.91]) {
        const px = -half + tPod * length;
        const py = outsoleHeight + midHeight * 0.45;
        const pz = footArchZ(tPod) + side * (footWidth(tPod, width) * 0.98);
        addBox(geometries.logo, [px, py, pz], [0.24, midHeight * 0.42, 0.12], 0, 0);
      }
    }
  }

  return geometries;
}

async function buildDocument(config) {
  const geometries = buildModel(config);
  const doc = new Document();
  doc.createBuffer();
  const scene = doc.createScene('Scene');
  const root = doc.createNode('Sneaker').setRotation([0, 0, 0, 1]);
  scene.addChild(root);

  for (const part of PARTS) {
    const geometry = geometries[part];
    const positionAccessor = doc
      .createAccessor(`${part}-position`)
      .setType('VEC3')
      .setArray(new Float32Array(geometry.positions));
    const normalAccessor = doc
      .createAccessor(`${part}-normal`)
      .setType('VEC3')
      .setArray(new Float32Array(geometry.normals));

    const material = doc
      .createMaterial(part)
      .setBaseColorFactor([...hexToLinear(config.colors[part]), 1])
      .setMetallicFactor(0)
      .setRoughnessFactor(part === 'logo' ? 0.35 : 0.62)
      .setDoubleSided(true);

    const primitive = doc
      .createPrimitive()
      .setAttribute('POSITION', positionAccessor)
      .setAttribute('NORMAL', normalAccessor)
      .setMaterial(material);

    const mesh = doc.createMesh(part).addPrimitive(primitive);
    const node = doc.createNode(part).setMesh(mesh);
    root.addChild(node);
  }

  return doc;
}

const io = new NodeIO();

await mkdir(OUT_DIR, { recursive: true });

for (const config of MODELS) {
  const doc = await buildDocument(config);
  const file = path.join(OUT_DIR, `${config.slug}.glb`);
  await io.write(file, doc);
  console.log(`[models] Wrote ${path.relative(process.cwd(), file)}`);
}

await writeFile(
  path.join(OUT_DIR, 'manifest.json'),
  JSON.stringify(
    MODELS.map(({ slug, colors }) => ({ slug, parts: PARTS, defaultColors: colors })),
    null,
    2
  )
);

console.log('[models] Done.');
