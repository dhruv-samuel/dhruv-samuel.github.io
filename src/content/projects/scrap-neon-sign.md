---
title: "Scrap: CG Neon Sign"
role: "CG Modeling, Lighting & Rendering"
context: "Scrap (short film) · made with AI: Claude + Blender MCP"
order: -3
category: "vfx-3d"
software: ["Blender", "Claude", "Blender MCP"]
thumbnail: "/img/work/scrap-neon-sign.jpg"
vimeo_id: ""
youtube_id: ""
cover_video: "/video/scrap-neon-sign/shot-people.mp4"
gallery: []
process:
  - title: "Reference"
    text: |
      I built the sign from a reference image and an Illustrator file of the design. Tube widths were measured from the Illustrator file instead of eyeballed, then checked against the pixels in the reference. The neon colours were sampled from the reference as red, green and blue ratios.
    image: "/img/work/scrap-neon-sign/reference-vs-render.webp"
    caption: "Reference on top, final CG render below."
  - title: "Building it with AI"
    text: |
      I made the sign with AI. Claude drove Blender through the Blender MCP add-on, which lets it run commands inside Blender and look at the result. I gave it the reference and the Illustrator file and directed the build.

      The scene is a back panel, a frame ring with a red border tube, channel letters for JUNKYARD with a dark rim and rusty back plates, the script line, and the tube hardware: 20 electrodes and 16 standoffs.
    compare:
      before: "/img/work/scrap-neon-sign/wireframe.webp"
      after: "/img/work/scrap-neon-sign/clay.webp"
      before_label: "Wireframe"
      after_label: "Clay"
  - title: "Layer by layer"
    text: |
      The sign's parts, switched on one at a time: panel, frame ring, back plates, channel walls, script, JUNKYARD tubes, red border and hardware. Then the materials go on and the neon lights up.
    image: "/img/work/scrap-neon-sign/build-up.webp"
    caption: "Replayed from the finished Blender scene."
  - title: "The lettering"
    text: |
      A centreline traced from pixels came out kinked, however the tube was set up. Fitting a smooth spline with a constant width fixed it. Where the script crosses itself, the tubes pass over each other with a small depth offset, the way bent glass does.
    image: "/img/work/scrap-neon-sign/script-compare.webp"
    caption: "Reference and model."
  - title: "Light and materials"
    text: |
      Rendered in Cycles, because the tubes have to physically light the inside of the channel letters, and in EEVEE they went black. The dim stretches are noise driving the brightness of one continuous tube, not black paint, and the rust is procedural.
    compare:
      - before: "/img/work/scrap-neon-sign/clay.webp"
        after: "/img/work/scrap-neon-sign/final.webp"
        before_label: "Clay"
        after_label: "Final"
      - before: "/img/work/scrap-neon-sign/lights-off.webp"
        after: "/img/work/scrap-neon-sign/lights-on.webp"
        before_label: "Off"
        after_label: "On"
    caption: "Drag the second one to switch the neon on. For the off state the neon is swapped for plain glass."
  - title: "In the shot"
    text: |
      The sign hangs in the film's junkyard. My part was the CG sign; teammates composited the shots and rotoscoped the actors in front of it. The grade shown here is temporary.
    video: "/video/scrap-neon-sign/breakdown.mp4"
    caption: "Plate → CG sign → people matte → final comp."
---
A CG neon sign for *Scrap*, a short film: the "Yellow Line Junkyard" sign that lights the back of the set.

My part was the sign itself (model, materials, lighting and render), and I made it with AI, using Claude with the Blender MCP add-on to work inside Blender.
