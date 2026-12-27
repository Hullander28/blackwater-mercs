// Mission Definitions for Blackwater Mercs (Style 3A)
// World coordinate space: 1200 x 680
(function () {
  const T = 18; // Standard adobe wall thickness

  window.WEAPONS = {
    M4A1: {
      id: "M4A1",
      name: "M4A1",
      subtitle: "5.56 Carbine · Balanced",
      damage: 36,
      fireRate: 6.2,
      range: 430,
      spread: 0.055,
      pellets: 1,
      suppressed: false,
      soundRadius: 340,
      doorBonus: 1.0,
      tracerColor: "#ffd470",
      stats: "DMG 78 · RNG 88 · LOUD"
    },
    MP5: {
      id: "MP5",
      name: "MP5",
      subtitle: "9mm Suppressed · Stealth",
      damage: 27,
      fireRate: 9.2,
      range: 330,
      spread: 0.065,
      pellets: 1,
      suppressed: true,
      soundRadius: 95,
      doorBonus: 1.0,
      tracerColor: "#fff0b5",
      stats: "DMG 62 · ROF 95 · SILENT"
    },
    SHOTGUN: {
      id: "SHOTGUN",
      name: "SHOTGUN",
      subtitle: "12G Breacher · Room Clear",
      damage: 19,
      fireRate: 1.45,
      range: 235,
      spread: 0.19,
      pellets: 5,
      suppressed: false,
      soundRadius: 420,
      doorBonus: 2.6,
      tracerColor: "#ffaa44",
      stats: "DMG 98 · CQB · BREACH"
    }
  };

  window.OPERATOR_TEMPLATES = [
    {
      id: "alpha",
      callsign: "ALPHA",
      role: "BREACHER",
      team: "blue",
      color: "#2589ff",
      emblem: "shield",
      defaultWeapon: "SHOTGUN",
      flash: 2,
      c4: 1,
      smoke: 1,
      skin: "#c99a74",
      gearTone: "#3c464f"
    },
    {
      id: "bravo",
      callsign: "BRAVO",
      role: "ASSAULTER",
      team: "orange",
      color: "#f28c28",
      emblem: "diamond",
      defaultWeapon: "M4A1",
      flash: 1,
      c4: 2,
      smoke: 2,
      skin: "#d8ae87",
      gearTone: "#6b6149"
    },
    {
      id: "charlie",
      callsign: "CHARLIE",
      role: "MARKSMAN",
      team: "blue",
      color: "#2589ff",
      emblem: "shield",
      defaultWeapon: "MP5",
      flash: 2,
      c4: 1,
      smoke: 1,
      skin: "#d4a680",
      gearTone: "#3f4b48"
    },
    {
      id: "delta",
      callsign: "DELTA",
      role: "ENGINEER",
      team: "orange",
      color: "#f28c28",
      emblem: "cross",
      defaultWeapon: "M4A1",
      flash: 1,
      c4: 2,
      smoke: 1,
      skin: "#8a6045",
      gearTone: "#5a5343"
    }
  ];

  window.MISSIONS = [
    // =========================================================================
    // MISSION 1: COMPOUND RAID (Faithful to 03a_blackwater_daylight.png)
    // =========================================================================
    {
      id: 0,
      code: "01",
      title: "COMPOUND RAID",
      banner: "COMPOUND RAID · 7 HOSTILES",
      temp: "32°C",
      objectivePrimary: "CLEAR COMPOUND",
      objectiveSecondary: "NEUTRALIZE HOSTILES",
      description:
        "Infiltrate the sunlit desert compound from the west and south walls. Coordinate a synchronized double-door breach around the central courtyard pickup truck and neutralize all 7 armed hostiles.",
      type: "clear",
      worldW: 1200,
      worldH: 680,
      compoundBounds: { x: 120, y: 46, w: 960, h: 588 },
      walls: [
        // Outer Perimeter Top (x:120..1080, y:46)
        { x: 120, y: 46, w: 360, h: T },
        { x: 540, y: 46, w: 540, h: T }, // top courtyard gate gap 480..540

        // Outer Perimeter Bottom (x:120..1080, y:616)
        { x: 120, y: 616, w: 420, h: T },
        { x: 600, y: 616, w: 480, h: T }, // south entrance gap 540..600

        // Outer Perimeter Left (x:120, y:46..634)
        { x: 120, y: 46, w: T, h: 244 }, // gap at 290..350 for west breach entry
        { x: 120, y: 350, w: T, h: 170 }, // gap at 520..580 for SW entry
        { x: 120, y: 580, w: T, h: 54 },

        // Outer Perimeter Right (x:1062, y:46..634)
        { x: 1062, y: 46, w: T, h: 588 },

        // --- LEFT WING INTERIOR ---
        // Vertical wall separating Left Wing from Central Courtyard (x:400)
        { x: 400, y: 46, w: T, h: 104 }, // door gap 150..206 (NW room -> courtyard)
        { x: 400, y: 206, w: T, h: 134 }, // wall down to 340
        // Horizontal divider NW Room / Mid-Left Room (y:190, x:120..400)
        { x: 120, y: 190, w: 136, h: T }, // door gap 256..312
        { x: 312, y: 190, w: 106, h: T },

        // Horizontal divider Mid-Left / SW Room (y:340, x:180..550)
        { x: 195, y: 340, w: 365, h: T }, // gap 138..195 left corridor!
        // Door gap into courtyard from SW hall (x:560..616 at y:340)
        { x: 616, y: 340, w: 174, h: T },

        // Vertical wall separating SW Room from South Corridor (x:530, y:340..616)
        { x: 530, y: 340, w: T, h: 66 }, // door gap 406..462
        { x: 530, y: 462, w: T, h: 172 },

        // Horizontal wall inside SW quarters (y:475, x:195..460)
        { x: 195, y: 475, w: 130, h: T }, // door gap 325..381
        { x: 381, y: 475, w: 149, h: T },

        // --- RIGHT WING INTERIOR ---
        // Top-Right Lounge (x:790..1062, y:46..268)
        { x: 790, y: 46, w: T, h: 104 }, // door gap 150..206 into courtyard
        { x: 790, y: 206, w: T, h: 74 },
        { x: 790, y: 262, w: 96, h: T }, // door gap 886..942
        { x: 942, y: 262, w: 138, h: T },

        // Bottom-Right Barracks / Armory (x:790..1062, y:330..616)
        { x: 790, y: 330, w: T, h: 130 }, // door gap 460..516 into south hall
        { x: 790, y: 516, w: T, h: 118 },
        { x: 790, y: 330, w: 100, h: T }, // door gap 890..946 (between NE/SE courtyard passage)
        { x: 946, y: 330, w: 134, h: T },

        // Small interior partition in SE room
        { x: 790, y: 472, w: 80, h: T }, // gap 870..926
        { x: 926, y: 472, w: 66, h: T }
      ],
      doors: [
        { id: "d1", x: 120, y: 290, w: T, h: 60, orientation: "v", open: false, reinforced: false },
        { id: "d2", x: 256, y: 190, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "d3", x: 400, y: 150, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "d4", x: 560, y: 340, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "d5", x: 530, y: 406, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "d6", x: 540, y: 616, w: 60, h: T, orientation: "h", open: false, reinforced: false },
        { id: "d7", x: 790, y: 150, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "d8", x: 886, y: 262, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "d9", x: 790, y: 460, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "d10", x: 890, y: 330, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "d11", x: 870, y: 472, w: 56, h: T, orientation: "h", open: false, reinforced: false }
      ],
      props: {
        rugs: [
          { x: 832, y: 92, w: 148, h: 122, color: "#7d2828" },
          { x: 832, y: 368, w: 132, h: 86, color: "#752a25" },
          { x: 295, y: 525, w: 80, h: 58, color: "#586242" }
        ],
        vehicles: [
          { x: 602, y: 215, w: 62, h: 132, angle: -0.36, type: "pickup" }
        ],
        desks: [
          { x: 156, y: 80, w: 64, h: 38, rot: 0 },
          { x: 245, y: 265, w: 60, h: 36, rot: 0 },
          { x: 265, y: 385, w: 66, h: 38, rot: 0 },
          { x: 215, y: 515, w: 64, h: 36, rot: 0 },
          { x: 880, y: 132, w: 52, h: 34, rot: 0 }
        ],
        crates: [
          { x: 154, y: 142, w: 34, h: 34, rot: 0 },
          { x: 154, y: 230, w: 42, h: 32, rot: 0 },
          { x: 345, y: 278, w: 38, h: 34, rot: 0 },
          { x: 432, y: 140, w: 36, h: 30, rot: 0 },
          { x: 742, y: 148, w: 36, h: 54, rot: 0 },
          { x: 1008, y: 140, w: 38, h: 54, rot: 0 },
          { x: 1006, y: 546, w: 42, h: 42, rot: 0 },
          { x: 446, y: 542, w: 44, h: 38, rot: 0 }
        ],
        barrels: [
          { x: 372, y: 92, r: 14 },
          { x: 372, y: 155, r: 13 },
          { x: 1030, y: 495, r: 14 },
          { x: 980, y: 575, r: 14 },
          { x: 702, y: 382, r: 13 }
        ],
        palms: [
          { x: 54, y: 112, r: 30 },
          { x: 48, y: 530, r: 26 },
          { x: 444, y: 288, r: 28 },
          { x: 734, y: 102, r: 24 },
          { x: 1142, y: 98, r: 28 },
          { x: 1148, y: 525, r: 30 }
        ],
        rocks: [
          { x: 65, y: 245, r: 12 },
          { x: 82, y: 390, r: 9 },
          { x: 1132, y: 265, r: 13 },
          { x: 1150, y: 360, r: 10 },
          { x: 660, y: 24, r: 9 },
          { x: 260, y: 658, r: 10 }
        ]
      },
      spawns: [
        { opId: "alpha", x: 76, y: 320, angle: 0 },
        { opId: "bravo", x: 570, y: 654, angle: -Math.PI / 2 },
        { opId: "charlie", x: 76, y: 550, angle: 0 },
        { opId: "delta", x: 625, y: 654, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "e1", x: 255, y: 112, angle: 1.15, hp: 75, weapon: "AK", role: "GUARD" },
        { id: "e2", x: 342, y: 238, angle: 2.5, hp: 75, weapon: "AK", role: "GUARD" },
        { id: "e3", x: 685, y: 125, angle: 2.2, hp: 75, weapon: "AK", role: "COURTYARD" },
        { id: "e4", x: 966, y: 122, angle: 2.45, hp: 80, weapon: "AK", role: "LOUNGE" },
        { id: "e5", x: 912, y: 405, angle: 2.35, hp: 80, weapon: "AK", role: "BARRACKS" },
        { id: "e6", x: 998, y: 455, angle: 2.9, hp: 80, weapon: "SMG", role: "GUARD" },
        { id: "e7", x: 685, y: 448, angle: 2.65, hp: 75, weapon: "AK", role: "HALLWAY" }
      ],
      hostages: [],
      autoPlan: {
        paths: {
          alpha: [
            { x: 162, y: 320 },
            { x: 268, y: 298 },
            { x: 284, y: 232, sync: 1 },
            { x: 284, y: 145 },
            { x: 365, y: 175 },
            { x: 472, y: 178 }
          ],
          charlie: [
            { x: 162, y: 550 },
            { x: 166, y: 418, sync: 1 },
            { x: 282, y: 428 },
            { x: 440, y: 432 },
            { x: 565, y: 432 }
          ],
          bravo: [
            { x: 570, y: 565 },
            { x: 588, y: 408, sync: 2 },
            { x: 588, y: 300 },
            { x: 705, y: 268 },
            { x: 840, y: 178 },
            { x: 930, y: 165 }
          ],
          delta: [
            { x: 570, y: 565 },
            { x: 695, y: 558 },
            { x: 745, y: 488, sync: 2 },
            { x: 845, y: 488 },
            { x: 915, y: 430 },
            { x: 958, y: 515 }
          ]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 432, fromY: 168, toX: 678, toY: 158, triggerDist: 90 }
        ],
        c4Doors: ["d4"]
      }
    },

    // =========================================================================
    // MISSION 2: HOSTAGE RESCUE (2 VIP Hostages + 9 Hostiles)
    // =========================================================================
    {
      id: 1,
      code: "02",
      title: "HOSTAGE RESCUE",
      banner: "HOSTAGE RESCUE · 2 TARGETS",
      temp: "35°C",
      objectivePrimary: "RESCUE 2 HOSTAGES",
      objectiveSecondary: "SECURE VIPS & CLEAR",
      description:
        "Two civilian contractors are held in the West Cell Block and East Lounge. Use flashbangs and suppressed MP5s to neutralize guards before they react, then move an operator beside each VIP to secure them.",
      type: "hostage",
      worldW: 1200,
      worldH: 680,
      compoundBounds: { x: 110, y: 46, w: 980, h: 588 },
      walls: [
        // Outer Perimeter
        { x: 110, y: 46, w: 430, h: T },
        { x: 600, y: 46, w: 490, h: T }, // North entry gap 540..600

        { x: 110, y: 616, w: 430, h: T },
        { x: 600, y: 616, w: 490, h: T }, // South entry gap 540..600

        { x: 110, y: 46, w: T, h: 254 }, // West entry gap 300..360
        { x: 110, y: 360, w: T, h: 274 },

        { x: 1072, y: 46, w: T, h: 254 }, // East entry gap 300..360
        { x: 1072, y: 360, w: T, h: 274 },

        // West Cell Block (x:110..430, y:46..285)
        { x: 430, y: 46, w: T, h: 114 }, // door 160..216
        { x: 430, y: 216, w: T, h: 86 },
        { x: 110, y: 285, w: 150, h: T }, // door 260..316
        { x: 316, y: 285, w: 132, h: T },

        // SW Guardhouse (x:110..430, y:395..616)
        { x: 110, y: 395, w: 150, h: T }, // door 260..316
        { x: 316, y: 395, w: 132, h: T },
        { x: 430, y: 395, w: T, h: 85 }, // door 480..536
        { x: 430, y: 536, w: T, h: 98 },

        // East Lounge (Hostage 2) (x:750..1072, y:46..285)
        { x: 750, y: 46, w: T, h: 114 }, // door 160..216
        { x: 750, y: 216, w: T, h: 86 },
        { x: 750, y: 285, w: 140, h: T }, // door 890..946
        { x: 946, y: 285, w: 144, h: T },

        // SE Barracks (x:750..1072, y:395..616)
        { x: 750, y: 395, w: 140, h: T }, // door 890..946
        { x: 946, y: 395, w: 144, h: T },
        { x: 750, y: 395, w: T, h: 85 }, // door 480..536
        { x: 750, y: 536, w: T, h: 98 },

        // Central Courtyard Cover Wall
        { x: 525, y: 278, w: 150, h: T }
      ],
      doors: [
        { id: "m2d1", x: 110, y: 300, w: T, h: 60, orientation: "v", open: false, reinforced: false },
        { id: "m2d2", x: 260, y: 285, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m2d3", x: 430, y: 160, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "m2d4", x: 260, y: 395, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m2d5", x: 430, y: 480, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "m2d6", x: 540, y: 616, w: 60, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m2d7", x: 750, y: 160, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "m2d8", x: 890, y: 285, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m2d9", x: 890, y: 395, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m2d10", x: 750, y: 480, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "m2d11", x: 1072, y: 300, w: T, h: 60, orientation: "v", open: false, reinforced: false }
      ],
      props: {
        rugs: [
          { x: 170, y: 100, w: 150, h: 110, color: "#6f2626" },
          { x: 830, y: 105, w: 165, h: 118, color: "#7d2828" },
          { x: 835, y: 455, w: 130, h: 95, color: "#5e462f" }
        ],
        vehicles: [
          { x: 600, y: 425, w: 60, h: 126, angle: 0.25, type: "pickup" }
        ],
        desks: [
          { x: 165, y: 490, w: 68, h: 36, rot: 0 },
          { x: 965, y: 505, w: 64, h: 36, rot: 0 }
        ],
        crates: [
          { x: 365, y: 80, w: 40, h: 38, rot: 0 },
          { x: 472, y: 118, w: 42, h: 36, rot: 0 },
          { x: 685, y: 122, w: 40, h: 40, rot: 0 },
          { x: 365, y: 545, w: 42, h: 36, rot: 0 },
          { x: 785, y: 552, w: 40, h: 38, rot: 0 }
        ],
        barrels: [
          { x: 495, y: 315, r: 14 },
          { x: 700, y: 315, r: 14 },
          { x: 1020, y: 105, r: 13 }
        ],
        palms: [
          { x: 48, y: 110, r: 28 },
          { x: 52, y: 540, r: 26 },
          { x: 1146, y: 135, r: 28 },
          { x: 1142, y: 530, r: 26 },
          { x: 598, y: 140, r: 24 }
        ],
        rocks: [
          { x: 65, y: 240, r: 11 },
          { x: 1140, y: 255, r: 12 },
          { x: 300, y: 22, r: 9 }
        ]
      },
      spawns: [
        { opId: "alpha", x: 62, y: 330, angle: 0 },
        { opId: "bravo", x: 570, y: 655, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1138, y: 330, angle: Math.PI },
        { opId: "delta", x: 625, y: 655, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m2e1", x: 250, y: 160, angle: 1.5, hp: 75, weapon: "AK", role: "WARDEN" },
        { id: "m2e2", x: 350, y: 195, angle: 2.8, hp: 75, weapon: "SMG", role: "GUARD" },
        { id: "m2e3", x: 285, y: 515, angle: -1.5, hp: 80, weapon: "AK", role: "GUARD" },
        { id: "m2e4", x: 540, y: 190, angle: 1.4, hp: 75, weapon: "AK", role: "PATROL" },
        { id: "m2e5", x: 655, y: 220, angle: 1.8, hp: 75, weapon: "AK", role: "PATROL" },
        { id: "m2e6", x: 520, y: 495, angle: 1.1, hp: 80, weapon: "SMG", role: "COURTYARD" },
        { id: "m2e7", x: 865, y: 175, angle: 1.55, hp: 80, weapon: "AK", role: "WARDEN" },
        { id: "m2e8", x: 965, y: 190, angle: 2.6, hp: 75, weapon: "SMG", role: "GUARD" },
        { id: "m2e9", x: 890, y: 505, angle: -1.6, hp: 80, weapon: "AK", role: "BARRACKS" }
      ],
      hostages: [
        { id: "h1", x: 185, y: 120, name: "VIP-1", secured: false },
        { id: "h2", x: 985, y: 112, name: "VIP-2", secured: false }
      ],
      autoPlan: {
        paths: {
          alpha: [
            { x: 180, y: 330 },
            { x: 288, y: 325, sync: 1 },
            { x: 288, y: 220 },
            { x: 205, y: 135 }
          ],
          charlie: [
            { x: 1005, y: 330 },
            { x: 918, y: 325, sync: 1 },
            { x: 918, y: 225 },
            { x: 970, y: 125 }
          ],
          bravo: [
            { x: 570, y: 565 },
            { x: 475, y: 510, sync: 2 },
            { x: 350, y: 505 },
            { x: 310, y: 430 }
          ],
          delta: [
            { x: 645, y: 565 },
            { x: 705, y: 505, sync: 2 },
            { x: 830, y: 505 },
            { x: 645, y: 320 },
            { x: 595, y: 210 }
          ]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 288, fromY: 315, toX: 285, toY: 185, triggerDist: 75 },
          { opId: "charlie", type: "flash", fromX: 918, fromY: 315, toX: 915, toY: 185, triggerDist: 75 }
        ],
        c4Doors: []
      }
    },

    // =========================================================================
    // MISSION 3: WARLORD'S VILLA (12 Hostiles incl. HVT + Reinforced Doors)
    // =========================================================================
    {
      id: 2,
      code: "03",
      title: "WARLORD'S VILLA",
      banner: "WARLORD'S VILLA · ELIMINATE HVT",
      temp: "38°C",
      objectivePrimary: "ELIMINATE WARLORD HVT",
      objectiveSecondary: "CLEAR FORTIFIED VILLA",
      description:
        "Heavy resistance inside a fortified desert villa. Steel-reinforced inner doors require C4 charges for rapid entry. Deploy smoke across the courtyard, breach the Throne Room, and eliminate the Warlord HVT.",
      type: "hvt",
      worldW: 1200,
      worldH: 680,
      compoundBounds: { x: 96, y: 42, w: 1008, h: 596 },
      walls: [
        // Outer Perimeter
        { x: 96, y: 42, w: 1008, h: T },
        { x: 96, y: 620, w: 220, h: T },
        { x: 376, y: 620, w: 448, h: T }, // SW gate 316..376
        { x: 884, y: 620, w: 220, h: T }, // SE gate 824..884
        { x: 96, y: 42, w: T, h: 258 }, // West breach 300..360
        { x: 96, y: 360, w: T, h: 278 },
        { x: 1086, y: 42, w: T, h: 258 }, // East breach 300..360
        { x: 1086, y: 360, w: T, h: 278 },

        // North Throne Room (Warlord HVT) x:380..820, y:42..240
        { x: 380, y: 42, w: T, h: 198 },
        { x: 802, y: 42, w: T, h: 198 },
        { x: 380, y: 240, w: 185, h: T }, // Reinforced center double-door 565..635
        { x: 635, y: 240, w: 185, h: T },

        // NW Wing (Armory) x:96..380, y:42..260
        { x: 96, y: 260, w: 130, h: T }, // door 226..282
        { x: 282, y: 260, w: 116, h: T },

        // NE Wing (Command) x:802..1086, y:42..260
        { x: 802, y: 260, w: 120, h: T }, // door 922..978
        { x: 978, y: 260, w: 126, h: T },

        // SW Bunker x:96..410, y:420..620
        { x: 96, y: 420, w: 140, h: T }, // door 236..292
        { x: 292, y: 420, w: 136, h: T },
        { x: 410, y: 420, w: T, h: 75 }, // door 495..551
        { x: 410, y: 551, w: T, h: 87 },

        // SE Bunker x:790..1086, y:420..620
        { x: 790, y: 420, w: 120, h: T }, // door 910..966
        { x: 966, y: 420, w: 138, h: T },
        { x: 790, y: 420, w: T, h: 75 }, // door 495..551
        { x: 790, y: 551, w: T, h: 87 },

        // Central Courtyard Pillars
        { x: 495, y: 365, w: 36, h: 36 },
        { x: 669, y: 365, w: 36, h: 36 }
      ],
      doors: [
        { id: "m3d1", x: 96, y: 300, w: T, h: 60, orientation: "v", open: false, reinforced: false },
        { id: "m3d2", x: 1086, y: 300, w: T, h: 60, orientation: "v", open: false, reinforced: false },
        { id: "m3d3", x: 316, y: 620, w: 60, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d4", x: 824, y: 620, w: 60, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d5", x: 226, y: 260, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d6", x: 922, y: 260, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d7", x: 565, y: 240, w: 70, h: T, orientation: "h", open: false, reinforced: true },
        { id: "m3d8", x: 236, y: 420, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d9", x: 410, y: 495, w: T, h: 56, orientation: "v", open: false, reinforced: false },
        { id: "m3d10", x: 910, y: 420, w: 56, h: T, orientation: "h", open: false, reinforced: false },
        { id: "m3d11", x: 790, y: 495, w: T, h: 56, orientation: "v", open: false, reinforced: false }
      ],
      props: {
        rugs: [
          { x: 470, y: 86, w: 260, h: 118, color: "#842323" },
          { x: 165, y: 100, w: 135, h: 98, color: "#683028" },
          { x: 875, y: 100, w: 140, h: 98, color: "#683028" }
        ],
        vehicles: [
          { x: 600, y: 505, w: 62, h: 128, angle: -0.18, type: "pickup" }
        ],
        desks: [
          { x: 558, y: 105, w: 84, h: 40, rot: 0 },
          { x: 145, y: 525, w: 66, h: 36, rot: 0 },
          { x: 970, y: 525, w: 66, h: 36, rot: 0 }
        ],
        crates: [
          { x: 140, y: 190, w: 42, h: 36, rot: 0 },
          { x: 318, y: 92, w: 40, h: 42, rot: 0 },
          { x: 830, y: 92, w: 40, h: 42, rot: 0 },
          { x: 465, y: 480, w: 40, h: 36, rot: 0 },
          { x: 710, y: 480, w: 40, h: 36, rot: 0 }
        ],
        barrels: [
          { x: 460, y: 310, r: 14 },
          { x: 740, y: 310, r: 14 },
          { x: 365, y: 575, r: 14 },
          { x: 835, y: 575, r: 14 }
        ],
        palms: [
          { x: 42, y: 108, r: 28 },
          { x: 45, y: 540, r: 28 },
          { x: 1152, y: 110, r: 28 },
          { x: 1148, y: 540, r: 28 }
        ],
        rocks: [
          { x: 52, y: 245, r: 11 },
          { x: 1145, y: 245, r: 11 },
          { x: 600, y: 20, r: 10 }
        ]
      },
      spawns: [
        { opId: "alpha", x: 50, y: 330, angle: 0 },
        { opId: "bravo", x: 346, y: 656, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1148, y: 330, angle: Math.PI },
        { opId: "delta", x: 854, y: 656, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m3hvt", x: 600, y: 142, angle: Math.PI / 2, hp: 145, weapon: "AK", role: "WARLORD HVT", isHvt: true },
        { id: "m3e1", x: 465, y: 155, angle: 1.15, hp: 85, weapon: "AK", role: "ELITE" },
        { id: "m3e2", x: 735, y: 155, angle: 2.0, hp: 85, weapon: "AK", role: "ELITE" },
        { id: "m3e3", x: 240, y: 145, angle: 1.45, hp: 80, weapon: "AK", role: "ARMORY" },
        { id: "m3e4", x: 950, y: 145, angle: 1.65, hp: 80, weapon: "AK", role: "COMMAND" },
        { id: "m3e5", x: 445, y: 318, angle: 1.5, hp: 75, weapon: "SMG", role: "PATROL" },
        { id: "m3e6", x: 750, y: 318, angle: 1.65, hp: 75, weapon: "SMG", role: "PATROL" },
        { id: "m3e7", x: 598, y: 335, angle: 1.57, hp: 80, weapon: "AK", role: "COURTYARD" },
        { id: "m3e8", x: 245, y: 520, angle: -1.1, hp: 80, weapon: "AK", role: "BUNKER" },
        { id: "m3e9", x: 350, y: 515, angle: 1.8, hp: 75, weapon: "SMG", role: "GUARD" },
        { id: "m3e10", x: 945, y: 520, angle: -2.0, hp: 80, weapon: "AK", role: "BUNKER" },
        { id: "m3e11", x: 845, y: 515, angle: 1.2, hp: 75, weapon: "SMG", role: "GUARD" }
      ],
      hostages: [],
      autoPlan: {
        paths: {
          alpha: [
            { x: 185, y: 330 },
            { x: 254, y: 310, sync: 1 },
            { x: 254, y: 180 },
            { x: 254, y: 335 },
            { x: 540, y: 300, sync: 2 },
            { x: 575, y: 175 }
          ],
          charlie: [
            { x: 1010, y: 330 },
            { x: 950, y: 310, sync: 1 },
            { x: 950, y: 180 },
            { x: 950, y: 335 },
            { x: 640, y: 300, sync: 2 },
            { x: 635, y: 175 }
          ],
          bravo: [
            { x: 346, y: 565 },
            { x: 265, y: 505 },
            { x: 265, y: 365 },
            { x: 465, y: 335 }
          ],
          delta: [
            { x: 854, y: 565 },
            { x: 935, y: 505 },
            { x: 935, y: 365 },
            { x: 745, y: 335 }
          ]
        },
        throws: [
          { opId: "bravo", type: "smoke", fromX: 346, fromY: 540, toX: 598, toY: 385, triggerDist: 90 },
          { opId: "alpha", type: "flash", fromX: 560, fromY: 285, toX: 600, toY: 165, triggerDist: 85 }
        ],
        c4Doors: ["m3d7"]
      }
    }
  ];
})();
