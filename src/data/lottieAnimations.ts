/**
 * LogicSphere Solutions — Custom 5-Stage Growth Methodology Lottie Animations
 * Color Palette:
 * - Electric Blue: #38A8FF (rgb: 0.22, 0.66, 1.0)
 * - Cyan Accent: #48D8FF (rgb: 0.28, 0.85, 1.0)
 * - Deep Blue: #0A1F3D (rgb: 0.04, 0.12, 0.24)
 * - Pure White: #FFFFFF (rgb: 1.0, 1.0, 1.0)
 * - Emerald Green: #10B981 (rgb: 0.06, 0.73, 0.51)
 *
 * Each animation is a full Bodymovin Lottie v5.7 specification with 60fps fluid vector transforms.
 */

// 1. STAGE 01: DISCOVER — Radar Scan, Target Acquisition & Audience Discovery
export const discoverLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 500,
  h: 500,
  nm: 'Stage 01 - Discover Radar',
  ddd: 0,
  assets: [],
  layers: [
    // Layer: Radar Sweeper Beam (Rotating 360 deg)
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Radar Sweep Needle',
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 180, s: [360] }
          ]
        },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'gr',
          nm: 'Beam Group',
          it: [
            {
              ty: 'sh',
              nm: 'Wedge Path',
              ks: {
                a: 0,
                k: {
                  c: true,
                  i: [[0, 0], [0, 0], [-20, -50], [0, 0]],
                  o: [[0, 0], [50, 20], [0, 0], [0, 0]],
                  v: [[0, 0], [170, -60], [180, 0], [0, 0]]
                }
              }
            },
            {
              ty: 'fl',
              nm: 'Fill Cyan Glow',
              o: { a: 0, k: 35 },
              c: { a: 0, k: [0.28, 0.85, 1.0, 1] }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        {
          ty: 'gr',
          nm: 'Leading Needle Line',
          it: [
            {
              ty: 'sh',
              nm: 'Needle Path',
              ks: {
                a: 0,
                k: {
                  c: false,
                  i: [[0, 0], [0, 0]],
                  o: [[0, 0], [0, 0]],
                  v: [[0, 0], [180, 0]]
                }
              }
            },
            {
              ty: 'st',
              nm: 'Stroke Electric Blue',
              c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
              o: { a: 0, k: 90 },
              w: { a: 0, k: 2.5 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        }
      ]
    },
    // Layer: Concentric Pulsing Radar Rings
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Pulse Wave Outer',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [80], e: [0] },
            { t: 90, s: [0], e: [80] },
            { t: 180, s: [80] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [30, 30, 100], e: [110, 110, 100] },
            { t: 90, s: [110, 110, 100], e: [30, 30, 100] },
            { t: 180, s: [30, 30, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Circle Shape',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [320, 320] }
        },
        {
          ty: 'st',
          nm: 'Stroke',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 60 },
          w: { a: 0, k: 2 }
        }
      ]
    },
    // Layer: Static Target Grid Circles
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Static Grid Rings',
      sr: 1,
      ks: {
        o: { a: 0, k: 65 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Ring 1',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [360, 360] }
        },
        {
          ty: 'el',
          nm: 'Ring 2',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [240, 240] }
        },
        {
          ty: 'el',
          nm: 'Ring 3',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [120, 120] }
        },
        {
          ty: 'st',
          nm: 'Stroke Ring',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 30 },
          w: { a: 0, k: 1.5 }
        }
      ]
    },
    // Layer: Crosshair Axes
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Crosshairs',
      sr: 1,
      ks: {
        o: { a: 0, k: 45 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'sh',
          nm: 'Horizontal Axis',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[-190, 0], [190, 0]]
            }
          }
        },
        {
          ty: 'sh',
          nm: 'Vertical Axis',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[0, -190], [0, 190]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Crosshair Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 40 },
          w: { a: 0, k: 1 }
        }
      ]
    },
    // Layer: Discovery Target Blip 1
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Target Blip Alpha',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 20, s: [0], e: [100] },
            { t: 45, s: [100], e: [20] },
            { t: 110, s: [20], e: [100] },
            { t: 140, s: [100], e: [0] },
            { t: 180, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [315, 185, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 20, s: [60, 60, 100], e: [130, 130, 100] },
            { t: 50, s: [130, 130, 100], e: [100, 100, 100] },
            { t: 180, s: [100, 100, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Blip Dot',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [14, 14] }
        },
        {
          ty: 'fl',
          nm: 'Blip Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 95 }
        },
        {
          ty: 'el',
          nm: 'Blip Outer Ring',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [32, 32] }
        },
        {
          ty: 'st',
          nm: 'Blip Outer Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 70 },
          w: { a: 0, k: 1.5 }
        }
      ]
    },
    // Layer: Discovery Target Blip 2
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Target Blip Beta',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 70, s: [0], e: [100] },
            { t: 95, s: [100], e: [30] },
            { t: 150, s: [30], e: [100] },
            { t: 180, s: [0] }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [175, 310, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 70, s: [60, 60, 100], e: [120, 120, 100] },
            { t: 100, s: [120, 120, 100], e: [100, 100, 100] },
            { t: 180, s: [100, 100, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Blip Dot Beta',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [12, 12] }
        },
        {
          ty: 'fl',
          nm: 'Fill',
          c: { a: 0, k: [0.06, 0.73, 0.51, 1] },
          o: { a: 0, k: 95 }
        }
      ]
    },
    // Layer: Center Radar Core
    {
      ddd: 0,
      ind: 7,
      ty: 4,
      nm: 'Center Core',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [90, 90, 100], e: [115, 115, 100] },
            { t: 90, s: [115, 115, 100], e: [90, 90, 100] },
            { t: 180, s: [90, 90, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Center Core Ring',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [26, 26] }
        },
        {
          ty: 'fl',
          nm: 'Fill Cyan Core',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 80 }
        },
        {
          ty: 'el',
          nm: 'Center Core Dot',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [10, 10] }
        },
        {
          ty: 'fl',
          nm: 'Fill White Dot',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    }
  ]
};

