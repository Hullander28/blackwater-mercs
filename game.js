// Blackwater Mercs (Style 3A) — Top-Down Tactical Pause-and-Plan Engine
(function () {
  "use strict";

  const WORLD_W = 1200;
  const WORLD_H = 680;
  const OP_RADIUS = 13;
  const ENEMY_RADIUS = 13;
  const OP_SPEED = 112;
  const ENEMY_SPEED = 78;

  // --- SVG Artwork for Briefing Loadout Cards (Matching 3a_loadout_briefing.png) ---
  const GEAR_SVGS = {
    M4A1: `<svg class="gear-svg" viewBox="0 0 180 86">
      <defs>
        <linearGradient id="gunMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6c7b8c"/><stop offset="50%" stop-color="#333e4a"/><stop offset="100%" stop-color="#192028"/>
        </linearGradient>
      </defs>
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <path d="M10 38h20v6H10z" fill="#2b3540"/>
        <rect x="28" y="34" width="44" height="14" rx="2" fill="url(#gunMetal)"/>
        <path d="M32 36h36M32 45h36" stroke="#8aa0b8" stroke-width="0.9" opacity="0.6"/>
        <rect x="44" y="48" width="9" height="16" rx="1.5" fill="#222a33"/>
        <path d="M72 31h52v19H72z" fill="url(#gunMetal)"/>
        <path d="M76 22h28v9H76z" fill="#26303b"/>
        <circle cx="90" cy="26.5" r="3" fill="#4f6378"/>
        <path d="M88 50l6 24h11l-4-24z" fill="#2a333e"/>
        <path d="M111 50l8 18h-9l-6-18z" fill="#1e262f"/>
        <path d="M124 34h16v11h-16z" fill="#2a333e"/>
        <path d="M140 31h28v22l-6 2-12-8h-10z" fill="url(#gunMetal)"/>
        <rect x="163" y="31" width="5" height="23" rx="1" fill="#181f27"/>
      </g>
    </svg>`,
    MP5: `<svg class="gear-svg" viewBox="0 0 180 86">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="12" y="36" width="32" height="8" rx="2" fill="#2d3742"/>
        <rect x="44" y="33" width="36" height="13" rx="2" fill="#3c4957"/>
        <path d="M78 29h48v19H78z" fill="#465463"/>
        <rect x="86" y="22" width="18" height="7" rx="1.5" fill="#252e38"/>
        <path d="M88 48c-2 10-6 20-11 26h10c5-6 9-16 11-26z" fill="#26303b"/>
        <path d="M108 48l7 18h-9l-6-18z" fill="#1d252e"/>
        <path d="M126 33h36v5h-36z" fill="#323d49"/>
        <rect x="156" y="32" width="8" height="20" rx="2" fill="#222a33"/>
        <path d="M126 42h30v3h-30z" fill="#222a33"/>
      </g>
    </svg>`,
    SHOTGUN: `<svg class="gear-svg" viewBox="0 0 180 86">
      <g stroke="#0c1118" stroke-width="1.4" stroke-linejoin="round">
        <rect x="12" y="33" width="88" height="7" rx="1.5" fill="#4b5968"/>
        <rect x="28" y="40" width="66" height="6" rx="1.5" fill="#2f3944"/>
        <rect x="44" y="39" width="32" height="9" rx="2" fill="#1e262f"/>
        <path d="M98 32h34v16H98z" fill="#3c4957"/>
        <path d="M132 35l34 10-4 17-34-14z" fill="#28323d"/>
        <path d="M126 46c4 4 8 8 10 14h-9c-2-5-5-9-8-14z" fill="#1f2730"/>
      </g>
    </svg>`,
    FLASHBANG: `<svg class="gear-svg" viewBox="0 0 120 86">
      <g stroke="#0c1118" stroke-width="1.5" stroke-linejoin="round">
        <rect x="48" y="12" width="24" height="12" rx="2" fill="#63707d"/>
        <path d="M72 15h10c4 0 6 4 6 10v24l-5 2V26c0-3-1-5-4-5h-7z" fill="#475461"/>
        <circle cx="44" cy="18" r="6" fill="none" stroke="#9eb0c2" stroke-width="2"/>
        <rect x="41" y="24" width="38" height="50" rx="10" fill="#4e5842"/>
        <path d="M41 36h38M41 48h38M41 60h38M54 24v50M66 24v50" stroke="#282f22" stroke-width="1.4"/>
        <rect x="45" y="27" width="8" height="44" rx="3" fill="#778466" opacity="0.35" stroke="none"/>
      </g>
    </svg>`,
    C4: `<svg class="gear-svg" viewBox="0 0 120 86">
      <defs>
        <radialGradient id="c4Blast" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="28%" stop-color="#ffe17d"/>
          <stop offset="62%" stop-color="#f27a1a"/>
          <stop offset="100%" stop-color="#f27a1a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="43" r="38" fill="url(#c4Blast)"/>
      <g stroke="#ffd070" stroke-width="2" stroke-linecap="round">
        <path d="M60 8v18M60 60v18M24 43h18M78 43h18M34 17l13 13M73 56l13 13M86 17L73 30M47 56L34 69"/>
      </g>
      <rect x="44" y="33" width="32" height="20" rx="3" fill="#2e3844" stroke="#0c1118" stroke-width="1.5"/>
      <rect x="52" y="37" width="16" height="8" rx="1" fill="#131a22"/>
      <circle cx="60" cy="41" r="2.5" fill="#ff3b3b"/>
    </svg>`,
    SMOKE: `<svg class="gear-svg" viewBox="0 0 120 86">
      <g stroke="#0c1118" stroke-width="1.5" stroke-linejoin="round">
        <rect x="50" y="10" width="20" height="9" rx="2" fill="#778491"/>
        <rect x="45" y="19" width="30" height="6" rx="1.5" fill="#c95b35"/>
        <rect x="40" y="25" width="40" height="51" rx="5" fill="#46515c"/>
        <rect x="44" y="28" width="9" height="45" rx="2" fill="#7d8c9b" opacity="0.35" stroke="none"/>
        <path d="M60 39c-5 7-8 11-8 16a8 8 0 0 0 16 0c0-5-3-9-8-16z" fill="#e6edf5" stroke="none"/>
        <path d="M60 46c-2.5 3.5-4 5.5-4 8a4 4 0 0 0 8 0c0-2.5-1.5-4.5-4-8z" fill="#46515c" stroke="none"/>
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
    // Background gradient
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, "#1c2b3d");
    g.addColorStop(1, "#0b121c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    // Shoulders / Tactical Vest
    ctx.fillStyle = tpl.gearTone;
    ctx.beginPath();
    ctx.moveTo(6, 64);
    ctx.quadraticCurveTo(10, 44, 32, 43);
    ctx.quadraticCurveTo(54, 44, 58, 64);
    ctx.closePath();
    ctx.fill();
    // Vest straps
    ctx.fillStyle = "#1c2228";
    ctx.fillRect(19, 46, 6, 18);
    ctx.fillRect(39, 46, 6, 18);
    // Neck & Face
    ctx.fillStyle = tpl.skin;
    ctx.fillRect(26, 36, 12, 10);
    ctx.beginPath();
    ctx.arc(32, 29, 12, 0, Math.PI * 2);
    ctx.fill();
    // Eyes & beard/shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.arc(32, 33, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#11161d";
    ctx.fillRect(26, 27, 4, 2.5);
    ctx.fillRect(34, 27, 4, 2.5);
    // Tactical Helmet
    ctx.fillStyle = tpl.team === "blue" ? "#2d3b46" : "#5e5440";
    ctx.beginPath();
    ctx.arc(32, 25, 14.5, Math.PI, 0);
    ctx.lineTo(47, 27);
    ctx.quadraticCurveTo(32, 22, 17, 27);
    ctx.closePath();
    ctx.fill();
    // NVG mount & headset
    ctx.fillStyle = "#182028";
    ctx.fillRect(29, 12, 6, 7);
    ctx.fillRect(16, 25, 4, 10);
    ctx.fillRect(44, 25, 4, 10);
    // Team rim light
    ctx.strokeStyle = tpl.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 62, 62);
    return c.toDataURL();
  }

  // --- Geometry & Raycasting Helpers ---
  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function normAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function lerpAngle(a, b, t) {
    return a + normAngle(b - a) * clamp(t, 0, 1);
  }

  function rayRectIntersect(ox, oy, dx, dy, maxT, rx, ry, rw, rh) {
    let tmin = 0;
    let tmax = maxT;
    if (Math.abs(dx) < 1e-8) {
      if (ox < rx || ox > rx + rw) return null;
    } else {
      let tx1 = (rx - ox) / dx;
      let tx2 = (rx + rw - ox) / dx;
      if (tx1 > tx2) { const tmp = tx1; tx1 = tx2; tx2 = tmp; }
      tmin = Math.max(tmin, tx1);
      tmax = Math.min(tmax, tx2);
      if (tmin > tmax) return null;
    }
    if (Math.abs(dy) < 1e-8) {
      if (oy < ry || oy > ry + rh) return null;
    } else {
      let ty1 = (ry - oy) / dy;
      let ty2 = (ry + rh - oy) / dy;
      if (ty1 > ty2) { const tmp = ty1; ty1 = ty2; ty2 = tmp; }
      tmin = Math.max(tmin, ty1);
      tmax = Math.min(tmax, ty2);
      if (tmin > tmax) return null;
    }
    return tmin >= 0 && tmin <= maxT ? tmin : null;
  }

  function rayCircleIntersect(ox, oy, dx, dy, maxT, cx, cy, r) {
    const fx = ox - cx;
    const fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    let disc = b * b - 4 * c;
    if (disc < 0) return null;
    disc = Math.sqrt(disc);
    const t1 = (-b - disc) / 2;
    if (t1 >= 0 && t1 <= maxT) return t1;
    return null;
  }

  function circleRectPush(x, y, r, rx, ry, rw, rh) {
    const cx = clamp(x, rx, rx + rw);
    const cy = clamp(y, ry, ry + rh);
    const dx = x - cx;
    const dy = y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 >= r * r) return null;
    const d = Math.sqrt(d2);
    if (d < 1e-5) {
      const left = Math.abs(x - rx);
      const right = Math.abs(rx + rw - x);
      const top = Math.abs(y - ry);
      const bottom = Math.abs(ry + rh - y);
      const m = Math.min(left, right, top, bottom);
      if (m === left) return { x: rx - r, y };
      if (m === right) return { x: rx + rw + r, y };
      if (m === top) return { x, y: ry - r };
      return { x, y: ry + rh + r };
    }
    return { x: cx + (dx / d) * r, y: cy + (dy / d) * r };
  }

  // --- Main Game Controller ---
  class BlackwaterGame {
    constructor() {
      this.canvas = document.getElementById("gameCanvas");
      this.ctx = this.canvas.getContext("2d");
      this.previewCanvas = document.getElementById("previewCanvas");
      this.previewCtx = this.previewCanvas.getContext("2d");

      this.portraits = {};
      window.OPERATOR_TEMPLATES.forEach((t) => {
        this.portraits[t.id] = makePortraitDataUrl(t);
      });

      this.loadouts = {};
      window.OPERATOR_TEMPLATES.forEach((t) => {
        this.loadouts[t.id] = {
          weapon: t.defaultWeapon,
          flash: t.flash,
          c4: t.c4,
          smoke: t.smoke
        };
      });

      this.missionIdx = 0;
      this.briefingOpId = "alpha";
      this.selectedOpId = "alpha";
      this.activeTool = null; // null | 'flash' | 'c4' | 'smoke' | 'sync1' | 'sync2'

      this.paused = true;
      this.speed = 1;
      this.elapsed = 0;
      this.missionState = "planning"; // planning | running | victory | defeat
      this.shakeTime = 0;
      this.shakeAmp = 0;

      // View transform (world -> canvas CSS pixels)
      this.view = { scale: 1, ox: 0, oy: 0, cssW: 1200, cssH: 680 };

      // Pointer / Path Drawing state
      this.drawingOpId = null;
      this.pointerWorld = null;

      // Sand background cache per mission
      this.bgCache = null;
      this.bgCacheMission = -1;

      this._bindUI();
      this._bindCanvasInput();
      this._buildBriefingGearCards();
      this.loadMission(0, true);
      this.openBriefing();

      this._lastTime = performance.now();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);

      // Expose clean hook for Playwright verification
      window.__BM_GAME__ = this;
    }

    _bindUI() {
      const byId = (id) => document.getElementById(id);

      byId("btn-play").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        this.togglePlay();
      });

      byId("btn-speed").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        this.speed = this.speed === 1 ? 2 : 1;
        byId("btn-speed").textContent = this.speed + "x";
        byId("btn-speed").classList.toggle("active", this.speed === 2);
      });

      byId("btn-reset").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        this.loadMission(this.missionIdx, false);
      });

      byId("btn-mute").addEventListener("click", () => {
        window.SoundFX.setMuted(!window.SoundFX.muted);
        byId("btn-mute").innerHTML = window.SoundFX.muted
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      });

      byId("btn-briefing").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        this.openBriefing();
      });

      byId("mission-pill").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        this.openBriefing();
      });

      byId("btn-close-briefing").addEventListener("click", () => {
        window.SoundFX.uiClick();
        this.closeBriefing();
      });

      byId("btn-deploy").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.radioChirp();
        this.closeBriefing();
      });

      // Mission tabs inside briefing
      document.querySelectorAll(".mission-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.unlock();
          window.SoundFX.uiClick();
          const idx = Number(btn.dataset.mission);
          this.loadMission(idx, false);
          this._renderBriefing();
        });
      });

      // Tactical tool buttons
      document.querySelectorAll(".tool-btn[data-tool]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.unlock();
          window.SoundFX.uiClick();
          const tool = btn.dataset.tool;
          if (tool === "sync1" || tool === "sync2") {
            this.placeSyncBadge(tool === "sync1" ? 1 : 2);
            return;
          }
          this.activeTool = this.activeTool === tool ? null : tool;
          this._updateToolButtons();
        });
      });

      byId("btn-autoplan").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.radioChirp();
        this.applyAutoPlan();
      });

      byId("btn-clearpath").addEventListener("click", () => {
        window.SoundFX.unlock();
        window.SoundFX.uiClick();
        const op = this.getOp(this.selectedOpId);
        if (op) {
          op.path = [];
          op.holdingSync = null;
          this.queuedThrows = this.queuedThrows.filter((t) => t.opId !== op.id);
        }
      });

      byId("btn-exec-1").addEventListener("click", () => this.executeGoCode(1));
      byId("btn-exec-2").addEventListener("click", () => this.executeGoCode(2));

      // Result modal buttons
      byId("btn-res-replay").addEventListener("click", () => {
        window.SoundFX.uiClick();
        byId("result-modal").classList.add("hidden");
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

      // Keyboard shortcuts
      window.addEventListener("keydown", (e) => {
        if (!byId("briefing-modal").classList.contains("hidden")) {
          if (e.key === "Escape") this.closeBriefing();
          return;
        }
        if (e.code === "Space") {
          e.preventDefault();
          this.togglePlay();
        } else if (e.key === "1") {
          this.executeGoCode(1);
        } else if (e.key === "2") {
          this.executeGoCode(2);
        } else if (e.key === "r" || e.key === "R") {
          this.loadMission(this.missionIdx, false);
        } else if (e.key === "f" || e.key === "F") {
          this.activeTool = this.activeTool === "flash" ? null : "flash";
          this._updateToolButtons();
        } else if (e.key === "c" || e.key === "C") {
          this.activeTool = this.activeTool === "c4" ? null : "c4";
          this._updateToolButtons();
        } else if (e.key === "s" || e.key === "S") {
          this.activeTool = this.activeTool === "smoke" ? null : "smoke";
          this._updateToolButtons();
        } else if (e.key === "a" || e.key === "A") {
          this.applyAutoPlan();
        } else if (e.key === "Tab") {
          e.preventDefault();
          const ids = window.OPERATOR_TEMPLATES.map((t) => t.id);
          const next = ids[(ids.indexOf(this.selectedOpId) + 1) % ids.length];
          this.selectOperator(next);
        }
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

      // Fit 1200x680 world inside stage with safe top/bottom clearance for banner & tool strip
      const padTop = cssH < 360 ? 22 : 30;
      const padBot = cssH < 360 ? 34 : 46;
      const availH = Math.max(120, cssH - padTop - padBot);
      const scale = Math.min(cssW / WORLD_W, availH / WORLD_H);
      const ox = (cssW - WORLD_W * scale) / 2;
      const oy = padTop + (availH - WORLD_H * scale) / 2;
      this.view = { scale, ox, oy, cssW, cssH, dpr };
    }

    screenToWorld(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      return {
        x: clamp((sx - this.view.ox) / this.view.scale, 18, WORLD_W - 18),
        y: clamp((sy - this.view.oy) / this.view.scale, 18, WORLD_H - 18)
      };
    }

    _bindCanvasInput() {
      const canvas = this.canvas;

      canvas.addEventListener("pointerdown", (e) => {
        if (this.missionState === "victory" || this.missionState === "defeat") return;
        window.SoundFX.unlock();
        canvas.setPointerCapture(e.pointerId);
        const w = this.screenToWorld(e.clientX, e.clientY);
        this.pointerWorld = w;

        // If an active gadget tool is selected (flash, smoke, c4)
        if (this.activeTool === "flash" || this.activeTool === "smoke") {
          this._queueOrThrowGadget(this.activeTool, w.x, w.y);
          this.activeTool = null;
          this._updateToolButtons();
          return;
        }
        if (this.activeTool === "c4") {
          this._placeC4Near(w.x, w.y);
          this.activeTool = null;
          this._updateToolButtons();
          return;
        }

        // Check if tapping directly on any living operator (generous 40px touch radius)
        let hitOp = null;
        let bestD = 42;
        for (const op of this.operators) {
          if (!op.alive) continue;
          const d = dist(w.x, w.y, op.x, op.y);
          if (d < bestD) {
            bestD = d;
            hitOp = op;
          }
        }

        if (hitOp) {
          this.selectOperator(hitOp.id);
          this.drawingOpId = hitOp.id;
          hitOp.path = [{ x: w.x, y: w.y }];
          hitOp.holdingSync = null;
          window.SoundFX.uiClick();
          return;
        }

        // Check if tapping near the end of any operator's existing path to continue it
        for (const op of this.operators) {
          if (!op.alive || op.path.length === 0) continue;
          const tail = op.path[op.path.length - 1];
          if (dist(w.x, w.y, tail.x, tail.y) < 38) {
            this.selectOperator(op.id);
            this.drawingOpId = op.id;
            return;
          }
        }

        // Otherwise start a fresh path for the currently selected operator
        const sel = this.getOp(this.selectedOpId);
        if (sel && sel.alive) {
          this.drawingOpId = sel.id;
          sel.path = [{ x: w.x, y: w.y }];
          sel.holdingSync = null;
          window.SoundFX.uiClick();
        }
      });

      canvas.addEventListener("pointermove", (e) => {
        const w = this.screenToWorld(e.clientX, e.clientY);
        this.pointerWorld = w;
        if (!this.drawingOpId) return;
        const op = this.getOp(this.drawingOpId);
        if (!op || !op.alive) return;

        const last = op.path.length ? op.path[op.path.length - 1] : { x: op.x, y: op.y };
        if (dist(w.x, w.y, last.x, last.y) >= 22) {
          const nudged = this._nudgeOutOfWalls(w.x, w.y, OP_RADIUS + 1);
          op.path.push({ x: nudged.x, y: nudged.y });
        }
      });

      const endDraw = () => {
        this.drawingOpId = null;
      };
      canvas.addEventListener("pointerup", endDraw);
      canvas.addEventListener("pointercancel", endDraw);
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
      const src = window.MISSIONS[idx];
      this.mission = {
        ...src,
        walls: src.walls.map((w) => ({ ...w })),
        doors: src.doors.map((d) => ({ ...d, open: false, blown: false, c4Armed: false, openProgress: 0 })),
        hostages: src.hostages.map((h) => ({ ...h, secured: false, hp: 100 }))
      };

      this.operators = window.OPERATOR_TEMPLATES.map((tpl) => {
        const sp = src.spawns.find((s) => s.opId === tpl.id) || { x: 80, y: 340, angle: 0 };
        const lo = this.loadouts[tpl.id];
        return {
          ...tpl,
          x: sp.x,
          y: sp.y,
          angle: sp.angle,
          hp: 100,
          maxHp: 100,
          alive: true,
          weaponId: lo.weapon,
          flash: lo.flash,
          c4: lo.c4,
          smoke: lo.smoke,
          path: [],
          holdingSync: null,
          fireCooldown: 0,
          walkPhase: 0,
          muzzleTimer: 0,
          targetEnemyId: null,
          breachingDoorId: null,
          breachTimer: 0
        };
      });

      this.enemies = src.enemies.map((e) => ({
        ...e,
        maxHp: e.hp,
        alive: true,
        alert: false,
        alertTimer: 0,
        stunTimer: 0,
        fireCooldown: 0.25 + Math.random() * 0.3,
        muzzleTimer: 0,
        walkPhase: 0,
        homeX: e.x,
        homeY: e.y,
        baseAngle: e.angle,
        scanPhase: Math.random() * Math.PI * 2,
        lastSeenPos: null
      }));

      this.queuedThrows = [];
      this.activeProjectiles = [];
      this.smokeClouds = [];
      this.tracers = [];
      this.particles = [];
      this.decals = [];
      this.flashEffects = [];

      this.paused = true;
      this.elapsed = 0;
      this.missionState = "planning";
      this.activeTool = null;
      this.goCodesReleased = { 1: false, 2: false };

      this._buildSandBackgroundCache();
      this._renderOperatorCards();
      this._updateHud();
      this._updateToolButtons();

      document.getElementById("mission-title-hud").textContent = this.mission.title;
      document.getElementById("hud-temp").textContent = this.mission.temp;
      document.getElementById("result-modal").classList.add("hidden");

      if (!keepBriefingOpen) {
        this._renderBriefing();
      }
    }

    getOp(id) {
      return this.operators.find((o) => o.id === id);
    }

    selectOperator(id) {
      this.selectedOpId = id;
      this._renderOperatorCards();
    }

    togglePlay() {
      if (this.missionState === "victory" || this.missionState === "defeat") return;
      this.paused = !this.paused;
      if (!this.paused && this.missionState === "planning") {
        this.missionState = "running";
        window.SoundFX.radioChirp();
      }
      this._updateHud();
    }

    placeSyncBadge(code) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive) return;
      if (op.path.length === 0) {
        op.path.push({ x: op.x, y: op.y, sync: code });
      } else {
        const last = op.path[op.path.length - 1];
        last.sync = last.sync === code ? null : code;
      }
      window.SoundFX.uiClick();
    }

    executeGoCode(code) {
      let releasedAny = false;
      for (const op of this.operators) {
        if (op.holdingSync === code) {
          op.holdingSync = null;
          releasedAny = true;
        }
      }
      if (releasedAny) {
        window.SoundFX.radioChirp();
      }
      this._updateGoCodeButtons();
    }

    _queueOrThrowGadget(type, tx, ty) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive) return;
      if (type === "flash" && op.flash <= 0) return;
      if (type === "smoke" && op.smoke <= 0) return;

      // Pick nearest point along operator's path (or current pos) as throw origin
      let bestX = op.x, bestY = op.y, bestD = dist(op.x, op.y, tx, ty);
      for (const wp of op.path) {
        const d = dist(wp.x, wp.y, tx, ty);
        if (d < bestD) {
          bestD = d;
          bestX = wp.x;
          bestY = wp.y;
        }
      }

      if (!this.paused && dist(op.x, op.y, tx, ty) < 340) {
        this._launchProjectile(op, type, op.x, op.y, tx, ty);
      } else {
        this.queuedThrows.push({
          opId: op.id,
          type,
          fromX: bestX,
          fromY: bestY,
          toX: tx,
          toY: ty,
          triggerDist: 75,
          thrown: false
        });
      }
      window.SoundFX.uiClick();
    }

    _placeC4Near(wx, wy) {
      const op = this.getOp(this.selectedOpId);
      if (!op || !op.alive || op.c4 <= 0) return;
      let bestDoor = null;
      let bestD = 75;
      for (const d of this.mission.doors) {
        if (d.open || d.blown) continue;
        const cx = d.x + d.w / 2;
        const cy = d.y + d.h / 2;
        const dd = dist(wx, wy, cx, cy);
        if (dd < bestD) {
          bestD = dd;
          bestDoor = d;
        }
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
      for (const d of this.mission.doors) {
        d.c4Armed = (plan.c4Doors || []).includes(d.id);
      }
      for (const op of this.operators) {
        const pts = plan.paths[op.id];
        op.path = pts ? pts.map((p) => ({ ...p })) : [];
        op.holdingSync = null;
      }
      for (const t of plan.throws || []) {
        this.queuedThrows.push({ ...t, thrown: false });
      }
      this._updateHud();
    }

    // --- Briefing & Loadout Modal ---
    _buildBriefingGearCards() {
      const grid = document.getElementById("gear-grid");
      const items = [
        { key: "M4A1", kind: "weapon", name: "M4A1", sub: "5.56 · BALANCED" },
        { key: "MP5", kind: "weapon", name: "MP5", sub: "9MM · SUPPRESSED" },
        { key: "SHOTGUN", kind: "weapon", name: "SHOTGUN", sub: "12G · BREACHER" },
        { key: "FLASHBANG", kind: "gear", name: "FLASHBANG", sub: "STUNS ROOM 4.5s" },
        { key: "C4", kind: "gear", name: "C4", sub: "BREACHES DOORS" },
        { key: "SMOKE", kind: "gear", name: "SMOKE", sub: "BLOCKS VISION" }
      ];

      grid.innerHTML = items
        .map(
          (it) => `
        <button class="gear-card" data-key="${it.key}" data-kind="${it.kind}">
          <span class="gear-tag" id="tag-${it.key}"></span>
          ${GEAR_SVGS[it.key]}
          <div class="gear-name">${it.name}</div>
          <div class="gear-sub">${it.sub}</div>
        </button>`
        )
        .join("");

      grid.querySelectorAll(".gear-card").forEach((card) => {
        card.addEventListener("click", () => {
          window.SoundFX.unlock();
          window.SoundFX.uiClick();
          const key = card.dataset.key;
          const kind = card.dataset.kind;
          const lo = this.loadouts[this.briefingOpId];
          if (kind === "weapon") {
            lo.weapon = key;
          } else if (key === "FLASHBANG") {
            lo.flash = lo.flash >= 3 ? 1 : lo.flash + 1;
          } else if (key === "C4") {
            lo.c4 = lo.c4 >= 3 ? 1 : lo.c4 + 1;
          } else if (key === "SMOKE") {
            lo.smoke = lo.smoke >= 3 ? 1 : lo.smoke + 1;
          }
          // Apply live to current mission if still in planning
          const op = this.getOp(this.briefingOpId);
          if (op && this.missionState === "planning") {
            op.weaponId = lo.weapon;
            op.flash = lo.flash;
            op.c4 = lo.c4;
            op.smoke = lo.smoke;
            this._renderOperatorCards();
          }
          this._renderBriefing();
        });
      });

      // Operator tabs inside briefing
      const opTabs = document.getElementById("briefing-op-tabs");
      opTabs.innerHTML = window.OPERATOR_TEMPLATES.map(
        (t) => `<button class="b-op-tab ${t.team}" data-op="${t.id}">${t.callsign}</button>`
      ).join("");
      opTabs.querySelectorAll(".b-op-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.uiClick();
          this.briefingOpId = btn.dataset.op;
          this._renderBriefing();
        });
      });
    }

    openBriefing() {
      this.paused = true;
      this._updateHud();
      document.getElementById("briefing-modal").classList.remove("hidden");
      this._renderBriefing();
    }

    closeBriefing() {
      document.getElementById("briefing-modal").classList.add("hidden");
      this._resizeCanvas();
    }

    _renderBriefing() {
      document.querySelectorAll(".mission-tab").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.mission) === this.missionIdx);
      });
      document.getElementById("preview-banner").textContent = this.mission.banner;
      document.getElementById("briefing-desc").textContent = this.mission.description;

      document.querySelectorAll(".b-op-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.op === this.briefingOpId);
      });

      const lo = this.loadouts[this.briefingOpId];
      const tpl = window.OPERATOR_TEMPLATES.find((t) => t.id === this.briefingOpId);
      document.querySelectorAll(".gear-card").forEach((card) => {
        const key = card.dataset.key;
        const kind = card.dataset.kind;
        const tag = card.querySelector(".gear-tag");
        if (kind === "weapon") {
          const eq = lo.weapon === key;
          card.classList.toggle("equipped", eq);
          tag.textContent = eq ? "EQUIPPED" : "PRIMARY";
        } else {
          card.classList.add("equipped");
          const count = key === "FLASHBANG" ? lo.flash : key === "C4" ? lo.c4 : lo.smoke;
          tag.textContent = "×" + count;
        }
      });

      document.getElementById("loadout-summary").innerHTML =
        `<strong>${tpl.callsign} (${tpl.role})</strong>: ${lo.weapon} · ${lo.flash} Flash · ${lo.c4} C4 · ${lo.smoke} Smoke`;

      // Draw crisp tactical preview on previewCanvas
      const pctx = this.previewCtx;
      const pw = this.previewCanvas.width;
      const ph = this.previewCanvas.height;
      pctx.save();
      pctx.clearRect(0, 0, pw, ph);
      const sx = pw / WORLD_W;
      const sy = ph / WORLD_H;
      const sc = Math.min(sx, sy);
      pctx.fillStyle = "#c8a87b";
      pctx.fillRect(0, 0, pw, ph);
      pctx.translate((pw - WORLD_W * sc) / 2, (ph - WORLD_H * sc) / 2);
      pctx.scale(sc, sc);
      this._renderWorld(pctx, true);
      pctx.restore();
    }

    // --- HUD Rendering ---
    _renderOperatorCards() {
      const container = document.getElementById("operator-cards");
      container.innerHTML = this.operators
        .map((op) => {
          const sel = op.id === this.selectedOpId ? "selected" : "";
          const down = !op.alive ? "downed" : "";
          const hpPct = Math.max(0, Math.round((op.hp / op.maxHp) * 100));
          const hpCls = hpPct > 60 ? "" : hpPct > 30 ? "mid" : "low";
          return `
          <div class="op-card team-${op.team} ${sel} ${down}" data-op="${op.id}">
            <div class="op-top">
              ${getEmblemSvg(op.emblem, op.color)}
              <div class="op-names">
                <div class="op-callsign ${op.team}">${op.callsign}</div>
                <div class="op-role">${op.role}</div>
              </div>
            </div>
            <div class="op-mid">
              <img class="op-portrait" src="${this.portraits[op.id]}" alt="${op.callsign}" />
              <div class="op-gear">
                <div class="op-weapon">${op.weaponId}</div>
                <div class="op-utils">${op.flash} FL · ${op.c4} C4 · ${op.smoke} SMK</div>
              </div>
            </div>
            <div class="op-hp-track"><div class="op-hp-fill ${hpCls}" style="width:${hpPct}%"></div></div>
          </div>`;
        })
        .join("");

      container.querySelectorAll(".op-card").forEach((card) => {
        card.addEventListener("click", () => {
          window.SoundFX.unlock();
          window.SoundFX.uiClick();
          this.selectOperator(card.dataset.op);
        });
      });
    }

    _updateToolButtons() {
      document.querySelectorAll(".tool-btn[data-tool]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === this.activeTool);
      });
      const bannerText = document.getElementById("planning-banner-text");
      if (this.activeTool === "flash") {
        bannerText.textContent = "TAP TARGET LOCATION TO QUEUE FLASHBANG THROW ARC";
      } else if (this.activeTool === "smoke") {
        bannerText.textContent = "TAP TARGET LOCATION TO QUEUE SMOKE SCREEN";
      } else if (this.activeTool === "c4") {
        bannerText.textContent = "TAP ANY CLOSED DOOR TO ARM C4 BREACH CHARGE";
      } else if (this.paused) {
        bannerText.textContent = "DRAG FROM ANY OPERATOR TO DRAW BREACH PATH · TAP GO TO EXECUTE";
      } else {
        bannerText.textContent = "RAID IN PROGRESS · PAUSE ANYTIME TO ADAPT BREACH PLAN";
      }
    }

    _updateGoCodeButtons() {
      const hold1 = this.operators.some((o) => o.alive && o.holdingSync === 1);
      const hold2 = this.operators.some((o) => o.alive && o.holdingSync === 2);
      document.getElementById("btn-exec-1").classList.toggle("hidden", !hold1 || this.paused);
      document.getElementById("btn-exec-2").classList.toggle("hidden", !hold2 || this.paused);
    }

    _updateHud() {
      const btnPlay = document.getElementById("btn-play");
      const icon = document.getElementById("btn-play-icon");
      const label = document.getElementById("btn-play-label");
      const banner = document.getElementById("planning-banner");

      if (this.paused) {
        icon.textContent = "▶";
        label.textContent = "GO";
        btnPlay.classList.remove("running");
        banner.classList.remove("live");
      } else {
        icon.textContent = "⏸";
        label.textContent = "PAUSE";
        btnPlay.classList.add("running");
        banner.classList.add("live");
      }

      this._updateToolButtons();
      this._updateGoCodeButtons();

      // Timer
      const mins = Math.floor(this.elapsed / 60);
      const secs = Math.floor(this.elapsed % 60);
      document.getElementById("hud-timer").textContent =
        String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

      // Objective progress
      const aliveEnemies = this.enemies.filter((e) => e.alive).length;
      const totalEnemies = this.enemies.length;
      const killed = totalEnemies - aliveEnemies;
      document.getElementById("obj-primary").textContent = this.mission.objectivePrimary;
      if (this.mission.type === "hostage") {
        const sec = this.mission.hostages.filter((h) => h.secured).length;
        document.getElementById("obj-secondary").textContent =
          `VIPS ${sec}/${this.mission.hostages.length} · HOSTILES ${killed}/${totalEnemies}`;
      } else if (this.mission.type === "hvt") {
        const hvt = this.enemies.find((e) => e.isHvt);
        const hvtStat = hvt && !hvt.alive ? "HVT DOWN" : "HVT ACTIVE";
        document.getElementById("obj-secondary").textContent = `${hvtStat} · HOSTILES ${killed}/${totalEnemies}`;
      } else {
        document.getElementById("obj-secondary").textContent = `NEUTRALIZE HOSTILES (${killed}/${totalEnemies})`;
      }
    }

    // --- Line of Sight & Vision Raycasting ---
    hasLineOfSight(x1, y1, x2, y2, blockedBySmoke = true) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const maxT = Math.hypot(dx, dy);
      if (maxT < 1) return true;
      const ux = dx / maxT;
      const uy = dy / maxT;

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
      const ux = Math.cos(angle);
      const uy = Math.sin(angle);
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

    // --- Simulation Loop ---
    _loop(now) {
      const rawDt = Math.min((now - this._lastTime) / 1000, 0.05);
      this._lastTime = now;

      if (!this.paused && this.missionState === "running") {
        const dt = rawDt * this.speed;
        this._update(dt);
      } else {
        // Still decay subtle UI pulse or preview effects cleanly
        if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - rawDt);
      }

      this._renderMain();
      requestAnimationFrame(this._loop);
    }

    _update(dt) {
      this.elapsed += dt;
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);

      // 1. Update Operators
      for (const op of this.operators) {
        if (!op.alive) continue;
        if (op.fireCooldown > 0) op.fireCooldown -= dt;
        if (op.muzzleTimer > 0) op.muzzleTimer -= dt;

        // Check queued throws for this operator
        for (const qt of this.queuedThrows) {
          if (qt.thrown || qt.opId !== op.id) continue;
          if (dist(op.x, op.y, qt.fromX, qt.fromY) <= (qt.triggerDist || 75)) {
            qt.thrown = true;
            this._launchProjectile(op, qt.type, op.x, op.y, qt.toX, qt.toY);
          }
        }

        // Check hostage rescue proximity
        for (const h of this.mission.hostages) {
          if (!h.secured && dist(op.x, op.y, h.x, h.y) < 48) {
            h.secured = true;
            window.SoundFX.hostageSecured();
            this._spawnRing(h.x, h.y, "#38c96b", 46);
          }
        }

        // Movement along drawn waypoints
        if (op.holdingSync === null && op.path.length > 0) {
          const wp = op.path[0];
          const d = dist(op.x, op.y, wp.x, wp.y);
          if (d < 10) {
            if (wp.sync) {
              op.holdingSync = wp.sync;
              delete wp.sync;
            }
            op.path.shift();
          } else {
            const ang = Math.atan2(wp.y - op.y, wp.x - op.x);
            const step = Math.min(OP_SPEED * dt, d);
            const nextX = op.x + Math.cos(ang) * step;
            const nextY = op.y + Math.sin(ang) * step;

            // Check door interaction ahead
            const hitDoor = this._findBlockingDoor(nextX, nextY, OP_RADIUS + 4);
            if (hitDoor) {
              this._interactDoor(op, hitDoor, dt);
            } else {
              op.x = nextX;
              op.y = nextY;
              this._resolveEntityCollisions(op, OP_RADIUS);
              op.walkPhase += dt * 11;
              if (!op.targetEnemyId) {
                op.angle = lerpAngle(op.angle, ang, dt * 12);
              }
            }
          }
        }

        // Operator target acquisition & auto-combat
        const wep = window.WEAPONS[op.weaponId];
        let bestTarget = null;
        let bestDist = wep.range;
        for (const en of this.enemies) {
          if (!en.alive) continue;
          const d = dist(op.x, op.y, en.x, en.y);
          if (d > bestDist) continue;
          if (!this.hasLineOfSight(op.x, op.y, en.x, en.y, true)) continue;
          bestDist = d;
          bestTarget = en;
        }

        if (bestTarget) {
          op.targetEnemyId = bestTarget.id;
          const aim = Math.atan2(bestTarget.y - op.y, bestTarget.x - op.x);
          op.angle = lerpAngle(op.angle, aim, dt * 18);
          if (Math.abs(normAngle(aim - op.angle)) < 0.35 && op.fireCooldown <= 0) {
            this._fireOperatorWeapon(op, bestTarget, wep);
          }
        } else {
          op.targetEnemyId = null;
        }
      }

      // 2. Update Enemies
      for (const en of this.enemies) {
        if (!en.alive) continue;
        if (en.fireCooldown > 0) en.fireCooldown -= dt;
        if (en.muzzleTimer > 0) en.muzzleTimer -= dt;
        if (en.stunTimer > 0) {
          en.stunTimer -= dt;
          continue;
        }

        // Look for operators inside vision cone (or 360 if already alerted)
        let spotted = null;
        let bestD = 310;
        const fovHalf = en.alert ? Math.PI * 0.85 : 0.56;
        for (const op of this.operators) {
          if (!op.alive) continue;
          const d = dist(en.x, en.y, op.x, op.y);
          if (d > bestD) continue;
          const ang = Math.atan2(op.y - en.y, op.x - en.x);
          if (Math.abs(normAngle(ang - en.angle)) > fovHalf && d > 58) continue;
          if (!this.hasLineOfSight(en.x, en.y, op.x, op.y, true)) continue;
          bestD = d;
          spotted = op;
        }

        if (spotted) {
          en.alert = true;
          en.alertTimer = 4.5;
          en.lastSeenPos = { x: spotted.x, y: spotted.y };
          const aim = Math.atan2(spotted.y - en.y, spotted.x - en.x);
          en.angle = lerpAngle(en.angle, aim, dt * 9);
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
        } else {
          // Subtle sector sweep
          en.scanPhase += dt * 0.7;
          en.angle = en.baseAngle + Math.sin(en.scanPhase) * 0.28;
        }
      }

      // 3. Update Projectiles (Flashbang / Smoke)
      for (let i = this.activeProjectiles.length - 1; i >= 0; i--) {
        const p = this.activeProjectiles[i];
        p.t += dt / p.duration;
        if (p.t >= 1) {
          this._detonateProjectile(p);
          this.activeProjectiles.splice(i, 1);
        }
      }

      // 4. Update Smoke Clouds
      for (let i = this.smokeClouds.length - 1; i >= 0; i--) {
        const s = this.smokeClouds[i];
        s.age += dt;
        s.r = Math.min(s.maxR, s.r + dt * 140);
        if (s.age >= s.life) this.smokeClouds.splice(i, 1);
      }

      // 5. Update Tracers, Flash Rings & Particles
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
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= Math.pow(pt.drag || 0.08, dt);
        pt.vy *= Math.pow(pt.drag || 0.08, dt);
        pt.age += dt;
        if (pt.age >= pt.life) this.particles.splice(i, 1);
      }

      // 6. Check Win / Loss Conditions
      const aliveOps = this.operators.filter((o) => o.alive).length;
      const aliveEnemies = this.enemies.filter((e) => e.alive).length;
      const allHostagesSafe = this.mission.hostages.every((h) => h.secured);

      if (aliveOps === 0) {
        this._finishMission(false);
      } else if (aliveEnemies === 0 && allHostagesSafe) {
        this._finishMission(true);
      }

      this._updateHud();
    }

    _findBlockingDoor(x, y, r) {
      for (const d of this.mission.doors) {
        if (d.open || d.blown) continue;
        if (circleRectPush(x, y, r, d.x, d.y, d.w, d.h)) return d;
      }
      return null;
    }

    _interactDoor(op, door, dt) {
      // C4 breach if armed or reinforced door with C4 available
      if (door.c4Armed || (door.reinforced && op.c4 > 0)) {
        op.breachTimer += dt;
        if (op.breachTimer >= 0.45) {
          op.breachTimer = 0;
          if (op.c4 > 0) op.c4--;
          this._detonateDoorC4(door);
          this._renderOperatorCards();
        }
        return;
      }
      // Normal kick / shotgun breach
      const wep = window.WEAPONS[op.weaponId];
      const needed = door.reinforced ? 1.5 : 0.25 / wep.doorBonus;
      op.breachTimer += dt;
      if (op.breachTimer >= needed) {
        op.breachTimer = 0;
        door.open = true;
        window.SoundFX.doorKick();
        this._alertEnemiesBySound(door.x + door.w / 2, door.y + door.h / 2, 180);
      }
    }

    _detonateDoorC4(door) {
      door.blown = true;
      door.open = true;
      door.c4Armed = false;
      const cx = door.x + door.w / 2;
      const cy = door.y + door.h / 2;
      window.SoundFX.c4();
      this.shakeTime = 0.45;
      this.shakeAmp = 8;

      // Dramatic Concept-3B-style white-gold blast + sand dust + wood splinters
      this.flashEffects.push({ x: cx, y: cy, maxR: 130, age: 0, life: 0.36, color: "#fff3c4" });
      this.decals.push({ type: "scorch", x: cx, y: cy, r: 44 });

      // Billowing warm dust clouds
      for (let i = 0; i < 26; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 145;
        this.particles.push({
          kind: "dust",
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 14,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 12 + Math.random() * 20,
          color: i % 2 === 0 ? "rgba(218, 188, 146, 0.72)" : "rgba(182, 146, 104, 0.65)",
          age: 0,
          life: 0.8 + Math.random() * 0.6,
          drag: 0.06
        });
      }
      // Flying wooden door splinters & sparks
      for (let i = 0; i < 22; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 120 + Math.random() * 240;
        this.particles.push({
          kind: i < 12 ? "splinter" : "spark",
          x: cx,
          y: cy,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          rot: a,
          r: 3 + Math.random() * 4,
          color: i < 12 ? "#6e4c2a" : "#ffbe44",
          age: 0,
          life: 0.45 + Math.random() * 0.4,
          drag: 0.12
        });
      }

      // Stun & damage nearby enemies
      for (const en of this.enemies) {
        if (!en.alive) continue;
        const d = dist(cx, cy, en.x, en.y);
        if (d < 175) {
          en.stunTimer = Math.max(en.stunTimer, 4.0);
          en.hp -= d < 85 ? 65 : 25;
          if (en.hp <= 0) this._killEnemy(en);
        }
      }
      this._alertEnemiesBySound(cx, cy, 460);
    }

    _launchProjectile(op, type, fx, fy, tx, ty) {
      if (type === "flash") {
        if (op.flash <= 0) return;
        op.flash--;
      } else if (type === "smoke") {
        if (op.smoke <= 0) return;
        op.smoke--;
      }
      this._renderOperatorCards();
      this.activeProjectiles.push({
        type,
        fromX: fx,
        fromY: fy,
        toX: tx,
        toY: ty,
        t: 0,
        duration: clamp(dist(fx, fy, tx, ty) / 360, 0.35, 0.85)
      });
    }

    _detonateProjectile(p) {
      if (p.type === "flash") {
        window.SoundFX.flashbang();
        this.shakeTime = 0.22;
        this.shakeAmp = 4;
        this.flashEffects.push({ x: p.toX, y: p.toY, maxR: 155, age: 0, life: 0.42, color: "#ffffff" });
        for (const en of this.enemies) {
          if (!en.alive) continue;
          if (dist(p.toX, p.toY, en.x, en.y) <= 165) {
            en.stunTimer = 4.6;
            en.alert = false;
          }
        }
      } else if (p.type === "smoke") {
        window.SoundFX.smoke();
        this.smokeClouds.push({ x: p.toX, y: p.toY, r: 22, maxR: 96, age: 0, life: 11.5 });
      }
    }

    _fireOperatorWeapon(op, target, wep) {
      op.fireCooldown = 1 / wep.fireRate;
      op.muzzleTimer = 0.065;

      if (wep.id === "M4A1") window.SoundFX.m4a1();
      else if (wep.id === "MP5") window.SoundFX.mp5();
      else window.SoundFX.shotgun();

      const baseAng = Math.atan2(target.y - op.y, target.x - op.x);
      const mx = op.x + Math.cos(op.angle) * 16;
      const my = op.y + Math.sin(op.angle) * 16;

      for (let p = 0; p < wep.pellets; p++) {
        const ang = baseAng + (Math.random() - 0.5) * wep.spread;
        const d = dist(op.x, op.y, target.x, target.y);
        const endX = mx + Math.cos(ang) * (d + 10);
        const endY = my + Math.sin(ang) * (d + 10);
        this.tracers.push({ x1: mx, y1: my, x2: endX, y2: endY, color: wep.tracerColor, life: 0.085, maxLife: 0.085 });

        // Hit probability based on spread & distance
        const hitChance = clamp(0.94 - (d / wep.range) * 0.22, 0.55, 0.96);
        if (Math.random() < hitChance) {
          target.hp -= wep.damage;
          this._spawnSparks(target.x, target.y, "#ffb649", 4);
          if (target.hp <= 0 && target.alive) {
            this._killEnemy(target);
          }
        }
      }

      // Eject brass shell casing
      const ejectAng = op.angle + Math.PI / 2 + (Math.random() - 0.5) * 0.4;
      this.particles.push({
        kind: "casing",
        x: op.x + Math.cos(op.angle) * 5,
        y: op.y + Math.sin(op.angle) * 5,
        vx: Math.cos(ejectAng) * (35 + Math.random() * 25),
        vy: Math.sin(ejectAng) * (35 + Math.random() * 25),
        r: 2.2,
        color: "#e6c365",
        age: 0,
        life: 0.7,
        drag: 0.04
      });

      if (!wep.suppressed) {
        this._alertEnemiesBySound(op.x, op.y, wep.soundRadius);
      }
    }

    _fireEnemyWeapon(en, target) {
      en.fireCooldown = en.isHvt ? 0.28 : 0.42;
      en.muzzleTimer = 0.065;
      window.SoundFX.enemyShot();

      const baseAng = Math.atan2(target.y - en.y, target.x - en.x);
      const ang = baseAng + (Math.random() - 0.5) * 0.14;
      const d = dist(en.x, en.y, target.x, target.y);
      const mx = en.x + Math.cos(en.angle) * 16;
      const my = en.y + Math.sin(en.angle) * 16;
      this.tracers.push({
        x1: mx,
        y1: my,
        x2: mx + Math.cos(ang) * d,
        y2: my + Math.sin(ang) * d,
        color: "#ff9b42",
        life: 0.085,
        maxLife: 0.085
      });

      if (Math.random() < 0.52) {
        target.hp -= en.isHvt ? 16 : 11;
        window.SoundFX.hit();
        this._spawnSparks(target.x, target.y, "#ff5858", 4);
        if (target.hp <= 0) {
          target.hp = 0;
          target.alive = false;
          window.SoundFX.down();
        }
        this._renderOperatorCards();
      }
    }

    _killEnemy(en) {
      en.alive = false;
      en.hp = 0;
      window.SoundFX.down();
      this.decals.push({ type: "down", x: en.x, y: en.y, angle: en.angle });
    }

    _alertEnemiesBySound(x, y, radius) {
      for (const en of this.enemies) {
        if (!en.alive || en.stunTimer > 0) continue;
        if (dist(x, y, en.x, en.y) <= radius) {
          en.alert = true;
          en.alertTimer = 4.5;
          en.lastSeenPos = { x, y };
        }
      }
    }

    _spawnSparks(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 90;
        this.particles.push({
          kind: "spark",
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 2.5,
          color,
          age: 0,
          life: 0.22 + Math.random() * 0.14,
          drag: 0.1
        });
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

    _finishMission(victory) {
      this.missionState = victory ? "victory" : "defeat";
      this.paused = true;
      this._updateHud();

      if (victory) window.SoundFX.victory();
      else window.SoundFX.defeat();

      const aliveOps = this.operators.filter((o) => o.alive).length;
      const killed = this.enemies.filter((e) => !e.alive).length;
      let stars = 0;
      if (victory) {
        stars = 1;
        if (aliveOps === 4) stars++;
        if (this.elapsed <= 45) stars++;
      }

      const badge = document.getElementById("result-badge");
      badge.textContent = victory ? "MISSION ACCOMPLISHED" : "SQUAD ELIMINATED";
      badge.classList.toggle("fail", !victory);
      document.getElementById("result-stars").textContent =
        "★".repeat(stars) + "☆".repeat(3 - stars);
      document.getElementById("result-subtitle").textContent = victory
        ? this.mission.title + " · SECURED"
        : "TACTICAL REGROUP REQUIRED";

      const mins = Math.floor(this.elapsed / 60);
      const secs = Math.floor(this.elapsed % 60);
      const timeStr = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

      document.getElementById("result-stats").innerHTML = `
        <div class="stat-box"><div class="stat-val">${timeStr}</div><div class="stat-lbl">ELAPSED TIME</div></div>
        <div class="stat-box"><div class="stat-val">${aliveOps}/4</div><div class="stat-lbl">OPERATORS ALIVE</div></div>
        <div class="stat-box"><div class="stat-val">${killed}/${this.enemies.length}</div><div class="stat-lbl">HOSTILES NEUTRALIZED</div></div>
        <div class="stat-box"><div class="stat-val">${stars}/3</div><div class="stat-lbl">TACTICAL RATING</div></div>
      `;

      document.getElementById("btn-res-next").style.display = victory ? "inline-block" : "none";
      document.getElementById("result-modal").classList.remove("hidden");
    }

    // --- Procedural Desert Sand Background Cache ---
    _buildSandBackgroundCache() {
      if (this.bgCache && this.bgCacheMission === this.missionIdx) return;
      const c = document.createElement("canvas");
      c.width = WORLD_W;
      c.height = WORLD_H;
      const ctx = c.getContext("2d");

      // Warm sunlit desert sand base
      const g = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      g.addColorStop(0, "#d7ba8e");
      g.addColorStop(0.5, "#ccaa7c");
      g.addColorStop(1, "#be9a6b");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Subtle desert sand grain & pebbles (deterministic pseudo-random)
      let seed = 1337 + this.missionIdx * 97;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 4200; i++) {
        const x = rand() * WORLD_W;
        const y = rand() * WORLD_H;
        const sz = 1 + rand() * 2.4;
        ctx.fillStyle = rand() > 0.5 ? "rgba(255,244,220,0.14)" : "rgba(92,66,38,0.12)";
        ctx.fillRect(x, y, sz, sz);
      }

      // Compound interior packed-earth/stone floor
      const cb = this.mission.compoundBounds;
      ctx.fillStyle = "rgba(155, 126, 89, 0.34)";
      ctx.fillRect(cb.x, cb.y, cb.w, cb.h);

      // Subtle floor tile grid inside compound
      ctx.strokeStyle = "rgba(90, 68, 42, 0.08)";
      ctx.lineWidth = 1;
      for (let x = cb.x; x < cb.x + cb.w; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, cb.y); ctx.lineTo(x, cb.y + cb.h); ctx.stroke();
      }
      for (let y = cb.y; y < cb.y + cb.h; y += 36) {
        ctx.beginPath(); ctx.moveTo(cb.x, y); ctx.lineTo(cb.x + cb.w, y); ctx.stroke();
      }

      this.bgCache = c;
      this.bgCacheMission = this.missionIdx;
    }

    // --- Main Renderer (Style 3A) ---
    _renderMain() {
      const ctx = this.ctx;
      const { scale, ox, oy, cssW, cssH } = this.view;

      ctx.save();
      const bgGrad = ctx.createLinearGradient(0, 0, cssW, cssH);
      bgGrad.addColorStop(0, "#d7ba8e");
      bgGrad.addColorStop(0.5, "#ccaa7c");
      bgGrad.addColorStop(1, "#be9a6b");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      let sx = 0, sy = 0;
      if (this.shakeTime > 0) {
        sx = (Math.random() - 0.5) * this.shakeAmp * 2;
        sy = (Math.random() - 0.5) * this.shakeAmp * 2;
      }

      ctx.translate(ox + sx, oy + sy);
      ctx.scale(scale, scale);
      this._renderWorld(ctx, false);
      ctx.restore();
    }

    _renderWorld(ctx, isPreview) {
      // 1. Desert Ground
      if (this.bgCache) {
        ctx.drawImage(this.bgCache, 0, 0);
      }

      const props = this.mission.props;

      // 2. Persian Rugs (flat on floor)
      for (const rug of props.rugs || []) {
        this._drawRug(ctx, rug);
      }

      // 3. Floor Decals (scorch marks, downed hostiles)
      for (const dec of this.decals) {
        if (dec.type === "scorch") {
          const rg = ctx.createRadialGradient(dec.x, dec.y, 4, dec.x, dec.y, dec.r);
          rg.addColorStop(0, "rgba(25, 20, 16, 0.7)");
          rg.addColorStop(0.6, "rgba(55, 42, 30, 0.32)");
          rg.addColorStop(1, "rgba(55, 42, 30, 0)");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(dec.x, dec.y, dec.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (dec.type === "down") {
          ctx.save();
          ctx.translate(dec.x, dec.y);
          ctx.rotate(dec.angle);
          ctx.fillStyle = "rgba(110, 22, 22, 0.45)";
          ctx.beginPath();
          ctx.ellipse(-4, 2, 14, 9, 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3a3836";
          ctx.fillRect(-12, -5, 22, 10);
          ctx.fillStyle = "#222426";
          ctx.beginPath();
          ctx.arc(10, 0, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Cast Shadows (Walls, Props, Vehicles) -> Directional Sun Top-Left to Bottom-Right
      ctx.fillStyle = "rgba(42, 30, 16, 0.34)";
      for (const w of this.mission.walls) {
        ctx.fillRect(w.x + 9, w.y + 11, w.w, w.h);
      }
      for (const c of props.crates || []) {
        ctx.fillRect(c.x + 6, c.y + 8, c.w, c.h);
      }
      for (const d of props.desks || []) {
        ctx.fillRect(d.x + 6, d.y + 8, d.w, d.h);
      }
      for (const b of props.barrels || []) {
        ctx.beginPath();
        ctx.arc(b.x + 5, b.y + 7, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Props (Desks, Crates, Barrels, Rocks, Vehicles)
      for (const r of props.rocks || []) {
        ctx.fillStyle = "rgba(42,30,16,0.28)";
        ctx.beginPath(); ctx.ellipse(r.x + 4, r.y + 5, r.r, r.r * 0.72, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#9c8566";
        ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * 0.75, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#bca686";
        ctx.beginPath(); ctx.ellipse(r.x - 2, r.y - 2, r.r * 0.55, r.r * 0.4, 0.3, 0, Math.PI * 2); ctx.fill();
      }

      for (const d of props.desks || []) this._drawDesk(ctx, d);
      for (const c of props.crates || []) this._drawCrate(ctx, c);
      for (const b of props.barrels || []) this._drawBarrel(ctx, b);
      for (const v of props.vehicles || []) this._drawPickupTruck(ctx, v);

      // 6. Enemy Crimson Vision Cones (Raycast-clipped!)
      for (const en of this.enemies) {
        if (!en.alive || en.stunTimer > 0) continue;
        this._drawVisionCone(ctx, en);
      }

      // 7. Adobe Compound Walls (2.5D top bevel + sunlit highlights)
      for (const w of this.mission.walls) {
        this._drawAdobeWall(ctx, w);
      }

      // 8. Doors (Closed / Swung Open / Reinforced / C4 Armed)
      for (const d of this.mission.doors) {
        this._drawDoor(ctx, d);
      }

      // 9. Desert Scrub Palms (drawn above walls/ground for lush top-down depth)
      for (const p of props.palms || []) {
        this._drawPalm(ctx, p);
      }

      // 10. Tactical Breach Paths, Sync Badges & Throw Arcs
      this._drawTacticalOverlays(ctx, isPreview);

      // 11. VIP Hostages
      for (const h of this.mission.hostages) {
        this._drawHostage(ctx, h);
      }

      // 12. Enemies & Operators
      for (const en of this.enemies) {
        if (en.alive) this._drawSoldier(ctx, en, false);
      }
      for (const op of this.operators) {
        if (op.alive) this._drawSoldier(ctx, op, true);
      }

      // 13. Smoke Clouds, Active Throwables, Tracers, Flash Rings & Particles
      for (const s of this.smokeClouds) {
        const fade = clamp(1 - Math.max(0, s.age - (s.life - 2.5)) / 2.5, 0, 1);
        const sg = ctx.createRadialGradient(s.x, s.y, s.r * 0.15, s.x, s.y, s.r);
        sg.addColorStop(0, `rgba(225, 228, 232, ${0.86 * fade})`);
        sg.addColorStop(0.65, `rgba(195, 200, 205, ${0.62 * fade})`);
        sg.addColorStop(1, "rgba(180, 185, 190, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of this.activeProjectiles) {
        const x = p.fromX + (p.toX - p.fromX) * p.t;
        const y = p.fromY + (p.toY - p.fromY) * p.t - Math.sin(p.t * Math.PI) * 58;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#0a111a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      for (const tr of this.tracers) {
        const alpha = tr.life / tr.maxLife;
        ctx.strokeStyle = tr.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(tr.x1, tr.y1);
        ctx.lineTo(tr.x2, tr.y2);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      for (const pt of this.particles) {
        const alpha = clamp(1 - pt.age / pt.life, 0, 1);
        ctx.globalAlpha = alpha;
        if (pt.kind === "dust") {
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * (0.7 + (pt.age / pt.life) * 0.7), 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.kind === "splinter") {
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot + pt.age * 8);
          ctx.fillStyle = pt.color;
          ctx.fillRect(-pt.r * 1.4, -1.6, pt.r * 2.8, 3.2);
          ctx.restore();
        } else {
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      for (const fl of this.flashEffects) {
        const p = fl.age / fl.life;
        const r = fl.maxR * (0.3 + p * 0.7);
        const alpha = (1 - p) * 0.85;
        const fg = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, r);
        fg.addColorStop(0, fl.color);
        fg.addColorStop(0.5, fl.color);
        fg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    _drawAdobeWall(ctx, w) {
      // Base wall body
      ctx.fillStyle = "#c9b18a";
      ctx.fillRect(w.x, w.y, w.w, w.h);
      // Shaded south & east bevel (2.5D thickness)
      ctx.fillStyle = "#967e5b";
      ctx.fillRect(w.x, w.y + w.h - 4, w.w, 4);
      ctx.fillRect(w.x + w.w - 4, w.y, 4, w.h);
      // Sunlit top-left edge highlight
      ctx.fillStyle = "#e6d5b5";
      ctx.fillRect(w.x, w.y, w.w, 2.5);
      ctx.fillRect(w.x, w.y, 2.5, w.h);
      // Crisp adobe outline
      ctx.strokeStyle = "#6c573c";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(w.x + 0.5, w.y + 0.5, w.w - 1, w.h - 1);
    }

    _drawDoor(ctx, d) {
      if (d.blown) {
        // Blown door debris splinters
        ctx.fillStyle = "#5c3f24";
        ctx.fillRect(d.x + 4, d.y + 4, 8, 3);
        ctx.fillRect(d.x + d.w - 12, d.y + d.h - 7, 9, 3);
        return;
      }
      ctx.save();
      if (d.open) {
        // Swung open door leaf
        ctx.fillStyle = "#7a5330";
        ctx.strokeStyle = "#3a2514";
        ctx.lineWidth = 1.2;
        if (d.orientation === "h") {
          ctx.fillRect(d.x, d.y - d.w * 0.72, 7, d.w * 0.72);
          ctx.strokeRect(d.x, d.y - d.w * 0.72, 7, d.w * 0.72);
        } else {
          ctx.fillRect(d.x + d.w, d.y, d.h * 0.72, 7);
          ctx.strokeRect(d.x + d.w, d.y, d.h * 0.72, 7);
        }
      } else {
        // Closed door
        ctx.fillStyle = d.reinforced ? "#59636e" : "#78502e";
        ctx.fillRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);
        ctx.strokeStyle = d.reinforced ? "#242c34" : "#3b2514";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);
        if (d.reinforced) {
          // Steel hazard band
          ctx.strokeStyle = "#d99834";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(d.x + 4, d.y + d.h / 2);
          ctx.lineTo(d.x + d.w - 4, d.y + d.h / 2);
          ctx.stroke();
        }
        if (d.c4Armed) {
          const cx = d.x + d.w / 2;
          const cy = d.y + d.h / 2;
          ctx.fillStyle = "#0a111a";
          ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ff5c28";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = "#ffd070";
          ctx.font = "900 9px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("C4", cx, cy + 0.5);
        }
      }
      ctx.restore();
    }

    _drawRug(ctx, rug) {
      ctx.save();
      ctx.fillStyle = rug.color;
      ctx.fillRect(rug.x, rug.y, rug.w, rug.h);
      ctx.strokeStyle = "#d9b473";
      ctx.lineWidth = 3;
      ctx.strokeRect(rug.x + 5, rug.y + 5, rug.w - 10, rug.h - 10);
      ctx.strokeStyle = "#4d1717";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rug.x + 11, rug.y + 11, rug.w - 22, rug.h - 22);
      // Central medallion diamond
      const cx = rug.x + rug.w / 2;
      const cy = rug.y + rug.h / 2;
      ctx.fillStyle = "#c89a56";
      ctx.beginPath();
      ctx.moveTo(cx, cy - rug.h * 0.22);
      ctx.lineTo(cx + rug.w * 0.16, cy);
      ctx.lineTo(cx, cy + rug.h * 0.22);
      ctx.lineTo(cx - rug.w * 0.16, cy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawDesk(ctx, d) {
      ctx.fillStyle = "#7b5633";
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeStyle = "#432c17";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(d.x, d.y, d.w, d.h);
      // Papers / tactical folder on desk
      ctx.fillStyle = "#e6dcc8";
      ctx.fillRect(d.x + 8, d.y + 7, 16, 12);
      ctx.fillStyle = "#3a4552";
      ctx.fillRect(d.x + d.w - 22, d.y + 9, 14, 10);
    }

    _drawCrate(ctx, c) {
      ctx.fillStyle = "#8a6842";
      ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.strokeStyle = "#4d361f";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(c.x, c.y, c.w, c.h);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + c.w, c.y + c.h);
      ctx.moveTo(c.x + c.w, c.y); ctx.lineTo(c.x, c.y + c.h);
      ctx.stroke();
      ctx.strokeStyle = "#b08c60";
      ctx.lineWidth = 1;
      ctx.strokeRect(c.x + 3, c.y + 3, c.w - 6, c.h - 6);
    }

    _drawBarrel(ctx, b) {
      ctx.fillStyle = "#5d4c3b";
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2d241b";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = "#8a755d";
      ctx.beginPath(); ctx.arc(b.x - 2, b.y - 2, b.r * 0.65, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2a231c";
      ctx.beginPath(); ctx.arc(b.x + 3, b.y - 3, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    _drawPickupTruck(ctx, v) {
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.angle);
      const hw = v.w / 2;
      const hh = v.h / 2;

      // Cast shadow
      ctx.fillStyle = "rgba(32, 22, 12, 0.42)";
      ctx.beginPath();
      ctx.roundRect(-hw + 10, -hh + 12, v.w, v.h, 8);
      ctx.fill();

      // Tires
      ctx.fillStyle = "#1b1e22";
      ctx.fillRect(-hw - 3, -hh + 14, 6, 22);
      ctx.fillRect(hw - 3, -hh + 14, 6, 22);
      ctx.fillRect(-hw - 3, hh - 38, 6, 22);
      ctx.fillRect(hw - 3, hh - 38, 6, 22);

      // Tan body
      ctx.fillStyle = "#c2a87e";
      ctx.strokeStyle = "#5b4a33";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-hw, -hh, v.w, v.h, 8);
      ctx.fill();
      ctx.stroke();

      // Truck bed (top/rear half)
      ctx.fillStyle = "#2a2c2e";
      ctx.fillRect(-hw + 5, -hh + 6, v.w - 10, v.h * 0.38);
      ctx.strokeStyle = "#484d52";
      ctx.lineWidth = 1;
      for (let rx = -hw + 10; rx < hw - 8; rx += 8) {
        ctx.beginPath(); ctx.moveTo(rx, -hh + 8); ctx.lineTo(rx, -hh + v.h * 0.38 + 4); ctx.stroke();
      }

      // Cab Roof
      ctx.fillStyle = "#d4be96";
      ctx.fillRect(-hw + 5, -hh + v.h * 0.44, v.w - 10, v.h * 0.25);
      ctx.strokeStyle = "#7a6649";
      ctx.strokeRect(-hw + 5, -hh + v.h * 0.44, v.w - 10, v.h * 0.25);

      // Windshield (front)
      ctx.fillStyle = "#263340";
      ctx.beginPath();
      ctx.moveTo(-hw + 6, -hh + v.h * 0.69);
      ctx.lineTo(hw - 6, -hh + v.h * 0.69);
      ctx.lineTo(hw - 9, -hh + v.h * 0.78);
      ctx.lineTo(-hw + 9, -hh + v.h * 0.78);
      ctx.closePath();
      ctx.fill();

      // Hood lines & Headlights
      ctx.fillStyle = "#fff5cc";
      ctx.fillRect(-hw + 5, hh - 5, 11, 4);
      ctx.fillRect(hw - 16, hh - 5, 11, 4);
      ctx.restore();
    }

    _drawPalm(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      // Shadow
      ctx.fillStyle = "rgba(35, 25, 12, 0.3)";
      ctx.beginPath(); ctx.arc(7, 9, p.r * 0.78, 0, Math.PI * 2); ctx.fill();
      // Fronds
      const fronds = 9;
      for (let i = 0; i < fronds; i++) {
        const a = (i / fronds) * Math.PI * 2 + 0.3;
        ctx.save();
        ctx.rotate(a);
        ctx.fillStyle = i % 2 === 0 ? "#485d30" : "#5c733b";
        ctx.beginPath();
        ctx.ellipse(p.r * 0.48, 0, p.r * 0.52, p.r * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#3a4b25";
      ctx.beginPath(); ctx.arc(0, 0, p.r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawVisionCone(ctx, en) {
      const fov = 0.96;
      const range = 205;
      const rays = 24;
      const startA = en.angle - fov / 2;
      const pts = [{ x: en.x, y: en.y }];
      for (let i = 0; i <= rays; i++) {
        const a = startA + (fov * i) / rays;
        pts.push(this.castVisionRay(en.x, en.y, a, range));
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();

      ctx.fillStyle = en.alert ? "rgba(235, 42, 42, 0.42)" : "rgba(218, 42, 42, 0.32)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 76, 76, 0.68)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Subtle red eye icon inside vision cone (matching 03a_blackwater_daylight.png)
      const midRay = this.castVisionRay(en.x, en.y, en.angle, 95);
      if (midRay.dist > 55) {
        const ex = en.x + Math.cos(en.angle) * (midRay.dist * 0.58);
        const ey = en.y + Math.sin(en.angle) * (midRay.dist * 0.58);
        ctx.strokeStyle = "rgba(180, 20, 20, 0.72)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ex - 9, ey);
        ctx.quadraticCurveTo(ex, ey - 7, ex + 9, ey);
        ctx.quadraticCurveTo(ex, ey + 7, ex - 9, ey);
        ctx.stroke();
        ctx.fillStyle = "rgba(180, 20, 20, 0.75)";
        ctx.beginPath();
        ctx.arc(ex, ey, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawTacticalOverlays(ctx, isPreview) {
      // Draw planned paths for all operators (or preview autoPlan)
      for (const op of this.operators) {
        if (!op.alive) continue;
        const pts =
          isPreview && op.path.length === 0 && this.mission.autoPlan
            ? this.mission.autoPlan.paths[op.id] || []
            : op.path;
        if (pts.length === 0) continue;

        ctx.save();
        ctx.strokeStyle = op.color;
        ctx.lineWidth = op.id === this.selectedOpId ? 5 : 4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.setLineDash([14, 9]);

        ctx.beginPath();
        ctx.moveTo(op.x, op.y);
        for (const p of pts) ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Arrowhead at end of path
        const last = pts[pts.length - 1];
        const prev = pts.length > 1 ? pts[pts.length - 2] : { x: op.x, y: op.y };
        const ang = Math.atan2(last.y - prev.y, last.x - prev.x);
        ctx.fillStyle = op.color;
        ctx.beginPath();
        ctx.moveTo(last.x + Math.cos(ang) * 8, last.y + Math.sin(ang) * 8);
        ctx.lineTo(last.x + Math.cos(ang + 2.45) * 14, last.y + Math.sin(ang + 2.45) * 14);
        ctx.lineTo(last.x + Math.cos(ang - 2.45) * 14, last.y + Math.sin(ang - 2.45) * 14);
        ctx.closePath();
        ctx.fill();

        // Sync badges along path
        for (const p of pts) {
          if (p.sync) {
            this._drawSyncBadge(ctx, p.x, p.y, p.sync);
          }
        }
        ctx.restore();
      }

      // Draw queued Flashbang / Smoke curved white arcs (matching 03a_blackwater_daylight.png)
      const throws =
        isPreview && this.queuedThrows.length === 0 && this.mission.autoPlan
          ? this.mission.autoPlan.throws || []
          : this.queuedThrows;

      for (const qt of throws) {
        if (qt.thrown) continue;
        const mx = (qt.fromX + qt.toX) / 2;
        const my = Math.min(qt.fromY, qt.toY) - 68;

        ctx.save();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3.2;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(qt.fromX, qt.fromY);
        ctx.quadraticCurveTo(mx, my, qt.toX, qt.toY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label pill at apex
        const lx = mx;
        const ly = my + 12;
        const txt = qt.type === "flash" ? "FLASHBANG" : "SMOKE";
        ctx.font = "800 11px sans-serif";
        const tw = ctx.measureText(txt).width + 14;
        ctx.fillStyle = "rgba(10, 17, 26, 0.88)";
        ctx.beginPath();
        ctx.roundRect(lx - tw / 2, ly - 10, tw, 20, 3);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(txt, lx, ly + 0.5);

        // Target grenade icon at landing point
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#0a111a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(qt.toX - 6, qt.toY - 8, 12, 16, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawSyncBadge(ctx, x, y, num) {
      const col = num === 1 ? "#2589ff" : "#f28c28";
      ctx.save();
      ctx.fillStyle = "#091019";
      ctx.beginPath();
      ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(num), x, y + 0.5);
      ctx.restore();
    }

    _drawHostage(ctx, h) {
      ctx.save();
      ctx.translate(h.x, h.y);
      // Pulsing beacon ring
      const col = h.secured ? "#38c96b" : "#f2c144";
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();

      // Kneeling VIP silhouette
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath(); ctx.arc(3, 4, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = h.secured ? "#2f7a4a" : "#3a5678";
      ctx.beginPath(); ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d9b08c";
      ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();

      // Label
      ctx.fillStyle = "rgba(10,17,26,0.9)";
      ctx.fillRect(-20, -30, 40, 13);
      ctx.fillStyle = col;
      ctx.font = "900 9px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(h.secured ? "SAFE" : h.name, 0, -23.5);
      ctx.restore();
    }

    _drawSoldier(ctx, u, isOp) {
      ctx.save();
      ctx.translate(u.x, u.y);

      // Selection ring for selected operator
      if (isOp && u.id === this.selectedOpId) {
        ctx.strokeStyle = u.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      // HVT gold ring
      if (!isOp && u.isHvt) {
        ctx.strokeStyle = "#f5bd42";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 19, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Shadow
      ctx.fillStyle = "rgba(25, 18, 10, 0.38)";
      ctx.beginPath();
      ctx.ellipse(4, 5, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(u.angle);
      const bob = Math.sin(u.walkPhase || 0) * 1.4;

      // Weapon barrel
      ctx.fillStyle = "#191e24";
      ctx.fillRect(6, 2, 16, 3.6);
      ctx.fillStyle = "#424c58";
      ctx.fillRect(4, 1.5, 9, 4.6);

      // Muzzle flash starburst
      if (u.muzzleTimer > 0) {
        ctx.fillStyle = "#fff4bd";
        ctx.beginPath();
        ctx.moveTo(22, 3.8);
        ctx.lineTo(35, -1);
        ctx.lineTo(29, 3.8);
        ctx.lineTo(35, 8.6);
        ctx.closePath();
        ctx.fill();
      }

      // Shoulders / Tactical Vest
      ctx.fillStyle = isOp ? u.gearTone : u.isHvt ? "#6e2626" : "#3a3532";
      ctx.strokeStyle = "#14181d";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(bob * 0.4, 0, 8.5, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Helmet / Head
      ctx.fillStyle = isOp ? (u.team === "blue" ? "#2e3f4f" : "#6b5f46") : u.isHvt ? "#8a2222" : "#282625";
      ctx.beginPath();
      ctx.arc(1, 0, 6.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Team color shoulder stripe for operators
      if (isOp) {
        ctx.fillStyle = u.color;
        ctx.fillRect(-3, -10, 4, 4);
        ctx.fillRect(-3, 6, 4, 4);
      }

      ctx.restore();

      // Operator holding sync badge indicator
      if (isOp && u.holdingSync) {
        this._drawSyncBadge(ctx, u.x, u.y - 24, u.holdingSync);
      }

      // Stunned dizzy stars over flashbanged enemies
      if (!isOp && u.stunTimer > 0) {
        const t = performance.now() * 0.008;
        ctx.fillStyle = "#fff380";
        for (let i = 0; i < 3; i++) {
          const a = t + (i * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.arc(u.x + Math.cos(a) * 11, u.y - 17 + Math.sin(a) * 4, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (!isOp && u.alert) {
        // Alert exclamation mark
        ctx.fillStyle = "#ff4444";
        ctx.font = "900 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", u.x, u.y - 18);
      }
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    new BlackwaterGame();
  });
})();
