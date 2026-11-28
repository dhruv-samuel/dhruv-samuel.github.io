# Breakdown render checklist

Suggest only what fits the project and the software he used. Ranked roughly by how much each one shows a recruiter.

## Export specs (apply to everything)

- **Stills**: at least 1920 px wide, PNG or high-quality JPG. 16:9 framing unless the piece itself isn't.
- **Before/after pairs** (for the drag-to-compare wipe): same resolution, same locked camera, same frame. Only the look should change.
- **Loops**: H.264 MP4, 1080p max, 10–20 s, no audio, under 8 MB. Anything longer or bigger goes on Vimeo.
- Keep the final camera angle for breakdowns where possible, so each step reads as the same shot being built up.

## 3D: modeling, lookdev, lighting, environments

1. **Clay vs final** (compare wipe): every material overridden with one grey/white diffuse. Blender: View Layer properties → Override → Material. Maya + Arnold: Render Setup material override with a grey aiStandardSurface.
2. **Wireframe over clay**: shows topology. Blender: Cycles Wireframe node mixed over clay, or a Wireframe modifier on a duplicate. Maya + Arnold: aiWireframe shader.
3. **Turntable loop**: 360° in 10–15 s, clay and/or final.
4. **Texture/material breakdown**: flat maps side by side (base color, roughness, normal, height), or a lookdev sheet with material balls.
5. **Lighting build-up**: key only → + fill → + rim/practicals → final. Or the light-group AOVs.
6. **Render passes → beauty**: diffuse, specular, SSS, emission, volume, then the comped beauty. Blender: View Layer passes. Arnold: AOVs.
7. **Reference board vs final**: shows intent and taste.
8. **Blockout or viewport screenshot** from early in the project.

## VFX: compositing, tracking, FX sims

1. **Plate vs final comp** (compare wipe): the single most important VFX breakdown.
2. **Layer build-up**: plate → CG → FX → grade, as a stepped loop or a short Vimeo breakdown.
3. **CG elements alone**, over black or a checkerboard.
4. **Camera track**: track points/solve overlaid on the plate (Nuke, Blender, SynthEyes, AE).
5. **Roto/mattes**: the alpha, or a colored matte overlay.
6. **Sim playblast**: the viewport/flipbook of particles, volumes or destruction before render. Iteration comparisons show problem-solving.
7. **Grade before/after** (compare wipe).
8. **Node graph screenshot** (Nuke/Houdini/Blender compositor), only if it's clean and readable.

## Animation & rigging

1. **Playblast vs final render.**
2. **Blocking → spline** comparison (side by side, or as consecutive steps).
3. **Reference footage vs animation**, side by side.
4. **Graph editor screenshot** of the key curves.
5. **Rig demo loop**: controls moving the character.

## AMVs & edits

1. **Raw clip vs edited shot** (compare wipe or side-by-side loop): color, effects, reframing.
2. **Timeline screenshot** (Premiere / After Effects / Resolve) showing the layering.
3. **One effect built up layer by layer**: solo each AE layer in turn, as a short loop.
4. **Sync map**: waveform with cut/beat markers.
5. **Color grade before/after still.**
6. **Signature technique close-up**: velocity ramps, shakes, transitions, text animation.

## School projects with presentations

1. **The deck itself**: a PDF or a Google Slides link for the presentation slot.
2. **2–3 key slides** (concept, process, final), exported as PNG to reuse as step images.
3. **The brief**: one or two sentences of the assignment for the overview.
4. **Instructor or critique feedback**, if he wants it mentioned: a change he made because of feedback is a strong process story.