// 2. STAGE 02: STRATEGY — Blueprint Grid, Pivoting Compass & Strategic Flow
export const strategyLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 500,
  h: 500,
  nm: 'Stage 02 - Blueprint Compass Strategy',
  ddd: 0,
  assets: [],
  layers: [
    // Layer: Rotating Architect Compass Needle
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Drafting Compass',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [-30], e: [35] },
            { t: 90, s: [35], e: [-30] },
            { t: 180, s: [-30] }
          ]
        },
        p: { a: 0, k: [250, 180, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        // Compass Left Arm
        {
          ty: 'gr',
          nm: 'Compass Left Arm',
          it: [
            {
              ty: 'sh',
              nm: 'Arm Path',
              ks: {
                a: 0,
                k: {
                  c: false,
                  i: [[0, 0], [0, 0]],
                  o: [[0, 0], [0, 0]],
                  v: [[0, 0], [-55, 130]]
                }
              }
            },
            {
              ty: 'st',
              nm: 'Arm Stroke',
              c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
              o: { a: 0, k: 95 },
              w: { a: 0, k: 3.5 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        // Compass Right Arm
        {
          ty: 'gr',
          nm: 'Compass Right Arm',
          it: [
            {
              ty: 'sh',
              nm: 'Arm Path',
              ks: {
                a: 0,
                k: {
                  c: false,
                  i: [[0, 0], [0, 0]],
                  o: [[0, 0], [0, 0]],
                  v: [[0, 0], [55, 130]]
                }
              }
            },
            {
              ty: 'st',
              nm: 'Arm Stroke',
              c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
              o: { a: 0, k: 95 },
              w: { a: 0, k: 3.5 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        // Compass Pivot Head
        {
          ty: 'el',
          nm: 'Pivot Joint',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [22, 22] }
        },
        {
          ty: 'fl',
          nm: 'Pivot Fill',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 95 }
        }
      ]
    },
    // Layer: Strategic Dynamic Arc Tracing
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Traced Strategic Arc',
      sr: 1,
      ks: {
        o: { a: 0, k: 80 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [90, 90, 100], e: [110, 110, 100] },
            { t: 90, s: [110, 110, 100], e: [90, 90, 100] },
            { t: 180, s: [90, 90, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Arc Circle',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [260, 260] }
        },
        {
          ty: 'st',
          nm: 'Arc Dash Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 70 },
          w: { a: 0, k: 2 }
        }
      ]
    },
    // Layer: Strategic Pathway Nodes Connecting
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Connected Channel Nodes',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        // Pathway lines between nodes
        {
          ty: 'sh',
          nm: 'Pathway 1-2-3-4',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0], [0, 0]],
              v: [[-130, 80], [-50, -40], [50, -40], [130, 80]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Pathway Stroke',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 75 },
          w: { a: 0, k: 3 }
        },
        // Node 1: Left Search Node
        {
          ty: 'el',
          nm: 'Node Left',
          p: { a: 0, k: [-130, 80] },
          s: { a: 0, k: [20, 20] }
        },
        // Node 2: Center-Left Blueprint Node
        {
          ty: 'el',
          nm: 'Node Mid Left',
          p: { a: 0, k: [-50, -40] },
          s: { a: 0, k: [22, 22] }
        },
        // Node 3: Center-Right Funnel Node
        {
          ty: 'el',
          nm: 'Node Mid Right',
          p: { a: 0, k: [50, -40] },
          s: { a: 0, k: [22, 22] }
        },
        // Node 4: Right Conversion Node
        {
          ty: 'el',
          nm: 'Node Right',
          p: { a: 0, k: [130, 80] },
          s: { a: 0, k: [20, 20] }
        },
        {
          ty: 'fl',
          nm: 'Nodes Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 90 }
        }
      ]
    },
    // Layer: Blueprint Grid Backdrop
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Blueprint Grid',
      sr: 1,
      ks: {
        o: { a: 0, k: 25 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 250, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'rc',
          nm: 'Grid Box',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [340, 260] },
          r: { a: 0, k: 16 }
        },
        {
          ty: 'st',
          nm: 'Grid Border',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 50 },
          w: { a: 0, k: 1.5 }
        }
      ]
    }
  ]
};

