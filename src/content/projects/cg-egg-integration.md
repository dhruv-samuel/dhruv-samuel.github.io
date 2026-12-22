---
title: "CG Egg Integration"
role: "Lighting & Compositing"
context: "SCAD · VFX 316 Digital Lighting & Rendering · Fall 2026"
order: -2
category: "vfx-3d"
software: ["Maya", "Arnold", "Nuke", "Python"]
thumbnail: "/img/work/cg-egg-integration.jpg"
vimeo_id: "1257239554"
youtube_id: ""
cover_video: ""
gallery: []
process:
  - title: "Shooting the plate"
    text: |
      I shot my own plate and on-set data: a clean plate, a chrome ball to capture the environment lighting, a grey ball, a cube for perspective, and a real "twin" egg photographed in the same spot as a reference for the CG one.
    image: "/img/work/cg-egg-integration/on-set-data.webp"
    caption: "Chrome ball, grey ball, perspective cube and the real twin egg, each shot where the CG egg sits."
  - title: "Lighting the CG egg"
    text: |
      I built the egg in Maya and lit it in Arnold with an HDRI from the chrome ball, then matched it against the real twin egg. It was rendered in separate passes: the egg beauty, its cast shadow, contact occlusion on the ground and on the egg, plus a wireframe.
    compare:
      before: "/img/work/cg-egg-integration/render.webp"
      after: "/img/work/cg-egg-integration/wireframe.webp"
      before_label: "Render"
      after_label: "Wireframe"
  - title: "Building the comp"
    text: |
      The passes stack up in Nuke on top of the plate. I measured the shadow colour from the real egg's shadow, and kept the shadow sharp near the contact point and softer further away by mixing two blurs with a ramp. Then contact occlusion on the ground, a grade on the egg, and depth defocus to match the photo.
    image: "/img/work/cg-egg-integration/pass-build-up.webp"
    caption: "Plate → cast shadow → contact occlusion → CG egg → final."
  - title: "Final still"
    text: |
      After the motion project I went back and resubmitted this still with improved lighting and comp. The egg on the left is real; the one on the right is CG.
    compare:
      before: "/img/work/cg-egg-integration/photo.webp"
      after: "/img/work/cg-egg-integration/comp.webp"
      before_label: "Photo"
      after_label: "Comp"
  - title: "In motion"
    text: |
      The follow-up project had the egg roll into the photo while the lighting stayed consistent. I wrote a Python script in Maya for the roll, rendered all the passes for each of the 120 frames, and comped the sequence.

      The shadow softness and contact darkening follow the egg as it moves: first with a keyframed ramp in Nuke, then with a scripted comp that tracks the egg's position and adds grain matched to the plate.
    video: "/video/cg-egg-integration/egg-roll-playblast.mp4"
    caption: "Maya playblast of the scripted roll."
---
A CG egg placed into a photograph I shot, lit so it reads as if it was there when the picture was taken, and then animated rolling in. It covers two projects from my Digital Lighting and Rendering class at SCAD.

The brief was to match CG to live action, first as a still and then in motion, with the lighting and shadow staying consistent as the egg moves.
