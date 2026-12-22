---
title: "John Wick Subway Lighting"
role: "Modeling, Lighting & Compositing"
context: "SCAD · VFX 316 Digital Lighting & Rendering · Fall 2026"
order: -4
category: "vfx-3d"
software: ["Maya", "Arnold", "Nuke", "Blender", "Photoshop", "Python"]
thumbnail: "/img/work/john-wick-subway.jpg"
vimeo_id: "1257242093"
youtube_id: ""
cover_video: ""
gallery: []
process:
  - title: "Reading the reference"
    text: |
      Before modeling anything I broke the frame down in Photoshop: perspective, colour palette, pools of light, histogram and contrast. It's a one-point perspective with every line running to the middle of the car, so I worked out the vanishing point and focal length from the still and matched the Maya camera to it first.
    image: "/img/work/john-wick-subway/perspective.webp"
    caption: "One-point perspective marked up on the reference."
  - title: "Building the car"
    text: |
      I modeled the whole interior in Maya from the reference: six seats on the left, five on the right, ceiling lights, red LED strips, windows, and posters and signs I made for the project. I checked every object against the frame to keep the layout accurate.
    compare:
      before: "/img/work/john-wick-subway/blockout.webp"
      after: "/img/work/john-wick-subway/full-model.webp"
      before_label: "Blockout"
      after_label: "Full model"
  - title: "Lighting"
    text: |
      The frame is lit by a lot of small sources, so the scene uses a lot of lights in Arnold: cool ceiling fixtures, red cove strips, red LEDs under the seats, and pools of light on the floor. I split them into two light groups, red and cool, rendered as separate AOVs.
    image: "/img/work/john-wick-subway/lighting-progression.webp"
    caption: "From the first Arnold render to the red lights and bounce matched."
  - title: "Matching the frame"
    text: |
      I matched the colour numerically, not just by eye: the render's average RGB is 43/80/91 against the reference's 42/80/90. From the matched first frame I animated a 5-second, 120-frame camera move and rendered it at 1280×532 (2.40:1), about 68 seconds per frame.
    compare:
      before: "/img/work/john-wick-subway/reference.webp"
      after: "/img/work/john-wick-subway/mood-match.webp"
      before_label: "Film"
      after_label: "CG"
    caption: "Reference: John Wick: Chapter 4 (2023), dir. Chad Stahelski, cinematography by Dan Laustsen."
  - title: "New mood: golden hour"
    text: |
      For the next project I relit the same set into two new moods. Three Render Setup layers (match, golden hour, power cut) are driven by one control attribute that switches the lights, emission, paint colour, glass shadows and exposure.

      Golden hour puts the train above ground at sunset: a low, warm sun through the right-hand windows, a physical sky, warm bounce off the floor, the interior lights off, and the teal paint changed to a warm cream. Calm, after the fight.
    compare:
      before: "/img/work/john-wick-subway/mood-match.webp"
      after: "/img/work/john-wick-subway/mood-golden-hour.webp"
      before_label: "Match"
      after_label: "Golden hour"
    caption: "Inspiration: The Darjeeling Limited (2007), dir. Wes Anderson, cinematography by Robert Yeoman."
  - title: "New mood: power cut"
    text: |
      The opposite direction. The cool lights and screens go off, leaving only the red strips and seat LEDs, plus one cold emergency light over the end door so John Wick reads as a silhouette. Tense and low-key.
    compare:
      before: "/img/work/john-wick-subway/mood-match.webp"
      after: "/img/work/john-wick-subway/mood-power-cut.webp"
      before_label: "Match"
      after_label: "Power cut"
    caption: "Inspiration: Se7en (1995), dir. David Fincher, cinematography by Darius Khondji."
  - title: "A second camera"
    text: |
      I added a 24 mm camera with a wider three-quarter view of the car, so each mood is also seen from a new angle. The final stills were rendered at AA 4 with the denoiser, 5–8 minutes each.
    compare:
      before: "/img/work/john-wick-subway/new-camera-wireframe.webp"
      after: "/img/work/john-wick-subway/new-camera-render.webp"
      before_label: "Wireframe"
      after_label: "Golden hour"
  - title: "Rebuilding in Blender"
    text: |
      After the class I rebuilt the scene in Blender and Cycles for my demo reel. I measured the side panels from the film, ran the stanchions under the seats to the wall, rebuilt the left and end doors, put a new station outside, and added bevels, flat glass and a glossier floor. The seats are the original Maya ones.

      The passes share one camera move, so wireframe, clay, final and both moods line up frame for frame.
    video: "/video/john-wick-subway/blender-breakdown.mp4"
    caption: "Wireframe → clay → final → golden hour → power cut."
  - title: "Light groups"
    text: |
      The rebuild's lighting, added one group at a time: cool lights, then red, then the full frame with the practicals (signs, LED strips and tubes). Each group is split out of the denoised render by its share of the light, so together they add up to the final image.
    video: "/video/john-wick-subway/light-buildup.mp4"
    caption: "Cool → cool and red → full."
  - title: "Switching moods"
    text: |
      The Blender version on a moving camera, switching between the match, golden hour and power cut lighting.
    video: "/video/john-wick-subway/mood-switch.mp4"
---
A full CG recreation of a subway car from *John Wick: Chapter 4*, lit to match the film frame and then relit into two new moods. It covers two projects from my Digital Lighting and Rendering class at SCAD.

The first brief was to match a cinematographer's frame (colour palette, key-to-fill ratio, light positions, shadows and perspective), then move the camera to show the lighting holds up in motion. The second was to take the same set into two distinct new moods.

After the class I rebuilt the car in Blender for my demo reel. The video at the top is that rebuild, and its breakdowns are at the end of the process below.

The John Wick figures are not my work. The class renders use "PullTube for Mac - Download 3D Model John_ Wick" by SlimDormouse966 on [Sketchfab](https://skfb.ly/pNVKv). The Blender renders use a figure based on ["John Wick"](https://sketchfab.com/3d-models/john-wick-52bbba6f115e4947821e0c1d56f4d11d) by [ItsKrish7](https://sketchfab.com/f1ec06ea1594482bb780a65d0f9afb). Both are licensed [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