// 3. STAGE 03: LAUNCH — Ascending Rocket, Sonic Shockwaves & Propulsion Thrust
export const launchLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 500,
  h: 500,
  nm: 'Stage 03 - Rocket Launch Execution',
  ddd: 0,
  assets: [],
  layers: [
    // Layer: Sleek Rocket Vehicle Body (Floating with hover bob)
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Rocket Craft',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [250, 220, 0], e: [250, 200, 0] },
            { t: 90, s: [250, 200, 0], e: [250, 220, 0] },
            { t: 180, s: [250, 220, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        // Rocket Nose & Fuselage
        {
          ty: 'gr',
          nm: 'Fuselage Group',
          it: [
            {
              ty: 'sh',
              nm: 'Fuselage Path',
              ks: {
                a: 0,
                k: {
                  c: true,
                  i: [[0, -35], [20, 15], [0, 0], [0, 0], [-20, 15]],
                  o: [[20, 15], [0, 0], [0, 0], [-20, 15], [0, -35]],
                  v: [[0, -90], [32, 20], [28, 45], [-28, 45], [-32, 20]]
                }
              }
            },
            {
              ty: 'fl',
              nm: 'Fuselage Fill',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 95 }
            },
            {
              ty: 'st',
              nm: 'Fuselage Stroke',
              c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
              o: { a: 0, k: 80 },
              w: { a: 0, k: 2 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        // Left Wing
        {
          ty: 'gr',
          nm: 'Left Wing',
          it: [
            {
              ty: 'sh',
              nm: 'Wing Path',
              ks: {
                a: 0,
                k: {
                  c: true,
                  i: [[0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0]],
                  v: [[-28, 20], [-55, 55], [-26, 45]]
                }
              }
            },
            {
              ty: 'fl',
              nm: 'Wing Fill',
              c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
              o: { a: 0, k: 100 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        // Right Wing
        {
          ty: 'gr',
          nm: 'Right Wing',
          it: [
            {
              ty: 'sh',
              nm: 'Wing Path',
              ks: {
                a: 0,
                k: {
                  c: true,
                  i: [[0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0]],
                  v: [[28, 20], [55, 55], [26, 45]]
                }
              }
            },
            {
              ty: 'fl',
              nm: 'Wing Fill',
              c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
              o: { a: 0, k: 100 }
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 }
            }
          ]
        },
        // Porthole Window
        {
          ty: 'el',
          nm: 'Window Glass',
          p: { a: 0, k: [0, -25] },
          s: { a: 0, k: [24, 24] }
        },
        {
          ty: 'fl',
          nm: 'Window Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 95 }
        },
        {
          ty: 'st',
          nm: 'Window Rim',
          c: { a: 0, k: [0.04, 0.12, 0.24, 1] },
          o: { a: 0, k: 80 },
          w: { a: 0, k: 3 }
        }
      ]
    },
    // Layer: Oscillating Jet Thruster Flame
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Exhaust Jet Flame',
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [250, 268, 0], e: [250, 248, 0] },
            { t: 90, s: [250, 248, 0], e: [250, 268, 0] },
            { t: 180, s: [250, 268, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 80, 100], e: [110, 125, 100] },
            { t: 45, s: [110, 125, 100], e: [95, 90, 100] },
            { t: 90, s: [95, 90, 100], e: [115, 130, 100] },
            { t: 135, s: [115, 130, 100], e: [100, 80, 100] },
            { t: 180, s: [100, 80, 100] }
          ]
        }
      },
      shapes: [
        // Outer Orange-Cyan Plasma Flame
        {
          ty: 'sh',
          nm: 'Outer Flame Path',
          ks: {
            a: 0,
            k: {
              c: true,
              i: [[-10, 0], [0, 0], [0, 0]],
              o: [[10, 0], [0, 0], [0, 0]],
              v: [[0, 75], [20, 0], [-20, 0]]
            }
          }
        },
        {
          ty: 'fl',
          nm: 'Flame Outer Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 80 }
        },
        // Inner Core White Flame
        {
          ty: 'sh',
          nm: 'Core Flame Path',
          ks: {
            a: 0,
            k: {
              c: true,
              i: [[-5, 0], [0, 0], [0, 0]],
              o: [[5, 0], [0, 0], [0, 0]],
              v: [[0, 45], [10, 0], [-10, 0]]
            }
          }
        },
        {
          ty: 'fl',
          nm: 'Flame Core Fill',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    },
    // Layer: Expanding Sonic Shockwaves (Falling downwards)
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Sonic Shockwave Ring 1',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [90], e: [0] },
            { t: 90, s: [0], e: [90] },
            { t: 180, s: [90] }
          ]
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [250, 275, 0], e: [250, 390, 0] },
            { t: 90, s: [250, 275, 0], e: [250, 390, 0] },
            { t: 180, s: [250, 275, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [30, 10, 100], e: [160, 45, 100] },
            { t: 90, s: [30, 10, 100], e: [160, 45, 100] },
            { t: 180, s: [30, 10, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Shockwave Oval',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [180, 80] }
        },
        {
          ty: 'st',
          nm: 'Shockwave Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 70 },
          w: { a: 0, k: 2 }
        }
      ]
    },
    // Layer: Velocity Speed Lines
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Speed Lines Streaks',
      sr: 1,
      ks: {
        o: { a: 0, k: 50 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [250, 100, 0], e: [250, 320, 0] },
            { t: 90, s: [250, 100, 0], e: [250, 320, 0] },
            { t: 180, s: [250, 100, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'sh',
          nm: 'Streak Left',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[-110, -50], [-110, 50]]
            }
          }
        },
        {
          ty: 'sh',
          nm: 'Streak Right',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[110, -30], [110, 70]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Streak Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 45 },
          w: { a: 0, k: 2 }
        }
      ]
    }
  ]
};

