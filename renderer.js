// Blackwater Mercs v3 (Style 3A) — High-Detail Procedural Canvas Renderer & Static Layer Caching
(function () {
  "use strict";

  const WORLD_W = 1200;
  const WORLD_H = 680;

  function makeRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  // --- High-Detail 128x128 Procedural Operator Portraits ---
  function makeDetailedPortrait(tpl) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");

    // Dark navy tactical studio backdrop with subtle rim vignette
    const bg = ctx.createRadialGradient(64, 48, 12, 64, 64, 82);
    bg.addColorStop(0, "#24374f");
    bg.addColorStop(0.65, "#111c2b");
    bg.addColorStop(1, "#070d15");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 128, 128);

    // Subtle tactical grid lines in background
    ctx.strokeStyle = "rgba(120, 170, 220, 0.06)";
    ctx.lineWidth = 1;
    for (let i = 16; i < 128; i += 16) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(128, i); ctx.stroke();
    }

    // Shoulders & Plate Carrier
    ctx.fillStyle = tpl.gearTone;
    ctx.beginPath();
    ctx.moveTo(10, 128);
    ctx.quadraticCurveTo(18, 86, 64, 84);
    ctx.quadraticCurveTo(110, 86, 118, 128);
    ctx.closePath();
    ctx.fill();

    // Shoulder pads + team patch
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(18, 98, 16, 22);
    ctx.fillRect(94, 98, 16, 22);
    ctx.fillStyle = tpl.color;
    ctx.fillRect(21, 102, 10, 6);
    ctx.fillRect(97, 102, 10, 6);

    // Plate carrier straps & MOLLE pouches
    ctx.fillStyle = "#1c242d";
    ctx.fillRect(38, 88, 12, 40);
    ctx.fillRect(78, 88, 12, 40);
    ctx.fillStyle = "#2b3540";
    ctx.fillRect(46, 102, 36, 26);
    ctx.strokeStyle = "#121820";
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 102, 36, 26);
    // Mag pouches
    for (let mx = 49; mx <= 71; mx += 11) {
      ctx.fillStyle = "#36424f";
      ctx.fillRect(mx, 108, 9, 18);
      ctx.strokeRect(mx, 108, 9, 18);
    }

    // Tactical shemagh / collar
    ctx.fillStyle = tpl.team === "blue" ? "#3c4a57" : "#7c6b4d";
    ctx.beginPath();
    ctx.ellipse(64, 86, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck & Face with directional shading
    ctx.fillStyle = tpl.skin;
    ctx.fillRect(52, 68, 24, 20);
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(64, 68, 12, 20);

    ctx.fillStyle = tpl.skin;
    ctx.beginPath();
    ctx.ellipse(64, 57, 22, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Directional face shadow (right side)
    ctx.fillStyle = "rgba(25, 14, 8, 0.22)";
    ctx.beginPath();
    ctx.ellipse(72, 59, 15, 22, 0, -Math.PI * 0.45, Math.PI * 0.52);
    ctx.fill();

    // Stubble / beard for Alpha, Bravo, Charlie
    if (tpl.id !== "delta") {
      ctx.fillStyle = "rgba(22, 16, 12, 0.34)";
      ctx.beginPath();
      ctx.arc(64, 62, 19, 0.14 * Math.PI, 0.86 * Math.PI);
      ctx.fill();
    }

    // Eyebrows, Eyes, Nose, Mouth
    ctx.fillStyle = "#181412";
    ctx.fillRect(49, 49, 11, 3);
    ctx.fillRect(68, 49, 11, 3);
    ctx.fillStyle = "#eef4fa";
    ctx.fillRect(51, 54, 8, 4);
    ctx.fillRect(69, 54, 8, 4);
    ctx.fillStyle = "#11161d";
    ctx.fillRect(54, 54, 4, 4);
    ctx.fillRect(72, 54, 4, 4);
    // Nose bridge highlight & shadow
    ctx.fillStyle = "rgba(255,245,235,0.22)";
    ctx.fillRect(62, 53, 3, 11);
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(61, 64, 6, 2.5);
    // Determined mouth
    ctx.fillStyle = "rgba(40, 22, 18, 0.65)";
    ctx.fillRect(57, 71, 14, 2.5);

    // Tactical Helmet (FAST helmet with rails & rim)
    const helmCol = tpl.team === "blue" ? "#334454" : "#6c5f46";
    const helmDark = tpl.team === "blue" ? "#1e2933" : "#453c2b";
    const hg = ctx.createLinearGradient(34, 20, 94, 52);
    hg.addColorStop(0, helmCol);
    hg.addColorStop(1, helmDark);
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(64, 47, 28, Math.PI, 0);
    ctx.lineTo(94, 53);
    ctx.quadraticCurveTo(64, 41, 34, 53);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#10161e";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Helmet NVG shroud + tactical goggles pushed up on brow
    ctx.fillStyle = "#182028";
    ctx.fillRect(57, 21, 14, 13);
    ctx.strokeStyle = "#52657a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(57, 21, 14, 13);

    // Goggles on helmet brow for Alpha/Delta
    if (tpl.id === "alpha" || tpl.id === "delta") {
      ctx.fillStyle = "#1d2732";
      ctx.beginPath();
      ctx.roundRect(42, 33, 44, 11, 4);
      ctx.fill();
      ctx.fillStyle = "#487496";
      ctx.fillRect(46, 35, 16, 7);
      ctx.fillRect(66, 35, 16, 7);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fillRect(48, 36, 6, 2);
      ctx.fillRect(68, 36, 6, 2);
    }

    // Comms headset cups + boom mic
    ctx.fillStyle = "#1c242c";
    ctx.beginPath();
    ctx.roundRect(33, 49, 8, 20, 3);
    ctx.roundRect(87, 49, 8, 20, 3);
    ctx.fill();
    ctx.strokeStyle = "#121820";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(38, 65);
    ctx.quadraticCurveTo(46, 74, 58, 73);
    ctx.stroke();

    // Subtle team-colored rim frame
    ctx.strokeStyle = tpl.color;
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, 125, 125);
    return c.toDataURL();
  }

  // --- Static Layer Pre-Renderer (Ground + Props + Vehicles + Textured Adobe Walls) ---
  class TacticalRenderer {
    constructor() {
      this.cachedMissionId = -1;
      this.cachedDpr = 0;
      this.groundCanvas = null;
      this.wallCanvas = null;
    }

    ensureMissionCache(mission, dpr) {
      const qDpr = Math.min(Math.max(dpr || 2, 2.25), 2.5);
      if (this.cachedMissionId === mission.id && this.cachedDpr === qDpr && this.groundCanvas && this.wallCanvas) {
        return;
      }
      this.cachedMissionId = mission.id;
      this.cachedDpr = qDpr;

      this.groundCanvas = document.createElement("canvas");
      this.groundCanvas.width = Math.round(WORLD_W * qDpr);
      this.groundCanvas.height = Math.round(WORLD_H * qDpr);
      const gctx = this.groundCanvas.getContext("2d");
      gctx.setTransform(qDpr, 0, 0, qDpr, 0, 0);

      this.wallCanvas = document.createElement("canvas");
      this.wallCanvas.width = Math.round(WORLD_W * qDpr);
      this.wallCanvas.height = Math.round(WORLD_H * qDpr);
      const wctx = this.wallCanvas.getContext("2d");
      wctx.setTransform(qDpr, 0, 0, qDpr, 0, 0);

      this._bakeStaticGround(gctx, mission);
      this._bakeStaticWalls(wctx, mission);
    }

    _bakeStaticGround(ctx, mission) {
      const rand = makeRand(4217 + mission.id * 313);
      const theme = mission.theme || "daylight";
      const cb = mission.compoundBounds;

      // 1. Rich Sunlit Desert Base Gradient
      const g = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      if (theme === "dusk") {
        g.addColorStop(0, "#d99d62");
        g.addColorStop(0.5, "#c2814b");
        g.addColorStop(1, "#9a5f35");
      } else if (theme === "bunker") {
        g.addColorStop(0, "#c8b99d");
        g.addColorStop(0.5, "#b3a286");
        g.addColorStop(1, "#9a8a6f");
      } else {
        g.addColorStop(0, "#dfc296");
        g.addColorStop(0.5, "#cfa978");
        g.addColorStop(1, "#bc9564");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // 2. Wind-blown Desert Sand Ripples (organic wavy bands outside & inside courtyard)
      ctx.save();
      for (let y = 10; y < WORLD_H; y += 16) {
        ctx.strokeStyle = y % 32 === 10 ? "rgba(255, 244, 222, 0.14)" : "rgba(112, 78, 42, 0.10)";
        ctx.lineWidth = 3 + rand() * 3;
        ctx.beginPath();
        ctx.moveTo(0, y);
        for (let x = 0; x <= WORLD_W; x += 60) {
          const wave = Math.sin(x * 0.014 + y * 0.04) * 5 + (rand() - 0.5) * 2.5;
          ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 3. Organic Soil/Gravel Patches & Fine Sand Grain
      for (let i = 0; i < 65; i++) {
        const px = rand() * WORLD_W, py = rand() * WORLD_H;
        const rx = 20 + rand() * 55, ry = 12 + rand() * 34;
        ctx.fillStyle = rand() > 0.5 ? "rgba(110, 78, 45, 0.09)" : "rgba(255, 240, 210, 0.08)";
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 5500; i++) {
        const x = rand() * WORLD_W, y = rand() * WORLD_H;
        const sz = 1 + rand() * 2.2;
        ctx.fillStyle = rand() > 0.48 ? "rgba(255,246,225,0.16)" : "rgba(82,56,30,0.14)";
        ctx.fillRect(x, y, sz, sz);
      }

      // 4. Compound Interior Flooring (Packed Courtyard Dirt + Textured Stone Tile / Wood / Concrete)
      ctx.save();
      ctx.fillStyle = theme === "bunker" ? "#8b8d8f" : theme === "dusk" ? "#aa7c52" : "#b99a70";
      ctx.fillRect(cb.x, cb.y, cb.w, cb.h);

      // Textured stone/concrete tiles with slight per-tile tonal variation & mortar lines
      const tile = theme === "bunker" ? 44 : 34;
      for (let ty = cb.y; ty < cb.y + cb.h; ty += tile) {
        for (let tx = cb.x; tx < cb.x + cb.w; tx += tile) {
          const v = (rand() - 0.5) * 16;
          ctx.fillStyle = v > 0
            ? `rgba(255, 244, 224, ${(v / 140).toFixed(3)})`
            : `rgba(52, 36, 20, ${(-v / 120).toFixed(3)})`;
          ctx.fillRect(tx + 1, ty + 1, Math.min(tile - 2, cb.x + cb.w - tx - 1), Math.min(tile - 2, cb.y + cb.h - ty - 1));
        }
      }
      ctx.strokeStyle = theme === "bunker" ? "rgba(38, 42, 46, 0.22)" : "rgba(88, 64, 38, 0.14)";
      ctx.lineWidth = 1;
      for (let x = cb.x; x <= cb.x + cb.w; x += tile) {
        ctx.beginPath(); ctx.moveTo(x, cb.y); ctx.lineTo(x, cb.y + cb.h); ctx.stroke();
      }
      for (let y = cb.y; y <= cb.y + cb.h; y += tile) {
        ctx.beginPath(); ctx.moveTo(cb.x, y); ctx.lineTo(cb.x + cb.w, y); ctx.stroke();
      }

      // Wood plank flooring patches under rugs / desks for room variety
      for (const rug of mission.props.rugs || []) {
        const pad = 22;
        const rx = clamp(rug.x - pad, cb.x + 12, cb.x + cb.w - 40);
        const ry = clamp(rug.y - pad, cb.y + 12, cb.y + cb.h - 40);
        const rw = Math.min(rug.w + pad * 2, cb.x + cb.w - rx - 12);
        const rh = Math.min(rug.h + pad * 2, cb.y + cb.h - ry - 12);
        ctx.fillStyle = "rgba(118, 84, 52, 0.36)";
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = "rgba(62, 40, 20, 0.22)";
        ctx.lineWidth = 1;
        for (let py = ry; py < ry + rh; py += 9) {
          ctx.beginPath(); ctx.moveTo(rx, py); ctx.lineTo(rx + rw, py); ctx.stroke();
        }
      }

      // Subtle dusty sand drift inside compound courtyard & doorways
      for (let i = 0; i < 40; i++) {
        const sx = cb.x + rand() * cb.w, sy = cb.y + rand() * cb.h;
        ctx.fillStyle = "rgba(218, 188, 145, 0.14)";
        ctx.beginPath();
        ctx.ellipse(sx, sy, 18 + rand() * 44, 10 + rand() * 24, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 5. Tire Tracks curving toward vehicles & Footprints near spawns
      for (const v of mission.props.vehicles || []) {
        this._drawTireTracks(ctx, v);
      }
      for (const sp of mission.spawns || []) {
        this._drawFootprints(ctx, sp.x, sp.y, sp.angle);
      }

      // 6. High-Detail Persian Rugs (with woven fringe & intricate medallion)
      for (const rug of mission.props.rugs || []) {
        this._drawDetailedRug(ctx, rug);
      }

      // 7. Deep Directional Sun Shadows (Wall-Height + Ambient Occlusion)
      ctx.save();
      // Soft wide wall-height shadow (bottom-right)
      ctx.fillStyle = "rgba(28, 18, 8, 0.36)";
      for (const w of mission.walls) {
        ctx.beginPath();
        ctx.moveTo(w.x + w.w, w.y);
        ctx.lineTo(w.x + w.w + 17, w.y + 20);
        ctx.lineTo(w.x + w.w + 17, w.y + w.h + 20);
        ctx.lineTo(w.x + 17, w.y + w.h + 20);
        ctx.lineTo(w.x, w.y + w.h);
        ctx.closePath();
        ctx.fill();
      }
      // Tighter ambient occlusion right next to wall base
      ctx.fillStyle = "rgba(20, 13, 6, 0.24)";
      for (const w of mission.walls) {
        ctx.fillRect(w.x + 4, w.y + 5, w.w + 2, w.h + 2);
      }
      ctx.restore();

      // 8. Scattered Desert Pebbles, Dry Scrub Tufts & Rocks
      for (let i = 0; i < 95; i++) {
        const px = rand() * WORLD_W, py = rand() * WORLD_H;
        const inComp = px > cb.x + 10 && px < cb.x + cb.w - 10 && py > cb.y + 10 && py < cb.y + cb.h - 10;
        if (inComp && rand() < 0.72) continue;
        const r = 1.5 + rand() * 3.2;
        ctx.fillStyle = "rgba(38, 26, 14, 0.28)";
        ctx.beginPath(); ctx.ellipse(px + 2, py + 2.5, r, r * 0.7, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = rand() > 0.5 ? "#9a8262" : "#b59d7c";
        ctx.beginPath(); ctx.ellipse(px, py, r, r * 0.72, 0.2, 0, Math.PI * 2); ctx.fill();
      }

      // Small desert scrub tufts outside compound
      for (let i = 0; i < 24; i++) {
        const sx = rand() * WORLD_W, sy = rand() * WORLD_H;
        if (sx > cb.x - 16 && sx < cb.x + cb.w + 16 && sy > cb.y - 16 && sy < cb.y + cb.h + 16) continue;
        this._drawDesertScrub(ctx, sx, sy, 6 + rand() * 7, rand);
      }

      for (const r of mission.props.rocks || []) {
        this._drawDetailedRock(ctx, r);
      }

      // 9. Extra Environmental Dressing (Sandbags, Cots, Satellite Dish) in safe corners
      this._drawAutoCompoundDressing(ctx, mission, rand);

      // 10. Detailed Props (Desks with chairs/papers, Slatted Crates with stencils, Ribbed Barrels, Vehicles)
      for (const d of mission.props.desks || []) this._drawDetailedDesk(ctx, d);
      for (const c of mission.props.crates || []) this._drawDetailedCrate(ctx, c, rand);
      for (const b of mission.props.barrels || []) this._drawDetailedBarrel(ctx, b);
      for (const v of mission.props.vehicles || []) this._drawDetailedPickup(ctx, v);
    }

    _bakeStaticWalls(ctx, mission) {
      const rand = makeRand(9103 + mission.id * 179);
      const isBunker = mission.theme === "bunker";
      const isDusk = mission.theme === "dusk";

      for (const w of mission.walls) {
        this._drawTexturedAdobeWall(ctx, w, isBunker, isDusk, rand);
      }
    }

    _drawTexturedAdobeWall(ctx, w, isBunker, isDusk, rand) {
      const topCol = isBunker ? "#a8adb2" : isDusk ? "#d2b184" : "#dac49c";
      const sideCol = isBunker ? "#6b7278" : isDusk ? "#8c6945" : "#987f5a";
      const hiCol = isBunker ? "#d2d7dc" : isDusk ? "#ebd2aa" : "#efe0c2";
      const lineCol = isBunker ? "#3d4349" : "#5e4930";

      // Base top cap
      ctx.fillStyle = topCol;
      ctx.fillRect(w.x, w.y, w.w, w.h);

      // Mottled plaster texture patches along wall
      const horiz = w.w >= w.h;
      const len = horiz ? w.w : w.h;
      const steps = Math.max(2, Math.floor(len / 22));
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const px = horiz ? w.x + t * w.w : w.x + 2;
        const py = horiz ? w.y + 2 : w.y + t * w.h;
        const pw = horiz ? Math.min(20, w.w - t * w.w - 2) : w.w - 4;
        const ph = horiz ? w.h - 6 : Math.min(20, w.h - t * w.h - 2);
        if (pw <= 1 || ph <= 1) continue;

        ctx.fillStyle = rand() > 0.5 ? "rgba(255, 246, 226, 0.14)" : "rgba(92, 68, 40, 0.14)";
        ctx.fillRect(px, py, pw, ph);

        // Occasional exposed mudbrick / stone spot
        if (rand() < 0.28) {
          ctx.fillStyle = isBunker ? "rgba(75, 80, 86, 0.45)" : "rgba(136, 98, 62, 0.42)";
          ctx.fillRect(px + 3, py + 2, Math.min(7, pw - 2), Math.min(4, ph - 1));
          ctx.fillRect(px + 6, py + 7, Math.min(6, pw - 4), Math.min(3.5, Math.max(1, ph - 6)));
        }

        // Occasional hairline adobe crack
        if (rand() < 0.34) {
          ctx.strokeStyle = "rgba(62, 46, 28, 0.42)";
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(px + 4, py + 2);
          ctx.lineTo(px + 7 + rand() * 4, py + 5 + rand() * 4);
          ctx.lineTo(px + 5 + rand() * 6, py + Math.min(ph, 11));
          ctx.stroke();
        }
      }

      // Deep 2.5D south & east vertical wall face
      ctx.fillStyle = sideCol;
      ctx.fillRect(w.x, w.y + w.h - 5.5, w.w, 5.5);
      ctx.fillRect(w.x + w.w - 5.5, w.y, 5.5, w.h);

      // Sunlit top & west bevel highlight
      ctx.fillStyle = hiCol;
      ctx.fillRect(w.x, w.y, w.w, 2.5);
      ctx.fillRect(w.x, w.y, 2.5, w.h);

      // Subtle masonry joint ticks along cap
      ctx.strokeStyle = "rgba(74, 56, 36, 0.25)";
      ctx.lineWidth = 1;
      if (horiz) {
        for (let x = w.x + 28; x < w.x + w.w - 10; x += 32) {
          ctx.beginPath(); ctx.moveTo(x, w.y + 1); ctx.lineTo(x, w.y + w.h - 5); ctx.stroke();
        }
      } else {
        for (let y = w.y + 28; y < w.y + w.h - 10; y += 32) {
          ctx.beginPath(); ctx.moveTo(w.x + 1, y); ctx.lineTo(w.x + w.w - 5, y); ctx.stroke();
        }
      }

      // Crisp exterior outline
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 1.3;
      ctx.strokeRect(w.x + 0.5, w.y + 0.5, w.w - 1, w.h - 1);
    }

    _drawTireTracks(ctx, v) {
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.angle);
      ctx.strokeStyle = "rgba(88, 62, 34, 0.17)";
      ctx.lineWidth = 7;
      ctx.setLineDash([5, 4]);
      const hw = v.w / 2 - 5;
      ctx.beginPath();
      ctx.moveTo(-hw, v.h * 0.4); ctx.quadraticCurveTo(-hw - 8, v.h * 1.05, -hw - 26, v.h * 1.55);
      ctx.moveTo(hw, v.h * 0.4); ctx.quadraticCurveTo(hw - 8, v.h * 1.05, hw - 26, v.h * 1.55);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    _drawFootprints(ctx, sx, sy, angle) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle);
      ctx.fillStyle = "rgba(80, 56, 30, 0.22)";
      for (let i = -3; i <= 0; i++) {
        ctx.beginPath();
        ctx.ellipse(i * 11, (i % 2 === 0 ? -3.5 : 3.5), 3.4, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawDesertScrub(ctx, x, y, r, rand) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "rgba(35, 24, 12, 0.24)";
      ctx.beginPath(); ctx.ellipse(3, 4, r * 0.9, r * 0.65, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + rand() * 0.5;
        ctx.fillStyle = i % 2 === 0 ? "#666b3c" : "#807a47";
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.48, r * 0.2, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawDetailedRock(ctx, r) {
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.fillStyle = "rgba(32, 22, 10, 0.34)";
      ctx.beginPath(); ctx.ellipse(5, 6, r.r * 1.05, r.r * 0.75, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#8c7557";
      ctx.beginPath();
      ctx.moveTo(-r.r, 0); ctx.lineTo(-r.r * 0.55, -r.r * 0.75);
      ctx.lineTo(r.r * 0.6, -r.r * 0.65); ctx.lineTo(r.r, r.r * 0.15);
      ctx.lineTo(r.r * 0.4, r.r * 0.75); ctx.lineTo(-r.r * 0.65, r.r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#b89f7c";
      ctx.beginPath();
      ctx.moveTo(-r.r * 0.75, -r.r * 0.1); ctx.lineTo(-r.r * 0.45, -r.r * 0.62);
      ctx.lineTo(r.r * 0.42, -r.r * 0.48); ctx.lineTo(0, r.r * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#52412d"; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    }

    _drawAutoCompoundDressing(ctx, mission, rand) {
      const cb = mission.compoundBounds;
      // Sandbag emplacement outside top-left or bottom-right corner of compound
      this._drawSandbagArc(ctx, cb.x - 16, cb.y + 72, 0.15);
      this._drawSandbagArc(ctx, cb.x + cb.w + 16, cb.y + cb.h - 90, Math.PI + 0.15);

      // Rooftop/Corner Satellite Dish mounted near NE wall corner
      ctx.save();
      ctx.translate(cb.x + cb.w - 18, cb.y + 18);
      ctx.fillStyle = "rgba(25, 18, 10, 0.35)";
      ctx.beginPath(); ctx.arc(5, 6, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#cbd2d9";
      ctx.strokeStyle = "#5a636d";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eef2f6";
      ctx.beginPath(); ctx.arc(-3, -3, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#3a424a"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-6, 6); ctx.lineTo(4, -4); ctx.stroke();
      ctx.fillStyle = "#2b323a";
      ctx.beginPath(); ctx.arc(4, -4, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Subtle shaded awning strip along part of north courtyard wall on daylight/dusk maps
      if (mission.theme !== "bunker") {
        const ax = cb.x + cb.w * 0.36;
        const ay = cb.y + 18;
        ctx.save();
        ctx.fillStyle = "rgba(28, 18, 8, 0.28)";
        ctx.fillRect(ax + 8, ay + 10, 74, 24);
        ctx.fillStyle = mission.theme === "dusk" ? "#8c3d2b" : "#9c7448";
        ctx.fillRect(ax, ay, 74, 22);
        ctx.strokeStyle = "rgba(255, 238, 210, 0.26)";
        ctx.lineWidth = 4;
        for (let sx = ax + 7; sx < ax + 72; sx += 14) {
          ctx.beginPath(); ctx.moveTo(sx, ay); ctx.lineTo(sx, ay + 22); ctx.stroke();
        }
        ctx.strokeStyle = "#4c3620"; ctx.lineWidth = 1.2;
        ctx.strokeRect(ax, ay, 74, 22);
        ctx.restore();
      }
      void rand;
    }

    _drawSandbagArc(ctx, x, y, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      for (let i = -1; i <= 1; i++) {
        const by = i * 13;
        ctx.fillStyle = "rgba(28, 18, 8, 0.32)";
        ctx.beginPath(); ctx.roundRect(-4, by - 4, 14, 11, 4); ctx.fill();
        ctx.fillStyle = "#b59b74";
        ctx.strokeStyle = "#665339";
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(-7, by - 6, 14, 11, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,244,224,0.28)";
        ctx.fillRect(-5, by - 4, 9, 3);
      }
      ctx.restore();
    }

    _drawDetailedRug(ctx, rug) {
      ctx.save();
      // Woven end fringes
      ctx.strokeStyle = "#dfcaa0";
      ctx.lineWidth = 1.4;
      for (let y = rug.y + 4; y < rug.y + rug.h - 2; y += 5) {
        ctx.beginPath();
        ctx.moveTo(rug.x - 5, y); ctx.lineTo(rug.x, y);
        ctx.moveTo(rug.x + rug.w, y); ctx.lineTo(rug.x + rug.w + 5, y);
        ctx.stroke();
      }

      // Main field
      ctx.fillStyle = rug.color;
      ctx.fillRect(rug.x, rug.y, rug.w, rug.h);

      // Subtle weave lines
      ctx.strokeStyle = "rgba(0, 0, 0, 0.12)";
      ctx.lineWidth = 1;
      for (let y = rug.y + 3; y < rug.y + rug.h; y += 4) {
        ctx.beginPath(); ctx.moveTo(rug.x, y); ctx.lineTo(rug.x + rug.w, y); ctx.stroke();
      }

      // Outer gold border + geometric inner frame
      ctx.strokeStyle = "#d9b473";
      ctx.lineWidth = 3.2;
      ctx.strokeRect(rug.x + 5, rug.y + 5, rug.w - 10, rug.h - 10);
      ctx.strokeStyle = "#411414";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rug.x + 11, rug.y + 11, rug.w - 22, rug.h - 22);
      ctx.strokeStyle = "#c89a56";
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(rug.x + 15, rug.y + 15, rug.w - 30, rug.h - 30);
      ctx.setLineDash([]);

      // Ornate central diamond medallion
      const cx = rug.x + rug.w / 2, cy = rug.y + rug.h / 2;
      ctx.fillStyle = "#c89a56";
      ctx.beginPath();
      ctx.moveTo(cx, cy - rug.h * 0.25); ctx.lineTo(cx + rug.w * 0.19, cy);
      ctx.lineTo(cx, cy + rug.h * 0.25); ctx.lineTo(cx - rug.w * 0.19, cy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#4c1717";
      ctx.beginPath();
      ctx.moveTo(cx, cy - rug.h * 0.14); ctx.lineTo(cx + rug.w * 0.1, cy);
      ctx.lineTo(cx, cy + rug.h * 0.14); ctx.lineTo(cx - rug.w * 0.1, cy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ebd09c";
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawDetailedDesk(ctx, d) {
      ctx.save();
      // Drop shadow
      ctx.fillStyle = "rgba(28, 18, 8, 0.36)";
      ctx.fillRect(d.x + 7, d.y + 9, d.w, d.h);

      // Office chair tucked behind desk
      ctx.fillStyle = "#2d343d";
      ctx.strokeStyle = "#14181e";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(d.x + d.w * 0.35, d.y + d.h - 3, 18, 12, 4);
      ctx.fill(); ctx.stroke();

      // Wood desk surface with plank lines
      ctx.fillStyle = "#7d5632";
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.fillStyle = "#966a41";
      ctx.fillRect(d.x, d.y, d.w, 4);
      ctx.strokeStyle = "rgba(52, 32, 16, 0.35)";
      ctx.lineWidth = 1;
      for (let py = d.y + 9; py < d.y + d.h; py += 9) {
        ctx.beginPath(); ctx.moveTo(d.x, py); ctx.lineTo(d.x + d.w, py); ctx.stroke();
      }
      ctx.strokeStyle = "#3c2613";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(d.x, d.y, d.w, d.h);

      // Tactical map / papers + closed laptop + mug
      ctx.fillStyle = "#ede3ce";
      ctx.save();
      ctx.translate(d.x + 16, d.y + 16);
      ctx.rotate(-0.14);
      ctx.fillRect(-9, -6, 18, 13);
      ctx.strokeStyle = "#8a7c66"; ctx.lineWidth = 0.7; ctx.strokeRect(-9, -6, 18, 13);
      ctx.restore();

      ctx.fillStyle = "#2a333e";
      ctx.fillRect(d.x + d.w - 24, d.y + 9, 16, 12);
      ctx.fillStyle = "#4d647d";
      ctx.fillRect(d.x + d.w - 22, d.y + 11, 12, 7);

      ctx.fillStyle = "#d8d0c0";
      ctx.beginPath(); ctx.arc(d.x + d.w - 10, d.y + d.h - 8, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawDetailedCrate(ctx, c, rand) {
      ctx.save();
      ctx.fillStyle = "rgba(28, 18, 8, 0.36)";
      ctx.fillRect(c.x + 7, c.y + 9, c.w, c.h);

      ctx.fillStyle = "#8c6942";
      ctx.fillRect(c.x, c.y, c.w, c.h);

      // Slatted wood planks
      ctx.strokeStyle = "rgba(56, 38, 20, 0.45)";
      ctx.lineWidth = 1;
      for (let py = c.y + 7; py < c.y + c.h; py += 7) {
        ctx.beginPath(); ctx.moveTo(c.x + 2, py); ctx.lineTo(c.x + c.w - 2, py); ctx.stroke();
      }
      // Sunlit top highlight & shaded south/east rim
      ctx.fillStyle = "#b58f61";
      ctx.fillRect(c.x, c.y, c.w, 3);
      ctx.fillRect(c.x, c.y, 3, c.h);
      ctx.fillStyle = "#614628";
      ctx.fillRect(c.x, c.y + c.h - 3.5, c.w, 3.5);
      ctx.fillRect(c.x + c.w - 3.5, c.y, 3.5, c.h);

      // Diagonal wooden brace & corner metal brackets
      ctx.strokeStyle = "#4d351d";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(c.x + 0.5, c.y + 0.5, c.w - 1, c.h - 1);
      ctx.strokeRect(c.x + 4, c.y + 4, c.w - 8, c.h - 8);
      ctx.beginPath();
      ctx.moveTo(c.x + 4, c.y + 4); ctx.lineTo(c.x + c.w - 4, c.y + c.h - 4);
      ctx.stroke();

      ctx.fillStyle = "#3c4248";
      ctx.fillRect(c.x + 1, c.y + 1, 4, 4);
      ctx.fillRect(c.x + c.w - 5, c.y + 1, 4, 4);
      ctx.fillRect(c.x + 1, c.y + c.h - 5, 4, 4);
      ctx.fillRect(c.x + c.w - 5, c.y + c.h - 5, 4, 4);

      // Subtle military stencil
      if (c.w >= 36 && rand() > 0.35) {
        ctx.fillStyle = "rgba(40, 28, 16, 0.55)";
        ctx.font = "900 7px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("7.62", c.x + c.w / 2, c.y + c.h / 2 + 2.5);
      }
      ctx.restore();
    }

    _drawDetailedBarrel(ctx, b) {
      ctx.save();
      ctx.fillStyle = "rgba(28, 18, 8, 0.38)";
      ctx.beginPath(); ctx.arc(b.x + 6, b.y + 8, b.r, 0, Math.PI * 2); ctx.fill();

      const g = ctx.createRadialGradient(b.x - 4, b.y - 4, 2, b.x, b.y, b.r);
      g.addColorStop(0, "#8f7d67");
      g.addColorStop(0.7, "#5b4c3c");
      g.addColorStop(1, "#382e24");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#261f18"; ctx.lineWidth = 1.6; ctx.stroke();

      // Inner metallic rim & bung caps
      ctx.strokeStyle = "rgba(235, 220, 195, 0.35)";
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.78, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = "#26201a";
      ctx.beginPath(); ctx.arc(b.x + 4, b.y - 3, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x - 4, b.y + 3, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawDetailedPickup(ctx, v) {
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.rotate(v.angle);
      const hw = v.w / 2, hh = v.h / 2;

      // Deep directional sun shadow + tight ambient occlusion
      ctx.fillStyle = "rgba(24, 15, 7, 0.42)";
      ctx.beginPath(); ctx.roundRect(-hw + 12, -hh + 15, v.w + 2, v.h + 2, 9); ctx.fill();
      ctx.fillStyle = "rgba(20, 12, 6, 0.32)";
      ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, v.w, v.h, 8); ctx.fill();

      // Treaded Tires
      ctx.fillStyle = "#171a1e";
      const wheels = [[-hw - 3.5, -hh + 15], [hw - 2.5, -hh + 15], [-hw - 3.5, hh - 37], [hw - 2.5, hh - 37]];
      for (const [wx, wy] of wheels) {
        ctx.fillRect(wx, wy, 6, 22);
        ctx.fillStyle = "#2e343c";
        ctx.fillRect(wx + 1, wy + 4, 4, 3);
        ctx.fillRect(wx + 1, wy + 13, 4, 3);
        ctx.fillStyle = "#171a1e";
      }

      // Front Steel Bullbar / Bumper
      ctx.fillStyle = "#2d3238";
      ctx.beginPath(); ctx.roundRect(-hw + 2, hh - 3, v.w - 4, 6, 2); ctx.fill();

      // Sculpted Desert Tan Metallic Body
      const bodyG = ctx.createLinearGradient(-hw, 0, hw, 0);
      bodyG.addColorStop(0, "#d7c199");
      bodyG.addColorStop(0.35, "#c9b084");
      bodyG.addColorStop(0.8, "#b0966c");
      bodyG.addColorStop(1, "#8f7854");
      ctx.fillStyle = bodyG;
      ctx.strokeStyle = "#4d3e2a";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-hw, -hh, v.w, v.h, 8); ctx.fill(); ctx.stroke();

      // Side Mirrors
      ctx.fillStyle = "#3a352e";
      ctx.fillRect(-hw - 5, -hh + v.h * 0.63, 5, 7);
      ctx.fillRect(hw, -hh + v.h * 0.63, 5, 7);

      // Truck Bed with ribbed liner + cargo (ammo crate + spare tire)
      const bedY = -hh + 6, bedH = v.h * 0.38;
      ctx.fillStyle = "#24272b";
      ctx.fillRect(-hw + 5, bedY, v.w - 10, bedH);
      ctx.strokeStyle = "#3a3f46"; ctx.lineWidth = 1;
      for (let rx = -hw + 9; rx < hw - 7; rx += 6) {
        ctx.beginPath(); ctx.moveTo(rx, bedY + 2); ctx.lineTo(rx, bedY + bedH - 2); ctx.stroke();
      }
      // Cargo inside truck bed
      ctx.fillStyle = "#7a5b39"; ctx.strokeStyle = "#3d2b18"; ctx.lineWidth = 1;
      ctx.fillRect(-hw + 8, bedY + 6, 18, 16); ctx.strokeRect(-hw + 8, bedY + 6, 18, 16);
      ctx.fillStyle = "#191c20";
      ctx.beginPath(); ctx.arc(hw - 16, bedY + bedH - 13, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6c727a";
      ctx.beginPath(); ctx.arc(hw - 16, bedY + bedH - 13, 4, 0, Math.PI * 2); ctx.fill();

      // Rear Cab Window
      ctx.fillStyle = "#1f2a36";
      ctx.fillRect(-hw + 7, -hh + v.h * 0.44, v.w - 14, 4);

      // Cab Roof with sunlit bevel & rack bars
      ctx.fillStyle = "#dec9a1";
      ctx.fillRect(-hw + 5, -hh + v.h * 0.47, v.w - 10, v.h * 0.22);
      ctx.strokeStyle = "#7c6749"; ctx.lineWidth = 1.2;
      ctx.strokeRect(-hw + 5, -hh + v.h * 0.47, v.w - 10, v.h * 0.22);

      // Tinted Windshield with Diagonal Sky Reflection & Wipers
      const wsY = -hh + v.h * 0.69, wsH = v.h * 0.11;
      ctx.fillStyle = "#1e2c3a";
      ctx.beginPath();
      ctx.moveTo(-hw + 6, wsY); ctx.lineTo(hw - 6, wsY);
      ctx.lineTo(hw - 9, wsY + wsH); ctx.lineTo(-hw + 9, wsY + wsH);
      ctx.closePath();
      ctx.fill();
      // Glass specular reflection streak
      ctx.fillStyle = "rgba(175, 222, 255, 0.26)";
      ctx.beginPath();
      ctx.moveTo(-hw + 11, wsY + 1); ctx.lineTo(-hw + 22, wsY + 1);
      ctx.lineTo(-hw + 16, wsY + wsH - 1); ctx.lineTo(-hw + 10, wsY + wsH - 1);
      ctx.closePath();
      ctx.fill();

      // Hood Crease Lines, Dust Scuff & Headlights / Taillights
      ctx.strokeStyle = "rgba(82, 64, 40, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-hw + 13, wsY + wsH + 2); ctx.lineTo(-hw + 11, hh - 6);
      ctx.moveTo(hw - 13, wsY + wsH + 2); ctx.lineTo(hw - 11, hh - 6);
      ctx.stroke();

      // Subtle desert dust streak on hood
      ctx.fillStyle = "rgba(210, 178, 132, 0.22)";
      ctx.beginPath(); ctx.ellipse(4, hh - 16, 12, 5, 0.2, 0, Math.PI * 2); ctx.fill();

      // Headlights & Red Taillights
      ctx.fillStyle = "#fff6cc";
      ctx.fillRect(-hw + 5, hh - 5, 11, 3.8);
      ctx.fillRect(hw - 16, hh - 5, 11, 3.8);
      ctx.fillStyle = "#c9322c";
      ctx.fillRect(-hw + 5, -hh + 1.5, 9, 3);
      ctx.fillRect(hw - 14, -hh + 1.5, 9, 3);
      ctx.restore();
    }

    // --- Detailed Dynamic Doors (Wood Planks + Hinges + Handle, or Steel Rivets) ---
    drawDetailedDoor(ctx, d) {
      if (d.blown) {
        ctx.fillStyle = "#5c3f24";
        ctx.fillRect(d.x + 4, d.y + 4, 9, 3);
        ctx.fillRect(d.x + d.w - 13, d.y + d.h - 7, 10, 3);
        ctx.fillStyle = "#8a623c";
        ctx.fillRect(d.x + d.w * 0.4, d.y + d.h * 0.3, 7, 2.5);
        return;
      }
      ctx.save();
      if (d.open) {
        ctx.fillStyle = "#7d5532"; ctx.strokeStyle = "#3a2514"; ctx.lineWidth = 1.3;
        if (d.orientation === "h") {
          ctx.fillRect(d.x, d.y - d.w * 0.72, 7.5, d.w * 0.72);
          ctx.strokeRect(d.x, d.y - d.w * 0.72, 7.5, d.w * 0.72);
        } else {
          ctx.fillRect(d.x + d.w, d.y, d.h * 0.72, 7.5);
          ctx.strokeRect(d.x + d.w, d.y, d.h * 0.72, 7.5);
        }
      } else {
        // Closed door frame + leaf
        ctx.fillStyle = d.reinforced ? "#55606b" : "#7c522f";
        ctx.fillRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);

        if (d.reinforced) {
          // Steel hazard stripe & rivets
          ctx.strokeStyle = "#d99834"; ctx.lineWidth = 2.4;
          ctx.beginPath();
          if (d.orientation === "h") { ctx.moveTo(d.x + 5, d.y + d.h / 2); ctx.lineTo(d.x + d.w - 5, d.y + d.h / 2); }
          else { ctx.moveTo(d.x + d.w / 2, d.y + 5); ctx.lineTo(d.x + d.w / 2, d.y + d.h - 5); }
          ctx.stroke();
          ctx.fillStyle = "#9aa5b0";
          ctx.fillRect(d.x + 3, d.y + 3, 2.5, 2.5);
          ctx.fillRect(d.x + d.w - 5.5, d.y + d.h - 5.5, 2.5, 2.5);
        } else {
          // Wood plank lines, hinges, brass handle
          ctx.strokeStyle = "rgba(42, 24, 10, 0.45)"; ctx.lineWidth = 1;
          if (d.orientation === "h") {
            ctx.beginPath(); ctx.moveTo(d.x + 2, d.y + d.h / 2); ctx.lineTo(d.x + d.w - 2, d.y + d.h / 2); ctx.stroke();
            ctx.fillStyle = "#2b2f35"; ctx.fillRect(d.x + 4, d.y + 1, 5, 3);
            ctx.fillStyle = "#e0b85a"; ctx.fillRect(d.x + d.w - 11, d.y + d.h - 4, 5, 3);
          } else {
            ctx.beginPath(); ctx.moveTo(d.x + d.w / 2, d.y + 2); ctx.lineTo(d.x + d.w / 2, d.y + d.h - 2); ctx.stroke();
            ctx.fillStyle = "#2b2f35"; ctx.fillRect(d.x + 1, d.y + 4, 3, 5);
            ctx.fillStyle = "#e0b85a"; ctx.fillRect(d.x + d.w - 4, d.y + d.h - 11, 3, 5);
          }
        }

        ctx.strokeStyle = d.reinforced ? "#202830" : "#3a2412";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);

        if (d.c4Armed) {
          const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
          ctx.fillStyle = "#0a111a"; ctx.beginPath(); ctx.arc(cx, cy, 11.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ff5c28"; ctx.lineWidth = 2.2; ctx.stroke();
          ctx.fillStyle = "#ffd070"; ctx.font = "900 9px sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("C4", cx, cy + 0.5);
        }
      }
      ctx.restore();
    }

    // --- High-Detail Top-Down Tactical Soldiers (Operators & Enemy Archetypes) ---
    drawDetailedSoldier(ctx, u, isOp, isSelected) {
      ctx.save();
      ctx.translate(u.x, u.y);
      const isHeavy = !isOp && u.archetype === "heavy";
      const scale = isHeavy ? 1.22 : 1.0;

      // Selection ring or HVT target ring
      if (isOp && isSelected) {
        ctx.strokeStyle = u.color; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 19.5, 0, Math.PI * 2); ctx.stroke();
      }
      if (!isOp && u.isHvt) {
        ctx.strokeStyle = "#f5bd42"; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      }

      // Soft ambient-occlusion shadow + directional sun shadow
      ctx.fillStyle = "rgba(22, 14, 7, 0.36)";
      ctx.beginPath(); ctx.ellipse(5, 7, 13 * scale, 11 * scale, 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(18, 12, 6, 0.28)";
      ctx.beginPath(); ctx.ellipse(1, 2, 11 * scale, 10 * scale, 0, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(u.angle);
      ctx.scale(scale, scale);

      const walk = Math.sin(u.walkPhase || 0);
      const recoil = u.muzzleTimer > 0 ? -2.4 : 0;

      // 1. Animated Boots / Legs stepping beneath torso
      ctx.fillStyle = "#1e2024";
      ctx.beginPath(); ctx.ellipse(walk * 4.5, -5.5, 4.5, 2.7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-walk * 4.5, 5.5, 4.5, 2.7, 0, 0, Math.PI * 2); ctx.fill();

      // 2. Operator Tactical Backpack & Radio Whip Antenna
      if (isOp) {
        ctx.fillStyle = u.team === "blue" ? "#26313c" : "#4d4434";
        ctx.strokeStyle = "#11161c"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(-12, -7.5, 6.5, 15, 2.5); ctx.fill(); ctx.stroke();
        // Radio antenna
        ctx.strokeStyle = "#141920"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -5); ctx.lineTo(-17, -11); ctx.stroke();
      }

      // 3. Arms & Gloved Hands reaching forward to hold weapon
      const sleeveCol = isOp ? u.gearTone : u.isHvt ? "#662020" : isHeavy ? "#454a52" : "#3a342f";
      ctx.strokeStyle = sleeveCol;
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      // Left support arm
      ctx.beginPath(); ctx.moveTo(1, -9); ctx.lineTo(10 + recoil, -2); ctx.stroke();
      // Right trigger arm
      ctx.beginPath(); ctx.moveTo(0, 9); ctx.lineTo(9 + recoil, 4.5); ctx.stroke();
      // Tactical Gloves
      ctx.fillStyle = "#1b1f24";
      ctx.beginPath(); ctx.arc(10.5 + recoil, -1.5, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9 + recoil, 4.5, 2.3, 0, Math.PI * 2); ctx.fill();

      // 4. Distinct Weapon Silhouette (Matches Equipped Primary!)
      this._drawHeldWeapon(ctx, u, isOp, recoil);

      // 5. Shoulders, Plate Carrier & Mag Pouches
      ctx.fillStyle = sleeveCol;
      ctx.strokeStyle = isHeavy ? "#ffd43b" : "#12161c";
      ctx.lineWidth = isHeavy ? 1.6 : 1.3;
      ctx.beginPath();
      ctx.ellipse(walk * 0.4, 0, 8.2, 12.8, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Armored Plate Carrier / Chest Rig
      ctx.fillStyle = isOp ? "#242d37" : isHeavy ? "#2a2f36" : "#4a3f33";
      ctx.beginPath(); ctx.roundRect(-5, -8.5, 10, 17, 3); ctx.fill();
      // Front mag pouches
      ctx.fillStyle = isOp ? "#394654" : "#615342";
      ctx.fillRect(3, -6, 3, 4);
      ctx.fillRect(3, -1, 3, 4);
      ctx.fillRect(3, 4, 3, 3.5);

      // Team Shoulder Patches (Blue Alpha/Charlie, Orange Bravo/Delta) or Heavy Pauldrons
      if (isOp) {
        ctx.fillStyle = u.color;
        ctx.fillRect(-3.5, -11.5, 5, 3.5);
        ctx.fillRect(-3.5, 8, 5, 3.5);
      } else if (isHeavy) {
        ctx.fillStyle = "#5a6069";
        ctx.strokeStyle = "#ffd43b"; ctx.lineWidth = 1;
        ctx.fillRect(-4, -13, 8, 4.5); ctx.strokeRect(-4, -13, 8, 4.5);
        ctx.fillRect(-4, 8.5, 8, 4.5); ctx.strokeRect(-4, 8.5, 8, 4.5);
      }

      // 6. Head / Helmet / Shemagh Wrap
      if (isOp) {
        // FAST Tactical Helmet + NVG mount + Headset cups
        const hCol = u.team === "blue" ? "#2e4052" : "#6d6046";
        ctx.fillStyle = hCol;
        ctx.strokeStyle = "#12161c"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0.5, 0, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Specular helmet crown highlight
        ctx.fillStyle = "rgba(255,255,255,0.18)";
        ctx.beginPath(); ctx.arc(-1, -1.5, 3.2, 0, Math.PI * 2); ctx.fill();
        // NVG / Goggle mount at front of helmet
        ctx.fillStyle = "#171d24";
        ctx.fillRect(5.2, -2.5, 3, 5);
        // Headset cups on sides
        ctx.fillRect(-2, -8, 4.5, 2.2);
        ctx.fillRect(-2, 5.8, 4.5, 2.2);
      } else if (u.isHvt) {
        // Warlord HVT ornate red/gold keffiyeh wrap
        ctx.fillStyle = "#912323";
        ctx.strokeStyle = "#f5bd42"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0.5, 0, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f5bd42";
        ctx.beginPath(); ctx.arc(0.5, 0, 2.4, 0, Math.PI * 2); ctx.fill();
      } else if (isHeavy) {
        // Heavy Juggernaut Visored Helmet
        ctx.fillStyle = "#252a30";
        ctx.strokeStyle = "#101418"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(0.5, 0, 7.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#6aa8cc";
        ctx.fillRect(5.5, -4, 2.6, 8);
      } else {
        // Insurgent Shemagh / Desert Head Wrap
        ctx.fillStyle = u.archetype === "shotgunner" ? "#5c2f2a" : "#786952";
        ctx.strokeStyle = "#241d15"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0.5, 0, 6.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(25, 18, 12, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(4, 3); ctx.moveTo(-3, 4); ctx.lineTo(4, -2); ctx.stroke();
      }

      // 7. Multi-Layered Muzzle Flash & Warm Light Bloom
      if (u.muzzleTimer > 0) {
        const fx = isOp && u.weaponId === "SR25" ? 28 : isOp && u.weaponId === "SHIELD" ? 20 : 24;
        const fy = 2.8;
        const mg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 16);
        mg.addColorStop(0, "rgba(255, 250, 210, 0.95)");
        mg.addColorStop(0.45, "rgba(255, 165, 45, 0.55)");
        mg.addColorStop(1, "rgba(255, 120, 20, 0)");
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(fx, fy, 16, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#fff9d6";
        ctx.beginPath();
        ctx.moveTo(fx - 2, fy);
        ctx.lineTo(fx + 14, fy - 5);
        ctx.lineTo(fx + 7, fy);
        ctx.lineTo(fx + 15, fy + 5);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      // Sync badge / Stun stars / Alert !
      if (isOp && u.holdingSync) {
        this.drawSyncBadge(ctx, u.x, u.y - 25, u.holdingSync);
      }
      if (!isOp && u.stunTimer > 0) {
        const t = performance.now() * 0.008;
        ctx.fillStyle = "#fff380";
        for (let i = 0; i < 3; i++) {
          const a = t + (i * Math.PI * 2) / 3;
          ctx.beginPath(); ctx.arc(u.x + Math.cos(a) * 12, u.y - 19 + Math.sin(a) * 4, 2.6, 0, Math.PI * 2); ctx.fill();
        }
      } else if (!isOp && u.alert) {
        ctx.fillStyle = "#ff4444"; ctx.font = "900 13px sans-serif"; ctx.textAlign = "center";
        ctx.fillText("!", u.x, u.y - 20);
      }
    }

    _drawHeldWeapon(ctx, u, isOp, recoil) {
      const wid = isOp ? u.weaponId : (u.archetype === "shotgunner" ? "SHOTGUN" : u.archetype === "heavy" ? "LMG" : "AK");
      ctx.save();
      ctx.translate(recoil, 0);

      if (wid === "SHIELD") {
        // Ballistic Shield with specular glass viewport + sidearm
        ctx.fillStyle = "#263442";
        ctx.strokeStyle = "#7ae8ff";
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(11, -14.5, 6.5, 29, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#88d4f5";
        ctx.fillRect(12.5, -5, 3.5, 10);
        // 9mm pistol peeking around right edge
        ctx.fillStyle = "#1b2026";
        ctx.fillRect(11, 5, 10, 3);
      } else if (wid === "SCARH") {
        ctx.fillStyle = "#b09362"; ctx.fillRect(4, 0.5, 13, 4.5);
        ctx.fillStyle = "#1b2026"; ctx.fillRect(16, 1.5, 9, 2.6);
        ctx.fillStyle = "#2b323a"; ctx.fillRect(8, 1.2, 5, 3);
      } else if (wid === "SR25") {
        ctx.fillStyle = "#2d3640"; ctx.fillRect(3, 0.8, 15, 4);
        ctx.fillStyle = "#161b20"; ctx.fillRect(18, 1.5, 11, 2.8); // long suppressor
        ctx.fillStyle = "#485869"; ctx.fillRect(7, 0.3, 8, 2.2); // optic
      } else if (wid === "MP5") {
        ctx.fillStyle = "#252d36"; ctx.fillRect(5, 1, 10, 3.8);
        ctx.fillStyle = "#14191f"; ctx.fillRect(15, 1.5, 8, 2.6); // integrated SD suppressor
      } else if (wid === "SHOTGUN") {
        ctx.fillStyle = "#5c3d22"; ctx.fillRect(3, 1.2, 8, 3.6);
        ctx.fillStyle = "#222830"; ctx.fillRect(10, 1.4, 14, 3.2);
        ctx.fillStyle = "#14181e"; ctx.fillRect(14, 0.9, 6, 4.2); // pump forend
      } else if (wid === "LMG") {
        ctx.fillStyle = "#22272e"; ctx.fillRect(3, 0, 21, 5.2);
        ctx.fillStyle = "#4a5a3a"; ctx.fillRect(9, -3.5, 6, 4); // ammo box mag
      } else if (wid === "AK") {
        ctx.fillStyle = "#6e4626"; ctx.fillRect(4, 1.2, 11, 3.4);
        ctx.fillStyle = "#1e2226"; ctx.fillRect(13, 1.6, 10, 2.6);
      } else {
        // M4A1
        ctx.fillStyle = "#2a333e"; ctx.fillRect(4, 1, 12, 4);
        ctx.fillStyle = "#161b21"; ctx.fillRect(15, 1.6, 9, 2.6);
        ctx.fillStyle = "#4b5a6b"; ctx.fillRect(8, 1.2, 4, 2.6);
      }
      ctx.restore();
    }

    drawSyncBadge(ctx, x, y, num) {
      ctx.save();
      ctx.fillStyle = "#091019"; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = num === 1 ? "#2589ff" : "#f28c28"; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = "900 13px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(num), x, y + 0.5);
      ctx.restore();
    }

    // --- Gradient-Falloff Crimson Vision Cone ---
    drawGradientVisionCone(ctx, en, pts, midRay) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();

      const range = en.archetype === "shotgunner" ? 175 : 210;
      const g = ctx.createRadialGradient(en.x, en.y, 10, en.x, en.y, range);
      if (en.alert) {
        g.addColorStop(0, "rgba(245, 40, 40, 0.50)");
        g.addColorStop(0.65, "rgba(225, 38, 38, 0.30)");
        g.addColorStop(1, "rgba(210, 32, 32, 0.12)");
      } else {
        g.addColorStop(0, "rgba(228, 42, 42, 0.42)");
        g.addColorStop(0.65, "rgba(215, 38, 38, 0.24)");
        g.addColorStop(1, "rgba(200, 32, 32, 0.08)");
      }
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 82, 82, 0.65)";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      if (midRay.dist > 55) {
        const ex = en.x + Math.cos(en.angle) * (midRay.dist * 0.56);
        const ey = en.y + Math.sin(en.angle) * (midRay.dist * 0.56);
        ctx.strokeStyle = "rgba(180, 20, 20, 0.78)"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ex - 9, ey); ctx.quadraticCurveTo(ex, ey - 7, ex + 9, ey);
        ctx.quadraticCurveTo(ex, ey + 7, ex - 9, ey); ctx.stroke();
        ctx.fillStyle = "rgba(180, 20, 20, 0.82)";
        ctx.beginPath(); ctx.arc(ex, ey, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // --- Soft Layered Volumetric Smoke Cloud ---
    drawVolumetricSmoke(ctx, s) {
      const fade = clamp(1 - Math.max(0, s.age - (s.life - 2.5)) / 2.5, 0, 1);
      ctx.save();
      const lobes = [
        [0, 0, 1.0],
        [-0.36, -0.22, 0.72],
        [0.38, -0.18, 0.74],
        [-0.24, 0.34, 0.68],
        [0.28, 0.32, 0.70]
      ];
      for (let i = 0; i < lobes.length; i++) {
        const [ox, oy, rm] = lobes[i];
        const drift = Math.sin(s.age * 0.9 + i * 1.4) * 5;
        const lx = s.x + ox * s.r + drift;
        const ly = s.y + oy * s.r + Math.cos(s.age * 0.8 + i) * 4;
        const lr = s.r * rm;
        const sg = ctx.createRadialGradient(lx - lr * 0.15, ly - lr * 0.15, lr * 0.1, lx, ly, lr);
        sg.addColorStop(0, `rgba(236, 239, 242, ${0.72 * fade})`);
        sg.addColorStop(0.6, `rgba(196, 202, 208, ${0.48 * fade})`);
        sg.addColorStop(1, "rgba(175, 180, 186, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // --- Downed Soldier Pose + Subtle Dark Stain ---
    drawDownedBody(ctx, dec) {
      ctx.save();
      ctx.translate(dec.x, dec.y);
      ctx.rotate(dec.angle);
      // Subtle dark stain
      ctx.fillStyle = "rgba(88, 18, 18, 0.42)";
      ctx.beginPath(); ctx.ellipse(-3, 2, 16, 10, 0.25, 0, Math.PI * 2); ctx.fill();
      // Sprawled legs & torso
      ctx.fillStyle = "#2b2928";
      ctx.fillRect(-15, -6, 12, 4.5);
      ctx.fillRect(-14, 2, 11, 4.5);
      ctx.fillStyle = "#3d3732";
      ctx.beginPath(); ctx.roundRect(-5, -6.5, 14, 13, 4); ctx.fill();
      // Head
      ctx.fillStyle = "#252322";
      ctx.beginPath(); ctx.arc(11, 0, 5.2, 0, Math.PI * 2); ctx.fill();
      // Dropped rifle beside body
      ctx.fillStyle = "#191c20";
      ctx.fillRect(0, 9, 15, 2.4);
      ctx.restore();
    }

    // --- Subtle Warm Color Grading & Vignette ---
    drawPostLighting(ctx, cssW, cssH, theme) {
      ctx.save();
      if (theme === "dusk") {
        ctx.fillStyle = "rgba(255, 148, 56, 0.08)";
        ctx.fillRect(0, 0, cssW, cssH);
      } else if (theme === "daylight") {
        ctx.fillStyle = "rgba(255, 224, 168, 0.04)";
        ctx.fillRect(0, 0, cssW, cssH);
      }
      const vg = ctx.createRadialGradient(cssW * 0.5, cssH * 0.5, Math.min(cssW, cssH) * 0.36, cssW * 0.5, cssH * 0.5, Math.max(cssW, cssH) * 0.72);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(10, 14, 22, 0.28)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.restore();
    }
  }

  window.TacticalRenderer = TacticalRenderer;
  window.makeDetailedPortrait = makeDetailedPortrait;
})();
