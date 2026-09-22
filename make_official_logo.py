import math

def generate_svg(theme="dark"):
    # theme="dark" means dark logo on light background (as in the uploaded image)
    # theme="light" means light logo for dark navbar/hero
    
    if theme == "dark":
        c_black = "#000000"
        c_dark = "#1E2229"
        c_mid = "#4B5563"
        c_light = "#9CA3AF"
        c_white = "#FFFFFF"
        text_primary = "#000000"
        text_secondary = "#1F2937"
    else:
        c_black = "#FFFFFF"
        c_dark = "#E2E8F0"
        c_mid = "#94A3B8"
        c_light = "#64748B"
        c_white = "#071A2F"
        text_primary = "#FFFFFF"
        text_secondary = "#94A3B8"

    shades = {
        3: c_black,
        2: c_dark,
        1: c_mid,
        0: c_light
    }

    # Hexagons list
    hex_data = [
        # (cx, cy, r, shade)
        # Crown
        (250, 68, 16.5, 3),
        (222, 74, 16, 2),
        (278, 74, 16, 1),
        (195, 87, 15.5, 2),
        (305, 87, 15.5, 3),

        # Row 2
        (168, 105, 15, 3),
        (196, 112, 16, 1),
        (224, 99, 16.5, 3),
        (250, 94, 17, 2),
        (276, 99, 16.5, 3),
        (304, 112, 16, 2),
        (332, 105, 15, 1),

        # Row 3
        (144, 128, 14.5, 2),
        (171, 133, 15.5, 3),
        (199, 137, 16, 2),
        (226, 124, 16.5, 1),
        (250, 120, 17, 3),
        (274, 124, 16.5, 2),
        (301, 137, 16, 3),
        (329, 133, 15.5, 2),
        (356, 128, 14, 3),

        # Row 4
        (128, 154, 14, 3),
        (153, 158, 15, 2),
        (180, 162, 15.5, 1),
        (208, 164, 16, 3),
        (236, 151, 16.5, 2),
        (264, 151, 16.5, 1),
        (292, 164, 16, 2),
        (320, 162, 15.5, 3),
        (347, 158, 15, 2),

        # Row 5 (Left curvature)
        (118, 183, 13.5, 2),
        (142, 186, 14.5, 3),
        (167, 189, 15, 2),
        (194, 191, 15.5, 3),
        (222, 178, 16, 1),

        # Row 6 (Bottom left rim)
        (116, 212, 13, 3),
        (139, 215, 14, 2),
        (163, 217, 14.5, 3),
    ]

    svg_hexes = []
    for cx, cy, r, s in hex_data:
        fill_color = shades[s]
        pts = []
        for i in range(6):
            a = math.radians(60 * i + 30)
            px = cx + r * math.cos(a)
            py = cy + r * math.sin(a) * 0.96
            pts.append(f"{px:.1f},{py:.1f}")
        poly = f'<polygon points="{" ".join(pts)}" fill="{fill_color}" stroke="{c_white}" stroke-width="1.8" stroke-linejoin="round" />'
        svg_hexes.append(poly)

    hex_block = "\n    ".join(svg_hexes)

    return f"""<svg viewBox="0 0 500 480" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Geodesic Sphere Dome -->
  <g class="geodesic-dome">
    {hex_block}
  </g>

  <!-- Flanking Molecular Clusters -->
  <!-- Left Molecular Cluster -->
  <g class="cluster-left">
    <!-- Chemical Bond Lines -->
    <line x1="168" y1="262" x2="182" y2="248" stroke="{c_black}" stroke-width="2.5" />
    <line x1="182" y1="248" x2="196" y2="256" stroke="{c_black}" stroke-width="2.5" />
    <line x1="196" y1="256" x2="196" y2="272" stroke="{c_black}" stroke-width="2.5" />
    <line x1="196" y1="272" x2="182" y2="280" stroke="{c_black}" stroke-width="2.5" />
    <line x1="182" y1="280" x2="168" y2="272" stroke="{c_black}" stroke-width="2.5" />
    <line x1="168" y1="272" x2="168" y2="262" stroke="{c_black}" stroke-width="2.5" />
    <line x1="168" y1="262" x2="154" y2="254" stroke="{c_black}" stroke-width="2.5" />
    <line x1="154" y1="254" x2="142" y2="264" stroke="{c_black}" stroke-width="2.5" />
    <line x1="182" y1="248" x2="182" y2="234" stroke="{c_black}" stroke-width="2.5" />
    
    <!-- Open Rings with Central Dots -->
    <circle cx="168" cy="262" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="182" cy="248" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="196" cy="256" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="196" cy="272" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="182" cy="280" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="168" cy="272" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="154" cy="254" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />
    <circle cx="142" cy="264" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />
    <circle cx="182" cy="234" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />

    <circle cx="168" cy="262" r="1.5" fill="{c_black}" />
    <circle cx="182" cy="248" r="1.5" fill="{c_black}" />
    <circle cx="196" cy="256" r="1.5" fill="{c_black}" />
    <circle cx="196" cy="272" r="1.5" fill="{c_black}" />
    <circle cx="182" cy="280" r="1.5" fill="{c_black}" />
    <circle cx="168" cy="272" r="1.5" fill="{c_black}" />
  </g>

  <!-- Right Molecular Cluster -->
  <g class="cluster-right">
    <!-- Chemical Bond Lines -->
    <line x1="304" y1="256" x2="318" y2="248" stroke="{c_black}" stroke-width="2.5" />
    <line x1="318" y1="248" x2="332" y2="262" stroke="{c_black}" stroke-width="2.5" />
    <line x1="332" y1="262" x2="332" y2="272" stroke="{c_black}" stroke-width="2.5" />
    <line x1="332" y1="272" x2="318" y2="280" stroke="{c_black}" stroke-width="2.5" />
    <line x1="318" y1="280" x2="304" y2="272" stroke="{c_black}" stroke-width="2.5" />
    <line x1="304" y1="272" x2="304" y2="256" stroke="{c_black}" stroke-width="2.5" />
    <line x1="332" y1="262" x2="346" y2="254" stroke="{c_black}" stroke-width="2.5" />
    <line x1="346" y1="254" x2="358" y2="264" stroke="{c_black}" stroke-width="2.5" />
    <line x1="318" y1="248" x2="318" y2="234" stroke="{c_black}" stroke-width="2.5" />

    <!-- Open Rings with Central Dots -->
    <circle cx="304" cy="256" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="318" cy="248" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="332" cy="262" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="332" cy="272" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="318" cy="280" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="304" cy="272" r="5" fill="{c_white}" stroke="{c_black}" stroke-width="2.2" />
    <circle cx="346" cy="254" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />
    <circle cx="358" cy="264" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />
    <circle cx="318" cy="234" r="4.5" fill="{c_white}" stroke="{c_black}" stroke-width="2" />

    <circle cx="304" cy="256" r="1.5" fill="{c_black}" />
    <circle cx="318" cy="248" r="1.5" fill="{c_black}" />
    <circle cx="332" cy="262" r="1.5" fill="{c_black}" />
    <circle cx="332" cy="272" r="1.5" fill="{c_black}" />
    <circle cx="318" cy="280" r="1.5" fill="{c_black}" />
    <circle cx="304" cy="272" r="1.5" fill="{c_black}" />
  </g>

  <!-- Circuit Tree Tracks & Branches -->
  <g class="circuit-tree">
    <!-- Branch 1 (Leftmost): Up, 90 deg Left, 90 deg Up -->
    <path d="M 222,284 L 222,228 L 192,228 L 192,204" stroke="{c_black}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="192" cy="197" r="9" fill="{c_black}" />

    <!-- Branch 2: Up, 45 deg Left -->
    <path d="M 236,284 L 236,212 L 208,184" stroke="{c_black}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="204" cy="180" r="9.5" fill="{c_black}" />

    <!-- Branch 3 (Center Track): Straight up to upper dome -->
    <path d="M 250,284 L 250,110" stroke="{c_black}" stroke-width="7.5" stroke-linecap="round" />
    <circle cx="250" cy="102" r="10" fill="{c_black}" />

    <!-- Branch 4: Up, 45 deg Right, Up into cutout -->
    <path d="M 264,284 L 264,204 L 286,182 L 286,146" stroke="{c_black}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="286" cy="138" r="9.5" fill="{c_black}" />

    <!-- Branch 5 (Rightmost): Up, 90 deg Right, 90 deg Up, 90 deg Right -->
    <path d="M 278,284 L 278,246 L 314,246 L 314,232 L 340,232" stroke="{c_black}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="349" cy="232" r="11" fill="{c_black}" />
  </g>

  <!-- Grounding Baseline Bar -->
  <rect x="202" y="284" width="96" height="7" rx="3.5" fill="{c_black}" />

  <!-- Typography -->
  <text x="250" y="375" text-anchor="middle" font-family="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif" font-weight="900" font-size="52" letter-spacing="4" fill="{text_primary}">LOGICSPHERE</text>
  <text x="250" y="420" text-anchor="middle" font-family="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif" font-weight="500" font-size="28" letter-spacing="6" fill="{text_secondary}">Solutions</text>
</svg>"""

with open("public/logo.svg", "w") as f:
    f.write(generate_svg("dark"))

with open("public/logo-white.svg", "w") as f:
    f.write(generate_svg("light"))

print("Official logo SVGs generated successfully!")
