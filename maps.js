// Blackwater Mercs v2 — 8-Mission Campaign, Expanded Armory & Squad Upgrades
// World coordinate space: 1200 x 680
(function () {
  const T = 18; // Standard adobe/concrete wall thickness

  window.WEAPONS = {
    M4A1: {
      id: "M4A1",
      name: "M4A1",
      shortName: "M4A1",
      subtitle: "5.56 · BALANCED",
      cost: 0,
      damage: 36,
      fireRate: 6.2,
      range: 430,
      spread: 0.055,
      pellets: 1,
      suppressed: false,
      soundRadius: 340,
      doorBonus: 1.0,
      armorPierce: 1.0,
      shield: false,
      tracerColor: "#ffd470"
    },
    MP5: {
      id: "MP5",
      name: "MP5-SD",
      shortName: "MP5-SD",
      subtitle: "9MM · SUPPRESSED",
      cost: 0,
      damage: 28,
      fireRate: 9.2,
      range: 335,
      spread: 0.062,
      pellets: 1,
      suppressed: true,
      soundRadius: 95,
      doorBonus: 1.0,
      armorPierce: 0.9,
      shield: false,
      tracerColor: "#fff0b5"
    },
    SHOTGUN: {
      id: "SHOTGUN",
      name: "M870 SHOTGUN",
      shortName: "M870",
      subtitle: "12G · BREACHER",
      cost: 0,
      damage: 20,
      fireRate: 1.48,
      range: 240,
      spread: 0.19,
      pellets: 5,
      suppressed: false,
      soundRadius: 420,
      doorBonus: 2.6,
      armorPierce: 1.05,
      shield: false,
      tracerColor: "#ffaa44"
    },
    SCARH: {
      id: "SCARH",
      name: "SCAR-H",
      shortName: "SCAR-H",
      subtitle: "7.62 · ARMOR PIERCE",
      cost: 400,
      damage: 54,
      fireRate: 4.4,
      range: 470,
      spread: 0.042,
      pellets: 1,
      suppressed: false,
      soundRadius: 390,
      doorBonus: 1.35,
      armorPierce: 1.75,
      shield: false,
      tracerColor: "#ffbe4f"
    },
    SR25: {
      id: "SR25",
      name: "SR-25 DMR",
      shortName: "SR-25",
      subtitle: "7.62 · LONG RANGE",
      cost: 450,
      damage: 74,
      fireRate: 2.5,
      range: 590,
      spread: 0.018,
      pellets: 1,
      suppressed: true,
      soundRadius: 150,
      doorBonus: 1.1,
      armorPierce: 1.55,
      shield: false,
      tracerColor: "#fff6cc"
    },
    SHIELD: {
      id: "SHIELD",
      name: "BALLISTIC SHIELD",
      shortName: "SHIELD",
      subtitle: "FRONT BLOCK · 9MM",
      cost: 500,
      damage: 26,
      fireRate: 4.8,
      range: 270,
      spread: 0.07,
      pellets: 1,
      suppressed: false,
      soundRadius: 240,
      doorBonus: 1.4,
      armorPierce: 1.0,
      shield: true,
      tracerColor: "#ffdca0"
    }
  };

  window.UTILITIES = {
    FLASHBANG: { id: "FLASHBANG", prop: "flash", name: "FLASHBANG", sub: "STUNS ROOM 4.5s", cost: 0 },
    C4:        { id: "C4",        prop: "c4",    name: "C4 CHARGE", sub: "BREACHES DOORS",  cost: 0 },
    SMOKE:     { id: "SMOKE",     prop: "smoke", name: "SMOKE",     sub: "BLOCKS VISION",   cost: 0 },
    FRAG:      { id: "FRAG",      prop: "frag",  name: "FRAG GRENADE", sub: "SHRAPNEL BLAST", cost: 300 },
    MEDKIT:    { id: "MEDKIT",    prop: "medkit",name: "MEDKIT",    sub: "HEALS +45 HP",    cost: 250 }
  };

  window.SQUAD_UPGRADES = [
    { id: "armor",       name: "ARMOR VEST",     desc: "+25 MAX HP",       cost: 350 },
    { id: "quickBreach", name: "QUICK BREACH",   desc: "2x DOOR & C4 SPD", cost: 350 },
    { id: "stash",       name: "TACTICAL STASH", desc: "+1 ALL UTILITIES", cost: 400 }
  ];

  window.OPERATOR_TEMPLATES = [
    {
      id: "alpha",
      callsign: "ALPHA",
      role: "BREACHER",
      team: "blue",
      color: "#2589ff",
      emblem: "shield",
      defaultWeapon: "SHOTGUN",
      flash: 2, c4: 1, smoke: 1, frag: 1, medkit: 0,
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
      flash: 1, c4: 2, smoke: 2, frag: 1, medkit: 0,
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
      flash: 2, c4: 1, smoke: 1, frag: 0, medkit: 1,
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
      flash: 1, c4: 2, smoke: 1, frag: 0, medkit: 1,
      skin: "#8a6045",
      gearTone: "#5a5343"
    }
  ];

  window.MISSIONS = [
    // =========================================================================
    // MISSION 1: COMPOUND RAID (Classic Sunlit Compound · 7 Hostiles)
    // =========================================================================
    {
      id: 0,
      code: "01",
      title: "COMPOUND RAID",
      banner: "COMPOUND RAID · 7 HOSTILES",
      temp: "32°C",
      reward: 350,
      theme: "daylight",
      objectivePrimary: "CLEAR COMPOUND",
      objectiveSecondary: "NEUTRALIZE HOSTILES",
      description:
        "Infiltrate the sunlit desert compound from the west and south walls. Coordinate a synchronized double-door breach around the central courtyard pickup truck and neutralize all 7 armed hostiles.",
      type: "clear",
      compoundBounds: { x: 120, y: 46, w: 960, h: 588 },
      walls: [
        { x: 120, y: 46, w: 360, h: T },
        { x: 540, y: 46, w: 540, h: T },
        { x: 120, y: 616, w: 420, h: T },
        { x: 600, y: 616, w: 480, h: T },
        { x: 120, y: 46, w: T, h: 244 },
        { x: 120, y: 350, w: T, h: 170 },
        { x: 120, y: 580, w: T, h: 54 },
        { x: 1062, y: 46, w: T, h: 588 },
        { x: 400, y: 46, w: T, h: 104 },
        { x: 400, y: 206, w: T, h: 134 },
        { x: 120, y: 190, w: 136, h: T },
        { x: 312, y: 190, w: 106, h: T },
        { x: 195, y: 340, w: 365, h: T },
        { x: 616, y: 340, w: 174, h: T },
        { x: 530, y: 340, w: T, h: 66 },
        { x: 530, y: 462, w: T, h: 172 },
        { x: 195, y: 475, w: 130, h: T },
        { x: 381, y: 475, w: 149, h: T },
        { x: 790, y: 46, w: T, h: 104 },
        { x: 790, y: 206, w: T, h: 74 },
        { x: 790, y: 262, w: 96, h: T },
        { x: 942, y: 262, w: 138, h: T },
        { x: 790, y: 330, w: T, h: 130 },
        { x: 790, y: 516, w: T, h: 118 },
        { x: 790, y: 330, w: 100, h: T },
        { x: 946, y: 330, w: 134, h: T },
        { x: 790, y: 472, w: 80, h: T },
        { x: 926, y: 472, w: 66, h: T }
      ],
      doors: [
        { id: "d1", x: 120, y: 290, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "d2", x: 256, y: 190, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "d3", x: 400, y: 150, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "d4", x: 560, y: 340, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "d5", x: 530, y: 406, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "d6", x: 540, y: 616, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "d7", x: 790, y: 150, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "d8", x: 886, y: 262, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "d9", x: 790, y: 460, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "d10", x: 890, y: 330, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "d11", x: 870, y: 472, w: 56, h: T, orientation: "h", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 832, y: 92, w: 148, h: 122, color: "#7d2828" },
          { x: 832, y: 368, w: 132, h: 86, color: "#752a25" },
          { x: 295, y: 525, w: 80, h: 58, color: "#586242" }
        ],
        vehicles: [{ x: 602, y: 215, w: 62, h: 132, angle: -0.36, type: "pickup" }],
        desks: [
          { x: 156, y: 80, w: 64, h: 38 },
          { x: 245, y: 265, w: 60, h: 36 },
          { x: 265, y: 385, w: 66, h: 38 },
          { x: 215, y: 515, w: 64, h: 36 },
          { x: 880, y: 132, w: 52, h: 34 }
        ],
        crates: [
          { x: 154, y: 142, w: 34, h: 34 },
          { x: 154, y: 230, w: 42, h: 32 },
          { x: 345, y: 278, w: 38, h: 34 },
          { x: 432, y: 140, w: 36, h: 30 },
          { x: 742, y: 148, w: 36, h: 54 },
          { x: 1008, y: 140, w: 38, h: 54 },
          { x: 1006, y: 546, w: 42, h: 42 },
          { x: 446, y: 542, w: 44, h: 38 }
        ],
        barrels: [
          { x: 372, y: 92, r: 14 },
          { x: 372, y: 155, r: 13 },
          { x: 1030, y: 495, r: 14 },
          { x: 980, y: 575, r: 14 }
        ],
        fuelBarrels: [
          { id: "fb1", x: 702, y: 382, r: 15 }
        ],
        palms: [
          { x: 54, y: 112, r: 30 }, { x: 48, y: 530, r: 26 },
          { x: 444, y: 288, r: 28 }, { x: 734, y: 102, r: 24 },
          { x: 1142, y: 98, r: 28 }, { x: 1148, y: 525, r: 30 }
        ],
        rocks: [
          { x: 65, y: 245, r: 12 }, { x: 82, y: 390, r: 9 },
          { x: 1132, y: 265, r: 13 }, { x: 1150, y: 360, r: 10 }
        ]
      },
      spawns: [
        { opId: "alpha", x: 76, y: 320, angle: 0 },
        { opId: "bravo", x: 570, y: 654, angle: -Math.PI / 2 },
        { opId: "charlie", x: 76, y: 550, angle: 0 },
        { opId: "delta", x: 625, y: 654, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "e1", x: 255, y: 112, angle: 1.15, hp: 75, archetype: "rifleman" },
        { id: "e2", x: 342, y: 238, angle: 2.5, hp: 75, archetype: "shotgunner" },
        { id: "e3", x: 685, y: 125, angle: 2.2, hp: 75, archetype: "rifleman" },
        { id: "e4", x: 966, y: 122, angle: 2.45, hp: 80, archetype: "rifleman" },
        { id: "e5", x: 912, y: 405, angle: 2.35, hp: 80, archetype: "shotgunner" },
        { id: "e6", x: 998, y: 455, angle: 2.9, hp: 80, archetype: "rifleman" },
        { id: "e7", x: 685, y: 448, angle: 2.65, hp: 75, archetype: "rifleman" }
      ],
      hostages: [],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [
            { x: 162, y: 320 }, { x: 268, y: 298 }, { x: 284, y: 232, sync: 1 },
            { x: 284, y: 145 }, { x: 365, y: 175 }, { x: 472, y: 178 }
          ],
          charlie: [
            { x: 162, y: 550 }, { x: 166, y: 418, sync: 1 },
            { x: 282, y: 428 }, { x: 440, y: 432 }, { x: 565, y: 432 }
          ],
          bravo: [
            { x: 570, y: 565 }, { x: 588, y: 408, sync: 2 },
            { x: 588, y: 300 }, { x: 705, y: 248 }, { x: 760, y: 178 }, { x: 845, y: 178 }, { x: 945, y: 155 }
          ],
          delta: [
            { x: 570, y: 565 }, { x: 695, y: 558 }, { x: 752, y: 498, sync: 2 },
            { x: 832, y: 508 }, { x: 898, y: 508 }, { x: 898, y: 428 }, { x: 970, y: 440 }
          ]
        },
        throws: [{ opId: "alpha", type: "flash", fromX: 432, fromY: 168, toX: 678, toY: 158, triggerDist: 90 }],
        c4Doors: ["d4"]
      }
    },

    // =========================================================================
    // MISSION 2: HOSTAGE RESCUE (2 VIPs · 9 Hostiles)
    // =========================================================================
    {
      id: 1,
      code: "02",
      title: "HOSTAGE RESCUE",
      banner: "HOSTAGE RESCUE · 2 VIPS",
      temp: "35°C",
      reward: 450,
      theme: "daylight",
      objectivePrimary: "RESCUE 2 HOSTAGES",
      objectiveSecondary: "SECURE VIPS & CLEAR",
      description:
        "Two civilian contractors are held in the West Cell Block and East Lounge. Use flashbangs and suppressed MP5-SDs to neutralize guards before they react, then move an operator beside each VIP to secure them.",
      type: "hostage",
      compoundBounds: { x: 110, y: 46, w: 980, h: 588 },
      walls: [
        { x: 110, y: 46, w: 430, h: T }, { x: 600, y: 46, w: 490, h: T },
        { x: 110, y: 616, w: 430, h: T }, { x: 600, y: 616, w: 490, h: T },
        { x: 110, y: 46, w: T, h: 254 }, { x: 110, y: 360, w: T, h: 274 },
        { x: 1072, y: 46, w: T, h: 254 }, { x: 1072, y: 360, w: T, h: 274 },
        { x: 430, y: 46, w: T, h: 114 }, { x: 430, y: 216, w: T, h: 86 },
        { x: 110, y: 285, w: 150, h: T }, { x: 316, y: 285, w: 132, h: T },
        { x: 110, y: 395, w: 150, h: T }, { x: 316, y: 395, w: 132, h: T },
        { x: 430, y: 395, w: T, h: 85 }, { x: 430, y: 536, w: T, h: 98 },
        { x: 750, y: 46, w: T, h: 114 }, { x: 750, y: 216, w: T, h: 86 },
        { x: 750, y: 285, w: 140, h: T }, { x: 946, y: 285, w: 144, h: T },
        { x: 750, y: 395, w: 140, h: T }, { x: 946, y: 395, w: 144, h: T },
        { x: 750, y: 395, w: T, h: 85 }, { x: 750, y: 536, w: T, h: 98 },
        { x: 525, y: 278, w: 150, h: T }
      ],
      doors: [
        { id: "m2d1", x: 110, y: 300, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m2d2", x: 260, y: 285, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m2d3", x: 430, y: 160, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m2d4", x: 260, y: 395, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m2d5", x: 430, y: 480, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m2d6", x: 540, y: 616, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m2d7", x: 750, y: 160, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m2d8", x: 890, y: 285, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m2d9", x: 890, y: 395, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m2d10", x: 750, y: 480, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m2d11", x: 1072, y: 300, w: T, h: 60, orientation: "v", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 170, y: 100, w: 150, h: 110, color: "#6f2626" },
          { x: 830, y: 105, w: 165, h: 118, color: "#7d2828" },
          { x: 835, y: 455, w: 130, h: 95, color: "#5e462f" }
        ],
        vehicles: [{ x: 600, y: 425, w: 60, h: 126, angle: 0.25, type: "pickup" }],
        desks: [{ x: 165, y: 490, w: 68, h: 36 }, { x: 965, y: 505, w: 64, h: 36 }],
        crates: [
          { x: 365, y: 80, w: 40, h: 38 }, { x: 472, y: 118, w: 42, h: 36 },
          { x: 685, y: 122, w: 40, h: 40 }, { x: 365, y: 545, w: 42, h: 36 },
          { x: 785, y: 552, w: 40, h: 38 }
        ],
        barrels: [{ x: 495, y: 315, r: 14 }, { x: 1020, y: 105, r: 13 }],
        fuelBarrels: [{ id: "m2fb1", x: 700, y: 315, r: 15 }],
        palms: [
          { x: 48, y: 110, r: 28 }, { x: 52, y: 540, r: 26 },
          { x: 1146, y: 135, r: 28 }, { x: 1142, y: 530, r: 26 }, { x: 598, y: 140, r: 24 }
        ],
        rocks: [{ x: 65, y: 240, r: 11 }, { x: 1140, y: 255, r: 12 }]
      },
      spawns: [
        { opId: "alpha", x: 62, y: 330, angle: 0 },
        { opId: "bravo", x: 570, y: 655, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1138, y: 330, angle: Math.PI },
        { opId: "delta", x: 625, y: 655, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m2e1", x: 250, y: 160, angle: 1.5, hp: 75, archetype: "rifleman" },
        { id: "m2e2", x: 350, y: 195, angle: 2.8, hp: 75, archetype: "shotgunner" },
        { id: "m2e3", x: 285, y: 515, angle: -1.5, hp: 80, archetype: "rifleman" },
        { id: "m2e4", x: 540, y: 190, angle: 1.4, hp: 75, archetype: "patrol", patrol: [{ x: 520, y: 185 }, { x: 675, y: 185 }] },
        { id: "m2e5", x: 655, y: 220, angle: 1.8, hp: 75, archetype: "rifleman" },
        { id: "m2e6", x: 520, y: 495, angle: 1.1, hp: 80, archetype: "shotgunner" },
        { id: "m2e7", x: 865, y: 175, angle: 1.55, hp: 80, archetype: "rifleman" },
        { id: "m2e8", x: 965, y: 190, angle: 2.6, hp: 75, archetype: "rifleman" },
        { id: "m2e9", x: 890, y: 505, angle: -1.6, hp: 80, archetype: "rifleman" }
      ],
      hostages: [
        { id: "h1", x: 185, y: 120, name: "VIP-1" },
        { id: "h2", x: 985, y: 112, name: "VIP-2" }
      ],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 180, y: 330 }, { x: 288, y: 325, sync: 1 }, { x: 288, y: 220 }, { x: 205, y: 135 }],
          charlie: [{ x: 1005, y: 330 }, { x: 918, y: 325, sync: 1 }, { x: 918, y: 225 }, { x: 970, y: 125 }],
          bravo: [{ x: 570, y: 565 }, { x: 475, y: 510, sync: 2 }, { x: 350, y: 505 }, { x: 310, y: 430 }],
          delta: [{ x: 645, y: 565 }, { x: 705, y: 505, sync: 2 }, { x: 830, y: 505 }, { x: 645, y: 320 }, { x: 595, y: 210 }]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 288, fromY: 315, toX: 285, toY: 185, triggerDist: 75 },
          { opId: "charlie", type: "flash", fromX: 918, fromY: 315, toX: 915, toY: 185, triggerDist: 75 }
        ],
        c4Doors: []
      }
    },

    // =========================================================================
    // MISSION 3: WARLORD'S VILLA (Eliminate HVT · 12 Hostiles · Steel C4 Door)
    // =========================================================================
    {
      id: 2,
      code: "03",
      title: "WARLORD'S VILLA",
      banner: "WARLORD'S VILLA · ELIMINATE HVT",
      temp: "38°C",
      reward: 500,
      theme: "daylight",
      objectivePrimary: "ELIMINATE WARLORD HVT",
      objectiveSecondary: "CLEAR FORTIFIED VILLA",
      description:
        "Heavy resistance inside a fortified desert villa. Steel-reinforced inner doors require C4 charges for rapid entry. Deploy smoke across the courtyard, breach the Throne Room, and eliminate the Warlord HVT.",
      type: "hvt",
      compoundBounds: { x: 96, y: 42, w: 1008, h: 596 },
      walls: [
        { x: 96, y: 42, w: 1008, h: T },
        { x: 96, y: 620, w: 220, h: T }, { x: 376, y: 620, w: 448, h: T }, { x: 884, y: 620, w: 220, h: T },
        { x: 96, y: 42, w: T, h: 258 }, { x: 96, y: 360, w: T, h: 278 },
        { x: 1086, y: 42, w: T, h: 258 }, { x: 1086, y: 360, w: T, h: 278 },
        { x: 380, y: 42, w: T, h: 198 }, { x: 802, y: 42, w: T, h: 198 },
        { x: 380, y: 240, w: 185, h: T }, { x: 635, y: 240, w: 185, h: T },
        { x: 96, y: 260, w: 130, h: T }, { x: 282, y: 260, w: 116, h: T },
        { x: 802, y: 260, w: 120, h: T }, { x: 978, y: 260, w: 126, h: T },
        { x: 96, y: 420, w: 140, h: T }, { x: 292, y: 420, w: 136, h: T },
        { x: 410, y: 420, w: T, h: 75 }, { x: 410, y: 551, w: T, h: 87 },
        { x: 790, y: 420, w: 120, h: T }, { x: 966, y: 420, w: 138, h: T },
        { x: 790, y: 420, w: T, h: 75 }, { x: 790, y: 551, w: T, h: 87 },
        { x: 495, y: 365, w: 36, h: 36 }, { x: 669, y: 365, w: 36, h: 36 }
      ],
      doors: [
        { id: "m3d1", x: 96, y: 300, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m3d2", x: 1086, y: 300, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m3d3", x: 316, y: 620, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m3d4", x: 824, y: 620, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m3d5", x: 226, y: 260, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m3d6", x: 922, y: 260, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m3d7", x: 565, y: 240, w: 70, h: T, orientation: "h", reinforced: true },
        { id: "m3d8", x: 236, y: 420, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m3d9", x: 410, y: 495, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m3d10", x: 910, y: 420, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m3d11", x: 790, y: 495, w: T, h: 56, orientation: "v", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 470, y: 86, w: 260, h: 118, color: "#842323" },
          { x: 165, y: 100, w: 135, h: 98, color: "#683028" },
          { x: 875, y: 100, w: 140, h: 98, color: "#683028" }
        ],
        vehicles: [{ x: 600, y: 505, w: 62, h: 128, angle: -0.18, type: "pickup" }],
        desks: [
          { x: 558, y: 105, w: 84, h: 40 },
          { x: 145, y: 525, w: 66, h: 36 }, { x: 970, y: 525, w: 66, h: 36 }
        ],
        crates: [
          { x: 140, y: 190, w: 42, h: 36 }, { x: 318, y: 92, w: 40, h: 42 },
          { x: 830, y: 92, w: 40, h: 42 }, { x: 465, y: 480, w: 40, h: 36 }, { x: 710, y: 480, w: 40, h: 36 }
        ],
        barrels: [{ x: 365, y: 575, r: 14 }, { x: 835, y: 575, r: 14 }],
        fuelBarrels: [
          { id: "m3fb1", x: 460, y: 310, r: 15 },
          { id: "m3fb2", x: 740, y: 310, r: 15 }
        ],
        palms: [
          { x: 42, y: 108, r: 28 }, { x: 45, y: 540, r: 28 },
          { x: 1152, y: 110, r: 28 }, { x: 1148, y: 540, r: 28 }
        ],
        rocks: [{ x: 52, y: 245, r: 11 }, { x: 1145, y: 245, r: 11 }]
      },
      spawns: [
        { opId: "alpha", x: 50, y: 330, angle: 0 },
        { opId: "bravo", x: 346, y: 656, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1148, y: 330, angle: Math.PI },
        { opId: "delta", x: 854, y: 656, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m3hvt", x: 600, y: 142, angle: Math.PI / 2, hp: 155, archetype: "rifleman", isHvt: true },
        { id: "m3e1", x: 465, y: 155, angle: 1.15, hp: 90, archetype: "shotgunner" },
        { id: "m3e2", x: 735, y: 155, angle: 2.0, hp: 90, archetype: "shotgunner" },
        { id: "m3e3", x: 240, y: 145, angle: 1.45, hp: 80, archetype: "rifleman" },
        { id: "m3e4", x: 950, y: 145, angle: 1.65, hp: 80, archetype: "rifleman" },
        { id: "m3e5", x: 445, y: 318, angle: 1.5, hp: 80, archetype: "patrol", patrol: [{ x: 435, y: 318 }, { x: 560, y: 318 }] },
        { id: "m3e6", x: 750, y: 318, angle: 1.65, hp: 80, archetype: "patrol", patrol: [{ x: 755, y: 318 }, { x: 640, y: 318 }] },
        { id: "m3e7", x: 598, y: 335, angle: 1.57, hp: 85, archetype: "rifleman" },
        { id: "m3e8", x: 245, y: 520, angle: -1.1, hp: 80, archetype: "rifleman" },
        { id: "m3e9", x: 350, y: 515, angle: 1.8, hp: 80, archetype: "shotgunner" },
        { id: "m3e10", x: 945, y: 520, angle: -2.0, hp: 80, archetype: "rifleman" },
        { id: "m3e11", x: 845, y: 515, angle: 1.2, hp: 80, archetype: "rifleman" }
      ],
      hostages: [],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 185, y: 330 }, { x: 254, y: 310, sync: 1 }, { x: 254, y: 180 }, { x: 254, y: 335 }, { x: 540, y: 300, sync: 2 }, { x: 575, y: 175 }],
          charlie: [{ x: 1010, y: 330 }, { x: 950, y: 310, sync: 1 }, { x: 950, y: 180 }, { x: 950, y: 335 }, { x: 640, y: 300, sync: 2 }, { x: 635, y: 175 }],
          bravo: [{ x: 346, y: 565 }, { x: 265, y: 505 }, { x: 265, y: 365 }, { x: 465, y: 335 }],
          delta: [{ x: 854, y: 565 }, { x: 935, y: 505 }, { x: 935, y: 365 }, { x: 745, y: 335 }]
        },
        throws: [
          { opId: "bravo", type: "smoke", fromX: 346, fromY: 540, toX: 598, toY: 385, triggerDist: 90 },
          { opId: "alpha", type: "flash", fromX: 560, fromY: 285, toX: 600, toY: 165, triggerDist: 85 }
        ],
        c4Doors: ["m3d7"]
      }
    },

    // =========================================================================
    // MISSION 4: DUSK MARKET (Golden-Hour · Secure Intel Laptop · 10 Hostiles)
    // =========================================================================
    {
      id: 3,
      code: "04",
      title: "DUSK MARKET",
      banner: "DUSK MARKET · SECURE INTEL",
      temp: "27°C",
      reward: 550,
      theme: "dusk",
      objectivePrimary: "SECURE INTEL LAPTOP",
      objectiveSecondary: "EXTRACT DATA & CLEAR",
      description:
        "Golden-hour raid through tight bazaar alleyways and merchant shops. Patrol guards sweep the central market lane—flank through side doors, secure the encrypted Intel Laptop in the North Office, and clear all hostiles.",
      type: "intel",
      compoundBounds: { x: 105, y: 44, w: 990, h: 592 },
      walls: [
        // Outer walls
        { x: 105, y: 44, w: 990, h: T },
        { x: 105, y: 618, w: 365, h: T }, { x: 530, y: 618, w: 565, h: T },
        { x: 105, y: 44, w: T, h: 246 }, { x: 105, y: 350, w: T, h: 286 },
        { x: 1077, y: 44, w: T, h: 246 }, { x: 1077, y: 350, w: T, h: 286 },

        // North Intel Office (x:410..790, y:44..220)
        { x: 410, y: 44, w: T, h: 176 }, { x: 772, y: 44, w: T, h: 176 },
        { x: 410, y: 202, w: 150, h: T }, { x: 620, y: 202, w: 170, h: T }, // door 560..620

        // West Bazaar Shops (x:105..365)
        { x: 350, y: 44, w: T, h: 110 }, { x: 350, y: 210, w: T, h: 140 },
        { x: 105, y: 230, w: 110, h: T }, { x: 271, y: 230, w: 97, h: T },
        { x: 105, y: 425, w: 120, h: T }, { x: 281, y: 425, w: 100, h: T },
        { x: 365, y: 425, w: T, h: 75 }, { x: 365, y: 556, w: T, h: 80 },

        // East Bazaar Shops (x:835..1077)
        { x: 835, y: 44, w: T, h: 110 }, { x: 835, y: 210, w: T, h: 140 },
        { x: 835, y: 230, w: 95, h: T }, { x: 986, y: 230, w: 109, h: T },
        { x: 825, y: 425, w: 105, h: T }, { x: 986, y: 425, w: 109, h: T },
        { x: 825, y: 425, w: T, h: 75 }, { x: 825, y: 556, w: T, h: 80 },

        // Market Stalls (central cover)
        { x: 485, y: 340, w: 72, h: 24 },
        { x: 642, y: 340, w: 72, h: 24 },
        { x: 562, y: 465, w: 76, h: 24 }
      ],
      doors: [
        { id: "m4d1", x: 105, y: 290, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m4d2", x: 1077, y: 290, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m4d3", x: 470, y: 618, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m4d4", x: 560, y: 202, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m4d5", x: 350, y: 154, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m4d6", x: 215, y: 230, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m4d7", x: 225, y: 425, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m4d8", x: 365, y: 500, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m4d9", x: 835, y: 154, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m4d10", x: 930, y: 230, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m4d11", x: 930, y: 425, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m4d12", x: 825, y: 500, w: T, h: 56, orientation: "v", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 475, y: 78, w: 235, h: 95, color: "#7f2d24" },
          { x: 165, y: 475, w: 135, h: 95, color: "#6a4c28" },
          { x: 885, y: 475, w: 135, h: 95, color: "#723228" }
        ],
        vehicles: [],
        desks: [
          { x: 560, y: 86, w: 80, h: 38 },
          { x: 155, y: 95, w: 62, h: 36 },
          { x: 970, y: 95, w: 62, h: 36 }
        ],
        crates: [
          { x: 432, y: 385, w: 36, h: 36 }, { x: 730, y: 385, w: 36, h: 36 },
          { x: 295, y: 100, w: 36, h: 36 }, { x: 865, y: 100, w: 36, h: 36 }
        ],
        barrels: [{ x: 155, y: 575, r: 14 }, { x: 1035, y: 575, r: 14 }],
        fuelBarrels: [
          { id: "m4fb1", x: 598, y: 350, r: 15 },
          { id: "m4fb2", x: 910, y: 325, r: 15 }
        ],
        palms: [
          { x: 48, y: 115, r: 28 }, { x: 48, y: 535, r: 26 },
          { x: 1148, y: 115, r: 28 }, { x: 1148, y: 535, r: 26 }
        ],
        rocks: [{ x: 56, y: 245, r: 11 }, { x: 1142, y: 410, r: 11 }]
      },
      spawns: [
        { opId: "alpha", x: 58, y: 320, angle: 0 },
        { opId: "bravo", x: 492, y: 654, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1140, y: 320, angle: Math.PI },
        { opId: "delta", x: 542, y: 654, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m4e1", x: 515, y: 140, angle: 1.4, hp: 85, archetype: "rifleman" },
        { id: "m4e2", x: 675, y: 140, angle: 1.7, hp: 85, archetype: "shotgunner" },
        { id: "m4e3", x: 235, y: 145, angle: 1.5, hp: 80, archetype: "rifleman" },
        { id: "m4e4", x: 950, y: 145, angle: 1.6, hp: 80, archetype: "rifleman" },
        { id: "m4e5", x: 470, y: 275, angle: 0, hp: 80, archetype: "patrol", patrol: [{ x: 445, y: 275 }, { x: 750, y: 275 }] },
        { id: "m4e6", x: 720, y: 410, angle: Math.PI, hp: 80, archetype: "patrol", patrol: [{ x: 745, y: 410 }, { x: 455, y: 410 }] },
        { id: "m4e7", x: 255, y: 520, angle: -0.5, hp: 80, archetype: "shotgunner" },
        { id: "m4e8", x: 935, y: 520, angle: -2.6, hp: 80, archetype: "shotgunner" },
        { id: "m4e9", x: 525, y: 530, angle: 1.57, hp: 80, archetype: "rifleman" },
        { id: "m4e10", x: 675, y: 530, angle: 1.57, hp: 80, archetype: "rifleman" }
      ],
      hostages: [],
      intel: [{ id: "int1", x: 600, y: 105, name: "INTEL", secured: false, progress: 0 }],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 235, y: 320 }, { x: 245, y: 275, sync: 1 }, { x: 245, y: 165 }, { x: 410, y: 265 }, { x: 590, y: 245, sync: 2 }, { x: 600, y: 120 }],
          charlie: [{ x: 965, y: 320 }, { x: 958, y: 275, sync: 1 }, { x: 958, y: 165 }, { x: 775, y: 265 }, { x: 615, y: 245, sync: 2 }, { x: 650, y: 145 }],
          bravo: [{ x: 495, y: 565 }, { x: 410, y: 525 }, { x: 275, y: 520 }, { x: 255, y: 380 }],
          delta: [{ x: 550, y: 565 }, { x: 760, y: 525 }, { x: 915, y: 520 }, { x: 945, y: 380 }]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 575, fromY: 238, toX: 595, toY: 135, triggerDist: 80 }
        ],
        c4Doors: ["m4d4"]
      }
    },

    // =========================================================================
    // MISSION 5: EMBASSY COURTYARD (Rescue 3 VIPs · Dual-Wing · 12 Hostiles)
    // =========================================================================
    {
      id: 4,
      code: "05",
      title: "EMBASSY COURTYARD",
      banner: "EMBASSY COURTYARD · 3 VIPS",
      temp: "33°C",
      reward: 600,
      theme: "daylight",
      objectivePrimary: "RESCUE 3 EMBASSY VIPS",
      objectiveSecondary: "COORDINATE 2-WING BREACH",
      description:
        "Three embassy officials are trapped across the West Consulate, North Archive, and East Wing. Synchronize multi-door breaches and flashbang throws to clear all 3 wings without casualties.",
      type: "hostage",
      compoundBounds: { x: 95, y: 42, w: 1010, h: 596 },
      walls: [
        { x: 95, y: 42, w: 1010, h: T },
        { x: 95, y: 620, w: 465, h: T }, { x: 620, y: 620, w: 485, h: T },
        { x: 95, y: 42, w: T, h: 250 }, { x: 95, y: 352, w: T, h: 286 },
        { x: 1087, y: 42, w: T, h: 250 }, { x: 1087, y: 352, w: T, h: 286 },

        // West Consulate (x:95..390, y:42..265)
        { x: 390, y: 42, w: T, h: 108 }, { x: 390, y: 206, w: T, h: 75 },
        { x: 95, y: 265, w: 135, h: T }, { x: 286, y: 265, w: 122, h: T },

        // North Archive (x:410..790, y:42..215)
        { x: 790, y: 42, w: T, h: 108 }, { x: 790, y: 206, w: T, h: 75 },
        { x: 408, y: 215, w: 162, h: T }, { x: 626, y: 215, w: 182, h: T },

        // East Wing (x:790..1087, y:42..265)
        { x: 790, y: 265, w: 125, h: T }, { x: 971, y: 265, w: 134, h: T },

        // South Guard Wings
        { x: 95, y: 425, w: 155, h: T }, { x: 306, y: 425, w: 112, h: T },
        { x: 400, y: 425, w: T, h: 75 }, { x: 400, y: 556, w: T, h: 82 },
        { x: 785, y: 425, w: 125, h: T }, { x: 966, y: 425, w: 139, h: T },
        { x: 785, y: 425, w: T, h: 75 }, { x: 785, y: 556, w: T, h: 82 },

        // Central fountain / planter walls
        { x: 540, y: 360, w: 120, h: 42 }
      ],
      doors: [
        { id: "m5d1", x: 95, y: 292, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m5d2", x: 1087, y: 292, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m5d3", x: 560, y: 620, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m5d4", x: 230, y: 265, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m5d5", x: 390, y: 150, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m5d6", x: 570, y: 215, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m5d7", x: 790, y: 150, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m5d8", x: 915, y: 265, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m5d9", x: 250, y: 425, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m5d10", x: 400, y: 500, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m5d11", x: 910, y: 425, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m5d12", x: 785, y: 500, w: T, h: 56, orientation: "v", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 150, y: 88, w: 170, h: 120, color: "#782828" },
          { x: 485, y: 78, w: 230, h: 98, color: "#2c4666" },
          { x: 855, y: 88, w: 170, h: 120, color: "#782828" }
        ],
        vehicles: [{ x: 600, y: 515, w: 62, h: 126, angle: 0.14, type: "pickup" }],
        desks: [{ x: 150, y: 500, w: 68, h: 36 }, { x: 970, y: 500, w: 68, h: 36 }],
        crates: [
          { x: 455, y: 315, w: 38, h: 38 }, { x: 710, y: 315, w: 38, h: 38 },
          { x: 330, y: 545, w: 40, h: 38 }, { x: 830, y: 545, w: 40, h: 38 }
        ],
        barrels: [{ x: 440, y: 450, r: 14 }, { x: 750, y: 450, r: 14 }],
        fuelBarrels: [{ id: "m5fb1", x: 515, y: 310, r: 15 }],
        palms: [
          { x: 44, y: 112, r: 28 }, { x: 44, y: 530, r: 26 },
          { x: 1150, y: 112, r: 28 }, { x: 1150, y: 530, r: 26 }
        ],
        rocks: [{ x: 54, y: 245, r: 10 }, { x: 1144, y: 245, r: 10 }]
      },
      spawns: [
        { opId: "alpha", x: 50, y: 322, angle: 0 },
        { opId: "bravo", x: 565, y: 656, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1146, y: 322, angle: Math.PI },
        { opId: "delta", x: 615, y: 656, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m5e1", x: 255, y: 155, angle: 1.5, hp: 80, archetype: "rifleman" },
        { id: "m5e2", x: 335, y: 185, angle: 2.6, hp: 80, archetype: "shotgunner" },
        { id: "m5e3", x: 535, y: 135, angle: 1.5, hp: 85, archetype: "rifleman" },
        { id: "m5e4", x: 665, y: 135, angle: 1.65, hp: 85, archetype: "rifleman" },
        { id: "m5e5", x: 865, y: 185, angle: 0.5, hp: 80, archetype: "shotgunner" },
        { id: "m5e6", x: 945, y: 155, angle: 1.6, hp: 80, archetype: "rifleman" },
        { id: "m5e7", x: 470, y: 295, angle: 0.2, hp: 80, archetype: "patrol", patrol: [{ x: 455, y: 295 }, { x: 735, y: 295 }] },
        { id: "m5e8", x: 725, y: 365, angle: 2.8, hp: 80, archetype: "rifleman" },
        { id: "m5e9", x: 255, y: 525, angle: -0.9, hp: 80, archetype: "rifleman" },
        { id: "m5e10", x: 345, y: 515, angle: 0.3, hp: 80, archetype: "shotgunner" },
        { id: "m5e11", x: 925, y: 525, angle: -2.2, hp: 80, archetype: "rifleman" },
        { id: "m5e12", x: 845, y: 515, angle: 2.8, hp: 80, archetype: "rifleman" }
      ],
      hostages: [
        { id: "m5h1", x: 165, y: 105, name: "VIP-1" },
        { id: "m5h2", x: 600, y: 95, name: "VIP-2" },
        { id: "m5h3", x: 1020, y: 105, name: "VIP-3" }
      ],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 175, y: 322 }, { x: 258, y: 305, sync: 1 }, { x: 258, y: 185 }, { x: 180, y: 118 }, { x: 450, y: 165 }, { x: 585, y: 110 }],
          charlie: [{ x: 1005, y: 322 }, { x: 942, y: 305, sync: 1 }, { x: 942, y: 185 }, { x: 1005, y: 118 }, { x: 750, y: 165 }],
          bravo: [{ x: 565, y: 565 }, { x: 460, y: 525, sync: 2 }, { x: 310, y: 525 }, { x: 275, y: 365 }, { x: 485, y: 300 }],
          delta: [{ x: 620, y: 565 }, { x: 725, y: 525, sync: 2 }, { x: 880, y: 525 }, { x: 935, y: 365 }, { x: 710, y: 300 }]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 258, fromY: 295, toX: 265, toY: 165, triggerDist: 75 },
          { opId: "charlie", type: "flash", fromX: 942, fromY: 295, toX: 925, toY: 165, triggerDist: 75 }
        ],
        c4Doors: []
      }
    },

    // =========================================================================
    // MISSION 6: CONVOY DEPOT (Multiple Trucks & Explosive Red Fuel Barrels · 13)
    // =========================================================================
    {
      id: 5,
      code: "06",
      title: "CONVOY DEPOT",
      banner: "CONVOY DEPOT · FUEL BARRELS",
      temp: "39°C",
      reward: 650,
      theme: "daylight",
      objectivePrimary: "CLEAR CONVOY DEPOT",
      objectiveSecondary: "USE EXPLOSIVE FUEL BARRELS",
      description:
        "Insurgent logistics depot packed with desert technical trucks and volatile red fuel barrels. Shoot or frag the red fuel drums to chain-detonate clustered defenders across the motor pool.",
      type: "clear",
      compoundBounds: { x: 95, y: 42, w: 1010, h: 596 },
      walls: [
        { x: 95, y: 42, w: 465, h: T }, { x: 620, y: 42, w: 485, h: T },
        { x: 95, y: 620, w: 465, h: T }, { x: 620, y: 620, w: 485, h: T },
        { x: 95, y: 42, w: T, h: 250 }, { x: 95, y: 352, w: T, h: 286 },
        { x: 1087, y: 42, w: T, h: 596 },

        // West Garage Bay (x:95..385, y:42..245)
        { x: 385, y: 42, w: T, h: 120 }, { x: 385, y: 218, w: T, h: 45 },
        { x: 95, y: 245, w: 140, h: T }, { x: 291, y: 245, w: 112, h: T },

        // East Fuel Shed (x:810..1087, y:42..260)
        { x: 810, y: 42, w: T, h: 125 }, { x: 810, y: 223, w: T, h: 55 },
        { x: 810, y: 260, w: 115, h: T }, { x: 981, y: 260, w: 124, h: T },

        // SE Maintenance Bay (x:810..1087, y:395..620)
        { x: 810, y: 395, w: 115, h: T }, { x: 981, y: 395, w: 124, h: T },
        { x: 810, y: 395, w: T, h: 90 }, { x: 810, y: 541, w: T, h: 97 },

        // SW Watch Room (x:95..385, y:420..620)
        { x: 95, y: 420, w: 140, h: T }, { x: 291, y: 420, w: 112, h: T },
        { x: 385, y: 420, w: T, h: 80 }, { x: 385, y: 556, w: T, h: 82 }
      ],
      doors: [
        { id: "m6d1", x: 95, y: 292, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m6d2", x: 560, y: 620, w: 60, h: T, orientation: "h", reinforced: false },
        { id: "m6d3", x: 235, y: 245, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m6d4", x: 385, y: 162, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m6d5", x: 810, y: 167, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m6d6", x: 925, y: 260, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m6d7", x: 925, y: 395, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m6d8", x: 810, y: 485, w: T, h: 56, orientation: "v", reinforced: false },
        { id: "m6d9", x: 235, y: 420, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m6d10", x: 385, y: 500, w: T, h: 56, orientation: "v", reinforced: false }
      ],
      props: {
        rugs: [{ x: 145, y: 475, w: 125, h: 88, color: "#5e5038" }],
        vehicles: [
          { x: 520, y: 205, w: 62, h: 132, angle: -0.22, type: "pickup" },
          { x: 690, y: 235, w: 62, h: 132, angle: 0.18, type: "pickup" },
          { x: 605, y: 455, w: 62, h: 132, angle: -0.45, type: "pickup" }
        ],
        desks: [{ x: 145, y: 95, w: 66, h: 36 }, { x: 970, y: 525, w: 66, h: 36 }],
        crates: [
          { x: 315, y: 85, w: 42, h: 42 }, { x: 1015, y: 95, w: 42, h: 42 },
          { x: 435, y: 350, w: 42, h: 42 }, { x: 735, y: 350, w: 42, h: 42 }
        ],
        barrels: [{ x: 145, y: 185, r: 14 }, { x: 1035, y: 190, r: 14 }],
        fuelBarrels: [
          { id: "m6fb1", x: 602, y: 185, r: 16 },
          { id: "m6fb2", x: 625, y: 205, r: 16 },
          { id: "m6fb3", x: 515, y: 385, r: 16 },
          { id: "m6fb4", x: 925, y: 160, r: 16 },
          { id: "m6fb5", x: 925, y: 495, r: 16 },
          { id: "m6fb6", x: 265, y: 155, r: 16 }
        ],
        palms: [
          { x: 44, y: 112, r: 28 }, { x: 44, y: 530, r: 26 },
          { x: 1148, y: 112, r: 28 }, { x: 1148, y: 530, r: 26 }
        ],
        rocks: [{ x: 55, y: 245, r: 12 }, { x: 1142, y: 340, r: 12 }]
      },
      spawns: [
        { opId: "alpha", x: 50, y: 322, angle: 0 },
        { opId: "bravo", x: 565, y: 656, angle: -Math.PI / 2 },
        { opId: "charlie", x: 50, y: 365, angle: 0 },
        { opId: "delta", x: 615, y: 656, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m6e1", x: 245, y: 135, angle: 1.4, hp: 80, archetype: "rifleman" },
        { id: "m6e2", x: 315, y: 185, angle: 2.3, hp: 85, archetype: "shotgunner" },
        { id: "m6e3", x: 595, y: 135, angle: 1.55, hp: 90, archetype: "rifleman" },
        { id: "m6e4", x: 645, y: 160, angle: 1.8, hp: 90, archetype: "shotgunner" },
        { id: "m6e5", x: 515, y: 335, angle: 1.5, hp: 85, archetype: "patrol", patrol: [{ x: 460, y: 335 }, { x: 745, y: 335 }] },
        { id: "m6e6", x: 710, y: 395, angle: 2.5, hp: 85, archetype: "rifleman" },
        { id: "m6e7", x: 505, y: 445, angle: 1.3, hp: 85, archetype: "rifleman" },
        { id: "m6e8", x: 255, y: 515, angle: -0.7, hp: 85, archetype: "shotgunner" },
        { id: "m6e9", x: 335, y: 515, angle: 0.4, hp: 80, archetype: "rifleman" },
        { id: "m6e10", x: 915, y: 125, angle: 1.7, hp: 90, archetype: "rifleman" },
        { id: "m6e11", x: 985, y: 175, angle: 2.6, hp: 140, archetype: "heavy" },
        { id: "m6e12", x: 915, y: 475, angle: 2.4, hp: 85, archetype: "shotgunner" },
        { id: "m6e13", x: 980, y: 530, angle: 2.9, hp: 85, archetype: "rifleman" }
      ],
      hostages: [],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 180, y: 322 }, { x: 262, y: 280, sync: 1 }, { x: 262, y: 185 }, { x: 430, y: 185 }, { x: 590, y: 155 }],
          charlie: [{ x: 180, y: 365 }, { x: 262, y: 395, sync: 1 }, { x: 262, y: 485 }, { x: 455, y: 495 }],
          bravo: [{ x: 565, y: 565 }, { x: 525, y: 465, sync: 2 }, { x: 545, y: 345 }, { x: 760, y: 195 }, { x: 915, y: 185 }],
          delta: [{ x: 635, y: 565 }, { x: 745, y: 515, sync: 2 }, { x: 875, y: 515 }, { x: 945, y: 455 }]
        },
        throws: [
          { opId: "bravo", type: "flash", fromX: 740, fromY: 205, toX: 930, toY: 165, triggerDist: 85 }
        ],
        c4Doors: ["m6d5"]
      }
    },

    // =========================================================================
    // MISSION 7: BUNKER TUNNELS (Reinforced Steel Doors + Heavy Gunners · 14)
    // =========================================================================
    {
      id: 6,
      code: "07",
      title: "BUNKER TUNNELS",
      banner: "BUNKER TUNNELS · HEAVY ARMOR",
      temp: "29°C",
      reward: 750,
      theme: "bunker",
      objectivePrimary: "CLEAR BUNKER COMPLEX",
      objectiveSecondary: "BREACH STEEL DOORS & HEAVIES",
      description:
        "Fortified desert command bunker guarded by Heavy Armored Gunners behind steel-reinforced bulkhead doors. Bring C4, SCAR-H armor-piercing rifles, flashbangs, or a Ballistic Shield to crack the inner vault.",
      type: "clear",
      compoundBounds: { x: 90, y: 40, w: 1020, h: 600 },
      walls: [
        { x: 90, y: 40, w: 1020, h: T },
        { x: 90, y: 622, w: 460, h: T }, { x: 620, y: 622, w: 490, h: T },
        { x: 90, y: 40, w: T, h: 255 }, { x: 90, y: 355, w: T, h: 285 },
        { x: 1092, y: 40, w: T, h: 255 }, { x: 1092, y: 355, w: T, h: 285 },

        // Inner Central Vault (x:365..835, y:185..475)
        { x: 365, y: 185, w: 205, h: T }, { x: 630, y: 185, w: 205, h: T }, // North steel door 570..630
        { x: 365, y: 457, w: 205, h: T }, { x: 630, y: 457, w: 205, h: T }, // South steel door 570..630
        { x: 365, y: 185, w: T, h: 112 }, { x: 365, y: 357, w: T, h: 118 }, // West steel door 297..357
        { x: 817, y: 185, w: T, h: 112 }, { x: 817, y: 357, w: T, h: 118 }, // East steel door 297..357

        // Outer corridor dividers
        { x: 90, y: 205, w: 120, h: T }, { x: 266, y: 205, w: 115, h: T },
        { x: 835, y: 205, w: 110, h: T }, { x: 1001, y: 205, w: 109, h: T },
        { x: 90, y: 455, w: 120, h: T }, { x: 266, y: 455, w: 115, h: T },
        { x: 835, y: 455, w: 110, h: T }, { x: 1001, y: 455, w: 109, h: T },

        // Vault pillars
        { x: 485, y: 295, w: 36, h: 70 },
        { x: 678, y: 295, w: 36, h: 70 }
      ],
      doors: [
        { id: "m7d1", x: 90, y: 295, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m7d2", x: 1092, y: 295, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m7d3", x: 550, y: 622, w: 70, h: T, orientation: "h", reinforced: false },
        { id: "m7d4", x: 570, y: 185, w: 60, h: T, orientation: "h", reinforced: true },
        { id: "m7d5", x: 570, y: 457, w: 60, h: T, orientation: "h", reinforced: true },
        { id: "m7d6", x: 365, y: 297, w: T, h: 60, orientation: "v", reinforced: true },
        { id: "m7d7", x: 817, y: 297, w: T, h: 60, orientation: "v", reinforced: true },
        { id: "m7d8", x: 210, y: 205, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m7d9", x: 945, y: 205, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m7d10", x: 210, y: 455, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m7d11", x: 945, y: 455, w: 56, h: T, orientation: "h", reinforced: false }
      ],
      props: {
        rugs: [{ x: 535, y: 265, w: 130, h: 130, color: "#4d2c28" }],
        vehicles: [],
        desks: [
          { x: 565, y: 310, w: 70, h: 40 },
          { x: 150, y: 95, w: 68, h: 36 }, { x: 985, y: 95, w: 68, h: 36 }
        ],
        crates: [
          { x: 405, y: 225, w: 38, h: 38 }, { x: 755, y: 225, w: 38, h: 38 },
          { x: 405, y: 395, w: 38, h: 38 }, { x: 755, y: 395, w: 38, h: 38 }
        ],
        barrels: [{ x: 145, y: 545, r: 14 }, { x: 1035, y: 545, r: 14 }],
        fuelBarrels: [
          { id: "m7fb1", x: 598, y: 245, r: 16 },
          { id: "m7fb2", x: 598, y: 410, r: 16 }
        ],
        palms: [{ x: 42, y: 112, r: 26 }, { x: 1152, y: 530, r: 26 }],
        rocks: [{ x: 48, y: 535, r: 13 }, { x: 1148, y: 120, r: 13 }]
      },
      spawns: [
        { opId: "alpha", x: 48, y: 325, angle: 0 },
        { opId: "bravo", x: 565, y: 656, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1148, y: 325, angle: Math.PI },
        { opId: "delta", x: 615, y: 656, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m7e1", x: 550, y: 280, angle: 1.57, hp: 175, archetype: "heavy" },
        { id: "m7e2", x: 650, y: 375, angle: -1.57, hp: 175, archetype: "heavy" },
        { id: "m7e3", x: 445, y: 325, angle: Math.PI, hp: 90, archetype: "shotgunner" },
        { id: "m7e4", x: 755, y: 325, angle: 0, hp: 90, archetype: "shotgunner" },
        { id: "m7e5", x: 235, y: 125, angle: 1.5, hp: 85, archetype: "rifleman" },
        { id: "m7e6", x: 965, y: 125, angle: 1.6, hp: 85, archetype: "rifleman" },
        { id: "m7e7", x: 595, y: 115, angle: 0, hp: 90, archetype: "patrol", patrol: [{ x: 430, y: 115 }, { x: 770, y: 115 }] },
        { id: "m7e8", x: 245, y: 325, angle: Math.PI, hp: 85, archetype: "rifleman" },
        { id: "m7e9", x: 955, y: 325, angle: 0, hp: 85, archetype: "rifleman" },
        { id: "m7e10", x: 235, y: 540, angle: -1.2, hp: 85, archetype: "shotgunner" },
        { id: "m7e11", x: 965, y: 540, angle: -1.9, hp: 85, archetype: "shotgunner" },
        { id: "m7e12", x: 470, y: 540, angle: 1.4, hp: 85, archetype: "rifleman" },
        { id: "m7e13", x: 725, y: 540, angle: 1.7, hp: 85, archetype: "rifleman" },
        { id: "m7e14", x: 600, y: 525, angle: 1.57, hp: 165, archetype: "heavy" }
      ],
      hostages: [],
      intel: [],
      bombs: [],
      autoPlan: {
        paths: {
          alpha: [{ x: 185, y: 325 }, { x: 315, y: 325, sync: 1 }, { x: 435, y: 325 }, { x: 540, y: 325 }],
          charlie: [{ x: 1010, y: 325 }, { x: 880, y: 325, sync: 1 }, { x: 760, y: 325 }, { x: 650, y: 325 }],
          bravo: [{ x: 565, y: 565 }, { x: 445, y: 545 }, { x: 255, y: 535 }, { x: 240, y: 150 }, { x: 575, y: 130 }],
          delta: [{ x: 635, y: 565 }, { x: 745, y: 545 }, { x: 945, y: 535 }, { x: 965, y: 150 }, { x: 645, y: 130 }]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 335, fromY: 325, toX: 540, toY: 315, triggerDist: 80 },
          { opId: "charlie", type: "flash", fromX: 865, fromY: 325, toX: 660, toY: 335, triggerDist: 80 }
        ],
        c4Doors: ["m7d6", "m7d7"]
      }
    },

    // =========================================================================
    // MISSION 8: BLACK SITE FINALE (Defuse Bomb + Rescue VIP + HVT · 16 Hostiles)
    // =========================================================================
    {
      id: 7,
      code: "08",
      title: "BLACK SITE FINALE",
      banner: "BLACK SITE · BOMB + VIP + HVT",
      temp: "36°C",
      reward: 1000,
      theme: "dusk",
      objectivePrimary: "DEFUSE BOMB · VIP · HVT",
      objectiveSecondary: "ALL 3 OBJECTIVES + CLEAR",
      description:
        "Grand finale at the desert Black Site. A timed explosive is ticking in the Central Core (75s), a high-value VIP is held in the West Wing, and the Supreme Warlord commands from the North Sanctum with Heavy Guards!",
      type: "finale",
      compoundBounds: { x: 88, y: 38, w: 1024, h: 604 },
      walls: [
        { x: 88, y: 38, w: 1024, h: T },
        { x: 88, y: 624, w: 462, h: T }, { x: 620, y: 624, w: 492, h: T },
        { x: 88, y: 38, w: T, h: 256 }, { x: 88, y: 354, w: T, h: 288 },
        { x: 1094, y: 38, w: T, h: 256 }, { x: 1094, y: 354, w: T, h: 288 },

        // North Warlord Sanctum (x:385..815, y:38..205)
        { x: 385, y: 38, w: T, h: 167 }, { x: 797, y: 38, w: T, h: 167 },
        { x: 385, y: 187, w: 180, h: T }, { x: 635, y: 187, w: 180, h: T }, // Reinforced door 565..635

        // West VIP Wing (x:88..385, y:38..245)
        { x: 88, y: 245, w: 135, h: T }, { x: 279, y: 245, w: 124, h: T },

        // East Armory Wing (x:797..1094, y:38..245)
        { x: 797, y: 245, w: 128, h: T }, { x: 981, y: 245, w: 131, h: T },

        // Central Bomb Core (x:445..755, y:290..465)
        { x: 445, y: 290, w: 120, h: T }, { x: 635, y: 290, w: 120, h: T },
        { x: 445, y: 447, w: 120, h: T }, { x: 635, y: 447, w: 120, h: T },
        { x: 445, y: 290, w: T, h: 55 }, { x: 445, y: 405, w: T, h: 60 },
        { x: 737, y: 290, w: T, h: 55 }, { x: 737, y: 405, w: T, h: 60 },

        // South Guard Bunkers
        { x: 88, y: 455, w: 145, h: T }, { x: 289, y: 455, w: 105, h: T },
        { x: 376, y: 455, w: T, h: 70 }, { x: 376, y: 581, w: T, h: 61 },
        { x: 805, y: 455, w: 115, h: T }, { x: 976, y: 455, w: 136, h: T },
        { x: 805, y: 455, w: T, h: 70 }, { x: 805, y: 581, w: T, h: 61 }
      ],
      doors: [
        { id: "m8d1", x: 88, y: 294, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m8d2", x: 1094, y: 294, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m8d3", x: 550, y: 624, w: 70, h: T, orientation: "h", reinforced: false },
        { id: "m8d4", x: 565, y: 187, w: 70, h: T, orientation: "h", reinforced: true },
        { id: "m8d5", x: 223, y: 245, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m8d6", x: 925, y: 245, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m8d7", x: 565, y: 447, w: 70, h: T, orientation: "h", reinforced: true },
        { id: "m8d8", x: 445, y: 345, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m8d9", x: 737, y: 345, w: T, h: 60, orientation: "v", reinforced: false },
        { id: "m8d10", x: 233, y: 455, w: 56, h: T, orientation: "h", reinforced: false },
        { id: "m8d11", x: 920, y: 455, w: 56, h: T, orientation: "h", reinforced: false }
      ],
      props: {
        rugs: [
          { x: 465, y: 74, w: 270, h: 90, color: "#8a2222" },
          { x: 145, y: 84, w: 170, h: 112, color: "#2d4c6b" },
          { x: 865, y: 84, w: 170, h: 112, color: "#683028" }
        ],
        vehicles: [
          { x: 465, y: 535, w: 58, h: 118, angle: -0.25, type: "pickup" },
          { x: 735, y: 535, w: 58, h: 118, angle: 0.25, type: "pickup" }
        ],
        desks: [{ x: 560, y: 84, w: 80, h: 36 }],
        crates: [
          { x: 405, y: 365, w: 32, h: 32 }, { x: 762, y: 365, w: 32, h: 32 },
          { x: 140, y: 530, w: 40, h: 40 }, { x: 1015, y: 530, w: 40, h: 40 }
        ],
        barrels: [{ x: 335, y: 95, r: 14 }, { x: 855, y: 95, r: 14 }],
        fuelBarrels: [
          { id: "m8fb1", x: 495, y: 245, r: 16 },
          { id: "m8fb2", x: 705, y: 245, r: 16 },
          { id: "m8fb3", x: 600, y: 520, r: 16 }
        ],
        palms: [
          { x: 40, y: 110, r: 26 }, { x: 40, y: 535, r: 26 },
          { x: 1152, y: 110, r: 26 }, { x: 1152, y: 535, r: 26 }
        ],
        rocks: [{ x: 48, y: 245, r: 11 }, { x: 1148, y: 245, r: 11 }]
      },
      spawns: [
        { opId: "alpha", x: 44, y: 324, angle: 0 },
        { opId: "bravo", x: 565, y: 658, angle: -Math.PI / 2 },
        { opId: "charlie", x: 1148, y: 324, angle: Math.PI },
        { opId: "delta", x: 615, y: 658, angle: -Math.PI / 2 }
      ],
      enemies: [
        { id: "m8hvt", x: 600, y: 122, angle: Math.PI / 2, hp: 195, archetype: "heavy", isHvt: true },
        { id: "m8e1", x: 475, y: 130, angle: 1.3, hp: 95, archetype: "shotgunner" },
        { id: "m8e2", x: 725, y: 130, angle: 1.85, hp: 95, archetype: "shotgunner" },
        { id: "m8e3", x: 245, y: 155, angle: 1.5, hp: 85, archetype: "rifleman" },
        { id: "m8e4", x: 325, y: 175, angle: 2.5, hp: 85, archetype: "shotgunner" },
        { id: "m8e5", x: 925, y: 155, angle: 1.6, hp: 85, archetype: "rifleman" },
        { id: "m8e6", x: 865, y: 175, angle: 0.6, hp: 90, archetype: "rifleman" },
        { id: "m8e7", x: 530, y: 370, angle: 1.57, hp: 165, archetype: "heavy" },
        { id: "m8e8", x: 670, y: 370, angle: 1.57, hp: 90, archetype: "shotgunner" },
        { id: "m8e9", x: 345, y: 345, angle: Math.PI, hp: 85, archetype: "patrol", patrol: [{ x: 270, y: 345 }, { x: 410, y: 345 }] },
        { id: "m8e10", x: 855, y: 345, angle: 0, hp: 85, archetype: "patrol", patrol: [{ x: 930, y: 345 }, { x: 790, y: 345 }] },
        { id: "m8e11", x: 255, y: 535, angle: -0.8, hp: 85, archetype: "rifleman" },
        { id: "m8e12", x: 330, y: 530, angle: 0.2, hp: 85, archetype: "shotgunner" },
        { id: "m8e13", x: 945, y: 535, angle: -2.3, hp: 85, archetype: "rifleman" },
        { id: "m8e14", x: 865, y: 530, angle: 2.9, hp: 85, archetype: "shotgunner" },
        { id: "m8e15", x: 600, y: 550, angle: 1.57, hp: 90, archetype: "rifleman" }
      ],
      hostages: [{ id: "m8h1", x: 168, y: 108, name: "VIP-1" }],
      intel: [],
      bombs: [{ id: "b1", x: 600, y: 370, timer: 75, maxTimer: 75, defused: false, progress: 0 }],
      autoPlan: {
        paths: {
          alpha: [{ x: 185, y: 324 }, { x: 250, y: 285, sync: 1 }, { x: 250, y: 170 }, { x: 185, y: 120 }, { x: 255, y: 365 }, { x: 490, y: 370 }],
          charlie: [{ x: 1010, y: 324 }, { x: 950, y: 285, sync: 1 }, { x: 950, y: 170 }, { x: 880, y: 365 }, { x: 695, y: 370 }],
          bravo: [{ x: 565, y: 570 }, { x: 585, y: 495, sync: 2 }, { x: 585, y: 380 }, { x: 585, y: 235 }, { x: 585, y: 145 }],
          delta: [{ x: 635, y: 570 }, { x: 615, y: 495, sync: 2 }, { x: 615, y: 380 }, { x: 615, y: 235 }, { x: 625, y: 145 }]
        },
        throws: [
          { opId: "alpha", type: "flash", fromX: 250, fromY: 275, toX: 265, toY: 165, triggerDist: 75 },
          { opId: "bravo", type: "flash", fromX: 585, fromY: 235, toX: 600, toY: 135, triggerDist: 80 }
        ],
        c4Doors: ["m8d7", "m8d4"]
      }
    }
  ];
// v8 Tutorial mission: "Training: Kill House" (kept separate so campaign indices never shift)
  window.TUTORIAL_MISSION = {
    id: 99,
    tutorial: true,
    code: "T0",
    title: "TRAINING: KILL HOUSE",
    banner: "TRAINING · KILL HOUSE",
    temp: "30°C",
    reward: 0,
    theme: "daylight",
    objectivePrimary: "CLEAR THE KILL HOUSE",
    objectiveSecondary: "PRACTICE TARGETS",
    description: "A small training house with practice targets that never shoot back.",
    type: "clear",
    compoundBounds: { x: 250, y: 90, w: 700, h: 540 },
    walls: [
      { x: 380, y: 140, w: 480, h: T },
      { x: 380, y: 140, w: T, h: 360 },
      { x: 842, y: 140, w: T, h: 360 },
      { x: 612, y: 140, w: T, h: 360 },
      { x: 380, y: 482, w: 120, h: T },
      { x: 560, y: 482, w: 52, h: T },
      { x: 630, y: 482, w: 80, h: T },
      { x: 770, y: 482, w: 90, h: T }
    ],
    doors: [
      { id: "td1", x: 500, y: 482, w: 60, h: T, orientation: "h", reinforced: false },
      { id: "td2", x: 710, y: 482, w: 60, h: T, orientation: "h", reinforced: true }
    ],
    props: {
      rugs: [
        { x: 440, y: 200, w: 120, h: 80, color: "#586242" },
        { x: 680, y: 200, w: 120, h: 80, color: "#752a25" }
      ],
      vehicles: [],
      desks: [],
      crates: [
        { x: 410, y: 420, w: 36, h: 32 },
        { x: 800, y: 420, w: 34, h: 34 }
      ],
      barrels: [{ x: 590, y: 180, r: 12 }],
      fuelBarrels: [],
      palms: [{ x: 200, y: 200, r: 28 }, { x: 1000, y: 480, r: 26 }],
      rocks: [{ x: 300, y: 560, r: 10 }]
    },
    spawns: [
      { opId: "alpha", x: 420, y: 600, angle: -Math.PI / 2 },
      { opId: "bravo", x: 905, y: 612, angle: -2.6 }
    ],
    enemies: [
      { id: "t1", x: 500, y: 300, angle: Math.PI / 2, hp: 40, archetype: "rifleman", dummy: true },
      { id: "t2", x: 735, y: 280, angle: Math.PI / 2, hp: 40, archetype: "rifleman", dummy: true },
      { id: "t3", x: 770, y: 390, angle: 2.2, hp: 40, archetype: "rifleman", dummy: true }
    ],
    hostages: [],
    intel: [],
    bombs: [],
    autoPlan: null
  };
})();
