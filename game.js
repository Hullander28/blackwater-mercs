// Blackwater Mercs v2 (Style 3A) — 8-Mission Campaign, Armory, Fog of War & CQB Engine
(function () {
  "use strict";

  const WORLD_W = 1200;
  const WORLD_H = 680;
  const OP_RADIUS = 13;
  const OP_SPEED = 114;
  const PATROL_SPEED = 56;
  const FOG_CELL = 30;
  const FOG_COLS = Math.ceil(WORLD_W / FOG_CELL);
  const FOG_ROWS = Math.ceil(WORLD_H / FOG_CELL);
  const STORAGE_KEY = "bm_progress_v2";
  const DEFAULT_ZOOM = 1.08;
  const MIN_ZOOM = 0.6;
  const MAX_ZOOM = 3.0;
  const PIN_TYPES = {
    enemy:    { color: "#ff4242", label: "ENEMY",  icon: "⚠" },
    rally:    { color: "#2589ff", label: "RALLY",  icon: "⚑" },
    danger:   { color: "#ffd43b", label: "DANGER", icon: "!" },
    breach:   { color: "#f28c28", label: "BREACH", icon: "💥" },
    waypoint: { color: "#f1f5fb", label: "POINT",  icon: "◆" }
  };
  const GEARBAR_POS_KEY = "bm_gearbar_pos_v7";

  
  const WEAPON_SVGS = {
    M4A1: '<svg viewBox="0 0 40 24" width="32" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h7l3-3h14l2 2h8"/><path d="M13 13l-1 6h3l2-6"/><path d="M20 13l1 5h3l-1-5"/><path d="M17 7h6v3h-6z"/></svg>',
    MP5: '<svg viewBox="0 0 40 24" width="32" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h6l2-2h12v3h11"/><path d="M14 13l-1 6h3l1-6"/><path d="M20 13l2 6h3l-2-6"/><rect x="27" y="10" width="9" height="4" rx="1"/></svg>',
    SHOTGUN: '<svg viewBox="0 0 40 24" width="32" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14l5-3h29"/><path d="M11 11h15v3H11z"/><path d="M18 14h7v3h-7z"/></svg>',
    SCARH: '<svg viewBox="0 0 40 24" width="32" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h8v5H3z"/><path d="M11 9h17v5H11z"/><path d="M28 11h9"/><path d="M14 14l-1 6h3l1-6"/><path d="M21 14h4v6h-4z"/></svg>',
    SR25: '<svg viewBox="0 0 40 24" width="32" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13h8l2-2h13v2h13"/><path d="M14 7h10v3H14z"/><path d="M16 13l-1 6h3l1-6"/><path d="M21 13h3v5h-3z"/></svg>',
    SHIELD: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5.5-3.4 9.7-8 11-4.6-1.3-8-5.5-8-11V5l8-3z"/><rect x="7" y="7" width="10" height="3.5" rx="1" fill="currentColor" opacity="0.35"/></svg>'
  };
  function getGearSvg(id) { return WEAPON_SVGS[id] || DEVICE_SVGS[id] || ""; }

  const DEVICE_SVGS = {
    flash: '<svg viewBox="0 0 24 24" fill="none"><rect x="7" y="6" width="10" height="14" rx="2.5" fill="#d9e6f5" stroke="#0b1320" stroke-width="1.3"/><rect x="9" y="3" width="6" height="3" rx="1" fill="#8fa7c2"/><path d="M13 8.5L9.5 13.5h3l-1.5 4.5 4.5-5.5h-3l.5-4z" fill="#f5b82e"/></svg>',
    c4: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="7" width="17" height="11" rx="2" fill="#c9a875" stroke="#0b1320" stroke-width="1.3"/><rect x="6" y="7" width="3" height="11" fill="#3a4554"/><rect x="15" y="7" width="3" height="11" fill="#3a4554"/><rect x="9.5" y="9.5" width="5" height="6" rx="1" fill="#1b2636"/><circle cx="12" cy="12.5" r="1.7" fill="#ff4747"/><path d="M12 7V4.5c0-1 1-1.5 2.5-1.5" stroke="#ff9844" stroke-width="1.6" stroke-linecap="round"/></svg>',
    smoke: '<svg viewBox="0 0 24 24" fill="none"><path d="M13 5c1.5-2 4.5-2 5.5 0 .8 1.5-.3 3-2 3.2" stroke="#cbd8e8" stroke-width="1.7" stroke-linecap="round"/><rect x="6.5" y="8" width="9" height="13" rx="2" fill="#8fa4bd" stroke="#0b1320" stroke-width="1.3"/><rect x="6.5" y="12" width="9" height="3.2" fill="#eaf0f8"/><rect x="8.5" y="5.5" width="5" height="2.5" rx="0.8" fill="#5b728e"/></svg>',
    frag: '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="11.5" cy="14" rx="6.5" ry="7.2" fill="#5c7d52" stroke="#0b1320" stroke-width="1.3"/><path d="M7.5 11.5h8M7.5 15.5h8M11.5 7.5v13" stroke="#2d4228" stroke-width="1.2"/><rect x="9.5" y="4" width="4" height="3" rx="0.8" fill="#9fb2c7"/><path d="M13.5 5h3.5l1 4.5" stroke="#e6a845" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    medkit: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="6.5" width="17" height="13.5" rx="2.5" fill="#eaf2fa" stroke="#0b1320" stroke-width="1.3"/><path d="M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5" stroke="#8fa7c2" stroke-width="1.6"/><path d="M12 9.5v7.5M8.25 13.25h7.5" stroke="#22b455" stroke-width="2.8" stroke-linecap="round"/></svg>',
    wait_signal1: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#2589ff" stroke="#eaf2ff" stroke-width="1.5"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="sans-serif">1</text></svg>',
    wait_signal2: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#f28c28" stroke="#fff2e2" stroke-width="1.5"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="sans-serif">2</text></svg>',
    hold: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#223752" stroke="#9cb4cf" stroke-width="1.5"/><rect x="8.5" y="7.5" width="2.6" height="9" rx="1" fill="#eaf0f8"/><rect x="13" y="7.5" width="2.6" height="9" rx="1" fill="#eaf0f8"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M7 7l1 13a1.5 1.5 0 0 0 1.5 1.4h5A1.5 1.5 0 0 0 16 20l1-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 11v6M13.5 11v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  // --- SVG Artwork for Expanded Armory Cards ---
  const GEAR_SVGS = {
    M4A1: `<svg class="gear-svg" viewBox="0 0 180 76">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <path d="M10 34h20v6H10z" fill="#2b3540"/>
        <rect x="28" y="30" width="44" height="14" rx="2" fill="#475564"/>
        <rect x="44" y="44" width="9" height="14" rx="1.5" fill="#222a33"/>
        <path d="M72 27h52v19H72z" fill="#3a4654"/>
        <path d="M76 19h28v8H76z" fill="#26303b"/>
        <path d="M88 46l6 22h11l-4-22z" fill="#2a333e"/>
        <path d="M111 46l8 16h-9l-6-16z" fill="#1e262f"/>
        <path d="M124 30h16v11h-16z" fill="#2a333e"/>
        <path d="M140 27h28v22l-6 2-12-8h-10z" fill="#475564"/>
      </g>
    </svg>`,
    MP5: `<svg class="gear-svg" viewBox="0 0 180 76">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="10" y="32" width="34" height="8" rx="2" fill="#26303a"/>
        <rect x="44" y="29" width="36" height="13" rx="2" fill="#3c4957"/>
        <path d="M78 25h48v19H78z" fill="#465463"/>
        <rect x="86" y="18" width="18" height="7" rx="1.5" fill="#252e38"/>
        <path d="M88 44c-2 10-6 18-11 24h10c5-6 9-14 11-24z" fill="#26303b"/>
        <path d="M108 44l7 16h-9l-6-16z" fill="#1d252e"/>
        <path d="M126 29h36v5h-36z" fill="#323d49"/>
        <rect x="156" y="28" width="8" height="19" rx="2" fill="#222a33"/>
      </g>
    </svg>`,
    SHOTGUN: `<svg class="gear-svg" viewBox="0 0 180 76">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="12" y="29" width="88" height="7" rx="1.5" fill="#4b5968"/>
        <rect x="28" y="36" width="66" height="6" rx="1.5" fill="#2f3944"/>
        <rect x="44" y="35" width="32" height="9" rx="2" fill="#1e262f"/>
        <path d="M98 28h34v16H98z" fill="#3c4957"/>
        <path d="M132 31l34 10-4 17-34-14z" fill="#28323d"/>
      </g>
    </svg>`,
    SCARH: `<svg class="gear-svg" viewBox="0 0 180 76">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="8" y="32" width="24" height="6" rx="1.5" fill="#2d353e"/>
        <rect x="30" y="27" width="46" height="15" rx="2" fill="#a88c5e"/>
        <path d="M76 25h50v19H76z" fill="#b89b6b"/>
        <rect x="82" y="16" width="26" height="9" rx="1.5" fill="#26303b"/>
        <rect x="86" y="44" width="15" height="22" rx="1.5" fill="#38342e"/>
        <path d="M108 44l7 16h-9l-6-16z" fill="#23282f"/>
        <path d="M126 27h40v21l-10 3-14-8h-16z" fill="#9c8155"/>
      </g>
    </svg>`,
    SR25: `<svg class="gear-svg" viewBox="0 0 180 76">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="4" y="33" width="30" height="6" rx="1.5" fill="#252e38"/>
        <rect x="34" y="30" width="44" height="11" rx="2" fill="#465463"/>
        <path d="M78 27h46v17H78z" fill="#3a4654"/>
        <rect x="74" y="15" width="42" height="9" rx="3" fill="#202933"/>
        <circle cx="76" cy="19.5" r="4.5" fill="#3d5066"/>
        <rect x="88" y="44" width="14" height="18" rx="1.5" fill="#2a333e"/>
        <path d="M108 44l7 15h-9l-6-15z" fill="#1e262f"/>
        <path d="M124 29h44v20h-44z" fill="#333e4a"/>
      </g>
    </svg>`,
    SHIELD: `<svg class="gear-svg" viewBox="0 0 140 76">
      <g stroke="#0c1118" stroke-width="1.5" stroke-linejoin="round">
        <rect x="38" y="7" width="64" height="62" rx="8" fill="#2f3c4a"/>
        <rect x="45" y="14" width="50" height="48" rx="4" fill="#3c4c5e"/>
        <rect x="52" y="20" width="36" height="14" rx="2" fill="#77b6db" stroke="#18222c"/>
        <path d="M55 24l12 8M71 22l10 8" stroke="#d4f0ff" stroke-width="1.5" opacity="0.65"/>
        <text x="70" y="51" text-anchor="middle" fill="#d9e5f2" font-size="10" font-weight="900" font-family="sans-serif" stroke="none">SWAT</text>
      </g>
    </svg>`,
    FLASHBANG: `<svg class="gear-svg" viewBox="0 0 90 60">
      <g stroke="#0c1118" stroke-width="1.5">
        <rect x="35" y="6" width="20" height="9" rx="2" fill="#63707d"/>
        <rect x="30" y="15" width="30" height="38" rx="8" fill="#4e5842"/>
        <path d="M30 26h30M30 37h30" stroke="#282f22"/>
      </g>
    </svg>`,
    C4: `<svg class="gear-svg" viewBox="0 0 90 60">
      <circle cx="45" cy="30" r="24" fill="#f27a1a" opacity="0.28"/>
      <rect x="27" y="18" width="36" height="24" rx="3" fill="#2e3844" stroke="#0c1118" stroke-width="1.5"/>
      <rect x="35" y="23" width="20" height="10" rx="1" fill="#131a22"/>
      <circle cx="45" cy="28" r="3" fill="#ff3b3b"/>
    </svg>`,
    SMOKE: `<svg class="gear-svg" viewBox="0 0 90 60">
      <g stroke="#0c1118" stroke-width="1.5">
        <rect x="36" y="6" width="18" height="7" rx="1.5" fill="#778491"/>
        <rect x="32" y="13" width="26" height="5" fill="#c95b35"/>
        <rect x="29" y="18" width="32" height="36" rx="4" fill="#46515c"/>
        <circle cx="45" cy="36" r="6" fill="#e6edf5" stroke="none"/>
      </g>
    </svg>`,
    FRAG: `<svg class="gear-svg" viewBox="0 0 90 60">
      <g stroke="#0c1118" stroke-width="1.5">
        <rect x="37" y="5" width="16" height="8" rx="2" fill="#6b7785"/>
        <ellipse cx="45" cy="34" rx="16" ry="19" fill="#4c613b"/>
        <path d="M31 28h28M30 35h30M32 42h26M45 16v36" stroke="#25301c" stroke-width="1.3"/>
      </g>
    </svg>`,
    MEDKIT: `<svg class="gear-svg" viewBox="0 0 90 60">
      <g stroke="#0c1118" stroke-width="1.5">
        <rect x="22" y="14" width="46" height="36" rx="5" fill="#dbe6f2"/>
        <rect x="36" y="8" width="18" height="6" rx="2" fill="#92a4b8"/>
        <path d="M41 22h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="#d93636" stroke="none"/>
      </g>
    </svg>`
  };

  function getEmblemSvg(type, color) {
    if (type === "diamond") {
      return `<svg class="op-emblem" viewBox="0 0 24 24"><path d="M12 2L22 12L12 22L2 12Z" fill="#0d1724" stroke="${color}" stroke-width="2"/><path d="M12 7L17 12L12 17L7 12Z" fill="${color}"/></svg>`;
    }
    if (type === "cross") {
      return `<svg class="op-emblem" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#0d1724" stroke="${color}" stroke-width="2"/><path d="M10 6h4v4h4v4h-4v4h-4v-4H6v-4h4z" fill="${color}"/></svg>`;
    }
    return `<svg class="op-emblem" viewBox="0 0 24 24"><path d="M12 2L20 5v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5l8-3z" fill="#0d1724" stroke="${color}" stroke-width="2"/><path d="M12 5.5l5 1.9V11c0 3.3-2.1 6.2-5 7.4-2.9-1.2-5-4.1-5-7.4V7.4l5-1.9z" fill="${color}" opacity="0.85"/></svg>`;
  }

  function makePortraitDataUrl(tpl) {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, "#1c2b3d");
    g.addColorStop(1, "#0b121c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = tpl.gearTone;
    ctx.beginPath();
    ctx.moveTo(6, 64);
    ctx.quadraticCurveTo(10, 44, 32, 43);
    ctx.quadraticCurveTo(54, 44, 58, 64);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#1c2228";
    ctx.fillRect(19, 46, 6, 18);
    ctx.fillRect(39, 46, 6, 18);
    ctx.fillStyle = tpl.skin;
    ctx.fillRect(26, 36, 12, 10);
    ctx.beginPath();
    ctx.arc(32, 29, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.arc(32, 33, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#11161d";
    ctx.fillRect(26, 27, 4, 2.5);
    ctx.fillRect(34, 27, 4, 2.5);
    ctx.fillStyle = tpl.team === "blue" ? "#2d3b46" : "#5e5440";
    ctx.beginPath();
    ctx.arc(32, 25, 14.5, Math.PI, 0);
    ctx.lineTo(47, 27);
    ctx.quadraticCurveTo(32, 22, 17, 27);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#182028";
    ctx.fillRect(29, 12, 6, 7);
    ctx.fillRect(16, 25, 4, 10);
    ctx.fillRect(44, 25, 4, 10);
    ctx.strokeStyle = tpl.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 62, 62);
    return c.toDataURL();
  }

  function clamp(v, min, max) { return v < min ? min : v > max ? max : v; }
  function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); }
  function normAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }
  function lerpAngle(a, b, t) { return a + normAngle(b - a) * clamp(t, 0, 1); }

  function rayRectIntersect(ox, oy, dx, dy, maxT, rx, ry, rw, rh) {
    let tmin = 0, tmax = maxT;
    if (Math.abs(dx) < 1e-8) {
      if (ox < rx || ox > rx + rw) return null;
    } else {
      let tx1 = (rx - ox) / dx, tx2 = (rx + rw - ox) / dx;
      if (tx1 > tx2) { const tmp = tx1; tx1 = tx2; tx2 = tmp; }
      tmin = Math.max(tmin, tx1); tmax = Math.min(tmax, tx2);
      if (tmin > tmax) return null;
    }
    if (Math.abs(dy) < 1e-8) {
      if (oy < ry || oy > ry + rh) return null;
    } else {
      let ty1 = (ry - oy) / dy, ty2 = (ry + rh - oy) / dy;
      if (ty1 > ty2) { const tmp = ty1; ty1 = ty2; ty2 = tmp; }
      tmin = Math.max(tmin, ty1); tmax = Math.min(tmax, ty2);
      if (tmin > tmax) return null;
    }
    return tmin >= 0 && tmin <= maxT ? tmin : null;
  }

  function rayCircleIntersect(ox, oy, dx, dy, maxT, cx, cy, r) {
    const fx = ox - cx, fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    let disc = b * b - 4 * c;
    if (disc < 0) return null;
    disc = Math.sqrt(disc);
    const t1 = (-b - disc) / 2;
    return t1 >= 0 && t1 <= maxT ? t1 : null;
  }

  function circleRectPush(x, y, r, rx, ry, rw, rh) {
    const cx = clamp(x, rx, rx + rw);
    const cy = clamp(y, ry, ry + rh);
    const dx = x - cx, dy = y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 >= r * r) return null;
    const d = Math.sqrt(d2);
    if (d < 1e-5) {
      const l = Math.abs(x - rx), ri = Math.abs(rx + rw - x), t = Math.abs(y - ry), b = Math.abs(ry + rh - y);
      const m = Math.min(l, ri, t, b);
      if (m === l) return { x: rx - r, y };
      if (m === ri) return { x: rx + rw + r, y };
      if (m === t) return { x, y: ry - r };
      return { x, y: ry + rh + r };
    }
    return { x: cx + (dx / d) * r, y: cy + (dy / d) * r };
  }

  function defaultProgress() {
    const loadouts = {};
    window.OPERATOR_TEMPLATES.forEach((t) => {
      loadouts[t.id] = {
        weapon: t.defaultWeapon,
        flash: t.flash, c4: t.c4, smoke: t.smoke, frag: t.frag, medkit: t.medkit
      };
    });
    return {
      cash: 450,
      unlockedMissions: [0, 1],
      sandboxAll: false,
      stars: {},
      bestTime: {},
      unlockedWeapons: ["M4A1", "MP5", "SHOTGUN"],
      unlockedGear: ["FLASHBANG", "C4", "SMOKE"],
      upgrades: { armor: false, quickBreach: false, stash: false },
      loadouts
    };
  }

  class BlackwaterGame {
    constructor() {
      this.canvas = document.getElementById("gameCanvas");
      this.ctx = this.canvas.getContext("2d");
      this.briefingStep = "missions";
      this.missionThumbs = {};
      this.editingPin = null;
      this.draggingPin = null;
      this.actionLog = [];

      this.portraits = {};
      window.OPERATOR_TEMPLATES.forEach((t) => {
        this.portraits[t.id] = window.makeDetailedPortrait ? window.makeDetailedPortrait(t) : makePortraitDataUrl(t);
      });

      this.progress = this._loadProgress();
      this.missionIdx = 0;
      this.briefingOpId = "alpha";
      this.selectedOpId = "alpha";
      this.activeTool = null;

      this.paused = true;
      this.speed = 1;
      this.fogEnabled = true;
      this.elapsed = 0;
      this.missionState = "planning";
      this.shakeTime = 0;
      this.shakeAmp = 0;
      this.hitstopTimer = 0;
      this.bombBeepAccum = 0;

      this.view = { fitScale: 1, scale: 1, cx: 600, cy: 340, ox: 0, oy: 0, cssW: 1200, cssH: 680, dpr: 1 };
      this.cam = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: DEFAULT_ZOOM, angle: 0 };
      this.camTarget = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: DEFAULT_ZOOM, angle: 0 };
      this.followSelected = false;
      this.keysHeld = new Set();
      this.activePointers = new Map();
      this.prevGesture = null;
      this.wasMultiTouch = false;
      this.panningPointerId = null;
      this.panStart = null;
      this.panMoved = false;
      this.longPressTimer = null;
      this.longPressOrigin = null;
      this.lastTapInfo = null;
      this.missionPins = {};
      this.pendingPinWorld = null;
      this.drawingOpId = null;
      this.pathHistory = [];
      this.editingPin = null;
      this.draggingPin = null;
      this.actionLog = []; // undo stack: { opId, prevPath }
      this.callouts = [];

      // Fog of War grid (0 = unseen, 1 = explored, 2 = visible now)
      this.fogGrid = new Uint8Array(FOG_COLS * FOG_ROWS);
      this.fogAccum = 0;

      this.renderer = new window.TacticalRenderer();
      this.frameTimes = [];
      this.bgCache = null;
      this.bgCacheMission = -1;

      this._bindUI();
      this._bindCanvasInput();
      this._buildBriefingStatic();
      this.loadMission(0, true);
      this.openBriefing();
      this._maybeShowTutorialPrompt();

      this._lastTime = performance.now();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
      window.__BM_GAME__ = this;
    }

    _loadProgress() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultProgress();
        const parsed = JSON.parse(raw);
        const def = defaultProgress();
        return {
          ...def,
          ...parsed,
          upgrades: { ...def.upgrades, ...(parsed.upgrades || {}) },
          loadouts: { ...def.loadouts, ...(parsed.loadouts || {}) }
        };
      } catch {
        return defaultProgress();
      }
    }

    _saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
      } catch {}
    }

    isMissionUnlocked(idx) {
      return this.progress.sandboxAll || this.progress.unlockedMissions.includes(idx);
    }

    _bindUI() {
      const byId = (id) => document.getElementById(id);

      byId("btn-play").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        this.togglePlay();
      });

      byId("btn-speed").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        this.speed = this.speed === 1 ? 2 : 1;
        byId("seg-normal").classList.toggle("on", this.speed === 1);
        byId("seg-fast").classList.toggle("on", this.speed === 2);
        byId("btn-speed").classList.toggle("active", this.speed === 2);
      });

      byId("btn-fog").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        this.fogEnabled = !this.fogEnabled;
        byId("btn-fog").classList.toggle("active", this.fogEnabled);
        byId("sw-fog").classList.toggle("on", this.fogEnabled);
      });

      byId("btn-reset").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        if (this.isTutorial) { this.startTutorial(); return; }
        this.loadMission(this.missionIdx, false);
      });

      byId("btn-mute").addEventListener("click", () => {
        window.SoundFX.setMuted(!window.SoundFX.muted);
        byId("sw-sound").classList.toggle("on", !window.SoundFX.muted);
      });

      byId("btn-briefing").addEventListener("click", () => { window.SoundFX.unlock(); window.SoundFX.uiClick(); this.openBriefing(); });
      byId("mission-pill").addEventListener("click", () => { window.SoundFX.unlock(); window.SoundFX.uiClick(); this.openBriefing(); });
      byId("btn-close-briefing").addEventListener("click", () => { window.SoundFX.uiClick(); this.closeBriefing(); });
      byId("btn-deploy").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.radioChirp();
        this._enterImmersive();
        if (this.tutorialSelected) { this.startTutorial(); return; }
        if (this.isTutorial) { this.isTutorial = false; this.loadMission(this.missionIdx, false); }
        this.closeBriefing();
        this._maybeStartCoach();
      });

      byId("btn-unlock-all").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        this.progress.sandboxAll = !this.progress.sandboxAll;
        this._saveProgress();
        this._renderBriefing();
      });

      byId("btn-autoplan").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.radioChirp();
        this.applyAutoPlan();
      });

      byId("btn-undopath").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        this.undoLastPath();
      });

      byId("btn-clear-all").addEventListener("click", () => {
        window.SoundFX.unlock(); window.SoundFX.uiClick();
        for (const op of this.operators) {
          this.pathHistory.push({ opId: op.id, prevPath: op.path.map((p) => ({ ...p })) });
          op.path = [];
          op.holdingSync = null;
        }
        this.queuedThrows = [];
        this.editingPin = null;
        this.closeMenu();
      });
      byId("arm-cancel").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.activeTool = null;
        this._updateToolButtons();
      });
      this._initGearBarDrag();
      // v7 Step-based briefing controls
      byId("bv7-back").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.briefingStep = "missions";
        this._renderBriefing();
      });
      byId("bv7-next-squad").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.briefingStep = "squad";
        this._renderBriefing();
      });
      document.querySelectorAll(".bv7-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          window.SoundFX.uiClick();
          this.briefingStep = tab.dataset.step;
          this._renderBriefing();
        });
      });
      byId("bv7-picker-done").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("bv7-picker").classList.add("hidden");
        this._renderBriefing();
      });
      byId("btn-menu-resume").addEventListener("click", () => { window.SoundFX.uiClick(); this.closeMenu(); });
      byId("btn-quit").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.closeMenu();
        if (this.isTutorial) { this._exitTutorial(true); return; }
        this.loadMission(this.missionIdx, false);
        this.openBriefing();
      });
      byId("btn-howto-back").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("menu-howto").classList.add("hidden");
        byId("menu-main").classList.remove("hidden");
      });
      byId("btn-replay-coach").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.closeMenu();
        this._startCoach();
      });
      byId("btn-play-tutorial").addEventListener("click", () => { window.SoundFX.uiClick(); this.startTutorial(); });
      byId("tut-prompt-play").addEventListener("click", () => { window.SoundFX.unlock(); window.SoundFX.uiClick(); this.startTutorial(); });
      byId("tut-prompt-skip").addEventListener("click", () => { window.SoundFX.uiClick(); this._hideTutorialPrompt(); });
      byId("tut-skip").addEventListener("click", () => { window.SoundFX.uiClick(); this._exitTutorial(true); });
      byId("tut-next").addEventListener("click", () => {
        window.SoundFX.uiClick();
        if (this.tutorial && this.tutorial.active && this.tutorial.step === 0) { this.tutorial.step = 1; this._renderTutorial(); }
      });
      byId("tut-done-start").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this._exitTutorial(false);
        this.closeBriefing();
      });
      byId("tut-done-missions").addEventListener("click", () => { window.SoundFX.uiClick(); this._exitTutorial(true); });

      byId("coach-next").addEventListener("click", () => { window.SoundFX.uiClick(); this._coachNext(); });
      byId("coach-skip").addEventListener("click", () => { window.SoundFX.uiClick(); this._endCoach(); });

      // Camera HUD Controls
      byId("cam-compass").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.camTarget.angle = 0;
      });
      byId("cam-reset").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.resetCamera();
      });
      // Pin Picker Controls
      byId("pin-picker-close").addEventListener("click", () => this.closePinPicker());
      document.querySelectorAll(".pin-opt[data-pintype]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.unlock(); window.SoundFX.uiClick();
          if (this.pendingPinWorld) {
            this.addPin(btn.dataset.pintype, this.pendingPinWorld.x, this.pendingPinWorld.y);
          }
          this.closePinPicker();
        });
      });
      byId("btn-clear-pins").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.clearMissionPins();
        this.closePinPicker();
      });

      // v5 menu sheet
      byId("btn-menu").addEventListener("click", () => { window.SoundFX.unlock(); window.SoundFX.uiClick(); this.toggleMenu(); });
      byId("menu-backdrop").addEventListener("pointerdown", () => this.closeMenu());
      byId("btn-menu-clearpins").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.clearMissionPins();
        this.closeMenu();
      });
      byId("btn-help").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("menu-main").classList.add("hidden");
        byId("menu-howto").classList.remove("hidden");
      });
      byId("btn-reset").addEventListener("click", () => this.closeMenu());
      byId("btn-briefing").addEventListener("click", () => this.closeMenu());
      document.addEventListener("fullscreenchange", () => {
        setTimeout(() => this._resizeCanvas(), 120);
      });
      const firstGesture = () => { this._lockLandscape(); };
      window.addEventListener("pointerdown", firstGesture, { once: true, passive: true });
      window.addEventListener("touchend", firstGesture, { once: true, passive: true });

      this._onOrientationMaybeChanged = () => this._checkOrientation();
      window.addEventListener("resize", this._onOrientationMaybeChanged);
      window.addEventListener("orientationchange", this._onOrientationMaybeChanged);
      this._checkOrientation();

      const stageEl = byId("stage");
      ["pointerdown", "wheel"].forEach((ev) => stageEl.addEventListener(ev, () => this._wakeCamCluster(), { passive: true }));

      byId("btn-exec-1").addEventListener("click", () => this.executeGoCode(1));
      byId("btn-exec-2").addEventListener("click", () => this.executeGoCode(2));

      byId("btn-res-replay").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("result-modal").classList.add("hidden");
        if (this.isTutorial) { this.startTutorial(); return; }
        this.loadMission(this.missionIdx, false);
      });
      byId("btn-res-loadout").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("result-modal").classList.add("hidden");
        this.loadMission(this.missionIdx, false);
        this.openBriefing();
      });
      byId("btn-res-next").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("result-modal").classList.add("hidden");
        const nextIdx = (this.missionIdx + 1) % window.MISSIONS.length;
        this.loadMission(nextIdx, false);
        this.openBriefing();
      });

      window.addEventListener("keydown", (e) => {
        if (!byId("briefing-modal").classList.contains("hidden")) {
          if (e.key === "Escape") this.closeBriefing();
          return;
        }
        const k = e.key.toLowerCase();
        if (["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright"].includes(k)) {
          this.keysHeld.add(k);
        }
        if (e.code === "Space") { e.preventDefault(); this.togglePlay(); }
        else if (e.key === "Escape") { this.closePinPicker(); this.closeMenu(); this.activeTool = null; this._updateToolButtons(); }
        else if (e.key === "1") this.executeGoCode(1);
        else if (e.key === "2") this.executeGoCode(2);
        else if (e.key === "0") this.resetCamera();
        else if (e.key === "+" || e.key === "=") this.camTarget.zoom = clamp(this.camTarget.zoom * 1.25, MIN_ZOOM, MAX_ZOOM);
        else if (e.key === "-" || e.key === "_") this.camTarget.zoom = clamp(this.camTarget.zoom / 1.25, MIN_ZOOM, MAX_ZOOM);
        else if (k === "p") { this.activeTool = this.activeTool === "pin" ? null : "pin"; this._updateToolButtons(); }
        else if (k === "r") this.loadMission(this.missionIdx, false);
        else if (k === "v") { this.fogEnabled = !this.fogEnabled; byId("btn-fog").classList.toggle("active", this.fogEnabled); }
        else if (k === "f") { this.activeTool = this.activeTool === "flash" ? null : "flash"; this._updateToolButtons(); }
        else if (k === "c") { this.activeTool = this.activeTool === "c4" ? null : "c4"; this._updateToolButtons(); }
        else if (k === "g") { this.activeTool = this.activeTool === "frag" ? null : "frag"; this._updateToolButtons(); }
        else if (k === "m") this._useMedkitOnSelected();
        else if (k === "z") this.undoLastPath();
        else if (e.key === "Tab") {
          e.preventDefault();
          const ids = window.OPERATOR_TEMPLATES.map((t) => t.id);
          this.selectOperator(ids[(ids.indexOf(this.selectedOpId) + 1) % ids.length]);
        }
      });

      window.addEventListener("keyup", (e) => {
        this.keysHeld.delete(e.key.toLowerCase());
      });

      window.addEventListener("resize", () => this._resizeCanvas());
      this._resizeCanvas();
    }

    _resizeCanvas() {
      const stage = document.getElementById("stage");
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const cssW = Math.max(200, Math.floor(rect.width));
      const cssH = Math.max(160, Math.floor(rect.height));

      this.canvas.width = Math.floor(cssW * dpr);
      this.canvas.height = Math.floor(cssH * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const padTop = cssH < 460 ? 38 : 44;
      const padBot = cssH < 460 ? 58 : 62;
      const availH = Math.max(120, cssH - padTop - padBot);
      const fitScale = Math.min(cssW / WORLD_W, availH / WORLD_H);
      const cx = cssW / 2;
      const cy = padTop + availH / 2;
      this.view = { fitScale, scale: fitScale * this.cam.zoom, cx, cy, ox: cx - (WORLD_W * fitScale) / 2, oy: cy - (WORLD_H * fitScale) / 2, cssW, cssH, dpr };
    }

    resetCamera() {
      this.camTarget.x = WORLD_W / 2;
      this.camTarget.y = WORLD_H / 2;
      this.camTarget.zoom = DEFAULT_ZOOM;
      this.camTarget.angle = 0;
      this.followSelected = false;
      const fb = document.getElementById("cam-follow");
      if (fb) fb.classList.remove("active");
    }

    setCamera(opts = {}) {
      if (opts.x != null) { this.camTarget.x = clamp(opts.x, 80, WORLD_W - 80); if (opts.immediate) this.cam.x = this.camTarget.x; }
      if (opts.y != null) { this.camTarget.y = clamp(opts.y, 60, WORLD_H - 60); if (opts.immediate) this.cam.y = this.camTarget.y; }
      if (opts.zoom != null) { this.camTarget.zoom = clamp(opts.zoom, MIN_ZOOM, MAX_ZOOM); if (opts.immediate) this.cam.zoom = this.camTarget.zoom; }
      if (opts.angle != null) { this.camTarget.angle = opts.angle; if (opts.immediate) this.cam.angle = this.camTarget.angle; }
    }

    worldToScreen(wx, wy) {
      const S = this.view.fitScale * this.cam.zoom;
      const dx = (wx - this.cam.x) * S;
      const dy = (wy - this.cam.y) * S;
      const c = Math.cos(this.cam.angle), s = Math.sin(this.cam.angle);
      return { x: this.view.cx + dx * c - dy * s, y: this.view.cy + dx * s + dy * c };
    }

    screenToWorldRaw(sx, sy) {
      const dx = sx - this.view.cx;
      const dy = sy - this.view.cy;
      const S = Math.max(0.01, this.view.fitScale * this.cam.zoom);
      const c = Math.cos(-this.cam.angle), s = Math.sin(-this.cam.angle);
      const rx = dx * c - dy * s;
      const ry = dx * s + dy * c;
      return { x: this.cam.x + rx / S, y: this.cam.y + ry / S };
    }

    screenToWorld(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const raw = this.screenToWorldRaw(clientX - rect.left, clientY - rect.top);
      return { x: clamp(raw.x, 18, WORLD_W - 18), y: clamp(raw.y, 18, WORLD_H - 18) };
    }

    _zoomTowardScreen(factor, sx, sy) {
      const before = this.screenToWorldRaw(sx, sy);
      const nextZoom = clamp(this.camTarget.zoom * factor, MIN_ZOOM, MAX_ZOOM);
      const actualFactor = nextZoom / Math.max(0.01, this.camTarget.zoom);
      this.camTarget.zoom = nextZoom;
      // Keep the world point under cursor/pinch anchored
      this.camTarget.x = clamp(before.x + (this.camTarget.x - before.x) / actualFactor, 80, WORLD_W - 80);
      this.camTarget.y = clamp(before.y + (this.camTarget.y - before.y) / actualFactor, 60, WORLD_H - 60);
    }

    _panByScreenDelta(dx, dy) {
      const S = Math.max(0.01, this.view.fitScale * this.cam.zoom);
      const c = Math.cos(-this.cam.angle), s = Math.sin(-this.cam.angle);
      const wx = (dx * c - dy * s) / S;
      const wy = (dx * s + dy * c) / S;
      this.camTarget.x = clamp(this.camTarget.x - wx, 80, WORLD_W - 80);
      this.camTarget.y = clamp(this.camTarget.y - wy, 60, WORLD_H - 60);
      this.followSelected = false;
      const fb = document.getElementById("cam-follow");
      if (fb) fb.classList.remove("active");
    }

    // --- Tactical Pins ---
    getPins() {
      if (!this.missionPins[this.missionIdx]) this.missionPins[this.missionIdx] = [];
      return this.missionPins[this.missionIdx];
    }

    addPin(type, wx, wy) {
      const pins = this.getPins();
      const num = pins.length + 1;
      const info = PIN_TYPES[type] || PIN_TYPES.waypoint;
      pins.push({ id: "pin_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), type, x: wx, y: wy, num, createdAt: performance.now() });
      this.spawnCallout(wx, wy - 22, info.label + " " + num, info.color);
    }

    removePinAtScreen(sx, sy) {
      const pins = this.getPins();
      for (let i = pins.length - 1; i >= 0; i--) {
        const sp = this.worldToScreen(pins[i].x, pins[i].y);
        if (dist(sx, sy, sp.x, sp.y) <= 24) {
          const rm = pins.splice(i, 1)[0];
          window.SoundFX.uiClick();
          this.spawnCallout(rm.x, rm.y - 20, "PIN REMOVED", "#9cb4cf");
          return true;
        }
      }
      return false;
    }

    clearMissionPins() {
      this.missionPins[this.missionIdx] = [];
      this.spawnCallout(this.cam.x, this.cam.y - 20, "PINS CLEARED", "#9cb4cf");
    }

    openPinPicker(sx, sy, wx, wy) {
      this.pendingPinWorld = { x: wx, y: wy };
      const picker = document.getElementById("pin-picker");
      const px = clamp(sx, 114, this.view.cssW - 114);
      const py = clamp(sy, 118, this.view.cssH - 18);
      picker.style.left = px + "px";
      picker.style.top = py + "px";
      picker.classList.remove("hidden");
    }

    closePinPicker() {
      const picker = document.getElementById("pin-picker");
      if (picker) picker.classList.add("hidden");
      this.pendingPinWorld = null;
    }

    _clearLongPress() {
      if (this.longPressTimer) {
        clearTimeout(this.longPressTimer);
        this.longPressTimer = null;
      }
      this.longPressOrigin = null;
    }

    _bindCanvasInput() {
      const canvas = this.canvas;
      canvas.addEventListener("contextmenu", (e) => e.preventDefault());

      // Desktop Wheel: Zoom toward cursor; Shift + Wheel: Rotate map
      canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        if (e.shiftKey) {
          this.camTarget.angle += (e.deltaY > 0 ? 1 : -1) * 0.14;
        } else {
          const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
          this._zoomTowardScreen(factor, sx, sy);
        }
      }, { passive: false });

      canvas.addEventListener("pointerdown", (e) => {
        if (this.missionState === "victory" || this.missionState === "defeat") return;
        window.SoundFX.unlock();
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        this.activePointers.set(e.pointerId, { x: sx, y: sy, button: e.button });

        // 2+ fingers: switch immediately to pinch-zoom / twist-rotate / two-finger pan!
        if (this.activePointers.size >= 2) {
          this._clearLongPress();
          this.pendingGesture = null;
          this.drawingOpId = null;
          this.panningPointerId = null;
          this.wasMultiTouch = true;
          this.closePinPicker();
          const pts = Array.from(this.activePointers.values());
          this.prevGesture = {
            mx: (pts[0].x + pts[1].x) / 2,
            my: (pts[0].y + pts[1].y) / 2,
            dist: Math.max(10, dist(pts[0].x, pts[0].y, pts[1].x, pts[1].y)),
            angle: Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x)
          };
          return;
        }

        // Right-click or Middle-click drag -> Pan (or quick right-click -> Pin Picker)
        if (e.button === 2 || e.button === 1) {
          this._clearLongPress();
          this.closePinPicker();
          this.panningPointerId = e.pointerId;
          this.panStart = { x: sx, y: sy, button: e.button };
          this.panMoved = false;
          return;
        }

        // Single finger / Left click
        this.closePinPicker();
        const w = this.screenToWorld(e.clientX, e.clientY);

        // Pin tool armed -> open Pin Picker
        if (this.activeTool === "pin") {
          this.openPinPicker(sx, sy, w.x, w.y);
          this.activeTool = null;
          this._updateToolButtons();
          return;
        }

        // Gadget tools armed -> assign target to active pin (or create pin on selected operator's path)
        if (this.activeTool === "flash" || this.activeTool === "smoke" || this.activeTool === "frag") {
          this._assignTargetToPin(this.activeTool, w.x, w.y);
          this.activeTool = null;
          this._updateToolButtons();
          return;
        }
        if (this.activeTool === "c4") {
          this._assignC4ToPin(w.x, w.y);
          this.activeTool = null;
          this._updateToolButtons();
          return;
        }

        // Check existing path action pin hit -> tap to edit or drag along path to slide!
        if (this.paused) {
          const hitPin = this._actionPinAtScreen(sx, sy);
          if (hitPin) {
            this.selectOperator(hitPin.opId);
            this.editingPin = { opId: hitPin.opId, wpIndex: hitPin.wpIndex };
            this.draggingPin = { opId: hitPin.opId, wpIndex: hitPin.wpIndex, sx, sy, moved: false };
            this.trayOpen = true;
            this._renderTray();
            window.SoundFX.uiClick();
            return;
          }
        }

                // Tap an existing pin to remove it
        if (this.removePinAtScreen(sx, sy)) return;

        // Check operator hit (in screen space so touch radius feels consistent at any zoom!)
        let hitOp = null, bestScreenD = 38;
        for (const op of this.operators) {
          if (!op.alive) continue;
          const sp = this.worldToScreen(op.x, op.y);
          const sd = dist(sx, sy, sp.x, sp.y);
          if (sd < bestScreenD) { bestScreenD = sd; hitOp = op; }
        }

        if (hitOp) {
          // Defer: a drag draws a new path, a tap selects the soldier (opens his gadget tray)
          this.closeSyncPop();
          this.pendingGesture = { kind: "op", opId: hitOp.id, sx, sy, wx: w.x, wy: w.y, started: false };
          return;
        }

        // Check existing path tail hit (screen space)
        for (const op of this.operators) {
          if (!op.alive || op.path.length === 0) continue;
          const tail = op.path[op.path.length - 1];
          const sp = this.worldToScreen(tail.x, tail.y);
          if (dist(sx, sy, sp.x, sp.y) < 34) {
            // Defer: drag continues the path, tap opens the signal popover
            this.pendingGesture = { kind: "tail", opId: op.id, sx, sy, wx: w.x, wy: w.y, started: false };
            return;
          }
        }

        // Double-tap on empty ground -> zoom in on that spot (or reset if already zoomed in)
        const now = performance.now();
        if (this.lastTapInfo && (now - this.lastTapInfo.t) < 320 && dist(sx, sy, this.lastTapInfo.x, this.lastTapInfo.y) < 30) {
          this.lastTapInfo = null;
          if (this.camTarget.zoom >= 2.15) {
            this.camTarget.zoom = DEFAULT_ZOOM;
          } else {
            this._zoomTowardScreen(1.7, sx, sy);
          }
          window.SoundFX.uiClick();
          return;
        }
        this.lastTapInfo = { t: now, x: sx, y: sy };

        // Start 450ms long-press timer for Pin Picker on touch/mouse
        this.longPressOrigin = { x: sx, y: sy, wx: w.x, wy: w.y };
        this.longPressTimer = setTimeout(() => {
          if (this.longPressOrigin && this.activePointers.size === 1) {
            this.drawingOpId = null;
            this.panningPointerId = null;
            this.openPinPicker(this.longPressOrigin.x, this.longPressOrigin.y, this.longPressOrigin.wx, this.longPressOrigin.wy);
            window.SoundFX.uiClick();
          }
          this.longPressTimer = null;
        }, 450);

        // Defer empty-ground action until we know tap vs drag:
        // drag = draw path for selected operator (or pan if none selected); tap = close tray / popover
        this.pendingGesture = { kind: "empty", sx, sy, wx: w.x, wy: w.y, started: false };
      });

      // Tap an intermediate sync marker on a path -> edit it
      this._syncMarkerAtScreen = (sx, sy) => {
        for (const op of this.operators) {
          if (!op.alive) continue;
          for (let i = 0; i < op.path.length; i++) {
            if (!op.path[i].sync) continue;
            const sp = this.worldToScreen(op.path[i].x, op.path[i].y);
            if (dist(sx, sy, sp.x, sp.y - 0) < 26) return { opId: op.id, idx: i };
          }
        }
        return null;
      };

      canvas.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        const prevPtr = this.activePointers.get(e.pointerId);
        if (prevPtr) {
          this.activePointers.set(e.pointerId, { x: sx, y: sy, button: prevPtr.button });
        }

        // Multi-touch pinch + twist + two-finger pan
        if (this.activePointers.size >= 2) {
          const pts = Array.from(this.activePointers.values());
          const mx = (pts[0].x + pts[1].x) / 2;
          const my = (pts[0].y + pts[1].y) / 2;
          const d = Math.max(10, dist(pts[0].x, pts[0].y, pts[1].x, pts[1].y));
          const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
          if (this.prevGesture) {
            this._panByScreenDelta(mx - this.prevGesture.mx, my - this.prevGesture.my);
            this._zoomTowardScreen(d / this.prevGesture.dist, mx, my);
            this.camTarget.angle += normAngle(ang - this.prevGesture.angle);
          }
          this.prevGesture = { mx, my, dist: d, angle: ang };
          return;
        }

        // Dragging an existing action pin slides it smoothly along the operator's route!
        if (this.draggingPin && !this.wasMultiTouch) {
          if (dist(sx, sy, this.draggingPin.sx, this.draggingPin.sy) > 6) this.draggingPin.moved = true;
          if (this.draggingPin.moved) {
            const dop = this.getOp(this.draggingPin.opId);
            if (dop && dop.path[this.draggingPin.wpIndex]) {
              const snap = this._snapPointToOpPath(dop, sx, sy, this.draggingPin.wpIndex);
              if (snap) {
                dop.path[this.draggingPin.wpIndex].x = snap.x;
                dop.path[this.draggingPin.wpIndex].y = snap.y;
              }
            }
          }
          return;
        }

        // Cancel long-press if moved > 12px
        if (this.longPressOrigin && dist(sx, sy, this.longPressOrigin.x, this.longPressOrigin.y) > 12) {
          this._clearLongPress();
        }

        // Right/Middle-drag or empty-ground single-finger pan
        if (this.panningPointerId === e.pointerId && prevPtr) {
          const dx = sx - prevPtr.x;
          const dy = sy - prevPtr.y;
          if (this.panStart && dist(sx, sy, this.panStart.x, this.panStart.y) > 6) {
            this.panMoved = true;
          }
          this._panByScreenDelta(dx, dy);
          return;
        }

        const pg = this.pendingGesture;
        if (pg && !pg.started && !this.wasMultiTouch && dist(sx, sy, pg.sx, pg.sy) > 10) {
          pg.started = true;
          this.closeSyncPop();
          if (pg.kind === "op") {
            const hop = this.getOp(pg.opId);
            this.selectOperator(hop.id);
            this.trayOpen = false;
            this.pathHistory.push({ opId: hop.id, prevPath: hop.path.map((p) => ({ ...p })) });
            this.drawingOpId = hop.id;
            hop.path = [{ x: pg.wx, y: pg.wy }];
            hop.holdingSync = null;
          } else if (pg.kind === "tail") {
            const top_ = this.getOp(pg.opId);
            this.selectOperator(top_.id);
            this.trayOpen = false;
            this.pathHistory.push({ opId: top_.id, prevPath: top_.path.map((p) => ({ ...p })) });
            this.drawingOpId = top_.id;
          } else if (pg.kind === "empty") {
            const sel = this.selectedOpId ? this.getOp(this.selectedOpId) : null;
            if (!sel || !sel.alive) {
              this.panningPointerId = e.pointerId;
              this.panStart = { x: pg.sx, y: pg.sy, button: 0 };
              this.panMoved = true;
              this._panByScreenDelta(sx - pg.sx, sy - pg.sy);
              this.pendingGesture = null;
              return;
            }
            this.trayOpen = false;
            this.pathHistory.push({ opId: sel.id, prevPath: sel.path.map((p) => ({ ...p })) });
            this.drawingOpId = sel.id;
            sel.path = [{ x: pg.wx, y: pg.wy }];
            sel.holdingSync = null;
          }
        }

        if (!this.drawingOpId || this.wasMultiTouch) return;
        const op = this.getOp(this.drawingOpId);
        if (!op || !op.alive) return;
        const w = this.screenToWorld(e.clientX, e.clientY);
        const last = op.path.length ? op.path[op.path.length - 1] : { x: op.x, y: op.y };
        if (dist(w.x, w.y, last.x, last.y) >= 20) {
          const nudged = this._nudgeOutOfWalls(w.x, w.y, OP_RADIUS + 1);
          op.path.push({ x: nudged.x, y: nudged.y });
        }
      });

      const endPtr = (e) => {
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        // Quick right-click (no drag) opens Tactical Pin Picker!
        if (this.panningPointerId === e.pointerId && this.panStart && this.panStart.button === 2 && !this.panMoved) {
          const w = this.screenToWorld(e.clientX, e.clientY);
          this.openPinPicker(sx, sy, w.x, w.y);
        }

        this.activePointers.delete(e.pointerId);
        if (this.activePointers.size < 2) this.prevGesture = null;
        if (this.activePointers.size === 0) this.wasMultiTouch = false;
        if (this.panningPointerId === e.pointerId) { this.panningPointerId = null; this.panStart = null; }
        this._clearLongPress();
        if (this.draggingPin) {
          this.draggingPin = null;
          return;
        }
        const drewId = this.drawingOpId;
        this.drawingOpId = null;
        const pg = this.pendingGesture;
        this.pendingGesture = null;
        if (e.type === "pointercancel" || this.wasMultiTouch) return;
        if (drewId) {
          const dop = this.getOp(drewId);
          if (dop && this.paused && dop.path.length >= 2 && this._pathEndsAtDoor(dop) && !(this.tutorial && this.tutorial.active)) {
            const idx = dop.path.length - 1;
            dop.path[idx].pin = true;
            this.editingPin = { opId: dop.id, wpIndex: idx };
            this.trayOpen = true;
            this._renderTray();
          }
          return;
        }
        if (pg && !pg.started) {
          // TAP
          if (pg.kind === "op") {
            this.selectOperator(pg.opId);
            this.editingPin = null;
            this.trayOpen = true;
            this.activeTool = null;
            this._updateToolButtons();
            window.SoundFX.uiClick();
          } else if (pg.kind === "tail") {
            const top = this.getOp(pg.opId);
            if (top && top.path.length) {
              this.selectOperator(pg.opId);
              const idx = top.path.length - 1;
              top.path[idx].pin = true;
              this.editingPin = { opId: pg.opId, wpIndex: idx };
              this.trayOpen = true;
              this._renderTray();
              window.SoundFX.uiClick();
            }
          } else if (pg.kind === "empty") {
            // Tap anywhere on a drawn path -> drop a numbered action pin snapped to the path!
            if (this.paused) {
              const segHit = this._pathSegmentAtScreen(sx, sy);
              if (segHit) {
                const sop = this.getOp(segHit.opId);
                if (sop) {
                  this.pathHistory.push({ opId: sop.id, prevPath: sop.path.map((p) => ({ ...p, action: p.action ? { ...p.action, target: p.action.target ? { ...p.action.target } : undefined } : undefined })) });
                  sop.path.splice(segHit.insertIdx, 0, { x: segHit.wx, y: segHit.wy, pin: true });
                  this.selectOperator(sop.id);
                  this.editingPin = { opId: sop.id, wpIndex: segHit.insertIdx };
                  this.trayOpen = true;
                  this.activeTool = null;
                  this._updateToolButtons();
                  window.SoundFX.uiClick();
                  return;
                }
              }
            }
            if (this.trayOpen || this.editingPin) {
              this.trayOpen = false;
              this.editingPin = null;
              this._renderTray();
            }
          }
        }
      };
      canvas.addEventListener("pointerup", endPtr);
      canvas.addEventListener("pointercancel", endPtr);
    }

    undoLastPath() {
      if (this.pathHistory.length === 0) return;
      const snap = this.pathHistory.pop();
      const op = this.getOp(snap.opId);
      if (op) {
        op.path = snap.prevPath;
        op.holdingSync = null;
        this.spawnCallout(op.x, op.y - 24, "UNDO", "#9cb4cf");
      }
    }

    _nudgeOutOfWalls(x, y, r) {
      let nx = x, ny = y;
      for (let pass = 0; pass < 2; pass++) {
        for (const w of this.mission.walls) {
          const push = circleRectPush(nx, ny, r, w.x, w.y, w.w, w.h);
          if (push) { nx = push.x; ny = push.y; }
        }
      }
      return { x: clamp(nx, 20, WORLD_W - 20), y: clamp(ny, 20, WORLD_H - 20) };
    }

    // --- Mission Loading ---
    loadMission(idx, keepBriefingOpen) {
      this.missionIdx = idx;
      const src = this.isTutorial ? window.TUTORIAL_MISSION : window.MISSIONS[idx];
      this.mission = {
        ...src,
        walls: src.walls.map((w) => ({ ...w })),
        doors: src.doors.map((d) => ({ ...d, open: false, blown: false, c4Armed: false })),
        hostages: (src.hostages || []).map((h) => ({ ...h, secured: false, alive: true, hp: 100 })),
        intel: (src.intel || []).map((it) => ({ ...it, secured: false, progress: 0 })),
        bombs: (src.bombs || []).map((b) => ({ ...b, defused: false, progress: 0 })),
        props: {
          ...src.props,
          fuelBarrels: (src.props.fuelBarrels || []).map((fb) => ({ ...fb, exploded: false, hp: 30 }))
        }
      };

      const maxHp = 100 + (this.progress.upgrades.armor ? 25 : 0);
      const bonusUtil = this.progress.upgrades.stash ? 1 : 0;
      const fragUnlocked = this.progress.unlockedGear.includes("FRAG") || this.progress.sandboxAll;
      const medUnlocked = this.progress.unlockedGear.includes("MEDKIT") || this.progress.sandboxAll;

      this.operators = window.OPERATOR_TEMPLATES.map((tpl) => {
        const sp = src.spawns.find((s) => s.opId === tpl.id) || { x: 80, y: 340, angle: 0 };
        const lo = this.progress.loadouts[tpl.id];
        return {
          ...tpl,
          x: sp.x, y: sp.y, angle: sp.angle,
          hp: maxHp, maxHp, alive: true,
          weaponId: lo.weapon,
          flash: lo.flash + bonusUtil,
          c4: lo.c4 + bonusUtil,
          smoke: lo.smoke + bonusUtil,
          frag: fragUnlocked ? Math.max(1, lo.frag) + bonusUtil : 0,
          medkit: medUnlocked ? Math.max(1, lo.medkit) + bonusUtil : 0,
          path: [],
          holdingSync: null,
          holdTimer: 0,
          actionPause: 0,
          stuckTimer: 0,
          fireCooldown: 0,
          walkPhase: 0,
          muzzleTimer: 0,
          targetEnemyId: null,
          breachTimer: 0
        };
      });

      this.enemies = src.enemies.map((e) => ({
        ...e,
        archetype: e.archetype || "rifleman",
        radius: e.archetype === "heavy" ? 16 : 13,
        maxHp: e.hp,
        alive: true,
        alert: false,
        alertTimer: 0,
        stunTimer: 0,
        fireCooldown: 0.25 + Math.random() * 0.3,
        muzzleTimer: 0,
        walkPhase: 0,
        baseAngle: e.angle,
        scanPhase: Math.random() * Math.PI * 2,
        patrolIdx: 0,
        lastSeenPos: null
      }));

      this.queuedThrows = [];
      this.activeProjectiles = [];
      this.smokeClouds = [];
      this.tracers = [];
      this.particles = [];
      this.decals = [];
      this.flashEffects = [];
      this.callouts = [];
      this.pathHistory = [];

      this.paused = true;
      this.elapsed = 0;
      this.missionState = "planning";
      this.activeTool = null;
      this.hitstopTimer = 0;
      this.bombBeepAccum = 0;

      this.resetCamera();
      this.cam.x = this.camTarget.x; this.cam.y = this.camTarget.y; this.cam.zoom = this.camTarget.zoom; this.cam.angle = 0;
      this._resetFogGrid();
      this._updateFogOfWar();
      this._buildSandBackgroundCache();
      this._renderOperatorCards();
      this._updateHud();
      this._updateToolButtons();

      document.getElementById("mission-title-hud").textContent = this.mission.title;
      document.getElementById("result-modal").classList.add("hidden");

      if (this.isTutorial) this._applyTutorialSetup();
      if (!keepBriefingOpen) this._renderBriefing();
    }

    _resetFogGrid() {
      const cb = this.mission.compoundBounds;
      for (let r = 0; r < FOG_ROWS; r++) {
        for (let c = 0; c < FOG_COLS; c++) {
          const cx = c * FOG_CELL + FOG_CELL / 2;
          const cy = r * FOG_CELL + FOG_CELL / 2;
          const inside = cx >= cb.x && cx <= cb.x + cb.w && cy >= cb.y && cy <= cb.y + cb.h;
          this.fogGrid[r * FOG_COLS + c] = inside ? 0 : 2;
        }
      }
    }

    _updateFogOfWar() {
      const cb = this.mission.compoundBounds;
      for (let r = 0; r < FOG_ROWS; r++) {
        for (let c = 0; c < FOG_COLS; c++) {
          const idx = r * FOG_COLS + c;
          const cx = c * FOG_CELL + FOG_CELL / 2;
          const cy = r * FOG_CELL + FOG_CELL / 2;
          const inside = cx >= cb.x && cx <= cb.x + cb.w && cy >= cb.y && cy <= cb.y + cb.h;
          if (!inside) { this.fogGrid[idx] = 2; continue; }
          if (this.fogGrid[idx] === 2) this.fogGrid[idx] = 1;
          for (const op of this.operators) {
            if (!op.alive) continue;
            if (dist(op.x, op.y, cx, cy) <= 350 && this.hasLineOfSight(op.x, op.y, cx, cy, true)) {
              this.fogGrid[idx] = 2;
              break;
            }
          }
        }
      }
    }

    isPointVisible(x, y) {
      if (!this.fogEnabled) return true;
      const c = clamp(Math.floor(x / FOG_CELL), 0, FOG_COLS - 1);
      const r = clamp(Math.floor(y / FOG_CELL), 0, FOG_ROWS - 1);
      return this.fogGrid[r * FOG_COLS + c] === 2;
    }

    spawnCallout(x, y, text, color = "#f3f7fc") {
      this.callouts.push({ x, y, text, color, age: 0, life: 0.9 });
    }

    getOp(id) { return this.operators.find((o) => o.id === id); }
    selectOperator(id) { this.selectedOpId = id; this._renderOperatorCards(); }

    togglePlay() {
      if (this.missionState === "victory" || this.missionState === "defeat") return;
      this.paused = !this.paused;
      if (!this.paused && this.missionState === "planning") {
        if (this.isTutorial) this._tutorialExtendPaths();
        this.missionState = "running";
        window.SoundFX.radioChirp();
        this.spawnCallout(WORLD_W / 2, 74, "WEAPONS FREE!", "#ffd37a");
      }
      this._updateHud();
    }

    placeSyncBadge(code) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive) return;
      if (op.path.length === 0) op.path.push({ x: op.x, y: op.y, sync: code });
      else {
        const last = op.path[op.path.length - 1];
        last.sync = last.sync === code ? null : code;
      }
      window.SoundFX.uiClick();
    }

    executeGoCode(code) {
      if (this.tutorial && code === 1) this.tutorial.signalSent = true;
      let released = false;
      for (const op of this.operators) {
        if (op.holdingSync === code) {
          op.holdingSync = null;
          released = true;
          this.spawnCallout(op.x, op.y - 26, "BREACHING!", code === 1 ? "#54a8ff" : "#f6a24a");
        }
      }
      if (released) window.SoundFX.radioChirp();
      this._updateGoCodeButtons();
    }

    _useMedkitOnSelected() {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive) return;
      if (!this.progress.unlockedGear.includes("MEDKIT") && !this.progress.sandboxAll) {
        this.spawnCallout(WORLD_W / 2, 120, "UNLOCK MEDKIT IN ARMORY ($250)", "#ffd37a");
        return;
      }
      if (op.medkit <= 0) {
        this.spawnCallout(op.x, op.y - 26, "NO MEDKITS LEFT", "#ff7070");
        return;
      }
      if (op.hp >= op.maxHp) {
        this.spawnCallout(op.x, op.y - 26, "FULL HEALTH", "#9cb4cf");
        return;
      }
      op.medkit--;
      op.hp = Math.min(op.maxHp, op.hp + 45);
      window.SoundFX.medkitHeal();
      this._spawnRing(op.x, op.y, "#38c96b", 40);
      this.spawnCallout(op.x, op.y - 26, "HEALED +45 HP", "#38c96b");
      this._renderOperatorCards();
    }

    _queueOrThrowGadget(type, tx, ty) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive) return;
      if (type === "flash" && op.flash <= 0) return;
      if (type === "smoke" && op.smoke <= 0) return;
      if (type === "frag" && op.frag <= 0) return;

      let bestX = op.x, bestY = op.y, bestD = dist(op.x, op.y, tx, ty);
      for (const wp of op.path) {
        const d = dist(wp.x, wp.y, tx, ty);
        if (d < bestD) { bestD = d; bestX = wp.x; bestY = wp.y; }
      }

      if (!this.paused && dist(op.x, op.y, tx, ty) < 350) {
        this._launchProjectile(op, type, op.x, op.y, tx, ty);
      } else {
        this.queuedThrows.push({ opId: op.id, type, fromX: bestX, fromY: bestY, toX: tx, toY: ty, triggerDist: 78, thrown: false });
      }
      window.SoundFX.uiClick();
    }

    _placeC4Near(wx, wy) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive || op.c4 <= 0) return;
      let bestDoor = null, bestD = 75;
      for (const d of this.mission.doors) {
        if (d.open || d.blown) continue;
        const dd = dist(wx, wy, d.x + d.w / 2, d.y + d.h / 2);
        if (dd < bestD) { bestD = dd; bestDoor = d; }
      }
      if (bestDoor) {
        bestDoor.c4Armed = !bestDoor.c4Armed;
        window.SoundFX.uiClick();
      }
    }

    applyAutoPlan() {
      const plan = this.mission.autoPlan;
      if (!plan) return;
      this.queuedThrows = [];
      this.editingPin = null;
      for (const d of this.mission.doors) {
        d.c4Armed = (plan.c4Doors || []).includes(d.id);
      }
      for (const op of this.operators) {
        const pts = plan.paths[op.id];
        op.path = pts ? pts.map((p) => {
          const wp = { x: p.x, y: p.y };
          if (p.sync) wp.action = { type: p.sync === 1 ? "wait_signal1" : "wait_signal2" };
          return wp;
        }) : [];
        op.holdingSync = null;
        op.holdTimer = 0;
        op.stuckTimer = 0;
      }
      // Attach planned throws as sequential action pins on the nearest waypoint
      for (const t of plan.throws || []) {
        const op = this.getOp(t.opId);
        if (!op || !op.path.length) continue;
        let bestIdx = 0, bestD = Infinity;
        for (let i = 0; i < op.path.length; i++) {
          const d = dist(op.path[i].x, op.path[i].y, t.fromX, t.fromY);
          if (d < bestD && !op.path[i].action) { bestD = d; bestIdx = i; }
        }
        op.path[bestIdx].action = { type: t.type, target: { x: t.toX, y: t.toY } };
      }
      // Attach C4 doors as action pins on the operator passing nearest to that door
      for (const doorId of plan.c4Doors || []) {
        const door = this.mission.doors.find((d) => d.id === doorId);
        if (!door) continue;
        const dcx = door.x + door.w / 2, dcy = door.y + door.h / 2;
        let bestOp = null, bestIdx = -1, bestD = 120;
        for (const op of this.operators) {
          for (let i = 0; i < op.path.length; i++) {
            const d = dist(op.path[i].x, op.path[i].y, dcx, dcy);
            if (d < bestD && !op.path[i].action) { bestD = d; bestOp = op; bestIdx = i; }
          }
        }
        if (bestOp && bestIdx >= 0) {
          bestOp.path[bestIdx].action = { type: "c4", target: { x: dcx, y: dcy, doorId: door.id } };
        }
      }
      this._renderTray();
      this._updateHud();
    }

    // --- Briefing, 8-Mission Campaign & Expanded Armory ---
    _buildBriefingStatic() {
      // Dynamic step-based briefing renders on demand
    }

    openBriefing(step = "missions") {
      this.paused = true;
      this.briefingStep = step;
      this._updateHud();
      const picker = document.getElementById("bv7-picker");
      if (picker) picker.classList.add("hidden");
      document.getElementById("briefing-modal").classList.remove("hidden");
      this._renderBriefing();
    }

    closeBriefing() {
      document.getElementById("briefing-modal").classList.add("hidden");
      this._resizeCanvas();
    }

    _getMissionThumb(idx) {
      if (this.missionThumbs[idx]) return this.missionThumbs[idx];
      const m = window.MISSIONS[idx];
      const c = document.createElement("canvas");
      c.width = 200; c.height = 114;
      const ctx = c.getContext("2d");
      const sx = 200 / WORLD_W, sy = 114 / WORLD_H;
      ctx.fillStyle = m.theme === "bunker" ? "#3b424b" : m.theme === "dusk" ? "#b88f64" : "#cfb185";
      ctx.fillRect(0, 0, 200, 114);
      ctx.fillStyle = m.theme === "bunker" ? "#4e5660" : "#b89c74";
      for (const r of m.rooms || []) ctx.fillRect(r.x * sx, r.y * sy, r.w * sx, r.h * sy);
      ctx.fillStyle = m.theme === "bunker" ? "#8c96a2" : "#705d44";
      for (const w of m.walls || []) ctx.fillRect(w.x * sx, w.y * sy, Math.max(1.5, w.w * sx), Math.max(1.5, w.h * sy));
      ctx.fillStyle = "#e03535";
      for (const en of m.enemies || []) {
        ctx.beginPath(); ctx.arc(en.x * sx, en.y * sy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#2589ff";
      for (const sp of Object.values(m.spawns || {})) {
        ctx.beginPath(); ctx.arc(sp.x * sx, sp.y * sy, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      const url = c.toDataURL("image/png");
      this.missionThumbs[idx] = url;
      return url;
    }

    _getTutorialThumb() {
      if (this._tutThumb) return this._tutThumb;
      const m = window.TUTORIAL_MISSION;
      const c = document.createElement('canvas');
      c.width = 200; c.height = 114;
      const ctx = c.getContext('2d');
      const sx = 200 / WORLD_W, sy = 114 / WORLD_H;
      ctx.fillStyle = '#cfb185'; ctx.fillRect(0, 0, 200, 114);
      ctx.fillStyle = '#b89c74'; ctx.fillRect(398 * sx, 158 * sy, 444 * sx, 324 * sy);
      ctx.fillStyle = '#705d44';
      for (const w of m.walls) ctx.fillRect(w.x * sx, w.y * sy, Math.max(1.5, w.w * sx), Math.max(1.5, w.h * sy));
      for (const d of m.doors) { ctx.fillStyle = d.reinforced ? '#8d99a8' : '#a8703a'; ctx.fillRect(d.x * sx, d.y * sy, Math.max(3, d.w * sx), Math.max(3, d.h * sy)); }
      ctx.fillStyle = '#e03535';
      for (const en of m.enemies) { ctx.beginPath(); ctx.arc(en.x * sx, en.y * sy, 2.6, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#2589ff';
      for (const sp of m.spawns) { ctx.beginPath(); ctx.arc(sp.x * sx, sp.y * sy, 3, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(10,17,26,0.82)'; ctx.fillRect(0, 86, 200, 28);
      ctx.fillStyle = '#ffd35a'; ctx.font = '900 15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('KILL HOUSE', 100, 100);
      this._tutThumb = c.toDataURL('image/png');
      return this._tutThumb;
    }

    _renderBriefing() {
      document.getElementById("briefing-cash").textContent = "$" + this.progress.cash;
      const sbBtn = document.getElementById("btn-unlock-all");
      sbBtn.classList.toggle("active", this.progress.sandboxAll);
      sbBtn.textContent = this.progress.sandboxAll ? "All unlocked" : "Unlock all";

      const step = this.briefingStep || "missions";
      const isMissions = step === "missions";
      document.getElementById("bv7-back").classList.toggle("hidden", isMissions);
      document.getElementById("bv7-tabs").classList.toggle("hidden", isMissions);
      document.getElementById("bv7-next-squad").classList.toggle("hidden", !isMissions);
      document.getElementById("bv7-heading").textContent =
        isMissions ? "Select Mission" : step === "upgrades" ? "Upgrades" : "Your Squad";

      document.getElementById("bv7-step-missions").classList.toggle("hidden", step !== "missions");
      document.getElementById("bv7-step-squad").classList.toggle("hidden", step !== "squad");
      document.getElementById("bv7-step-upgrades").classList.toggle("hidden", step !== "upgrades");

      document.querySelectorAll(".bv7-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.step === step);
      });

      if (step === "missions") {
        const campGrid = document.getElementById("campaign-grid");
        const tutDone = this._tutFlag("bm_tutorial_done_v8");
        const tutCard = `<button class="bv7-mcard tut-card-mission ${this.tutorialSelected ? "active" : ""}" data-mission="tut">
              <img class="bv7-thumb" src="${this._getTutorialThumb()}" alt="Tutorial" />
              <div class="bv7-mcard-foot">
                <span class="bv7-mcard-name">TUTORIAL</span>
                <span class="bv7-mcard-stars">${tutDone ? "✓ DONE" : "2 MIN"}</span>
              </div>
            </button>`;
        campGrid.innerHTML = tutCard + window.MISSIONS.map((m, idx) => {
          const unlocked = this.isMissionUnlocked(idx);
          const stars = this.progress.stars[idx] || 0;
          const badge = unlocked ? ("★".repeat(stars) + "☆".repeat(3 - stars)) : "🔒";
          const thumb = this._getMissionThumb(idx);
          return `
            <button class="bv7-mcard ${idx === this.missionIdx && !this.tutorialSelected ? "active" : ""} ${unlocked ? "" : "locked"}" data-mission="${idx}">
              <img class="bv7-thumb" src="${thumb}" alt="${m.title}" />
              <div class="bv7-mcard-foot">
                <span class="bv7-mcard-name">${m.title}</span>
                <span class="bv7-mcard-stars">${badge}</span>
              </div>
            </button>`;
        }).join("");

        campGrid.querySelectorAll(".bv7-mcard").forEach((card) => {
          card.addEventListener("click", () => {
            window.SoundFX.unlock(); window.SoundFX.uiClick();
            if (card.dataset.mission === "tut") { this.tutorialSelected = true; this._renderBriefing(); return; }
            const idx = Number(card.dataset.mission);
            if (!this.isMissionUnlocked(idx)) return;
            this.tutorialSelected = false;
            this.loadMission(idx, false);
          });
        });

        if (this.tutorialSelected) {
          document.getElementById("bv7-mission-title").textContent = "Training: Kill House";
          document.getElementById("bv7-mission-obj").textContent = "2-minute guided tutorial · Learn paths, pins & signals";
        } else {
          document.getElementById("bv7-mission-title").textContent = this.mission.title;
          document.getElementById("bv7-mission-obj").textContent =
            `${this.mission.objectivePrimary} · ${this.mission.enemies.length} hostiles · ${this.mission.reward}`;
        }
      }

      if (step === "squad") {
        const sqGrid = document.getElementById("bv7-squad-grid");
        sqGrid.innerHTML = window.OPERATOR_TEMPLATES.map((t) => {
          const lo = this.progress.loadouts[t.id];
          const w = window.WEAPONS[lo.weapon] || window.WEAPONS.M4A1;
          return `
            <button class="bv7-scard team-${t.team}" data-op="${t.id}">
              <img class="bv7-sport" src="${this.portraits[t.id]}" alt="${t.callsign}" />
              <div class="bv7-sname">${t.callsign}</div>
              <div class="bv7-swep">
                ${getGearSvg(w.id)}
                <span class="bv7-swep-name">${w.shortName}</span>
              </div>
            </button>`;
        }).join("");

        sqGrid.querySelectorAll(".bv7-scard").forEach((card) => {
          card.addEventListener("click", () => {
            window.SoundFX.unlock(); window.SoundFX.uiClick();
            this.briefingOpId = card.dataset.op;
            this._openSoldierPicker();
          });
        });
      }

      if (step === "upgrades") {
        const upgStrip = document.getElementById("upgrade-strip");
        upgStrip.innerHTML = window.SQUAD_UPGRADES.map((u) => {
          const owned = this.progress.upgrades[u.id] || this.progress.sandboxAll;
          return `
            <button class="bv7-ucard ${owned ? "owned" : ""}" data-upg="${u.id}">
              <div class="bv7-utitle">${u.name}</div>
              <div class="bv7-udesc">${u.desc}</div>
              <div class="bv7-uprice">${owned ? "Owned" : "$" + u.cost}</div>
            </button>`;
        }).join("");

        upgStrip.querySelectorAll(".bv7-ucard").forEach((btn) => {
          btn.addEventListener("click", () => {
            const u = window.SQUAD_UPGRADES.find((x) => x.id === btn.dataset.upg);
            if (!u || this.progress.upgrades[u.id] || this.progress.sandboxAll) return;
            if (this.progress.cash >= u.cost) {
              this.progress.cash -= u.cost;
              this.progress.upgrades[u.id] = true;
              this._saveProgress();
              window.SoundFX.victory();
              this.loadMission(this.missionIdx, true);
              this._renderBriefing();
            } else {
              window.SoundFX.uiClick();
            }
          });
        });
      }
    }

    _openSoldierPicker() {
      const tpl = window.OPERATOR_TEMPLATES.find((t) => t.id === this.briefingOpId);
      const lo = this.progress.loadouts[this.briefingOpId];
      if (!tpl || !lo) return;

      document.getElementById("bv7-picker-img").src = this.portraits[tpl.id];
      document.getElementById("bv7-picker-name").textContent = tpl.callsign;
      document.getElementById("bv7-picker-role").textContent = tpl.role;

      const wGrid = document.getElementById("weapon-grid");
      wGrid.innerHTML = Object.values(window.WEAPONS).map((w) => {
        const owned = this.progress.unlockedWeapons.includes(w.id) || this.progress.sandboxAll;
        const eq = owned && lo.weapon === w.id;
        const canBuy = !owned && this.progress.cash >= w.cost;
        return `
          <button class="bv7-wbtn ${eq ? "equipped" : ""} ${owned ? "" : "locked"} ${canBuy ? "can-buy" : ""}" data-weapon="${w.id}">
            ${getGearSvg(w.id)}
            <span class="bv7-wname">${w.shortName}</span>
            ${owned ? "" : `<span class="bv7-wprice">$${w.cost}</span>`}
          </button>`;
      }).join("");

      wGrid.querySelectorAll(".bv7-wbtn").forEach((card) => {
        card.addEventListener("click", () => {
          const w = window.WEAPONS[card.dataset.weapon];
          if (!w) return;
          const owned = this.progress.unlockedWeapons.includes(w.id) || this.progress.sandboxAll;
          if (!owned) {
            if (this.progress.cash >= w.cost) {
              this.progress.cash -= w.cost;
              this.progress.unlockedWeapons.push(w.id);
              lo.weapon = w.id;
              this._saveProgress();
              window.SoundFX.radioChirp();
            } else {
              window.SoundFX.uiClick();
              return;
            }
          } else {
            lo.weapon = w.id;
            this._saveProgress();
            window.SoundFX.uiClick();
          }
          const liveOp = this.getOp(this.briefingOpId);
          if (liveOp) { liveOp.weaponId = lo.weapon; this._renderOperatorCards(); }
          document.getElementById("briefing-cash").textContent = "$" + this.progress.cash;
          this._openSoldierPicker();
        });
      });

      const uGrid = document.getElementById("util-grid");
      const utilDefs = [
        { id: "FLASHBANG", prop: "flash", key: "flash" },
        { id: "C4", prop: "c4", key: "c4" },
        { id: "SMOKE", prop: "smoke", key: "smoke" },
        { id: "FRAG", prop: "frag", key: "frag" },
        { id: "MEDKIT", prop: "medkit", key: "medkit" }
      ];
      uGrid.innerHTML = utilDefs.map((ud) => {
        const u = window.UTILITIES[ud.id];
        const owned = this.progress.unlockedGear.includes(u.id) || this.progress.sandboxAll;
        const cnt = lo[ud.prop] || 0;
        const label = owned ? `×${cnt}` : `$${u.cost}`;
        return `
          <button class="bv7-gbtn ${owned && cnt > 0 ? "equipped" : ""} ${owned ? "" : "locked"}" data-util="${u.id}" data-prop="${ud.prop}">
            ${DEVICE_SVGS[ud.key]}
            <span class="bv7-gtxt">${label}</span>
          </button>`;
      }).join("");

      uGrid.querySelectorAll(".bv7-gbtn").forEach((card) => {
        card.addEventListener("click", () => {
          const u = window.UTILITIES[card.dataset.util];
          const prop = card.dataset.prop;
          const owned = this.progress.unlockedGear.includes(u.id) || this.progress.sandboxAll;
          if (!owned) {
            if (this.progress.cash >= u.cost) {
              this.progress.cash -= u.cost;
              this.progress.unlockedGear.push(u.id);
              lo[prop] = Math.max(1, lo[prop] || 0);
              this._saveProgress();
              window.SoundFX.radioChirp();
            } else {
              window.SoundFX.uiClick();
              return;
            }
          } else {
            lo[prop] = ((lo[prop] || 0) + 1) % 4;
            this._saveProgress();
            window.SoundFX.uiClick();
          }
          const liveOp = this.getOp(this.briefingOpId);
          if (liveOp) {
            const bonus = this.progress.upgrades.stash ? 1 : 0;
            liveOp[prop] = (lo[prop] || 0) + (lo[prop] > 0 ? bonus : 0);
            this._renderOperatorCards();
          }
          document.getElementById("briefing-cash").textContent = "$" + this.progress.cash;
          this._openSoldierPicker();
        });
      });

      document.getElementById("bv7-picker").classList.remove("hidden");
    }

    // --- HUD Rendering ---
    _renderOperatorCards() {
      const container = document.getElementById("operator-cards");
      const R = 22;
      const C = 2 * Math.PI * 19.2;
      container.innerHTML = this.operators.map((op) => {
        const sel = op.id === this.selectedOpId ? "selected" : "";
        const down = !op.alive ? "downed" : "";
        const hpPct = Math.max(0, Math.min(1, op.hp / op.maxHp));
        const hpCol = hpPct > 0.6 ? "#38c96b" : hpPct > 0.3 ? "#f28c28" : "#e03535";
        const teamCol = op.team === "orange" ? "#f28c28" : "#2589ff";
        const wep = window.WEAPONS[op.weaponId];
        return `
          <button class="op-chip team-${op.team} ${sel} ${down}" data-op="${op.id}" aria-label="${op.callsign}">
            <svg class="chip-ring" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22.4" fill="none" stroke="${teamCol}" stroke-width="2.4"/>
              <circle cx="24" cy="24" r="19.2" fill="none" stroke="rgba(7,13,21,0.8)" stroke-width="2"/>
              <circle class="chip-hp" cx="24" cy="24" r="19.2" fill="none" stroke="${hpCol}" stroke-width="2"
                stroke-linecap="round" stroke-dasharray="${(C * hpPct).toFixed(2)} ${C.toFixed(2)}"
                transform="rotate(-90 24 24)" opacity="0.95"/>
            </svg>
            <img class="chip-portrait" src="${this.portraits[op.id]}" alt="${op.callsign}" />
            <span class="chip-tag"><span class="chip-call">${op.callsign}</span><span class="chip-wep">${wep.shortName}</span></span>
          </button>`;
      }).join("");

      container.querySelectorAll(".op-chip").forEach((card) => {
        card.addEventListener("click", () => {
          window.SoundFX.unlock(); window.SoundFX.uiClick();
          const id = card.dataset.op;
          this.closeSyncPop();
          if (this.selectedOpId === id && this.trayOpen) {
            this.trayOpen = false;
          } else {
            this.selectedOpId = id;
            this.trayOpen = true;
          }
          if (this.activeTool) { this.activeTool = null; }
          this._renderOperatorCards();
          this._updateToolButtons();
        });
      });
      this._renderTray();
    }

    _getPlannedUsage(op, excludeWpIdx = -1) {
      const used = { flash: 0, c4: 0, smoke: 0, frag: 0, medkit: 0 };
      if (!op) return used;
      for (let i = 0; i < op.path.length; i++) {
        if (i === excludeWpIdx) continue;
        const a = op.path[i].action;
        if (a && used[a.type] != null) used[a.type]++;
      }
      return used;
    }

    _getRemainingGear(op, excludeWpIdx = -1) {
      const fragOk = this.progress.unlockedGear.includes("FRAG") || this.progress.sandboxAll;
      const medOk = this.progress.unlockedGear.includes("MEDKIT") || this.progress.sandboxAll;
      const used = this._getPlannedUsage(op, excludeWpIdx);
      if (!op || !op.alive) return { flash: 0, c4: 0, smoke: 0, frag: 0, medkit: 0 };
      return {
        flash: Math.max(0, (op.flash || 0) - used.flash),
        c4: Math.max(0, (op.c4 || 0) - used.c4),
        smoke: Math.max(0, (op.smoke || 0) - used.smoke),
        frag: fragOk ? Math.max(0, (op.frag || 0) - used.frag) : 0,
        medkit: medOk ? Math.max(0, (op.medkit || 0) - used.medkit) : 0
      };
    }

    _getPinNumber(op, wpIndex) {
      if (!op) return 1;
      let n = 0;
      for (let i = 0; i <= wpIndex && i < op.path.length; i++) {
        if (op.path[i].action || op.path[i].pin) n++;
      }
      return Math.max(1, n);
    }

    _initGearBarDrag() {
      const bar = document.getElementById("gear-bar");
      const grip = document.getElementById("gear-grip");
      if (!bar || !grip) return;

      let drag = null;
      const clampPos = (left, top) => {
        const st = document.getElementById("stage").getBoundingClientRect();
        const bw = bar.offsetWidth || 320;
        const bh = bar.offsetHeight || 60;
        return {
          x: clamp(left, 8, Math.max(8, st.width - bw - 8)),
          y: clamp(top, 42, Math.max(42, st.height - bh - 8))
        };
      };

      const applySaved = () => {
        try {
          const raw = localStorage.getItem(GEARBAR_POS_KEY);
          if (!raw) return false;
          const p = JSON.parse(raw);
          if (typeof p.x === "number" && typeof p.y === "number") {
            const c = clampPos(p.x, p.y);
            bar.style.left = c.x + "px";
            bar.style.top = c.y + "px";
            return true;
          }
        } catch {}
        return false;
      };
      this._applySavedGearBarPos = applySaved;

      grip.addEventListener("pointerdown", (e) => {
        if (this.isTutorial) this._tutGearMoved = true;
        e.stopPropagation();
        e.preventDefault();
        try { grip.setPointerCapture(e.pointerId); } catch {}
        const br = bar.getBoundingClientRect();
        const st = document.getElementById("stage").getBoundingClientRect();
        drag = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origL: br.left - st.left,
          origT: br.top - st.top
        };
        bar.classList.add("dragging");
      });

      grip.addEventListener("pointermove", (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        e.stopPropagation();
        const c = clampPos(drag.origL + (e.clientX - drag.startX), drag.origT + (e.clientY - drag.startY));
        bar.style.left = c.x + "px";
        bar.style.top = c.y + "px";
      });

      const endDrag = (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        e.stopPropagation();
        bar.classList.remove("dragging");
        const st = document.getElementById("stage").getBoundingClientRect();
        const br = bar.getBoundingClientRect();
        let x = br.left - st.left;
        let y = br.top - st.top;
        // Gently snap to edges if within 22px
        const bw = bar.offsetWidth || 320;
        const bh = bar.offsetHeight || 60;
        if (x < 28) x = 8;
        else if (x > st.width - bw - 28) x = st.width - bw - 8;
        if (y < 62) y = 42;
        else if (y > st.height - bh - 28) y = st.height - bh - 8;
        const c = clampPos(x, y);
        bar.style.left = c.x + "px";
        bar.style.top = c.y + "px";
        try { localStorage.setItem(GEARBAR_POS_KEY, JSON.stringify({ x: Math.round(c.x), y: Math.round(c.y) })); } catch {}
        drag = null;
      };
      grip.addEventListener("pointerup", endDrag);
      grip.addEventListener("pointercancel", endDrag);

      // Stop bar taps from ever reaching the canvas
      bar.addEventListener("pointerdown", (e) => e.stopPropagation());
    }

    _renderTray() {
      const bar = document.getElementById("gear-bar");
      const items = document.getElementById("gear-items");
      const who = document.getElementById("gear-who");
      if (!bar || !items) return;

      const op = this.selectedOpId ? this.getOp(this.selectedOpId) : null;
      const show = this.trayOpen && op && op.alive && this.paused
        && this.missionState !== "victory" && this.missionState !== "defeat"
        && document.getElementById("menu-sheet").classList.contains("hidden");
      if (!show) { bar.classList.add("hidden"); const _ct2 = document.getElementById("op-chip-tag"); if (_ct2) _ct2.style.opacity = "";
        const chipTag = document.getElementById("op-chip-tag");
        if (chipTag) chipTag.classList.remove("hidden"); return; }

      const pinEdit = this.editingPin && this.editingPin.opId === op.id && op.path[this.editingPin.wpIndex]
        ? this.editingPin : null;
      const curAct = pinEdit ? op.path[pinEdit.wpIndex].action : null;
      const rem = this._getRemainingGear(op, pinEdit ? pinEdit.wpIndex : -1);

      who.textContent = pinEdit ? ("PIN " + this._getPinNumber(op, pinEdit.wpIndex)) : op.callsign;
      who.classList.toggle("pin-mode", !!pinEdit);

      const devKeys = ["flash", "c4", "smoke", "frag", "medkit"];
      let html = devKeys.map((k) => {
        const qty = rem[k];
        const empty = qty <= 0;
        const armed = this.activeTool === k || (curAct && curAct.type === k);
        return `<button class="gear-sq ${empty ? "is-empty" : ""} ${armed ? "armed" : ""}" data-gear="${k}" aria-label="${k} (${qty})">${DEVICE_SVGS[k]}<span class="gear-qty">${qty}</span></button>`;
      }).join("");

      if (pinEdit) {
        const sig1 = curAct && curAct.type === "wait_signal1";
        const sig2 = curAct && curAct.type === "wait_signal2";
        const hold = curAct && curAct.type === "hold";
        html += `<span class="gear-sep"></span>`;
        html += `<button class="gear-sq sig-btn-1 ${sig1 ? "current" : ""}" data-gear="wait_signal1" aria-label="Wait for Signal 1">${DEVICE_SVGS.wait_signal1}</button>`;
        html += `<button class="gear-sq sig-btn-2 ${sig2 ? "current" : ""}" data-gear="wait_signal2" aria-label="Wait for Signal 2">${DEVICE_SVGS.wait_signal2}</button>`;
        html += `<button class="gear-sq ${hold ? "current" : ""}" data-gear="hold" aria-label="Hold position">${DEVICE_SVGS.hold}</button>`;
      }

      html += `<span class="gear-sep"></span><button class="gear-sq gear-trash" data-gear="trash" aria-label="${pinEdit ? "Delete pin" : "Clear path"}">${DEVICE_SVGS.trash}</button>`;

      if (items.dataset.html !== html) {
        items.dataset.html = html;
        items.innerHTML = html;
        items.querySelectorAll(".gear-sq").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            window.SoundFX.unlock(); window.SoundFX.uiClick();
            this._onGearBarClick(btn.dataset.gear);
          });
        });
      }

      if (this.isTutorial && this.tutorial && !this._tutGearMoved) {
        const stT = document.getElementById("stage").getBoundingClientRect();
        bar.classList.remove("hidden");
        // Dock along the bottom edge, between the operator chips and UNDO, so the doors stay visible
        const chipsR = document.getElementById("operator-cards").getBoundingClientRect();
        const undoR = document.getElementById("plan-actions").getBoundingClientRect();
        const bw = bar.offsetWidth || 420, bh = bar.offsetHeight || 60;
        const lo = chipsR.right - stT.left + 12;
        const hi = undoR.left - stT.left - 12;
        let lx = lo + Math.max(0, (hi - lo - bw) / 2);
        if (bw > hi - lo) lx = Math.max(8, hi - bw);
        bar.style.left = Math.round(lx) + "px";
        bar.style.top = Math.max(46, stT.height - bh - 8) + "px";
      }
      const wasHidden = bar.classList.contains("hidden");
      bar.classList.remove("hidden"); const _ct = document.getElementById("op-chip-tag"); if (_ct) _ct.style.opacity = "0";
      if (this.isTutorial && this.tutorial && !this._tutGearMoved) {
        // tutorial placement already applied above
      } else if (wasHidden && this._applySavedGearBarPos && !this._applySavedGearBarPos()) {
        // Default initial position: bottom-left above chips, neatly clamped
        const st = document.getElementById("stage").getBoundingClientRect();
        bar.style.left = "10px";
        bar.style.top = Math.max(46, st.height - (bar.offsetHeight || 60) - 68) + "px";
      } else if (this._applySavedGearBarPos) {
        // Re-clamp in case width changed when switching between operator and pin mode
        const st = document.getElementById("stage").getBoundingClientRect();
        const curL = parseFloat(bar.style.left) || 10;
        const curT = parseFloat(bar.style.top) || (st.height - 128);
        bar.style.left = clamp(curL, 8, Math.max(8, st.width - (bar.offsetWidth || 320) - 8)) + "px";
        bar.style.top = clamp(curT, 42, Math.max(42, st.height - (bar.offsetHeight || 60) - 8)) + "px";
      }
    }

    _onGearBarClick(gear) {
      const op = this.selectedOpId ? this.getOp(this.selectedOpId) : null;
      if (!op || !op.alive) return;
      const pinEdit = this.editingPin && this.editingPin.opId === op.id && op.path[this.editingPin.wpIndex]
        ? this.editingPin : null;

      if (gear === "trash") {
        if (pinEdit) {
          const wp = op.path[pinEdit.wpIndex];
          if (wp.action && wp.action.type === "c4" && wp.action.target && wp.action.target.doorId) {
            const d = this.mission.doors.find((x) => x.id === wp.action.target.doorId);
            if (d) d.c4Armed = false;
          }
          delete wp.action;
          delete wp.pin;
          this.editingPin = null;
          this.activeTool = null;
          this._updateToolButtons();
        } else {
          this.pathHistory.push({ opId: op.id, prevPath: op.path.map((p) => ({ ...p })) });
          op.path = [];
          op.holdingSync = null;
          this.queuedThrows = this.queuedThrows.filter((t) => t.opId !== op.id);
          this.editingPin = null;
          this.activeTool = null;
          this._updateToolButtons();
        }
        return;
      }

      if (gear === "wait_signal1" || gear === "wait_signal2" || gear === "hold") {
        if (!pinEdit) return;
        const wp = op.path[pinEdit.wpIndex];
        wp.action = gear === "hold" ? { type: "hold", holdSecs: 3.0 } : { type: gear };
        this.activeTool = null;
        this._updateToolButtons();
        return;
      }

      // Check remaining inventory before assigning
      const rem = this._getRemainingGear(op, pinEdit ? pinEdit.wpIndex : -1);
      if ((rem[gear] || 0) <= 0) {
        this.spawnCallout(op.x, op.y - 24, "NONE LEFT", "#9cb4cf");
        return;
      }

      if (gear === "medkit") {
        if (pinEdit) {
          op.path[pinEdit.wpIndex].action = { type: "medkit" };
          this.activeTool = null;
          this._updateToolButtons();
        } else {
          this._useMedkitOnSelected();
          this._renderTray();
        }
        return;
      }

      // Throwables (flash/smoke/frag) or C4 -> arm target picker
      this.activeTool = this.activeTool === gear ? null : gear;
      this._updateToolButtons();
    }

    _assignTargetToPin(type, tx, ty) {
      const op = this.selectedOpId ? this.getOp(this.selectedOpId) : null;
      if (!op || !op.alive) return;
      let wpIdx = -1;
      if (this.editingPin && this.editingPin.opId === op.id && op.path[this.editingPin.wpIndex]) {
        wpIdx = this.editingPin.wpIndex;
      } else {
        if (op.path.length === 0) op.path.push({ x: op.x, y: op.y, pin: true });
        wpIdx = op.path.length - 1;
        op.path[wpIdx].pin = true;
      }
      const rem = this._getRemainingGear(op, wpIdx);
      if ((rem[type] || 0) <= 0) return;
      op.path[wpIdx].action = { type, target: { x: tx, y: ty } };
      this.editingPin = { opId: op.id, wpIndex: wpIdx };
      window.SoundFX.uiClick();
    }

    _assignC4ToPin(wx, wy) {
      const op = this.selectedOpId ? this.getOp(this.selectedOpId) : null;
      if (!op || !op.alive) return;
      let bestDoor = null, bestD = 95;
      for (const d of this.mission.doors) {
        if (d.open || d.blown) continue;
        const dd = dist(wx, wy, d.x + d.w / 2, d.y + d.h / 2);
        if (dd < bestD) { bestD = dd; bestDoor = d; }
      }
      if (!bestDoor) {
        this.spawnCallout(wx, wy - 16, "TAP A DOOR", "#ffd37a");
        return;
      }
      let wpIdx = -1;
      if (this.editingPin && this.editingPin.opId === op.id && op.path[this.editingPin.wpIndex]) {
        wpIdx = this.editingPin.wpIndex;
      } else {
        if (op.path.length === 0) op.path.push({ x: op.x, y: op.y, pin: true });
        wpIdx = op.path.length - 1;
        op.path[wpIdx].pin = true;
      }
      const rem = this._getRemainingGear(op, wpIdx);
      if ((rem.c4 || 0) <= 0) return;
      bestDoor.c4Armed = true;
      op.path[wpIdx].action = {
        type: "c4",
        target: { x: bestDoor.x + bestDoor.w / 2, y: bestDoor.y + bestDoor.h / 2, doorId: bestDoor.id }
      };
      this.editingPin = { opId: op.id, wpIndex: wpIdx };
      window.SoundFX.uiClick();
    }

    _actionPinAtScreen(sx, sy) {
      for (const op of this.operators) {
        if (!op.alive) continue;
        for (let i = 0; i < op.path.length; i++) {
          const wp = op.path[i];
          if (!wp.action && !wp.pin) continue;
          const sp = this.worldToScreen(wp.x, wp.y);
          if (dist(sx, sy, sp.x, sp.y) <= 26) return { opId: op.id, wpIndex: i };
        }
      }
      return null;
    }

    _pathSegmentAtScreen(sx, sy) {
      let best = null, bestD = 24;
      for (const op of this.operators) {
        if (!op.alive || op.path.length === 0) continue;
        const pts = [{ x: op.x, y: op.y }, ...op.path];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = this.worldToScreen(pts[i].x, pts[i].y);
          const b = this.worldToScreen(pts[i + 1].x, pts[i + 1].y);
          const vx = b.x - a.x, vy = b.y - a.y;
          const len2 = vx * vx + vy * vy;
          const t = len2 < 1 ? 0 : clamp(((sx - a.x) * vx + (sy - a.y) * vy) / len2, 0, 1);
          const px = a.x + vx * t, py = a.y + vy * t;
          const d = dist(sx, sy, px, py);
          if (d < bestD) {
            bestD = d;
            best = {
              opId: op.id,
              insertIdx: i,
              wx: pts[i].x + (pts[i + 1].x - pts[i].x) * t,
              wy: pts[i].y + (pts[i + 1].y - pts[i].y) * t
            };
          }
        }
      }
      return best;
    }

    _snapPointToOpPath(op, sx, sy, pinIdx) {
      if (!op || !op.path.length) return null;
      const pts = [{ x: op.x, y: op.y }, ...op.path];
      let best = null, bestD = Infinity;
      for (let i = 0; i < pts.length - 1; i++) {
        // Skip segments directly using the pin being dragged if we have neighbors
        if (pts.length > 2 && (i === pinIdx || i + 1 === pinIdx + 1)) {
          // Allow sliding along the segment between its immediate neighbors
          const prev = pts[Math.max(0, pinIdx)];
          const next = pts[Math.min(pts.length - 1, pinIdx + 2)];
          const a = this.worldToScreen(prev.x, prev.y);
          const b = this.worldToScreen(next.x, next.y);
          const vx = b.x - a.x, vy = b.y - a.y;
          const len2 = vx * vx + vy * vy;
          const t = len2 < 1 ? 0 : clamp(((sx - a.x) * vx + (sy - a.y) * vy) / len2, 0.05, 0.95);
          return { x: prev.x + (next.x - prev.x) * t, y: prev.y + (next.y - prev.y) * t };
        }
        const a = this.worldToScreen(pts[i].x, pts[i].y);
        const b = this.worldToScreen(pts[i + 1].x, pts[i + 1].y);
        const vx = b.x - a.x, vy = b.y - a.y;
        const len2 = vx * vx + vy * vy;
        const t = len2 < 1 ? 0 : clamp(((sx - a.x) * vx + (sy - a.y) * vy) / len2, 0, 1);
        const d = dist(sx, sy, a.x + vx * t, a.y + vy * t);
        if (d < bestD) {
          bestD = d;
          best = { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t };
        }
      }
      return best;
    }

    _updateToolButtons() {
      const hints = {
        flash: "Tap where to throw",
        smoke: "Tap where to throw",
        frag: "Tap where to throw",
        c4: "Tap a closed door for C4"
      };
      const hint = document.getElementById("arm-hint");
      if (this.activeTool && hints[this.activeTool]) {
        document.getElementById("arm-hint-text").textContent = hints[this.activeTool];
        hint.classList.remove("hidden");
      } else {
        hint.classList.add("hidden");
      }
      this._renderTray();
    }

    _updateGoCodeButtons() {
      for (const code of [1, 2]) {
        const waiting = this.operators.filter((o) => o.alive && o.holdingSync === code);
        const wrap = document.getElementById("signal-wrap-" + code);
        const show = waiting.length > 0 && !this.paused;
        wrap.classList.toggle("hidden", !show);
        if (show) {
          const names = waiting.map((o) => o.callsign.charAt(0) + o.callsign.slice(1).toLowerCase());
          const label = (names.length > 1 ? names.slice(0, -1).join(", ") + " & " + names[names.length - 1] : names[0]) + " ready";
          const el = document.getElementById("signal-ready-" + code);
          if (el.textContent !== label) el.textContent = label;
        }
      }
    }

    _updateHud() {
      const btnPlay = document.getElementById("btn-play");
      document.getElementById("btn-play-icon").textContent = this.paused ? "▶" : "⏸";
      document.getElementById("btn-play-label").textContent = this.paused ? (this.missionState === "planning" ? "START RAID" : "RESUME") : "PAUSE";
      document.getElementById("btn-play").classList.toggle("planning", this.paused);
      const planActions = document.getElementById("plan-actions");
      planActions.classList.toggle("hidden", !this.paused || this.missionState === "victory" || this.missionState === "defeat");
      btnPlay.classList.toggle("running", !this.paused);

      this._updateToolButtons();
      this._updateGoCodeButtons();

      const mins = Math.floor(this.elapsed / 60);
      const secs = Math.floor(this.elapsed % 60);
      document.getElementById("hud-timer").textContent =
        String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

      const activeBomb = this.mission.bombs.find((b) => !b.defused);
      const bombPill = document.getElementById("hud-bomb");
      if (activeBomb) {
        bombPill.classList.remove("hidden");
        document.getElementById("hud-bomb-time").textContent = Math.ceil(activeBomb.timer) + "s";
      } else {
        bombPill.classList.add("hidden");
      }

      // Objective progress pill
      const aliveEn = this.enemies.filter((e) => e.alive).length;
      const totalEn = this.enemies.length;
      const killed = totalEn - aliveEn;
      const parts = [];
      if (this.mission.bombs.length && !activeBomb) {
        const def = this.mission.bombs.filter((b) => b.defused).length;
        parts.push(`BOMB ${def}/${this.mission.bombs.length}`);
      }
      if (this.mission.hostages.length) {
        const sec = this.mission.hostages.filter((h) => h.secured).length;
        parts.push(`VIP ${sec}/${this.mission.hostages.length}`);
      }
      if (this.mission.intel.length) {
        const sec = this.mission.intel.filter((i) => i.secured).length;
        parts.push(`INTEL ${sec}/${this.mission.intel.length}`);
      }
      parts.push(`HOSTILES ${killed}/${totalEn}`);
      const pill = document.getElementById("hud-objective");
      const txt = parts.join(" · ");
      if (pill.textContent !== txt) pill.textContent = txt;
      pill.title = this.mission.objectivePrimary;

      const fogSw = document.getElementById("sw-fog");
      if (fogSw) fogSw.classList.toggle("on", this.fogEnabled);
      if (this.syncPop && !this.paused) this.closeSyncPop();
      else if (this.syncPop) this._positionSyncPop();
    }

    // --- v5 UI helpers: menu, tips, fullscreen, orientation ---
    toggleMenu(force) {
      const sheet = document.getElementById("menu-sheet");
      const open = force != null ? force : sheet.classList.contains("hidden");
      if (open === !sheet.classList.contains("hidden")) return;
      sheet.classList.toggle("hidden", !open);
      document.body.classList.toggle("menu-open", open);
      document.getElementById("menu-backdrop").classList.toggle("hidden", !open);
      document.getElementById("btn-menu").setAttribute("aria-expanded", open ? "true" : "false");
      document.getElementById("btn-menu").classList.toggle("active", open);
      document.getElementById("menu-howto").classList.add("hidden");
      document.getElementById("menu-main").classList.remove("hidden");
      if (open) {
        // Opening the menu pauses the raid; Resume restores it
        this._menuWasRunning = !this.paused && this.missionState === "running";
        if (this._menuWasRunning) this.paused = true;
        this.closeSyncPop();
        this.trayOpen = false;
        this.activeTool = null;
      } else {
        if (this._menuWasRunning && this.missionState === "running" && !this.portraitBlocked) this.paused = false;
        this._menuWasRunning = false;
      }
      this._updateHud();
    }

    closeMenu() { this.toggleMenu(false); }

    // --- Sync popover ---
    _pathEndsAtDoor(op) {
      if (!op || !op.path.length) return false;
      const end = op.path[op.path.length - 1];
      for (const d of this.mission.doors) {
        const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
        if (dist(end.x, end.y, cx, cy) < 70) return true;
      }
      return false;
    }

    closeSyncPop() { this.editingPin = null; }
    _positionSyncPop() {}

    // --- First-run coach marks ---
    _maybeStartCoach() {
      let seen = false;
      try { seen = localStorage.getItem("bm_coach_v6") === "1"; } catch {}
      if (seen) return;
      this._startCoach();
    }

    _startCoach() {
      this.coachStep = 0;
      document.getElementById("coach").classList.remove("hidden");
      this._renderCoach();
    }

    _renderCoach() {
      const steps = [
        "Drag from a soldier to draw his path",
        "Tap a path to drop action pins & pick gear",
        "Hit START RAID"
      ];
      const i = this.coachStep || 0;
      document.getElementById("coach-step").textContent = (i + 1) + " / 3";
      document.getElementById("coach-text").textContent = steps[i];
      document.getElementById("coach-next").textContent = i === 2 ? "Got it" : "Next";
      document.querySelectorAll("#coach-dots i").forEach((d, k) => d.classList.toggle("on", k === i));
      const card = document.getElementById("coach-card");
      card.classList.remove("anchor-map", "anchor-chips", "anchor-go");
      card.style.left = ""; card.style.top = ""; card.style.right = ""; card.style.bottom = "";
      const stage = document.getElementById("stage").getBoundingClientRect();
      if (i === 0) {
        card.classList.add("anchor-map");
      } else if (i === 1) {
        card.classList.add("anchor-chips");
        const chips = document.getElementById("operator-cards").getBoundingClientRect();
        card.style.left = Math.max(8, chips.left - stage.left) + "px";
        card.style.bottom = (stage.bottom - chips.top + 14) + "px";
      } else {
        card.classList.add("anchor-go");
        const go = document.getElementById("btn-play").getBoundingClientRect();
        card.style.right = Math.max(8, stage.right - go.right) + "px";
        card.style.top = (go.bottom - stage.top + 12) + "px";
      }
    }

    _coachNext() {
      if ((this.coachStep || 0) >= 2) { this._endCoach(); return; }
      this.coachStep = (this.coachStep || 0) + 1;
      this._renderCoach();
    }

    _endCoach() {
      document.getElementById("coach").classList.add("hidden");
      try { localStorage.setItem("bm_coach_v6", "1"); } catch {}
    }

    _showTip() {}
    _hideTip() {}

    _lockLandscape() {
      try {
        const o = screen.orientation;
        if (o && o.lock) {
          const p = o.lock("landscape");
          if (p && p.catch) p.catch(() => {});
        }
      } catch {}
    }

    _enterImmersive() {
      try {
        const el = document.documentElement;
        if (!document.fullscreenElement && el.requestFullscreen) {
          const p = el.requestFullscreen({ navigationUI: "hide" });
          if (p && p.then) p.then(() => this._lockLandscape()).catch(() => {});
          else this._lockLandscape();
        } else {
          this._lockLandscape();
        }
      } catch {}
    }

    _toggleFullscreen() {
      try {
        if (document.fullscreenElement) {
          const p = document.exitFullscreen();
          if (p && p.catch) p.catch(() => {});
        } else {
          this._enterImmersive();
        }
      } catch {}
    }

    _checkOrientation() {
      const portrait = window.innerHeight > window.innerWidth;
      const phoneSized = Math.min(window.innerWidth, window.innerHeight) <= 600;
      const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      const block = portrait && (phoneSized || coarse);
      const ov = document.getElementById("rotate-overlay");
      if (block === !!this.portraitBlocked) { if (ov) ov.classList.toggle("hidden", !block); return; }
      this.portraitBlocked = block;
      if (ov) ov.classList.toggle("hidden", !block);
      if (block) {
        this._portraitWasRunning = !this.paused && this.missionState === "running";
        if (this._portraitWasRunning) this.paused = true;
        this.closeMenu();
        this._clearLongPress && this._clearLongPress();
        if (this.operators) this._updateHud();
      } else {
        if (this._portraitWasRunning && this.missionState === "running") this.paused = false;
        this._portraitWasRunning = false;
        if (this.operators) this._updateHud();
      }
      setTimeout(() => this._resizeCanvas(), 60);
    }

    _wakeCamCluster() {
      const cc = document.getElementById("cam-controls");
      if (!cc) return;
      cc.classList.remove("idle");
      clearTimeout(this._camIdleTimer);
      this._camIdleTimer = setTimeout(() => cc.classList.add("idle"), 2200);
    }

    // --- Line of Sight & Raycasting ---
    hasLineOfSight(x1, y1, x2, y2, blockedBySmoke = true) {
      const dx = x2 - x1, dy = y2 - y1;
      const maxT = Math.hypot(dx, dy);
      if (maxT < 1) return true;
      const ux = dx / maxT, uy = dy / maxT;

      for (const w of this.mission.walls) {
        if (rayRectIntersect(x1, y1, ux, uy, maxT, w.x, w.y, w.w, w.h) !== null) return false;
      }
      for (const d of this.mission.doors) {
        if (!d.open && !d.blown) {
          if (rayRectIntersect(x1, y1, ux, uy, maxT, d.x, d.y, d.w, d.h) !== null) return false;
        }
      }
      if (blockedBySmoke) {
        for (const s of this.smokeClouds) {
          if (rayCircleIntersect(x1, y1, ux, uy, maxT, s.x, s.y, s.r * 0.88) !== null) return false;
        }
      }
      return true;
    }

    castVisionRay(ox, oy, angle, maxDist) {
      const ux = Math.cos(angle), uy = Math.sin(angle);
      let bestT = maxDist;
      for (const w of this.mission.walls) {
        const t = rayRectIntersect(ox, oy, ux, uy, bestT, w.x, w.y, w.w, w.h);
        if (t !== null && t < bestT) bestT = t;
      }
      for (const d of this.mission.doors) {
        if (!d.open && !d.blown) {
          const t = rayRectIntersect(ox, oy, ux, uy, bestT, d.x, d.y, d.w, d.h);
          if (t !== null && t < bestT) bestT = t;
        }
      }
      for (const s of this.smokeClouds) {
        const t = rayCircleIntersect(ox, oy, ux, uy, bestT, s.x, s.y, s.r * 0.88);
        if (t !== null && t < bestT) bestT = t;
      }
      return { x: ox + ux * bestT, y: oy + uy * bestT, dist: bestT };
    }

    // --- Main Loop ---
    getPerfStats() {
      if (!this.frameTimes.length) return { avgMs: 16.6, fps: 60, maxMs: 16.6 };
      const sum = this.frameTimes.reduce((a, b) => a + b, 0);
      const avgMs = sum / this.frameTimes.length;
      const maxMs = Math.max(...this.frameTimes);
      return { avgMs: Number(avgMs.toFixed(2)), fps: Math.round(1000 / Math.max(1, avgMs)), maxMs: Number(maxMs.toFixed(2)) };
    }

    _loop(now) {
      if (this.tutorial && this.tutorial.active) this._tickTutorial();
      const frameMs = now - this._lastTime;
      if (frameMs > 0 && frameMs < 200) {
        this.frameTimes.push(frameMs);
        if (this.frameTimes.length > 90) this.frameTimes.shift();
      }
      const rawDt = Math.min(frameMs / 1000, 0.05);
      this._lastTime = now;

      if (this.portraitBlocked) {
        if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - rawDt);
      } else if (!this.paused && this.missionState === "running") {
        if (this.hitstopTimer > 0) {
          this.hitstopTimer = Math.max(0, this.hitstopTimer - rawDt);
        } else {
          this._update(rawDt * this.speed);
        }
      } else {
        if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - rawDt);
        for (let i = this.callouts.length - 1; i >= 0; i--) {
          this.callouts[i].age += rawDt;
          if (this.callouts[i].age >= this.callouts[i].life) this.callouts.splice(i, 1);
        }
      }

      this._updateCamera(rawDt);
      this._renderMain();
      requestAnimationFrame(this._loop);
    }

    _updateCamera(dt) {
      // Keyboard pan (WASD / Arrows) & rotate (Q / E)
      const panSpd = (360 / Math.max(0.6, this.cam.zoom)) * dt;
      let kx = 0, ky = 0;
      if (this.keysHeld.has("w") || this.keysHeld.has("arrowup")) ky -= 1;
      if (this.keysHeld.has("s") || this.keysHeld.has("arrowdown")) ky += 1;
      if (this.keysHeld.has("a") || this.keysHeld.has("arrowleft")) kx -= 1;
      if (this.keysHeld.has("d") || this.keysHeld.has("arrowright")) kx += 1;
      if (kx !== 0 || ky !== 0) {
        const c = Math.cos(-this.cam.angle), s = Math.sin(-this.cam.angle);
        this.camTarget.x = clamp(this.camTarget.x + (kx * c - ky * s) * panSpd, 80, WORLD_W - 80);
        this.camTarget.y = clamp(this.camTarget.y + (kx * s + ky * c) * panSpd, 60, WORLD_H - 60);
        this.followSelected = false;
        const fb = document.getElementById("cam-follow");
        if (fb) fb.classList.remove("active");
      }
      if (this.keysHeld.has("q")) this.camTarget.angle -= 1.6 * dt;
      if (this.keysHeld.has("e")) this.camTarget.angle += 1.6 * dt;

      // Gamepad API (Right stick pan, Triggers zoom, Bumpers rotate)
      if (navigator.getGamepads) {
        const pads = navigator.getGamepads();
        const pad = pads && pads[0];
        if (pad) {
          const rx = Math.abs(pad.axes[2] || 0) > 0.16 ? pad.axes[2] : 0;
          const ry = Math.abs(pad.axes[3] || 0) > 0.16 ? pad.axes[3] : 0;
          if (rx !== 0 || ry !== 0) {
            const c = Math.cos(-this.cam.angle), s = Math.sin(-this.cam.angle);
            this.camTarget.x = clamp(this.camTarget.x + (rx * c - ry * s) * panSpd * 1.15, 80, WORLD_W - 80);
            this.camTarget.y = clamp(this.camTarget.y + (rx * s + ry * c) * panSpd * 1.15, 60, WORLD_H - 60);
          }
          const lt = pad.buttons[6] ? pad.buttons[6].value : 0;
          const rt = pad.buttons[7] ? pad.buttons[7].value : 0;
          if (rt > 0.1) this.camTarget.zoom = clamp(this.camTarget.zoom * (1 + rt * 1.4 * dt), MIN_ZOOM, MAX_ZOOM);
          if (lt > 0.1) this.camTarget.zoom = clamp(this.camTarget.zoom / (1 + lt * 1.4 * dt), MIN_ZOOM, MAX_ZOOM);
          if (pad.buttons[4] && pad.buttons[4].pressed) this.camTarget.angle -= 1.6 * dt;
          if (pad.buttons[5] && pad.buttons[5].pressed) this.camTarget.angle += 1.6 * dt;
        }
      }

      // Optional Follow Selected Operator
      if (this.followSelected && this.selectedOpId) {
        const op = this.getOp(this.selectedOpId);
        if (op && op.alive) {
          this.camTarget.x = clamp(op.x, 80, WORLD_W - 80);
          this.camTarget.y = clamp(op.y, 60, WORLD_H - 60);
        }
      }

      // Smooth inertia easing
      const ease = 1 - Math.exp(-14 * Math.min(dt, 0.05));
      this.cam.x += (this.camTarget.x - this.cam.x) * ease;
      this.cam.y += (this.camTarget.y - this.cam.y) * ease;
      this.cam.zoom += (this.camTarget.zoom - this.cam.zoom) * ease;
      this.cam.angle += (this.camTarget.angle - this.cam.angle) * ease;
      this.view.scale = this.view.fitScale * this.cam.zoom;

      // Rotate screen-space Compass needle so red North pointer always points map-North
      const needle = document.getElementById("compass-needle");
      if (needle) needle.style.transform = `rotate(${this.cam.angle.toFixed(4)}rad)`;
    }

    _update(dt) {
      this.elapsed += dt;
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);

      // Periodic Fog of War refresh (10 Hz for silky 60 FPS on phones)
      this.fogAccum += dt;
      if (this.fogAccum >= 0.1) {
        this.fogAccum = 0;
        this._updateFogOfWar();
      }

      // 1. Update Timed Bombs
      for (const b of this.mission.bombs) {
        if (b.defused) continue;
        b.timer -= dt;
        this.bombBeepAccum += dt;
        if (this.bombBeepAccum >= (b.timer < 15 ? 0.5 : 1.5)) {
          this.bombBeepAccum = 0;
          window.SoundFX.bombBeep();
        }
        if (b.timer <= 0) {
          b.timer = 0;
          this._detonateExplosion(b.x, b.y, 260, 200, "BOMB DETONATED!");
          this._finishMission(false, "BOMB DETONATED");
          return;
        }
      }

      // 2. Update Operators
      for (const op of this.operators) {
        if (!op.alive) continue;
        if (op.fireCooldown > 0) op.fireCooldown -= dt;
        if (op.muzzleTimer > 0) op.muzzleTimer -= dt;

        // Queued throws
        for (const qt of this.queuedThrows) {
          if (qt.thrown || qt.opId !== op.id) continue;
          if (dist(op.x, op.y, qt.fromX, qt.fromY) <= (qt.triggerDist || 78)) {
            qt.thrown = true;
            this._launchProjectile(op, qt.type, op.x, op.y, qt.toX, qt.toY);
          }
        }

        // Hostage rescue
        for (const h of this.mission.hostages) {
          if (h.alive && !h.secured && dist(op.x, op.y, h.x, h.y) < 48) {
            h.secured = true;
            window.SoundFX.hostageSecured();
            this._spawnRing(h.x, h.y, "#38c96b", 46);
            this.spawnCallout(h.x, h.y - 26, "VIP SECURE!", "#38c96b");
          }
        }

        // Intel Laptop secure
        for (const it of this.mission.intel) {
          if (!it.secured && dist(op.x, op.y, it.x, it.y) < 50) {
            it.progress = Math.min(1, it.progress + dt / 1.1);
            if (it.progress >= 1) {
              it.secured = true;
              window.SoundFX.intelSecured();
              this._spawnRing(it.x, it.y, "#38d9f5", 48);
              this.spawnCallout(it.x, it.y - 26, "INTEL SECURED!", "#38d9f5");
            }
          }
        }

        // Bomb defuse
        for (const b of this.mission.bombs) {
          if (!b.defused && dist(op.x, op.y, b.x, b.y) < 52) {
            b.progress = Math.min(1, b.progress + dt / 2.0);
            if (b.progress >= 1) {
              b.defused = true;
              window.SoundFX.bombDefused();
              this._spawnRing(b.x, b.y, "#38c96b", 58);
              this.spawnCallout(b.x, b.y - 28, "BOMB DEFUSED!", "#38c96b");
            }
          }
        }

        // Sequential Action Pins + Wall-Sliding + Stuck-Operator Timeout Fix
        if (op.actionPause > 0) {
          op.actionPause = Math.max(0, op.actionPause - dt);
        } else if (op.holdTimer > 0) {
          op.holdTimer = Math.max(0, op.holdTimer - dt);
        } else if (op.holdingSync === null && op.path.length > 0) {
          const wp = op.path[0];
          const d = dist(op.x, op.y, wp.x, wp.y);
          if (d < 12) {
            op.stuckTimer = 0;
            if (wp.sync) {
              op.holdingSync = wp.sync;
              delete wp.sync;
              this.actionLog.push({ time: +this.elapsed.toFixed(2), opId: op.id, type: "wait_signal" + op.holdingSync });
            } else if (wp.action) {
              this._executePinAction(op, wp.action);
            }
            op.path.shift();
          } else {
            const ang = Math.atan2(wp.y - op.y, wp.x - op.x);
            const step = Math.min(OP_SPEED * dt, d);
            const nx = op.x + Math.cos(ang) * step;
            const ny = op.y + Math.sin(ang) * step;
            const hitDoor = this._findBlockingDoor(nx, ny, OP_RADIUS + 4);
            if (hitDoor) {
              op.stuckTimer = 0;
              this._interactDoor(op, hitDoor, dt);
            } else {
              const prevX = op.x, prevY = op.y;
              op.x = nx; op.y = ny;
              this._resolveEntityCollisions(op, OP_RADIUS);
              let moved = dist(op.x, op.y, prevX, prevY);
              // Wall-sliding around corners if blocked straight ahead
              if (moved < step * 0.25) {
                for (const off of [0.7, -0.7, 1.3, -1.3]) {
                  op.x = prevX + Math.cos(ang + off) * step;
                  op.y = prevY + Math.sin(ang + off) * step;
                  this._resolveEntityCollisions(op, OP_RADIUS);
                  const m2 = dist(op.x, op.y, prevX, prevY);
                  if (m2 > moved + 0.15) { moved = m2; break; }
                }
              }
              if (moved < step * 0.18) {
                op.stuckTimer = (op.stuckTimer || 0) + dt;
                if (op.stuckTimer >= 1.5) {
                  op.stuckTimer = 0;
                  this.spawnCallout(op.x, op.y - 24, "BLOCKED", "#ff9844");
                  op.path.shift();
                }
              } else {
                op.stuckTimer = 0;
                op.walkPhase += dt * 11;
                if (!op.targetEnemyId) op.angle = lerpAngle(op.angle, ang, dt * 12);
              }
            }
          }
        }

        // Target acquisition: check explosive red fuel barrel near enemies first, then enemies
        const wep = window.WEAPONS[op.weaponId];
        let bestBarrel = null;
        for (const fb of this.mission.props.fuelBarrels) {
          if (fb.exploded) continue;
          const d = dist(op.x, op.y, fb.x, fb.y);
          if (d > wep.range || d < 85) continue; // don't shoot point-blank!
          const enemyNear = this.enemies.some((e) => e.alive && dist(fb.x, fb.y, e.x, e.y) < 135);
          if (enemyNear && this.hasLineOfSight(op.x, op.y, fb.x, fb.y, true)) {
            bestBarrel = fb;
            break;
          }
        }

        let bestTarget = null, bestDist = wep.range;
        if (!bestBarrel) {
          for (const en of this.enemies) {
            if (!en.alive) continue;
            const d = dist(op.x, op.y, en.x, en.y);
            if (d > bestDist) continue;
            if (!this.hasLineOfSight(op.x, op.y, en.x, en.y, true)) continue;
            bestDist = d;
            bestTarget = en;
          }
        }

        const targetObj = bestBarrel || bestTarget;
        if (targetObj) {
          op.targetEnemyId = targetObj.id;
          const aim = Math.atan2(targetObj.y - op.y, targetObj.x - op.x);
          op.angle = lerpAngle(op.angle, aim, dt * 18);
          if (Math.abs(normAngle(aim - op.angle)) < 0.35 && op.fireCooldown <= 0) {
            if (bestBarrel) this._fireAtFuelBarrel(op, bestBarrel, wep);
            else this._fireOperatorWeapon(op, bestTarget, wep);
          }
        } else {
          op.targetEnemyId = null;
        }
      }

      // 3. Update Enemies (including Patrol Guards, Shotgunners, Heavy Gunners)
      for (const en of this.enemies) {
        if (!en.alive) continue;
        if (en.dummy) continue;
        if (en.fireCooldown > 0) en.fireCooldown -= dt;
        if (en.muzzleTimer > 0) en.muzzleTimer -= dt;
        if (en.stunTimer > 0) { en.stunTimer -= dt; continue; }

        let spotted = null, bestD = en.archetype === "shotgunner" ? 245 : 320;
        const fovHalf = en.alert ? Math.PI * 0.85 : 0.56;
        for (const op of this.operators) {
          if (!op.alive) continue;
          const d = dist(en.x, en.y, op.x, op.y);
          if (d > bestD) continue;
          const ang = Math.atan2(op.y - en.y, op.x - en.x);
          if (Math.abs(normAngle(ang - en.angle)) > fovHalf && d > 58) continue;
          if (!this.hasLineOfSight(en.x, en.y, op.x, op.y, true)) continue;
          bestD = d; spotted = op;
        }

        if (spotted) {
          en.alert = true;
          en.alertTimer = 4.5;
          en.lastSeenPos = { x: spotted.x, y: spotted.y };
          const aim = Math.atan2(spotted.y - en.y, spotted.x - en.x);
          en.angle = lerpAngle(en.angle, aim, dt * (en.archetype === "heavy" ? 5.5 : 9));
          if (Math.abs(normAngle(aim - en.angle)) < 0.3 && en.fireCooldown <= 0) {
            this._fireEnemyWeapon(en, spotted);
          }
        } else if (en.alert) {
          en.alertTimer -= dt;
          if (en.lastSeenPos) {
            const aim = Math.atan2(en.lastSeenPos.y - en.y, en.lastSeenPos.x - en.x);
            en.angle = lerpAngle(en.angle, aim, dt * 5);
          }
          if (en.alertTimer <= 0) en.alert = false;
        } else if (en.archetype === "patrol" && en.patrol && en.patrol.length >= 2) {
          const wp = en.patrol[en.patrolIdx];
          const d = dist(en.x, en.y, wp.x, wp.y);
          if (d < 8) {
            en.patrolIdx = (en.patrolIdx + 1) % en.patrol.length;
          } else {
            const ang = Math.atan2(wp.y - en.y, wp.x - en.x);
            en.x += Math.cos(ang) * Math.min(PATROL_SPEED * dt, d);
            en.y += Math.sin(ang) * Math.min(PATROL_SPEED * dt, d);
            en.angle = lerpAngle(en.angle, ang, dt * 8);
            en.walkPhase += dt * 7;
          }
        } else {
          en.scanPhase += dt * 0.7;
          en.angle = en.baseAngle + Math.sin(en.scanPhase) * 0.28;
        }
      }

      // 4. Projectiles, Smoke, Tracers, Particles, Callouts
      for (let i = this.activeProjectiles.length - 1; i >= 0; i--) {
        const p = this.activeProjectiles[i];
        p.t += dt / p.duration;
        if (p.t >= 1) {
          this._detonateProjectile(p);
          this.activeProjectiles.splice(i, 1);
        }
      }
      for (let i = this.smokeClouds.length - 1; i >= 0; i--) {
        const s = this.smokeClouds[i];
        s.age += dt;
        s.r = Math.min(s.maxR, s.r + dt * 140);
        if (s.age >= s.life) this.smokeClouds.splice(i, 1);
      }
      for (let i = this.tracers.length - 1; i >= 0; i--) {
        this.tracers[i].life -= dt;
        if (this.tracers[i].life <= 0) this.tracers.splice(i, 1);
      }
      for (let i = this.flashEffects.length - 1; i >= 0; i--) {
        this.flashEffects[i].age += dt;
        if (this.flashEffects[i].age >= this.flashEffects[i].life) this.flashEffects.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt; pt.y += pt.vy * dt;
        pt.vx *= Math.pow(pt.drag || 0.08, dt);
        pt.vy *= Math.pow(pt.drag || 0.08, dt);
        pt.age += dt;
        if (pt.age >= pt.life) this.particles.splice(i, 1);
      }
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        this.callouts[i].age += dt;
        if (this.callouts[i].age >= this.callouts[i].life) this.callouts.splice(i, 1);
      }

      // 5. Win / Loss Check
      const aliveOps = this.operators.filter((o) => o.alive).length;
      const aliveEnemies = this.enemies.filter((e) => e.alive).length;
      const anyHostageDead = this.mission.hostages.some((h) => !h.alive);
      const allHostagesSafe = this.mission.hostages.every((h) => h.secured);
      const allIntelSafe = this.mission.intel.every((i) => i.secured);
      const allBombsSafe = this.mission.bombs.every((b) => b.defused);

      if (aliveOps === 0) {
        this._finishMission(false, "SQUAD ELIMINATED");
      } else if (anyHostageDead) {
        this._finishMission(false, "HOSTAGE CASUALTY");
      } else if (aliveEnemies === 0 && allHostagesSafe && allIntelSafe && allBombsSafe) {
        this._finishMission(true, this.mission.title + " · SECURED");
      }

      this._updateHud();
    }

    _executePinAction(op, act) {
      if (!act || !act.type) return;
      this.actionLog.push({ time: +this.elapsed.toFixed(2), opId: op.id, type: act.type, target: act.target ? { ...act.target } : null });
      if (act.type === "flash" || act.type === "smoke" || act.type === "frag") {
        if ((op[act.type] || 0) > 0 && act.target) {
          this._launchProjectile(op, act.type, op.x, op.y, act.target.x, act.target.y);
          op.actionPause = 0.25;
        }
      } else if (act.type === "c4") {
        if ((op.c4 || 0) > 0) {
          let door = act.target && act.target.doorId ? this.mission.doors.find((d) => d.id === act.target.doorId) : null;
          if (!door || door.open || door.blown) {
            let bestD = 140;
            for (const d of this.mission.doors) {
              if (d.open || d.blown) continue;
              const dd = dist(op.x, op.y, d.x + d.w / 2, d.y + d.h / 2);
              if (dd < bestD) { bestD = dd; door = d; }
            }
          }
          if (door && !door.open && !door.blown) {
            op.c4--;
            this._detonateDoorC4(door);
            this._renderOperatorCards();
            op.actionPause = 0.35;
          }
        }
      } else if (act.type === "medkit") {
        if ((op.medkit || 0) > 0) {
          op.medkit--;
          op.hp = Math.min(op.maxHp, op.hp + 45);
          window.SoundFX.medkitHeal();
          this._spawnRing(op.x, op.y, "#38c96b", 40);
          this.spawnCallout(op.x, op.y - 24, "+45 HP", "#38c96b");
          this._renderOperatorCards();
          op.actionPause = 0.25;
        }
      } else if (act.type === "wait_signal1") {
        op.holdingSync = 1;
        this.spawnCallout(op.x, op.y - 24, "HOLD SIG 1", "#54a8ff");
      } else if (act.type === "wait_signal2") {
        op.holdingSync = 2;
        this.spawnCallout(op.x, op.y - 24, "HOLD SIG 2", "#f6a24a");
      } else if (act.type === "hold") {
        op.holdTimer = act.holdSecs || 3.0;
        this.spawnCallout(op.x, op.y - 24, "HOLDING", "#cbd8e8");
      }
    }

    _findBlockingDoor(x, y, r) {
      for (const d of this.mission.doors) {
        if (!d.open && !d.blown && circleRectPush(x, y, r, d.x, d.y, d.w, d.h)) return d;
      }
      return null;
    }

    _interactDoor(op, door, dt) {
      const speedMult = this.progress.upgrades.quickBreach ? 2.0 : 1.0;
      if (door.c4Armed || (door.reinforced && op.c4 > 0)) {
        op.breachTimer += dt * speedMult;
        if (op.breachTimer >= 0.45) {
          op.breachTimer = 0;
          if (op.c4 > 0) op.c4--;
          this._detonateDoorC4(door);
          this._renderOperatorCards();
        }
        return;
      }
      const wep = window.WEAPONS[op.weaponId];
      const needed = (door.reinforced ? 1.5 : 0.25 / wep.doorBonus) / speedMult;
      op.breachTimer += dt;
      if (op.breachTimer >= needed) {
        op.breachTimer = 0;
        door.open = true;
        window.SoundFX.doorKick();
        this._updateFogOfWar();
        this._alertEnemiesBySound(door.x + door.w / 2, door.y + door.h / 2, 180);
      }
    }

    _detonateDoorC4(door) {
      door.blown = true;
      door.open = true;
      door.c4Armed = false;
      const cx = door.x + door.w / 2, cy = door.y + door.h / 2;
      window.SoundFX.c4();
      this._detonateExplosion(cx, cy, 170, 70, "BREACH!");
      this._updateFogOfWar();
    }

    _detonateFuelBarrel(fb) {
      if (fb.exploded) return;
      fb.exploded = true;
      window.SoundFX.barrelBoom();
      this._detonateExplosion(fb.x, fb.y, 175, 120, "FUEL BLAST!", true);
    }

    _detonateExplosion(cx, cy, radius, maxDmg, calloutText, withFire = false) {
      this.hitstopTimer = 0.045;
      this.shakeTime = 0.45;
      this.shakeAmp = 8.5;
      if (calloutText) this.spawnCallout(cx, cy - 28, calloutText, "#ffbe4f");

      this.flashEffects.push({ x: cx, y: cy, maxR: radius * 0.92, age: 0, life: 0.42, color: "#fff5cc", ring: true });
      this.decals.push({ type: "scorch", x: cx, y: cy, r: Math.min(58, radius * 0.34) });
      if (withFire) {
        for (let f = 0; f < 16; f++) {
          const a = Math.random() * Math.PI * 2;
          const distR = Math.random() * 28;
          this.particles.push({
            kind: "fire",
            x: cx + Math.cos(a) * distR,
            y: cy + Math.sin(a) * distR,
            vx: (Math.random() - 0.5) * 28,
            vy: -12 - Math.random() * 26,
            r: 8 + Math.random() * 14,
            color: f % 2 === 0 ? "#ff8822" : "#ffd84d",
            age: 0,
            life: 1.1 + Math.random() * 1.1,
            drag: 0.25
          });
        }
      }

      for (let i = 0; i < 26; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 155;
        this.particles.push({
          kind: "dust", x: cx + (Math.random() - 0.5) * 14, y: cy + (Math.random() - 0.5) * 14,
          vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
          r: 12 + Math.random() * 20,
          color: i % 2 === 0 ? "rgba(218, 188, 146, 0.75)" : "rgba(195, 118, 56, 0.62)",
          age: 0, life: 0.8 + Math.random() * 0.6, drag: 0.06
        });
      }
      for (let i = 0; i < 22; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 120 + Math.random() * 250;
        this.particles.push({
          kind: i < 12 ? "splinter" : "spark", x: cx, y: cy,
          vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, rot: a,
          r: 3 + Math.random() * 4,
          color: i < 12 ? "#6e4c2a" : "#ffbe44",
          age: 0, life: 0.45 + Math.random() * 0.4, drag: 0.12
        });
      }

      for (const en of this.enemies) {
        if (!en.alive) continue;
        const d = dist(cx, cy, en.x, en.y);
        if (d <= radius) {
          en.stunTimer = Math.max(en.stunTimer, 3.8);
          en.hp -= maxDmg * (1 - (d / radius) * 0.55);
          if (en.hp <= 0) this._killEnemy(en);
        }
      }
      // Chain-detonate nearby fuel barrels
      for (const fb of this.mission.props.fuelBarrels) {
        if (!fb.exploded && dist(cx, cy, fb.x, fb.y) <= radius * 0.9) {
          this._detonateFuelBarrel(fb);
        }
      }
      this._alertEnemiesBySound(cx, cy, 480);
    }

    _launchProjectile(op, type, fx, fy, tx, ty) {
      if (type === "flash") { if (op.flash <= 0) return; op.flash--; this.spawnCallout(op.x, op.y - 24, "FLASH OUT!", "#ffffff"); }
      else if (type === "smoke") { if (op.smoke <= 0) return; op.smoke--; this.spawnCallout(op.x, op.y - 24, "SMOKE OUT!", "#cbd8e8"); }
      else if (type === "frag") { if (op.frag <= 0) return; op.frag--; this.spawnCallout(op.x, op.y - 24, "FRAG OUT!", "#ff9844"); }
      this._renderOperatorCards();
      this.activeProjectiles.push({
        type, fromX: fx, fromY: fy, toX: tx, toY: ty, t: 0,
        duration: clamp(dist(fx, fy, tx, ty) / 360, 0.35, 0.85)
      });
    }

    _detonateProjectile(p) {
      if (p.type === "flash") {
        window.SoundFX.flashbang();
        this.shakeTime = 0.22; this.shakeAmp = 4;
        this.flashEffects.push({ x: p.toX, y: p.toY, maxR: 155, age: 0, life: 0.42, color: "#ffffff" });
        for (const en of this.enemies) {
          if (en.alive && dist(p.toX, p.toY, en.x, en.y) <= 165) {
            en.stunTimer = 4.6; en.alert = false;
          }
        }
      } else if (p.type === "smoke") {
        window.SoundFX.smoke();
        this.smokeClouds.push({ x: p.toX, y: p.toY, r: 22, maxR: 96, age: 0, life: 11.5 });
      } else if (p.type === "frag") {
        window.SoundFX.frag();
        this._detonateExplosion(p.toX, p.toY, 150, 145, "FRAG!");
        // Watch out for hostages!
        for (const h of this.mission.hostages) {
          if (h.alive && !h.secured && dist(p.toX, p.toY, h.x, h.y) <= 105) {
            h.alive = false;
          }
        }
      }
    }

    _playOperatorGunSfx(wep) {
      if (wep.id === "M4A1") window.SoundFX.m4a1();
      else if (wep.id === "MP5") window.SoundFX.mp5();
      else if (wep.id === "SHOTGUN") window.SoundFX.shotgun();
      else if (wep.id === "SCARH") window.SoundFX.scar();
      else if (wep.id === "SR25") window.SoundFX.dmr();
      else window.SoundFX.pistol();
    }

    _fireAtFuelBarrel(op, fb, wep) {
      op.fireCooldown = 1 / wep.fireRate;
      op.muzzleTimer = 0.065;
      this._playOperatorGunSfx(wep);
      const mx = op.x + Math.cos(op.angle) * 16, my = op.y + Math.sin(op.angle) * 16;
      this.tracers.push({ x1: mx, y1: my, x2: fb.x, y2: fb.y, color: wep.tracerColor, life: 0.085, maxLife: 0.085 });
      this._spawnSparks(fb.x, fb.y, "#ffbe44", 6);
      fb.hp -= wep.damage;
      if (fb.hp <= 0) this._detonateFuelBarrel(fb);
    }

    _fireOperatorWeapon(op, target, wep) {
      op.fireCooldown = 1 / wep.fireRate;
      op.muzzleTimer = 0.065;
      this._playOperatorGunSfx(wep);

      const baseAng = Math.atan2(target.y - op.y, target.x - op.x);
      const mx = op.x + Math.cos(op.angle) * 16, my = op.y + Math.sin(op.angle) * 16;

      for (let p = 0; p < wep.pellets; p++) {
        const ang = baseAng + (Math.random() - 0.5) * wep.spread;
        const d = dist(op.x, op.y, target.x, target.y);
        this.tracers.push({
          x1: mx, y1: my,
          x2: mx + Math.cos(ang) * (d + 10), y2: my + Math.sin(ang) * (d + 10),
          color: wep.tracerColor, life: 0.085, maxLife: 0.085
        });

        const hitChance = clamp(0.95 - (d / wep.range) * 0.2, 0.58, 0.97);
        if (Math.random() < hitChance) {
          let dmg = wep.damage;
          // Heavy Armored Gunner armor mitigation (bypassed by SCAR-H/SR-25 AP, stun, or flanking!)
          if (target.archetype === "heavy" && target.stunTimer <= 0) {
            const shotFromAngle = Math.atan2(op.y - target.y, op.x - target.x);
            const frontal = Math.abs(normAngle(shotFromAngle - target.angle)) < 1.1;
            if (frontal) dmg *= clamp(0.55 * wep.armorPierce, 0.5, 1.25);
          }
          target.hp -= dmg;
          this._spawnSparks(target.x, target.y, "#ffb649", 5);
          if (this.decals.length < 120) {
            this.decals.push({ type: "bullethole", x: target.x + (Math.random() - 0.5) * 18, y: target.y + (Math.random() - 0.5) * 18 });
          }
          if (target.hp <= 0 && target.alive) this._killEnemy(target);
        }
      }

      const ejectAng = op.angle + Math.PI / 2 + (Math.random() - 0.5) * 0.4;
      this.particles.push({
        kind: "casing", x: op.x + Math.cos(op.angle) * 5, y: op.y + Math.sin(op.angle) * 5,
        vx: Math.cos(ejectAng) * (35 + Math.random() * 25), vy: Math.sin(ejectAng) * (35 + Math.random() * 25),
        r: 2.2, color: "#e6c365", age: 0, life: 0.7, drag: 0.04
      });

      if (!wep.suppressed) this._alertEnemiesBySound(op.x, op.y, wep.soundRadius);
    }

    _fireEnemyWeapon(en, target) {
      const isSg = en.archetype === "shotgunner";
      const isHeavy = en.archetype === "heavy";
      en.fireCooldown = isSg ? 0.95 : isHeavy ? 0.24 : en.isHvt ? 0.28 : 0.42;
      en.muzzleTimer = 0.065;
      if (isSg) window.SoundFX.shotgun();
      else window.SoundFX.enemyShot();

      const baseAng = Math.atan2(target.y - en.y, target.x - en.x);
      const pellets = isSg ? 4 : 1;
      const spread = isSg ? 0.24 : 0.14;
      const mx = en.x + Math.cos(en.angle) * 16, my = en.y + Math.sin(en.angle) * 16;
      const d = dist(en.x, en.y, target.x, target.y);

      // Check Ballistic Shield frontal deflection!
      const targetWep = window.WEAPONS[target.weaponId];
      const incomingAngle = Math.atan2(en.y - target.y, en.x - target.x);
      const shielded = targetWep.shield && Math.abs(normAngle(incomingAngle - target.angle)) < 1.08;

      for (let i = 0; i < pellets; i++) {
        const ang = baseAng + (Math.random() - 0.5) * spread;
        this.tracers.push({
          x1: mx, y1: my, x2: mx + Math.cos(ang) * d, y2: my + Math.sin(ang) * d,
          color: "#ff9b42", life: 0.085, maxLife: 0.085
        });

        if (shielded) {
          if (i === 0) {
            window.SoundFX.shieldPing();
            this._spawnSparks(target.x + Math.cos(target.angle) * 12, target.y + Math.sin(target.angle) * 12, "#7ae8ff", 5);
            if (Math.random() < 0.35) this.spawnCallout(target.x, target.y - 24, "RICOCHET!", "#7ae8ff");
          }
          continue;
        }

        if (Math.random() < (isSg ? 0.42 : 0.5)) {
          target.hp -= isSg ? 9 : isHeavy ? 14 : en.isHvt ? 15 : 11;
          window.SoundFX.hit();
          this._spawnSparks(target.x, target.y, "#ff5858", 4);
          if (target.hp <= 0) {
            target.hp = 0; target.alive = false;
            window.SoundFX.down();
            this.spawnCallout(target.x, target.y - 24, target.callsign + " DOWN!", "#ff6262");
          }
          this._renderOperatorCards();
        }
      }
    }

    _killEnemy(en) {
      en.alive = false; en.hp = 0;
      window.SoundFX.down();
      this.decals.push({ type: "down", x: en.x, y: en.y, angle: en.angle });
      if (en.isHvt) this.spawnCallout(en.x, en.y - 26, "HVT ELIMINATED!", "#ffd37a");
      else if (Math.random() < 0.45) this.spawnCallout(en.x, en.y - 24, "TANGO DOWN", "#e8eff8");
    }

    _alertEnemiesBySound(x, y, radius) {
      for (const en of this.enemies) {
        if (!en.alive || en.stunTimer > 0) continue;
        if (dist(x, y, en.x, en.y) <= radius) {
          en.alert = true; en.alertTimer = 4.5; en.lastSeenPos = { x, y };
        }
      }
    }

    _spawnSparks(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, spd = 45 + Math.random() * 90;
        this.particles.push({ kind: "spark", x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 2.5, color, age: 0, life: 0.24, drag: 0.1 });
      }
    }

    _spawnRing(x, y, color, maxR) {
      this.flashEffects.push({ x, y, maxR, age: 0, life: 0.45, color });
    }

    _resolveEntityCollisions(ent, r) {
      for (const w of this.mission.walls) {
        const push = circleRectPush(ent.x, ent.y, r, w.x, w.y, w.w, w.h);
        if (push) { ent.x = push.x; ent.y = push.y; }
      }
      for (const d of this.mission.doors) {
        if (!d.open && !d.blown) {
          const push = circleRectPush(ent.x, ent.y, r, d.x, d.y, d.w, d.h);
          if (push) { ent.x = push.x; ent.y = push.y; }
        }
      }
      ent.x = clamp(ent.x, r + 4, WORLD_W - r - 4);
      ent.y = clamp(ent.y, r + 4, WORLD_H - r - 4);
    }

    _finishMission(victory, subtitle) {
      if (this.isTutorial) { if (victory) this._finishTutorial(); else { this.startTutorial(); } return; }
      this.missionState = victory ? "victory" : "defeat";
      this.paused = true;
      this._updateHud();

      if (victory) window.SoundFX.victory();
      else window.SoundFX.defeat();

      const aliveOps = this.operators.filter((o) => o.alive).length;
      const killed = this.enemies.filter((e) => !e.alive).length;
      let stars = 0, cashEarned = 0;
      if (victory) {
        stars = 1;
        if (aliveOps === 4) stars++;
        if (this.elapsed <= 50) stars++;
        cashEarned = this.mission.reward + stars * 50;
        this.progress.cash += cashEarned;
        this.progress.stars[this.missionIdx] = Math.max(this.progress.stars[this.missionIdx] || 0, stars);
        const prevBest = this.progress.bestTime[this.missionIdx];
        if (prevBest == null || this.elapsed < prevBest) this.progress.bestTime[this.missionIdx] = this.elapsed;
        const nextIdx = this.missionIdx + 1;
        if (nextIdx < window.MISSIONS.length && !this.progress.unlockedMissions.includes(nextIdx)) {
          this.progress.unlockedMissions.push(nextIdx);
        }
        this._saveProgress();
      }

      const badge = document.getElementById("result-badge");
      badge.textContent = victory ? "MISSION ACCOMPLISHED" : "MISSION FAILED";
      badge.classList.toggle("fail", !victory);
      document.getElementById("result-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      document.getElementById("result-subtitle").textContent = subtitle || this.mission.title;
      document.getElementById("result-cash-earned").textContent = victory
        ? `+$${cashEarned} CONTRACT CASH (TOTAL: $${this.progress.cash})`
        : "TACTICAL REGROUP REQUIRED";

      const mins = Math.floor(this.elapsed / 60), secs = Math.floor(this.elapsed % 60);
      const timeStr = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

      document.getElementById("result-stats").innerHTML = `
        <div class="stat-box"><div class="stat-val">${timeStr}</div><div class="stat-lbl">ELAPSED TIME</div></div>
        <div class="stat-box"><div class="stat-val">${aliveOps}/4</div><div class="stat-lbl">OPERATORS ALIVE</div></div>
        <div class="stat-box"><div class="stat-val">${killed}/${this.enemies.length}</div><div class="stat-lbl">HOSTILES DOWN</div></div>
        <div class="stat-box"><div class="stat-val">${stars}/3</div><div class="stat-lbl">CONTRACT RATING</div></div>
      `;

      document.getElementById("btn-res-next").style.display = victory ? "inline-block" : "none";
      document.getElementById("result-modal").classList.remove("hidden");
    }

    // --- Procedural Desert / Dusk / Bunker Background Cache ---
    _buildSandBackgroundCache() {
      if (this.renderer && this.mission) {
        this.renderer.ensureMissionCache(this.mission, this.view.dpr || window.devicePixelRatio || 1);
      }
      if (this.bgCache && this.bgCacheMission === this.missionIdx) return;
      const c = document.createElement("canvas");
      c.width = WORLD_W; c.height = WORLD_H;
      const ctx = c.getContext("2d");
      const theme = this.mission.theme || "daylight";

      const g = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      if (theme === "dusk") {
        g.addColorStop(0, "#d19c68"); g.addColorStop(0.5, "#bd8452"); g.addColorStop(1, "#9c683e");
      } else if (theme === "bunker") {
        g.addColorStop(0, "#bfb096"); g.addColorStop(0.5, "#ab9c82"); g.addColorStop(1, "#96876f");
      } else {
        g.addColorStop(0, "#d7ba8e"); g.addColorStop(0.5, "#ccaa7c"); g.addColorStop(1, "#be9a6b");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      let seed = 1337 + this.missionIdx * 97;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < 4200; i++) {
        const x = rand() * WORLD_W, y = rand() * WORLD_H, sz = 1 + rand() * 2.4;
        ctx.fillStyle = rand() > 0.5 ? "rgba(255,244,220,0.14)" : "rgba(92,66,38,0.12)";
        ctx.fillRect(x, y, sz, sz);
      }

      const cb = this.mission.compoundBounds;
      ctx.fillStyle = theme === "bunker" ? "rgba(110, 112, 116, 0.42)" : "rgba(155, 126, 89, 0.34)";
      ctx.fillRect(cb.x, cb.y, cb.w, cb.h);

      ctx.strokeStyle = "rgba(80, 62, 40, 0.09)";
      ctx.lineWidth = 1;
      for (let x = cb.x; x < cb.x + cb.w; x += 36) { ctx.beginPath(); ctx.moveTo(x, cb.y); ctx.lineTo(x, cb.y + cb.h); ctx.stroke(); }
      for (let y = cb.y; y < cb.y + cb.h; y += 36) { ctx.beginPath(); ctx.moveTo(cb.x, y); ctx.lineTo(cb.x + cb.w, y); ctx.stroke(); }

      this.bgCache = c;
      this.bgCacheMission = this.missionIdx;
    }

    // --- Main Renderer ---
    _renderMain() {
      const ctx = this.ctx;
      const { scale, ox, oy, cssW, cssH } = this.view;
      const theme = this.mission.theme || "daylight";

      ctx.save();
      const bgGrad = ctx.createLinearGradient(0, 0, cssW, cssH);
      if (theme === "dusk") {
        bgGrad.addColorStop(0, "#d19c68"); bgGrad.addColorStop(0.5, "#bd8452"); bgGrad.addColorStop(1, "#9c683e");
      } else if (theme === "bunker") {
        bgGrad.addColorStop(0, "#bfb096"); bgGrad.addColorStop(0.5, "#ab9c82"); bgGrad.addColorStop(1, "#96876f");
      } else {
        bgGrad.addColorStop(0, "#d7ba8e"); bgGrad.addColorStop(0.5, "#ccaa7c"); bgGrad.addColorStop(1, "#be9a6b");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      let sx = 0, sy = 0;
      if (this.shakeTime > 0) {
        sx = (Math.random() - 0.5) * this.shakeAmp * 2;
        sy = (Math.random() - 0.5) * this.shakeAmp * 2;
      }

      const S = this.view.fitScale * this.cam.zoom;
      ctx.translate(this.view.cx + sx, this.view.cy + sy);
      ctx.rotate(this.cam.angle);
      ctx.scale(S, S);
      ctx.translate(-this.cam.x, -this.cam.y);
      this._renderWorld(ctx, false);
      if (this._drawTutorialHints) this._drawTutorialHints(ctx);
      ctx.restore();

      if (this.renderer) {
        this.renderer.drawPostLighting(ctx, cssW, cssH, theme);
      }
    }

    _renderWorld(ctx, isPreview) {
      const props = this.mission.props;
      this.renderer.ensureMissionCache(this.mission, this.view.dpr || 1);

      // 1. Blit pre-rendered HiDPI static ground, floors, rugs, wall shadows, props & detailed pickup trucks!
      ctx.drawImage(this.renderer.groundCanvas, 0, 0, WORLD_W, WORLD_H);

      // 2. Dynamic persistent decals (scorch craters, bullet holes, downed bodies)
      for (const dec of this.decals) {
        if (dec.type === "scorch") {
          const rg = ctx.createRadialGradient(dec.x, dec.y, 4, dec.x, dec.y, dec.r);
          rg.addColorStop(0, "rgba(18, 14, 10, 0.78)");
          rg.addColorStop(0.55, "rgba(48, 36, 24, 0.38)");
          rg.addColorStop(1, "rgba(48, 36, 24, 0)");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.arc(dec.x, dec.y, dec.r, 0, Math.PI * 2); ctx.fill();
        } else if (dec.type === "bullethole") {
          ctx.fillStyle = "rgba(32, 24, 16, 0.55)";
          ctx.beginPath(); ctx.arc(dec.x, dec.y, 2, 0, Math.PI * 2); ctx.fill();
        } else if (dec.type === "down") {
          this.renderer.drawDownedBody(ctx, dec);
        }
      }

      // 3. Dynamic Explosive Red Fuel Barrels (still intact)
      for (const fb of props.fuelBarrels || []) {
        if (!fb.exploded) {
          ctx.fillStyle = "rgba(28, 18, 8, 0.36)";
          ctx.beginPath(); ctx.arc(fb.x + 6, fb.y + 8, fb.r, 0, Math.PI * 2); ctx.fill();
          this._drawFuelBarrel(ctx, fb);
        }
      }

      // 4. Gradient-Falloff Enemy Vision Cones (hidden if in unseen fog!)
      for (const en of this.enemies) {
        if (!en.alive || en.stunTimer > 0) continue;
        if (!isPreview && !this.isPointVisible(en.x, en.y)) continue;
        this._drawVisionCone(ctx, en);
      }

      // 5. Blit pre-rendered HiDPI textured adobe/concrete walls & draw detailed dynamic doors
      ctx.drawImage(this.renderer.wallCanvas, 0, 0, WORLD_W, WORLD_H);
      for (const d of this.mission.doors) this.renderer.drawDetailedDoor(ctx, d);

      // Dynamic Fog of War Overlay (Blueprint twilight for unseen interior cells)
      if (!isPreview && this.fogEnabled) {
        for (let r = 0; r < FOG_ROWS; r++) {
          for (let c = 0; c < FOG_COLS; c++) {
            const state = this.fogGrid[r * FOG_COLS + c];
            if (state === 2) continue;
            ctx.fillStyle = state === 0 ? "rgba(8, 15, 26, 0.50)" : "rgba(8, 15, 26, 0.24)";
            ctx.fillRect(c * FOG_CELL, r * FOG_CELL, FOG_CELL + 0.5, FOG_CELL + 0.5);
          }
        }
      }

      for (const p of props.palms || []) this._drawPalm(ctx, p);
      this._drawTacticalOverlays(ctx, isPreview);

      // Interactive Objectives (Hostages, Intel Laptops, Timed Bombs)
      for (const h of this.mission.hostages) if (h.alive) this._drawHostage(ctx, h);
      for (const it of this.mission.intel) this._drawIntel(ctx, it);
      for (const b of this.mission.bombs) this._drawBomb(ctx, b);

      // Enemies (hidden in unseen fog!) & Operators
      for (const en of this.enemies) {
        if (!en.alive) continue;
        if (!isPreview && !this.isPointVisible(en.x, en.y)) continue;
        this._drawSoldier(ctx, en, false);
      }
      for (const op of this.operators) {
        if (op.alive) this._drawSoldier(ctx, op, true);
      }

      // Volumetric Layered Smoke Clouds
      for (const s of this.smokeClouds) {
        this.renderer.drawVolumetricSmoke(ctx, s);
      }

      for (const p of this.activeProjectiles) {
        const x = p.fromX + (p.toX - p.fromX) * p.t;
        const y = p.fromY + (p.toY - p.fromY) * p.t - Math.sin(p.t * Math.PI) * 58;
        ctx.fillStyle = p.type === "frag" ? "#779955" : "#ffffff";
        ctx.strokeStyle = "#0a111a"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      for (const tr of this.tracers) {
        ctx.globalAlpha = tr.life / tr.maxLife;
        ctx.strokeStyle = tr.color; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(tr.x1, tr.y1); ctx.lineTo(tr.x2, tr.y2); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.1; ctx.stroke();
        ctx.globalAlpha = 1;
      }

      for (const pt of this.particles) {
        ctx.globalAlpha = clamp(1 - pt.age / pt.life, 0, 1);
        if (pt.kind === "dust") {
          ctx.fillStyle = pt.color;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * (0.7 + (pt.age / pt.life) * 0.7), 0, Math.PI * 2); ctx.fill();
        } else if (pt.kind === "fire") {
          const flick = 0.8 + Math.sin(pt.age * 28 + pt.x) * 0.25;
          const fr = pt.r * flick * (1 - (pt.age / pt.life) * 0.4);
          const fg = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, Math.max(2, fr));
          fg.addColorStop(0, "#fff6c2");
          fg.addColorStop(0.45, pt.color);
          fg.addColorStop(1, "rgba(220, 50, 10, 0)");
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, Math.max(2, fr), 0, Math.PI * 2); ctx.fill();
        } else if (pt.kind === "splinter") {
          ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot + pt.age * 8);
          ctx.fillStyle = pt.color; ctx.fillRect(-pt.r * 1.4, -1.6, pt.r * 2.8, 3.2); ctx.restore();
        } else {
          ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      for (const fl of this.flashEffects) {
        const p = fl.age / fl.life, r = fl.maxR * (0.28 + p * 0.72);
        const fg = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, r);
        fg.addColorStop(0, "#ffffff"); fg.addColorStop(0.42, fl.color); fg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = (1 - p) * 0.92;
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fl.x, fl.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = fl.color;
        ctx.lineWidth = 3 * (1 - p);
        ctx.beginPath(); ctx.arc(fl.x, fl.y, r * 0.95, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Tactical Pins (anchored in world space, counter-rotated so upright & readable!)
      if (!isPreview) {
        this._drawTacticalPins(ctx);
      }

      // Floating Tactical Callout Chips
      if (!isPreview) {
        for (const co of this.callouts) {
          const p = co.age / co.life;
          const alpha = p < 0.55 ? 1 : (1 - p) / 0.45;
          const cy = co.y - p * 16;
          ctx.save();
          ctx.globalAlpha = clamp(alpha, 0, 1);
          ctx.font = "900 9px sans-serif";
          const tw = ctx.measureText(co.text).width + 11;
          ctx.fillStyle = "rgba(10, 17, 26, 0.86)";
          ctx.strokeStyle = co.color;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(co.x - tw / 2, cy - 7.5, tw, 15, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = co.color;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(co.text, co.x, cy + 0.5);
          ctx.restore();
        }
      }
    }

    _drawAdobeWall(ctx, w) {
      const isBunker = this.mission.theme === "bunker";
      ctx.fillStyle = isBunker ? "#9fa4a8" : "#c9b18a";
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.fillStyle = isBunker ? "#6c7278" : "#967e5b";
      ctx.fillRect(w.x, w.y + w.h - 4, w.w, 4);
      ctx.fillRect(w.x + w.w - 4, w.y, 4, w.h);
      ctx.fillStyle = isBunker ? "#c6cbd0" : "#e6d5b5";
      ctx.fillRect(w.x, w.y, w.w, 2.5);
      ctx.fillRect(w.x, w.y, 2.5, w.h);
      ctx.strokeStyle = isBunker ? "#444a50" : "#6c573c";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(w.x + 0.5, w.y + 0.5, w.w - 1, w.h - 1);
    }

    _drawDoor(ctx, d) {
      if (d.blown) {
        ctx.fillStyle = "#5c3f24";
        ctx.fillRect(d.x + 4, d.y + 4, 8, 3);
        ctx.fillRect(d.x + d.w - 12, d.y + d.h - 7, 9, 3);
        return;
      }
      ctx.save();
      if (d.open) {
        ctx.fillStyle = "#7a5330"; ctx.strokeStyle = "#3a2514"; ctx.lineWidth = 1.2;
        if (d.orientation === "h") { ctx.fillRect(d.x, d.y - d.w * 0.72, 7, d.w * 0.72); ctx.strokeRect(d.x, d.y - d.w * 0.72, 7, d.w * 0.72); }
        else { ctx.fillRect(d.x + d.w, d.y, d.h * 0.72, 7); ctx.strokeRect(d.x + d.w, d.y, d.h * 0.72, 7); }
      } else {
        ctx.fillStyle = d.reinforced ? "#59636e" : "#78502e";
        ctx.fillRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);
        ctx.strokeStyle = d.reinforced ? "#242c34" : "#3b2514"; ctx.lineWidth = 1.6;
        ctx.strokeRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);
        if (d.reinforced) {
          ctx.strokeStyle = "#d99834"; ctx.lineWidth = 2;
          ctx.beginPath();
          if (d.orientation === "h") { ctx.moveTo(d.x + 4, d.y + d.h / 2); ctx.lineTo(d.x + d.w - 4, d.y + d.h / 2); }
          else { ctx.moveTo(d.x + d.w / 2, d.y + 4); ctx.lineTo(d.x + d.w / 2, d.y + d.h - 4); }
          ctx.stroke();
        }
        if (d.c4Armed) {
          const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
          ctx.fillStyle = "#0a111a"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ff5c28"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#ffd070"; ctx.font = "900 9px sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("C4", cx, cy + 0.5);
        }
      }
      ctx.restore();
    }

    _drawRug(ctx, rug) {
      ctx.save();
      ctx.fillStyle = rug.color; ctx.fillRect(rug.x, rug.y, rug.w, rug.h);
      ctx.strokeStyle = "#d9b473"; ctx.lineWidth = 3; ctx.strokeRect(rug.x + 5, rug.y + 5, rug.w - 10, rug.h - 10);
      ctx.strokeStyle = "#4d1717"; ctx.lineWidth = 1.5; ctx.strokeRect(rug.x + 11, rug.y + 11, rug.w - 22, rug.h - 22);
      const cx = rug.x + rug.w / 2, cy = rug.y + rug.h / 2;
      ctx.fillStyle = "#c89a56";
      ctx.beginPath(); ctx.moveTo(cx, cy - rug.h * 0.22); ctx.lineTo(cx + rug.w * 0.16, cy);
      ctx.lineTo(cx, cy + rug.h * 0.22); ctx.lineTo(cx - rug.w * 0.16, cy); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    _drawDesk(ctx, d) {
      ctx.fillStyle = "#7b5633"; ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeStyle = "#432c17"; ctx.lineWidth = 1.4; ctx.strokeRect(d.x, d.y, d.w, d.h);
      ctx.fillStyle = "#e6dcc8"; ctx.fillRect(d.x + 8, d.y + 7, 16, 12);
      ctx.fillStyle = "#3a4552"; ctx.fillRect(d.x + d.w - 22, d.y + 9, 14, 10);
    }

    _drawCrate(ctx, c) {
      ctx.fillStyle = "#8a6842"; ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.strokeStyle = "#4d361f"; ctx.lineWidth = 1.5; ctx.strokeRect(c.x, c.y, c.w, c.h);
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + c.w, c.y + c.h); ctx.moveTo(c.x + c.w, c.y); ctx.lineTo(c.x, c.y + c.h); ctx.stroke();
    }

    _drawBarrel(ctx, b) {
      ctx.fillStyle = "#5d4c3b"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2d241b"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#8a755d"; ctx.beginPath(); ctx.arc(b.x - 2, b.y - 2, b.r * 0.65, 0, Math.PI * 2); ctx.fill();
    }

    _drawFuelBarrel(ctx, fb) {
      ctx.save();
      ctx.fillStyle = "#c92a2a"; ctx.beginPath(); ctx.arc(fb.x, fb.y, fb.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#4a0e0e"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "#ffd43b"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(fb.x, fb.y, fb.r * 0.68, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#ffd43b";
      ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("!", fb.x, fb.y + 0.5);
      ctx.restore();
    }

    _drawPickupTruck(ctx, v) {
      ctx.save(); ctx.translate(v.x, v.y); ctx.rotate(v.angle);
      const hw = v.w / 2, hh = v.h / 2;
      ctx.fillStyle = "rgba(32, 22, 12, 0.42)";
      ctx.beginPath(); ctx.roundRect(-hw + 10, -hh + 12, v.w, v.h, 8); ctx.fill();
      ctx.fillStyle = "#1b1e22";
      ctx.fillRect(-hw - 3, -hh + 14, 6, 22); ctx.fillRect(hw - 3, -hh + 14, 6, 22);
      ctx.fillRect(-hw - 3, hh - 38, 6, 22); ctx.fillRect(hw - 3, hh - 38, 6, 22);
      ctx.fillStyle = "#c2a87e"; ctx.strokeStyle = "#5b4a33"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-hw, -hh, v.w, v.h, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2a2c2e"; ctx.fillRect(-hw + 5, -hh + 6, v.w - 10, v.h * 0.38);
      ctx.fillStyle = "#d4be96"; ctx.fillRect(-hw + 5, -hh + v.h * 0.44, v.w - 10, v.h * 0.25);
      ctx.fillStyle = "#263340";
      ctx.beginPath(); ctx.moveTo(-hw + 6, -hh + v.h * 0.69); ctx.lineTo(hw - 6, -hh + v.h * 0.69);
      ctx.lineTo(hw - 9, -hh + v.h * 0.78); ctx.lineTo(-hw + 9, -hh + v.h * 0.78); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff5cc"; ctx.fillRect(-hw + 5, hh - 5, 11, 4); ctx.fillRect(hw - 16, hh - 5, 11, 4);
      ctx.restore();
    }

    _drawPalm(ctx, p) {
      ctx.save(); ctx.translate(p.x, p.y);
      ctx.fillStyle = "rgba(35, 25, 12, 0.3)"; ctx.beginPath(); ctx.arc(7, 9, p.r * 0.78, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 9; i++) {
        ctx.save(); ctx.rotate((i / 9) * Math.PI * 2 + 0.3);
        ctx.fillStyle = i % 2 === 0 ? "#485d30" : "#5c733b";
        ctx.beginPath(); ctx.ellipse(p.r * 0.48, 0, p.r * 0.52, p.r * 0.16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#3a4b25"; ctx.beginPath(); ctx.arc(0, 0, p.r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawVisionCone(ctx, en) {
      const fov = 0.96, range = en.archetype === "shotgunner" ? 175 : 210, rays = 24;
      const startA = en.angle - fov / 2;
      const pts = [{ x: en.x, y: en.y }];
      for (let i = 0; i <= rays; i++) pts.push(this.castVisionRay(en.x, en.y, startA + (fov * i) / rays, range));
      const midR = this.castVisionRay(en.x, en.y, en.angle, 95);
      this.renderer.drawGradientVisionCone(ctx, en, pts, midR);
      return;

      ctx.save();
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fillStyle = en.alert ? "rgba(235, 42, 42, 0.42)" : "rgba(218, 42, 42, 0.32)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 76, 76, 0.68)"; ctx.lineWidth = 1.4; ctx.stroke();

      const midRay = this.castVisionRay(en.x, en.y, en.angle, 95);
      if (midRay.dist > 55) {
        const ex = en.x + Math.cos(en.angle) * (midRay.dist * 0.58);
        const ey = en.y + Math.sin(en.angle) * (midRay.dist * 0.58);
        ctx.strokeStyle = "rgba(180, 20, 20, 0.72)"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(ex - 9, ey); ctx.quadraticCurveTo(ex, ey - 7, ex + 9, ey);
        ctx.quadraticCurveTo(ex, ey + 7, ex - 9, ey); ctx.stroke();
        ctx.fillStyle = "rgba(180, 20, 20, 0.75)"; ctx.beginPath(); ctx.arc(ex, ey, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawTacticalOverlays(ctx, isPreview) {
      for (const op of this.operators) {
        if (!op.alive) continue;
        const pts = isPreview && op.path.length === 0 && this.mission.autoPlan
          ? this.mission.autoPlan.paths[op.id] || [] : op.path;
        if (pts.length === 0) continue;

        ctx.save();
        ctx.strokeStyle = op.color;
        ctx.lineWidth = op.id === this.selectedOpId ? 5 : 4;
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.setLineDash([14, 9]);
        ctx.beginPath(); ctx.moveTo(op.x, op.y);
        for (const p of pts) ctx.lineTo(p.x, p.y);
        ctx.stroke(); ctx.setLineDash([]);

        const last = pts[pts.length - 1];
        const prev = pts.length > 1 ? pts[pts.length - 2] : { x: op.x, y: op.y };
        const ang = Math.atan2(last.y - prev.y, last.x - prev.x);
        ctx.fillStyle = op.color;
        ctx.beginPath();
        ctx.moveTo(last.x + Math.cos(ang) * 8, last.y + Math.sin(ang) * 8);
        ctx.lineTo(last.x + Math.cos(ang + 2.45) * 14, last.y + Math.sin(ang + 2.45) * 14);
        ctx.lineTo(last.x + Math.cos(ang - 2.45) * 14, last.y + Math.sin(ang - 2.45) * 14);
        ctx.closePath(); ctx.fill();

        let pinNum = 0;
        for (let idx = 0; idx < op.path.length; idx++) {
          const p = op.path[idx];
          if (p.pin || p.action) {
            pinNum++;
            const isSel = this.selectedPin && this.selectedPin.opId === op.id && this.selectedPin.idx === idx;
            this._drawActionPin(ctx, op, p, pinNum, isSel);
          } else if (p.sync) {
            this._drawSyncBadge(ctx, p.x, p.y, p.sync);
          }
        }
        ctx.restore();
      }

      const throws = isPreview && this.queuedThrows.length === 0 && this.mission.autoPlan
        ? this.mission.autoPlan.throws || [] : this.queuedThrows;

      for (const qt of throws) {
        if (qt.thrown) continue;
        const mx = (qt.fromX + qt.toX) / 2, my = Math.min(qt.fromY, qt.toY) - 68;
        ctx.save();
        ctx.strokeStyle = qt.type === "frag" ? "#ff9844" : "#ffffff";
        ctx.lineWidth = 3.2; ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.moveTo(qt.fromX, qt.fromY); ctx.quadraticCurveTo(mx, my, qt.toX, qt.toY); ctx.stroke();
        ctx.setLineDash([]);

        const txt = qt.type === "flash" ? "FLASHBANG" : qt.type === "frag" ? "FRAG" : "SMOKE";
        ctx.font = "800 11px sans-serif";
        const tw = ctx.measureText(txt).width + 14;
        ctx.fillStyle = "rgba(10, 17, 26, 0.88)";
        ctx.beginPath(); ctx.roundRect(mx - tw / 2, my + 2, tw, 20, 3); ctx.fill();
        ctx.fillStyle = qt.type === "frag" ? "#ffbe4f" : "#ffffff";
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, mx, my + 12.5);

        ctx.fillStyle = qt.type === "frag" ? "#ff9844" : "#ffffff";
        ctx.strokeStyle = "#0a111a"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(qt.toX - 6, qt.toY - 8, 12, 16, 4); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    _drawTacticalPins(ctx) {
      const pins = this.getPins();
      if (!pins.length) return;
      const now = performance.now() * 0.004;
      const invScale = 1 / Math.pow(Math.max(0.6, this.cam.zoom), 0.42);
      for (const pin of pins) {
        const info = PIN_TYPES[pin.type] || PIN_TYPES.waypoint;
        const pulse = 1 + Math.sin(now + pin.num) * 0.16;
        ctx.save();
        ctx.translate(pin.x, pin.y);
        ctx.rotate(-this.cam.angle);
        ctx.scale(invScale, invScale);

        // Subtle pulse ring on ground
        ctx.strokeStyle = info.color;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 14 * pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;

        // Pin drop shadow & teardrop body
        ctx.fillStyle = "rgba(8, 12, 18, 0.45)";
        ctx.beginPath(); ctx.ellipse(2, 2, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#0a111a";
        ctx.strokeStyle = info.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-10, -16);
        ctx.arc(0, -22, 12, Math.PI * 0.82, Math.PI * 0.18, false);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Pin Icon
        ctx.fillStyle = info.color;
        ctx.font = "900 11px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(info.icon, 0, -22);

        // Numbered badge
        ctx.fillStyle = info.color;
        ctx.beginPath(); ctx.arc(10, -30, 5.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#091019";
        ctx.font = "900 7.5px sans-serif";
        ctx.fillText(String(pin.num), 10, -29.6);

        ctx.restore();
      }
    }

    _drawActionPin(ctx, op, wp, num, isSelected) {
      const act = wp.action;
      const type = act ? act.type : null;
      const color = op.color;

      if (act && act.target) {
        const tx = act.target.x, ty = act.target.y;
        const arcColor = type === "flash" ? "#ffffff" : type === "c4" ? "#ff5244" : type === "smoke" ? "#cbd8e8" : "#ff9844";
        ctx.save();
        ctx.strokeStyle = arcColor;
        ctx.lineWidth = 2.6;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(wp.x, wp.y);
        if (type === "c4") {
          ctx.lineTo(tx, ty);
        } else {
          const mx = (wp.x + tx) / 2, my = (wp.y + ty) / 2 - Math.min(44, dist(wp.x, wp.y, tx, ty) * 0.25);
          ctx.quadraticCurveTo(mx, my, tx, ty);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = arcColor;
        ctx.strokeStyle = "#10141a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tx, ty, type === "c4" ? 6.5 : 5.5, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(wp.x, wp.y);
      ctx.rotate(-this.cam.angle);
      const r = isSelected ? 15 : 13;

      if (isSelected) {
        ctx.strokeStyle = "#f2c94c";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, r + 4, 0, Math.PI * 2); ctx.stroke();
      }

      ctx.fillStyle = "#111824";
      ctx.strokeStyle = type === "wait_signal2" ? "#f28c28" : color;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (type === "flash") {
        ctx.fillStyle = "#ffe866";
        ctx.beginPath(); ctx.moveTo(1, -7); ctx.lineTo(-4, 1); ctx.lineTo(0, 1); ctx.lineTo(-1, 7); ctx.lineTo(4, -1); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill();
      } else if (type === "c4") {
        ctx.fillStyle = "#e88a3c"; ctx.fillRect(-6, -4, 12, 8);
        ctx.fillStyle = "#ff3b30"; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (type === "smoke") {
        ctx.fillStyle = "#cbd8e8";
        ctx.beginPath(); ctx.arc(-3, 1, 4, 0, Math.PI * 2); ctx.arc(3, 1, 3.5, 0, Math.PI * 2); ctx.arc(0, -2, 4, 0, Math.PI * 2); ctx.fill();
      } else if (type === "frag") {
        ctx.fillStyle = "#7a9e6a"; ctx.beginPath(); ctx.arc(0, 1, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#ffe082"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(3, -8); ctx.stroke();
      } else if (type === "medkit") {
        ctx.fillStyle = "#56e39f"; ctx.fillRect(-2, -6, 4, 12); ctx.fillRect(-6, -2, 12, 4);
      } else if (type === "wait_signal1" || type === "wait_signal2") {
        ctx.fillStyle = type === "wait_signal1" ? "#3b9eff" : "#f28c28";
        ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(type === "wait_signal1" ? "1" : "2", 0, 0.5);
      } else if (type === "hold") {
        ctx.fillStyle = "#ffffff"; ctx.fillRect(-4.5, -5, 3, 10); ctx.fillRect(1.5, -5, 3, 10);
      } else {
        ctx.fillStyle = "#f2c94c"; ctx.font = "900 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("+", 0, 0.5);
      }

      ctx.fillStyle = color;
      ctx.strokeStyle = "#0e131b";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(10, -10, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 8.5px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(num), 10, -9.5);
      ctx.restore();
    }

    _drawSyncBadge(ctx, x, y, num) {
      ctx.save();
      ctx.fillStyle = "#091019"; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = num === 1 ? "#2589ff" : "#f28c28"; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(num), x, y + 0.5);
      ctx.restore();
    }

    _drawHostage(ctx, h) {
      ctx.save(); ctx.translate(h.x, h.y);
      const col = h.secured ? "#38c96b" : "#f2c144";
      ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = h.secured ? "#2f7a4a" : "#3a5678";
      ctx.beginPath(); ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d9b08c"; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(10,17,26,0.9)"; ctx.fillRect(-20, -30, 40, 13);
      ctx.fillStyle = col; ctx.font = "900 9px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(h.secured ? "SAFE" : h.name, 0, -23.5);
      ctx.restore();
    }

    _drawIntel(ctx, it) {
      ctx.save(); ctx.translate(it.x, it.y);
      const col = it.secured ? "#38c96b" : "#38d9f5";
      ctx.fillStyle = "#1b2430"; ctx.strokeStyle = col; ctx.lineWidth = 1.8;
      ctx.fillRect(-13, -9, 26, 18); ctx.strokeRect(-13, -9, 26, 18);
      ctx.fillStyle = col; ctx.fillRect(-9, -6, 18, 8);
      if (it.progress > 0 && !it.secured) {
        ctx.strokeStyle = "#38d9f5"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(0, 0, 22, -Math.PI / 2, -Math.PI / 2 + it.progress * Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = "rgba(10,17,26,0.9)"; ctx.fillRect(-22, -28, 44, 13);
      ctx.fillStyle = col; ctx.font = "900 8.5px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(it.secured ? "EXTRACTED" : "INTEL", 0, -21.5);
      ctx.restore();
    }

    _drawBomb(ctx, b) {
      ctx.save(); ctx.translate(b.x, b.y);
      const col = b.defused ? "#38c96b" : "#ff4d4d";
      ctx.fillStyle = "#222933"; ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      ctx.fillRect(-14, -10, 28, 20); ctx.strokeRect(-14, -10, 28, 20);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
      if (b.progress > 0 && !b.defused) {
        ctx.strokeStyle = "#38c96b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, 0, 24, -Math.PI / 2, -Math.PI / 2 + b.progress * Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = "rgba(10,17,26,0.92)"; ctx.fillRect(-26, -30, 52, 14);
      ctx.fillStyle = col; ctx.font = "900 9.5px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(b.defused ? "DEFUSED" : "BOMB " + Math.ceil(b.timer) + "s", 0, -23);
      ctx.restore();
    }

    _drawSoldier(ctx, u, isOp) {
      this.renderer.drawDetailedSoldier(ctx, u, isOp, isOp && u.id === this.selectedOpId);
      return;
      ctx.save(); ctx.translate(u.x, u.y);
      const isHeavy = !isOp && u.archetype === "heavy";

      if (isOp && u.id === this.selectedOpId) {
        ctx.strokeStyle = u.color; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
      }
      if (!isOp && u.isHvt) {
        ctx.strokeStyle = "#f5bd42"; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }

      ctx.fillStyle = "rgba(25, 18, 10, 0.38)";
      ctx.beginPath(); ctx.ellipse(4, 5, isHeavy ? 15 : 12, isHeavy ? 13 : 10, 0, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(u.angle);
      const bob = Math.sin(u.walkPhase || 0) * 1.4;

      // Ballistic Shield in front of operator!
      if (isOp && window.WEAPONS[u.weaponId].shield) {
        ctx.fillStyle = "#2b3b4c"; ctx.strokeStyle = "#7ae8ff"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(10, -14, 6, 28, 3); ctx.fill(); ctx.stroke();
      }

      // Weapon barrel
      ctx.fillStyle = "#191e24"; ctx.fillRect(6, 2, isHeavy ? 19 : 16, isHeavy ? 4.8 : 3.6);
      ctx.fillStyle = "#424c58"; ctx.fillRect(4, 1.5, 9, 4.6);

      if (u.muzzleTimer > 0) {
        ctx.fillStyle = "#fff4bd";
        ctx.beginPath(); ctx.moveTo(22, 3.8); ctx.lineTo(35, -1); ctx.lineTo(29, 3.8); ctx.lineTo(35, 8.6); ctx.closePath(); ctx.fill();
      }

      // Shoulders / Vest
      ctx.fillStyle = isOp ? u.gearTone : u.isHvt ? "#6e2626" : isHeavy ? "#4a4f57" : "#3a3532";
      ctx.strokeStyle = isHeavy ? "#ffd43b" : "#14181d";
      ctx.lineWidth = isHeavy ? 1.8 : 1.4;
      ctx.beginPath(); ctx.ellipse(bob * 0.4, 0, isHeavy ? 11 : 8.5, isHeavy ? 15 : 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Helmet
      ctx.fillStyle = isOp ? (u.team === "blue" ? "#2e3f4f" : "#6b5f46") : u.isHvt ? "#8a2222" : isHeavy ? "#262b30" : "#282625";
      ctx.beginPath(); ctx.arc(1, 0, isHeavy ? 8 : 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (isOp) {
        ctx.fillStyle = u.color;
        ctx.fillRect(-3, -10, 4, 4); ctx.fillRect(-3, 6, 4, 4);
      }
      ctx.restore();

      if (isOp && u.holdingSync) this._drawSyncBadge(ctx, u.x, u.y - 24, u.holdingSync);

      if (!isOp && u.stunTimer > 0) {
        const t = performance.now() * 0.008;
        ctx.fillStyle = "#fff380";
        for (let i = 0; i < 3; i++) {
          const a = t + (i * Math.PI * 2) / 3;
          ctx.beginPath(); ctx.arc(u.x + Math.cos(a) * 11, u.y - 17 + Math.sin(a) * 4, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (!isOp && u.alert) {
        ctx.fillStyle = "#ff4444"; ctx.font = "900 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("!", u.x, u.y - 18);
      }
    }
    // ======================= v8 INTERACTIVE TUTORIAL =======================
    _tutFlag(key) { try { return localStorage.getItem(key) === "1"; } catch { return false; } }
    _tutSetFlag(key) { try { localStorage.setItem(key, "1"); } catch {} }

    _maybeShowTutorialPrompt() {
      if (this._tutFlag("bm_tutorial_prompt_v8")) return;
      this._tutSetFlag("bm_tutorial_prompt_v8");
      try { localStorage.setItem("bm_coach_v6", "1"); } catch {}
      document.getElementById("tut-prompt").classList.remove("hidden");
    }

    _hideTutorialPrompt() { document.getElementById("tut-prompt").classList.add("hidden"); }

    loadTutorial() {
      this.isTutorial = true;
      this.tutorialSelected = true;
      this.loadMission(this.missionIdx, true);
    }

    _applyTutorialSetup() {
      this.operators = this.operators.filter((o) => o.id === "alpha" || o.id === "bravo");
      for (const op of this.operators) {
        op.flash = Math.max(op.flash, 2);
        op.c4 = Math.max(op.c4, 2);
      }
      this.selectedOpId = null;
      this.trayOpen = false;
      this.editingPin = null;
      if (this._fogBeforeTutorial == null) this._fogBeforeTutorial = this.fogEnabled;
      this.fogEnabled = false;
      this._updateFogOfWar();
      document.getElementById("mission-title-hud").textContent = this.mission.title;
      this._renderOperatorCards();
      this._updateHud();
    }

    startTutorial() {
      this._hideTutorialPrompt();
      this.closeMenu();
      document.getElementById("result-modal").classList.add("hidden");
      document.getElementById("tut-complete").classList.add("hidden");
      this.loadTutorial();
      this.closeBriefing();
      this.tutorial = { active: true, step: 0, nudge: "", nudgeUntil: 0, camZoom0: this.cam.zoom, camAngle0: this.cam.angle, signalSent: false, done: false };
      document.body.classList.add("tut-active", "tut-dim");
      document.getElementById("tut-layer").classList.remove("hidden");
      this._renderTutorial();
    }

    _exitTutorial(toMissions) {
      this.tutorial = null;
      this.isTutorial = false;
      this.tutorialSelected = false;
      document.body.classList.remove("tut-active", "tut-dim");
      document.getElementById("tut-layer").classList.add("hidden");
      document.getElementById("tut-complete").classList.add("hidden");
      if (this._fogBeforeTutorial != null) { this.fogEnabled = this._fogBeforeTutorial; this._fogBeforeTutorial = null; }
      const idx = toMissions ? this.missionIdx : 0;
      this.loadMission(idx, false);
      this.openBriefing("missions");
    }

    _tutSteps() {
      return [
        { text: "Pinch to zoom, twist to spin the map.", next: true },
        { text: "Tap Alpha to select him." },
        { text: "Drag from Alpha to the front door to draw his path." },
        { text: "Tap on his path to drop a pin." },
        { text: "Pick the flashbang, then tap inside the room to throw it." },
        { text: "Now draw Bravo's path to the steel door and drop a pin there." },
        { text: "Give Bravo's pin the C4, then tap the steel door." },
        { text: "Add another pin and choose Signal 1, so he waits for your call." },
        { text: "Tap START RAID." },
        { text: "Bravo is ready. Tap Signal 1 to breach!" },
        { text: "Watch your team clear the targets." }
      ];
    }

    // Tutorial: paths that stop at a door continue inside the room so the team clears the targets.
    _tutorialExtendPaths() {
      const inside = { td1: { x: 505, y: 330 }, td2: { x: 740, y: 330 } };
      for (const op of this.operators) {
        if (!op.path.length) continue;
        const end = op.path[op.path.length - 1];
        for (const id of ["td1", "td2"]) {
          const c = this._tutDoorCenter(id);
          if (dist(end.x, end.y, c.x, c.y) < 120 && end.y > c.y - 10) {
            op.path.push({ x: c.x, y: c.y + 4 });
            op.path.push({ x: c.x, y: c.y - 40 });
            op.path.push({ ...inside[id] });
          }
        }
      }
    }

    _tutDoor(id) { return this.mission.doors.find((d) => d.id === id); }
    _tutDoorCenter(id) { const d = this._tutDoor(id); return { x: d.x + d.w / 2, y: d.y + d.h / 2 }; }
    _tutPins(op) { return op ? op.path.map((p, i) => ({ p, i })).filter((x) => x.p.pin || x.p.action) : []; }
    _tutNearDoor(op, id, r = 110) {
      if (!op || !op.path.length) return false;
      const c = this._tutDoorCenter(id);
      return op.path.some((p) => dist(p.x, p.y, c.x, c.y) < r);
    }

    _tutSatisfied(step) {
      const A = this.getOp("alpha"), B = this.getOp("bravo");
      const t = this.tutorial;
      switch (step) {
        case 0: return Math.abs(this.cam.zoom - t.camZoom0) > 0.12 || Math.abs(normAngle(this.cam.angle - t.camAngle0)) > 0.15;
        case 1: return this.selectedOpId === "alpha" || (A && A.path.length > 0);
        case 2: return !!A && A.path.length >= 2 && this._tutNearDoor(A, "td1", 130);
        case 3: return !!A && this._tutPins(A).length >= 1;
        case 4: return !!A && A.path.some((p) => p.action && p.action.type === "flash" && p.action.target);
        case 5: return !!B && B.path.length >= 2 && this._tutNearDoor(B, "td2", 130) && this._tutPins(B).length >= 1;
        case 6: return !!B && B.path.some((p) => p.action && p.action.type === "c4" && p.action.target && p.action.target.doorId === "td2");
        case 7: return !!B && B.path.some((p) => p.action && p.action.type === "wait_signal1");
        case 8: return this.missionState === "running" || !this.paused;
        case 9: return t.signalSent || (B && B.holdingSync !== 1 && this.actionLog.some((l) => l.opId === "bravo" && l.type === "wait_signal1") && this.missionState !== "planning" && t.sawWait);
        case 10: return this.enemies.length > 0 && this.enemies.every((e) => !e.alive);
      }
      return false;
    }

    _tutNudge(msg) {
      if (!this.tutorial) return;
      this.tutorial.nudge = msg;
      this.tutorial.nudgeUntil = performance.now() + 3200;
    }

    _tickTutorial() {
      const t = this.tutorial;
      if (!t || !t.active || t.done) return;
      const A = this.getOp("alpha"), B = this.getOp("bravo");
      if (B && B.holdingSync === 1) t.sawWait = true;
      // Undo / cleared paths: fall back to the step that rebuilds what is missing
      if (this.paused && t.step >= 3 && t.step <= 7) {
        let back = t.step;
        if (t.step >= 3 && !(A && A.path.length >= 2)) back = Math.min(back, 2);
        else if (t.step >= 4 && this._tutPins(A).length < 1) back = Math.min(back, 3);
        else if (t.step >= 5 && !this._tutSatisfied(4)) back = Math.min(back, 4);
        if (t.step >= 6 && !(B && B.path.length >= 2 && this._tutNearDoor(B, "td2", 130))) back = Math.min(back, 5);
        else if (t.step >= 6 && this._tutPins(B).length < 1) back = Math.min(back, 5);
        else if (t.step >= 7 && !this._tutSatisfied(6)) back = Math.min(back, 6);
        if (back < t.step) { t.step = back; this._tutNudge("No problem. Let's redo this step."); }
      }

      // Gentle nudges for off-script actions
      if (t.step >= 2 && t.step <= 4 && B && B.path.length > 0 && !(A && A.path.length)) this._tutNudge("Start with Alpha first. Tap UNDO if you need to.");
      if (t.step === 2 && A && A.path.length >= 2 && !this._tutNearDoor(A, "td1", 130) && !this.drawingOpId) this._tutNudge("End Alpha's path at the wooden front door.");
      if (t.step === 5 && B && B.path.length >= 2 && !this._tutNearDoor(B, "td2", 130) && !this.drawingOpId) this._tutNudge("End Bravo's path at the steel door on the right.");

      // Advance through satisfied steps (never past step 0 without gesture/Next)
      let guard = 0;
      while (t.step <= 10 && this._tutSatisfied(t.step) && guard++ < 12) {
        if (t.step === 9 && !t.signalSent && !(B && t.sawWait && B.holdingSync !== 1)) break;
        t.step++;
        t.nudge = "";
        window.SoundFX.uiClick();
        if (t.step === 9) {
          // If Bravo never waits (e.g. signal pin placed after C4), skip the signal step once targets fall
        }
      }
      if (t.step === 9 && B && !t.sawWait && this.enemies.every((e) => !e.alive)) t.step = 10;
      if (t.step === 10 && this._tutSatisfied(10)) { this._finishTutorial(); return; }
      if (t.step === 9 && !t.sawWait && B && !this.paused && this.enemies.every((e) => !e.alive)) { this._finishTutorial(); return; }
      this._renderTutorial();
    }

    _finishTutorial() {
      const t = this.tutorial;
      if (!t || t.done) return;
      t.done = true;
      t.active = false;
      this._tutSetFlag("bm_tutorial_done_v8");
      this.paused = true;
      document.getElementById("tut-layer").classList.add("hidden");
      document.getElementById("result-modal").classList.add("hidden");
      setTimeout(() => {
        if (this.tutorial === t) document.getElementById("tut-complete").classList.remove("hidden");
      }, 700);
    }

    _tutWorldRect(wx, wy, rWorld) {
      const p = this.worldToScreen(wx, wy);
      const S = this.view.fitScale * this.cam.zoom;
      const r = Math.max(26, rWorld * S);
      return { x: p.x - r, y: p.y - r, w: r * 2, h: r * 2 };
    }

    _tutElRect(sel, pad = 8) {
      const el = document.querySelector(sel);
      if (!el || el.classList.contains("hidden") || el.offsetParent === null) return null;
      const st = document.getElementById("stage").getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (r.width === 0) return null;
      return { x: r.left - st.left - pad, y: r.top - st.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
    }

    _tutHighlight() {
      const t = this.tutorial;
      const A = this.getOp("alpha"), B = this.getOp("bravo");
      const step = t.step;
      const pinEditFor = (op) => this.editingPin && op && this.editingPin.opId === op.id;
      if (step === 0) return this._tutWorldRect(620, 330, 70);
      if (step === 1) return this._tutElRect('.op-chip[data-op="alpha"]', 6) || (A && this._tutWorldRect(A.x, A.y, 30));
      if (step === 2) { const c = this._tutDoorCenter("td1"); return this._tutWorldRect(c.x, c.y + 26, 40); }
      if (step === 3) {
        if (A && A.path.length) { const c = this._tutDoorCenter("td1"); let best = A.path[0], bd = 1e9; for (const p of A.path) { const d = dist(p.x, p.y, c.x, c.y + 60); if (d < bd) { bd = d; best = p; } } return this._tutWorldRect(best.x, best.y, 26); }
        return null;
      }
      if (step === 4) {
        if (this.activeTool === "flash") return this._tutWorldRect(500, 300, 60);
        if (pinEditFor(A) || this.trayOpen) return this._tutElRect('.gear-sq[data-gear="flash"]', 5);
        const pins = this._tutPins(A);
        if (pins.length) return this._tutWorldRect(pins[0].p.x, pins[0].p.y, 26);
        return null;
      }
      if (step === 5) {
        if (!B || B.path.length < 2 || !this._tutNearDoor(B, "td2", 130)) { const c = this._tutDoorCenter("td2"); return this._tutWorldRect(c.x, c.y + 26, 40); }
        const c = this._tutDoorCenter("td2"); let best = B.path[0], bd = 1e9; for (const p of B.path) { const d = dist(p.x, p.y, c.x, c.y + 60); if (d < bd) { bd = d; best = p; } }
        return this._tutWorldRect(best.x, best.y, 26);
      }
      if (step === 6) {
        if (this.activeTool === "c4") { const c = this._tutDoorCenter("td2"); return this._tutWorldRect(c.x, c.y, 36); }
        if (pinEditFor(B) || (this.trayOpen && this.selectedOpId === "bravo")) return this._tutElRect('.gear-sq[data-gear="c4"]', 5);
        const pins = this._tutPins(B);
        if (pins.length) return this._tutWorldRect(pins[pins.length - 1].p.x, pins[pins.length - 1].p.y, 26);
        return null;
      }
      if (step === 7) {
        if (pinEditFor(B) && !(B.path[this.editingPin.wpIndex].action && B.path[this.editingPin.wpIndex].action.type === "c4")) return this._tutElRect('.gear-sq[data-gear="wait_signal1"]', 5);
        if (B && B.path.length) {
          // Suggest a spot on Bravo's path before the C4 pin
          const c4i = B.path.findIndex((p) => p.action && p.action.type === "c4");
          const idx = c4i > 1 ? Math.floor(c4i / 2) : Math.max(0, Math.floor(B.path.length / 2));
          const p = B.path[idx];
          return this._tutWorldRect(p.x, p.y, 26);
        }
        return null;
      }
      if (step === 8) return this._tutElRect("#btn-play", 6);
      if (step === 9) return this._tutElRect("#btn-exec-1", 8);
      return null;
    }

    _renderTutorial() {
      const t = this.tutorial;
      if (!t || !t.active) return;
      const steps = this._tutSteps();
      const i = Math.min(t.step, steps.length - 1);
      const s = steps[i];
      document.getElementById("tut-step-label").textContent = "Step " + (i + 1) + " of " + steps.length;
      let text = s.text;
      if (i === 4 && this.activeTool === "flash") text = "Now tap inside the room to throw the flashbang.";
      if (i === 6 && this.activeTool === "c4") text = "Now tap the steel door to place the C4.";
      if (i === 9 && !(this.getOp("bravo") && this.getOp("bravo").holdingSync === 1)) text = "Wait for Bravo to reach his Signal pin…";
      const txtEl = document.getElementById("tut-text");
      if (txtEl.textContent !== text) txtEl.textContent = text;
      document.getElementById("tut-next").classList.toggle("hidden", !s.next);
      const nudge = document.getElementById("tut-nudge");
      const showNudge = t.nudge && performance.now() < t.nudgeUntil;
      nudge.classList.toggle("hidden", !showNudge);
      if (showNudge && nudge.textContent !== t.nudge) nudge.textContent = t.nudge;
      const dots = document.getElementById("tut-dots");
      if (dots.childElementCount !== steps.length) dots.innerHTML = steps.map(() => "<i></i>").join("");
      [...dots.children].forEach((d, k) => { d.className = k === i ? "on" : k < i ? "done" : ""; });

      const ring = document.getElementById("tut-ring");
      const hl = this._tutHighlight();
      if (hl) {
        ring.classList.remove("hidden");
        ring.style.left = hl.x + "px"; ring.style.top = hl.y + "px";
        ring.style.width = hl.w + "px"; ring.style.height = hl.h + "px";
      } else ring.classList.add("hidden");
      this._placeTutorialCard(hl);
    }

    _placeTutorialCard(hl) {
      const card = document.getElementById("tut-card");
      const st = document.getElementById("stage").getBoundingClientRect();
      const cw = card.offsetWidth || 330, ch = card.offsetHeight || 120;
      const obstacles = [];
      if (hl) obstacles.push({ x: hl.x - 10, y: hl.y - 10, w: hl.w + 20, h: hl.h + 20 });
      if (this.paused && this.tutorial && this.tutorial.step >= 2 && this.tutorial.step <= 7) {
        for (const op of this.operators) {
          const pts = [{ x: op.x, y: op.y }, ...op.path];
          for (const q of pts) { const r = this._tutWorldRect(q.x, q.y, 22); obstacles.push({ ...r, soft: true }); }
          for (const q of op.path) if (q.action && q.action.target) obstacles.push({ ...this._tutWorldRect(q.action.target.x, q.action.target.y, 22), soft: true });
        }
        for (const id of ["td1", "td2"]) { const c = this._tutDoorCenter(id); obstacles.push({ ...this._tutWorldRect(c.x, c.y, 30), soft: true }); }
      }
      for (const sel of ["#top-bar", "#gear-bar", "#operator-cards", "#plan-actions", "#gocode-bar", "#cam-controls", "#arm-hint"]) {
        const r = this._tutElRect(sel, 4);
        if (r) obstacles.push(r);
      }
      const cands = [];
      const xs = [8, (st.width - cw) / 2, st.width - cw - 8, st.width * 0.25 - cw / 2, st.width * 0.75 - cw / 2];
      const ys = [46, st.height - ch - 8, (st.height - ch) / 2, 46 + (st.height - ch - 54) * 0.33, 46 + (st.height - ch - 54) * 0.66];
      for (const x of xs) for (const y of ys) cands.push({ x: clamp(x, 8, Math.max(8, st.width - cw - 8)), y: clamp(y, 44, Math.max(44, st.height - ch - 8)) });
      if (hl) {
        cands.push({ x: hl.x + hl.w / 2 - cw / 2, y: hl.y - ch - 16 });
        cands.push({ x: hl.x + hl.w / 2 - cw / 2, y: hl.y + hl.h + 16 });
        cands.push({ x: hl.x - cw - 16, y: hl.y + hl.h / 2 - ch / 2 });
        cands.push({ x: hl.x + hl.w + 16, y: hl.y + hl.h / 2 - ch / 2 });
      }
      let best = null, bestScore = Infinity;
      for (const c0 of cands) {
        const c = { x: clamp(c0.x, 8, Math.max(8, st.width - cw - 8)), y: clamp(c0.y, 44, Math.max(44, st.height - ch - 8)) };
        let score = 0;
        obstacles.forEach((o, k) => {
          const ox = Math.max(0, Math.min(c.x + cw, o.x + o.w) - Math.max(c.x, o.x));
          const oy = Math.max(0, Math.min(c.y + ch, o.y + o.h) - Math.max(c.y, o.y));
          score += ox * oy * (k === 0 && hl ? 6 : o.soft ? 2.5 : 1);
        });
        if (score < bestScore - 1) { bestScore = score; best = c; }
      }
      if (best) { card.style.left = Math.round(best.x) + "px"; card.style.top = Math.round(best.y) + "px"; }
    }

    _drawTutorialHints(ctx) {
      const t = this.tutorial;
      if (!t || !t.active || !this.isTutorial) return;
      const pulse = 0.55 + 0.35 * Math.sin(performance.now() * 0.005);
      const ghost = (op, tx, ty, color) => {
        if (!op) return;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(10, 17, 26, 0.9)"; ctx.lineWidth = 12; ctx.setLineDash([16, 12]);
        ctx.beginPath(); ctx.moveTo(op.x, op.y);
        ctx.quadraticCurveTo((op.x + tx) / 2, Math.max(op.y, ty) + 10, tx, ty);
        ctx.stroke();
        ctx.strokeStyle = color; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(op.x, op.y);
        ctx.quadraticCurveTo((op.x + tx) / 2, Math.max(op.y, ty) + 10, tx, ty);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(tx, ty, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      };
      if (t.step === 2) { const c = this._tutDoorCenter("td1"); ghost(this.getOp("alpha"), c.x, c.y + 34, "#ffd166"); }
      if (t.step === 5) { const B = this.getOp("bravo"); if (!B || B.path.length < 2) { const c = this._tutDoorCenter("td2"); ghost(B, c.x, c.y + 34, "#ffd9a8"); } }
      if (t.step === 4 && this.activeTool === "flash") {
        ctx.save(); ctx.globalAlpha = pulse; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.arc(500, 300, 58, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      if (t.step === 6 && this.activeTool === "c4") {
        const c = this._tutDoorCenter("td2");
        ctx.save(); ctx.globalAlpha = pulse; ctx.strokeStyle = "#ff6a5a"; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.arc(c.x, c.y, 40, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
    // ===================== END v8 INTERACTIVE TUTORIAL =====================
  }



  window.addEventListener("DOMContentLoaded", () => { new BlackwaterGame(); });
})();