// 4. STAGE 04: OPTIMIZE — Diagnostic HUD, Oscillating Waveform & Needle Tuning
export const optimizeLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 500,
  h: 500,
  nm: 'Stage 04 - Diagnostic Optimize Wave',
  ddd: 0,
  assets: [],
  layers: [
    // Layer: Oscillating Waveform Graph (Sine Wave Motion)
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Live Analytics Wave',
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 270, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'sh',
          nm: 'Waveform Path',
          ks: {
            a: 1,
            k: [
              {
                t: 0,
                s: [
                  {
                    c: false,
                    i: [[0, 0], [25, -40], [25, 40], [25, -35], [25, 30], [0, 0]],
                    o: [[25, 30], [25, 40], [25, -40], [25, 35], [0, 0], [0, 0]],
                    v: [[-170, 0], [-100, -50], [-25, 40], [45, -45], [115, 35], [170, 0]]
                  }
                ],
                e: [
                  {
                    c: false,
                    i: [[0, 0], [25, 40], [25, -40], [25, 35], [25, -30], [0, 0]],
                    o: [[25, -30], [25, -40], [25, 40], [25, -35], [0, 0], [0, 0]],
                    v: [[-170, 0], [-100, 45], [-25, -45], [45, 40], [115, -35], [170, 0]]
                  }
                ]
              },
              {
                t: 90,
                s: [
                  {
                    c: false,
                    i: [[0, 0], [25, 40], [25, -40], [25, 35], [25, -30], [0, 0]],
                    o: [[25, -30], [25, -40], [25, 40], [25, -35], [0, 0], [0, 0]],
                    v: [[-170, 0], [-100, 45], [-25, -45], [45, 40], [115, -35], [170, 0]]
                  }
                ],
                e: [
                  {
                    c: false,
                    i: [[0, 0], [25, -40], [25, 40], [25, -35], [25, 30], [0, 0]],
                    o: [[25, 30], [25, 40], [25, -40], [25, 35], [0, 0], [0, 0]],
                    v: [[-170, 0], [-100, -50], [-25, 40], [45, -45], [115, 35], [170, 0]]
                  }
                ]
              },
              {
                t: 180,
                s: [
                  {
                    c: false,
                    i: [[0, 0], [25, -40], [25, 40], [25, -35], [25, 30], [0, 0]],
                    o: [[25, 30], [25, 40], [25, -40], [25, 35], [0, 0], [0, 0]],
                    v: [[-170, 0], [-100, -50], [-25, 40], [45, -45], [115, 35], [170, 0]]
                  }
                ]
              }
            ]
          }
        },
        {
          ty: 'st',
          nm: 'Wave Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 3.5 }
        }
      ]
    },
    // Layer: Semi-Circular Gauge Meter Arc
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Gauge Dial Arc',
      sr: 1,
      ks: {
        o: { a: 0, k: 80 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 160, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Dial Arc',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [220, 220] }
        },
        {
          ty: 'st',
          nm: 'Dial Stroke',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 50 },
          w: { a: 0, k: 6 }
        }
      ]
    },
    // Layer: Calibrating Needle (Pivoting into high ROAS zone)
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Tuning Needle',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [-45], e: [45] },
            { t: 60, s: [45], e: [20] },
            { t: 120, s: [20], e: [50] },
            { t: 180, s: [-45] }
          ]
        },
        p: { a: 0, k: [250, 160, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'sh',
          nm: 'Needle Pointer',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[0, 0], [0, -80]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Needle Stroke',
          c: { a: 0, k: [0.06, 0.73, 0.51, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 }
        },
        {
          ty: 'el',
          nm: 'Center Needle Hub',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [20, 20] }
        },
        {
          ty: 'fl',
          nm: 'Hub Fill',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    },
    // Layer: Dynamic A/B Sliders Tuning
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'A/B Tuning Sliders',
      sr: 1,
      ks: {
        o: { a: 0, k: 80 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [250, 360, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        // Track 1
        {
          ty: 'sh',
          nm: 'Track 1',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[-140, -18], [140, -18]]
            }
          }
        },
        // Track 2
        {
          ty: 'sh',
          nm: 'Track 2',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [0, 0]],
              o: [[0, 0], [0, 0]],
              v: [[-140, 18], [140, 18]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Tracks Stroke',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 40 },
          w: { a: 0, k: 3 }
        }
      ]
    },
    // Layer: Slider Handles Moving
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Slider Handle A',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [190, 342, 0], e: [310, 342, 0] },
            { t: 90, s: [310, 342, 0], e: [260, 342, 0] },
            { t: 180, s: [190, 342, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Handle A Circle',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [18, 18] }
        },
        {
          ty: 'fl',
          nm: 'Handle A Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    },
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Slider Handle B',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [320, 378, 0], e: [200, 378, 0] },
            { t: 90, s: [200, 378, 0], e: [290, 378, 0] },
            { t: 180, s: [320, 378, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Handle B Circle',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [18, 18] }
        },
        {
          ty: 'fl',
          nm: 'Handle B Fill',
          c: { a: 0, k: [0.06, 0.73, 0.51, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    }
  ]
};

// 5. STAGE 05: GROW — Staggered Compounding Bars, Rising Growth Trajectory & Apex Starburst
export const growLottie = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 180,
  w: 500,
  h: 500,
  nm: 'Stage 05 - Compounding Growth Scale',
  ddd: 0,
  assets: [],
  layers: [
    // Layer: Rising Growth Arrow Vector
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Exponential Arrow',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [250, 240, 0], e: [250, 220, 0] },
            { t: 90, s: [250, 220, 0], e: [250, 240, 0] },
            { t: 180, s: [250, 240, 0] }
          ]
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [95, 95, 100], e: [105, 105, 100] },
            { t: 90, s: [105, 105, 100], e: [95, 95, 100] },
            { t: 180, s: [95, 95, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'sh',
          nm: 'Trajectory Curve',
          ks: {
            a: 0,
            k: {
              c: false,
              i: [[0, 0], [40, 30], [0, 0]],
              o: [[-40, -30], [0, 0], [0, 0]],
              v: [[-160, 90], [20, 10], [160, -90]]
            }
          }
        },
        {
          ty: 'st',
          nm: 'Trajectory Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 }
        },
        // Arrowhead
        {
          ty: 'sh',
          nm: 'Arrowhead',
          ks: {
            a: 0,
            k: {
              c: true,
              i: [[0, 0], [0, 0], [0, 0]],
              o: [[0, 0], [0, 0], [0, 0]],
              v: [[175, -100], [140, -85], [155, -65]]
            }
          }
        },
        {
          ty: 'fl',
          nm: 'Arrowhead Fill',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 100 }
        }
      ]
    },
    // Layer: Bar 4 (Tallest Apex Bar)
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Bar 4 Scale',
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [370, 330, 0] },
        a: { a: 0, k: [0, 75, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 75, 100], e: [100, 125, 100] },
            { t: 90, s: [100, 125, 100], e: [100, 75, 100] },
            { t: 180, s: [100, 75, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'rc',
          nm: 'Column 4',
          p: { a: 0, k: [0, 75] },
          s: { a: 0, k: [44, 220] },
          r: { a: 0, k: 8 }
        },
        {
          ty: 'fl',
          nm: 'Bar 4 Fill Cyan',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 90 }
        }
      ]
    },
    // Layer: Bar 3 (Mid-High Scale)
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Bar 3 Scale',
      sr: 1,
      ks: {
        o: { a: 0, k: 90 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [290, 330, 0] },
        a: { a: 0, k: [0, 50, 0] },
        s: {
          a: 1,
          k: [
            { t: 15, s: [100, 70, 100], e: [100, 115, 100] },
            { t: 105, s: [100, 115, 100], e: [100, 70, 100] },
            { t: 180, s: [100, 70, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'rc',
          nm: 'Column 3',
          p: { a: 0, k: [0, 50] },
          s: { a: 0, k: [44, 160] },
          r: { a: 0, k: 8 }
        },
        {
          ty: 'fl',
          nm: 'Bar 3 Fill',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 85 }
        }
      ]
    },
    // Layer: Bar 2 (Medium Base)
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Bar 2 Scale',
      sr: 1,
      ks: {
        o: { a: 0, k: 80 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [210, 330, 0] },
        a: { a: 0, k: [0, 30, 0] },
        s: {
          a: 1,
          k: [
            { t: 30, s: [100, 70, 100], e: [100, 110, 100] },
            { t: 120, s: [100, 110, 100], e: [100, 70, 100] },
            { t: 180, s: [100, 70, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'rc',
          nm: 'Column 2',
          p: { a: 0, k: [0, 30] },
          s: { a: 0, k: [44, 110] },
          r: { a: 0, k: 8 }
        },
        {
          ty: 'fl',
          nm: 'Bar 2 Fill',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 70 }
        }
      ]
    },
    // Layer: Bar 1 (Initial Baseline)
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Bar 1 Baseline',
      sr: 1,
      ks: {
        o: { a: 0, k: 70 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [130, 330, 0] },
        a: { a: 0, k: [0, 15, 0] },
        s: {
          a: 1,
          k: [
            { t: 45, s: [100, 80, 100], e: [100, 105, 100] },
            { t: 135, s: [100, 105, 100], e: [100, 80, 100] },
            { t: 180, s: [100, 80, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'rc',
          nm: 'Column 1',
          p: { a: 0, k: [0, 15] },
          s: { a: 0, k: [44, 70] },
          r: { a: 0, k: 8 }
        },
        {
          ty: 'fl',
          nm: 'Bar 1 Fill',
          c: { a: 0, k: [0.22, 0.66, 1.0, 1] },
          o: { a: 0, k: 55 }
        }
      ]
    },
    // Layer: Apex Starburst Milestone Pulse
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Apex Starburst Pulse',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [30], e: [100] },
            { t: 90, s: [100], e: [30] },
            { t: 180, s: [30] }
          ]
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 180, s: [180] }
          ]
        },
        p: { a: 0, k: [415, 145, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [70, 70, 100], e: [120, 120, 100] },
            { t: 90, s: [120, 120, 100], e: [70, 70, 100] },
            { t: 180, s: [70, 70, 100] }
          ]
        }
      },
      shapes: [
        {
          ty: 'el',
          nm: 'Starburst Core',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [22, 22] }
        },
        {
          ty: 'fl',
          nm: 'Fill Starburst',
          c: { a: 0, k: [1, 1, 1, 1] },
          o: { a: 0, k: 100 }
        },
        {
          ty: 'el',
          nm: 'Starburst Aura Ring',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [48, 48] }
        },
        {
          ty: 'st',
          nm: 'Aura Stroke',
          c: { a: 0, k: [0.28, 0.85, 1.0, 1] },
          o: { a: 0, k: 80 },
          w: { a: 0, k: 2 }
        }
      ]
    }
  ]
};

// Map of 5 stages
export const PROCESS_LOTTIE_MAP: Record<number, any> = {
  0: discoverLottie,
  1: strategyLottie,
  2: launchLottie,
  3: optimizeLottie,
  4: growLottie,
};
