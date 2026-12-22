---
title: "Procedural Maya with Python"
role: "Scripting"
context: "SCAD · VFX 260 Introduction to Scripting for Visual Effects · Winter 2026"
order: -1
category: "vfx-3d"
software: ["Maya", "Python", "Arnold"]
thumbnail: "/img/work/python-scripting.jpg"
vimeo_id: ""
youtube_id: ""
cover_video: ""
gallery: []
process:
  - title: "Materials quilt"
    text: |
      Five materials in a repeating grid: tinted noise, a checker, a glowing solid, a Mandelbrot and my own 2D texture. Nested loops place the tiles and a modulus pattern picks the material for each one.
    image: "/img/work/python-scripting/quilt-build.webp"
    caption: "The tiles replayed in the order the loops place them."
  - title: "Voting data as a map"
    text: |
      The script reads a CSV of county results and extrudes each Georgia county by how many more votes it cast in 2016 than in 2000. Colour shows who won it in 2016: violet for Democratic, yellow-green for Republican.

      County names didn't match between the CSV and the map, so I normalized both: no spaces or underscores, all uppercase.
    compare:
      before: "/img/work/python-scripting/map-viewport.webp"
      after: "/img/work/python-scripting/map-render.webp"
      before_label: "Viewport"
      after_label: "Render"
    caption: "Height is the growth in votes cast, 2000 to 2016."
  - title: "Newton's cradle"
    text: |
      The whole scene comes from the script: modeling, pivots, UVs, materials, lights, camera and the swing, which runs on sine expressions. Changing the ball size or count at the top updates the rest.

      The swing only looked right once each pivot sat at the point the ball hangs from.
    video: "/video/python-scripting/newtons-cradle.mp4"
  - title: "Crystal forest"
    text: |
      Select vertices on a plane and the script grows a tree on each one: trunk, branches, crystals, rocks and grass, with no manual modeling. Height, thickness, crystal size and colour palette are randomized so no two match.

      Branches clipped into the trunk until I built each one with its pivot at the base, rotated it, then moved it into place.
    image: "/img/work/python-scripting/crystal-trees.webp"
---
Four Maya projects written in Python with `maya.cmds`.

The point of each one is that the scene comes from code, so it can be rerun and changed by editing a few values.
