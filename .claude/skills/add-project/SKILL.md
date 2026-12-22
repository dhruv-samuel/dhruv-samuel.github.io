---
name: add-project
description: Add a finished project to Dhruv's portfolio site with a full process breakdown, and tell him which breakdown renders to make. Use when he says "update my website with <project>", "add <project> to my site/portfolio", "put this on my website", or pastes a project handoff summary.
---

# Add a project to the portfolio

Goal: a project page with the final video up top, a short overview, then a **Process** section of numbered stages (each with one render, loop, or drag-to-compare wipe and a few lines of explanation), plus his school presentation if there is one. The site should show *how* he works, not just the final result.

## 1. Collect the material

Sources, in order of importance:

1. **The handoff summary** from the claude.ai chat where he worked on the project. He either pastes it into this chat or saves it as `inbox/<project-name>/handoff.md`. If he has none, give him the prompt in [handoff-prompt.md](handoff-prompt.md) to paste at the end of that chat, and wait.
2. **Renders and files** in `inbox/<project-name>/` (this folder is gitignored, so raw renders never get committed): stills, short `.mp4` loops, a presentation `.pdf`.
3. **The final video**: a Vimeo ID (preferred, like every other project) or YouTube ID.
4. If it's school work: course code, course name and term (e.g. `SCAD · VSFX 210 · Fall 2026`) for the `context` line.

**If the work already lives in an organized folder** (e.g. a class folder like `C:\Users\ASUS\Desktop\VFX316\` with a Claude-written summary in it), work from that folder in place; don't make him copy anything into `inbox/`. Look for a summary `.md` first (it usually lists which files are breakdowns, finals and references), then the assignment briefs (`*Brief*.txt`/`.pdf`) for what each project was asked to do. Skip class materials that aren't his work, like professor slides and example images.

Ask only for what's missing, in one message.

**Never invent technical details.** Every technique, setting, tool or decision in the write-up must come from the handoff, his notes, or something visible in the renders. If a step needs a detail you don't have, ask him or leave it out. Don't fill gaps with plausible-sounding pipeline talk.

## 2. Look at the renders and say what's missing

Open every image in the inbox folder (the Read tool shows images) and work out which stage each one shows. Compare against [render-checklist.md](render-checklist.md) for the project type and what the handoff says he did.

Reply with:
- **What you have**: each file and which process step it will illustrate.
- **What to render next**: the 3–5 missing breakdown renders that would add the most, best first. For each one, say how to make it *in the software he actually used* (from the handoff) and the export spec from the checklist.

Then ask: wait for those renders, or publish now with what exists? Missing ones can be added later by running this again.

## 3. Prepare the media

Pick the slug: lowercase kebab-case of the title (e.g. `desert-outpost`). It's also the URL: `/work/<slug>/`.

**Stills** go to `public/img/work/<slug>/` as resized `.webp`. The script must run from the WSL copy, which has `node_modules`:

```bash
wsl.exe -d Ubuntu -- bash -c "source ~/.nvm/nvm.sh && rsync -a --exclude node_modules --exclude dist --exclude .astro --exclude .git --exclude _site --exclude inbox /mnt/c/Users/ASUS/Desktop/portfolio-site/ ~/portfolio-site/ && cd ~/portfolio-site && node scripts/prepare-media.mjs '/mnt/c/Users/ASUS/Desktop/portfolio-site/inbox/<project-name>' '/mnt/c/Users/ASUS/Desktop/portfolio-site/public/img/work/<slug>'"
```

When images need more than a resize, write a one-off `sharp` script in the scratchpad and run it from `~/portfolio-site` in WSL (copy it in, run it, delete it). Running it from inside `/mnt/c/...` won't find `node_modules`. Useful recipes:
- Crop burned-in label banners off progress renders (`.extract()`) so before/after pairs line up.
- Build a contact sheet of on-set photos (`sharp({ create })` + `.composite()`).
- Turn numbered pass frames (plate → shadow → AO → CG → final) into a slow stepped loop: `sharp(frames, { join: { animated: true } }).webp({ loop: 0, delay: [...] })`. It's an image, so it goes in a step's `image` field.

When calling WSL from Git Bash, `/mnt/c/...` arguments get mangled, so run `wsl.exe` from PowerShell, or put the commands in a `.sh` file and run `wsl.exe -d Ubuntu -- bash /mnt/c/.../script.sh` from PowerShell.

Compare pairs must have the same framing and aspect ratio. Check by viewing both images before using them.

**Loops (`.mp4`)**: copy them to `public/video/<slug>/` only if each is under ~8 MB (the repo is served by GitHub Pages and every file stays in git history). If one is larger, ask him to re-export it (spec in the checklist) or upload it to Vimeo and use `vimeo_id` on that step instead.

**Presentation**: copy a PDF to `public/files/<slug>/<slug>-presentation.pdf` (warn him if it's over ~20 MB). For a Google Slides link, use it directly and remind him to set sharing to "Anyone with the link can view". For PowerPoint/Keynote, ask him to export a PDF.

**Thumbnail** at `public/img/work/<slug>.jpg`, matching the other projects. Take it from the Vimeo oEmbed `thumbnail_url` (`https://vimeo.com/api/oembed.json?url=https://vimeo.com/<id>&width=1280`) or `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`, or use his best final still.

## 4. Write the project file

Create `src/content/projects/<slug>.md`. The schema is in `src/content.config.ts`.

```yaml
---
title: "Desert Outpost"
role: "Environment Artist"            # his role; name collaborators in the overview if it was a team
context: "SCAD · VSFX 210 · Fall 2026" # school projects only, otherwise omit
order: 0                              # see "Order" below
category: "vfx-3d"                    # vfx-3d | amv | edits
software: ["Maya", "Substance Painter", "Arnold", "Nuke"]
thumbnail: "/img/work/desert-outpost.jpg"
vimeo_id: "123456789"
process:
  - title: "Reference & blockout"
    text: "2–4 sentences."
    image: "/img/work/desert-outpost/blockout.webp"
    caption: "Optional one-liner under the media"
  - title: "Lookdev"
    text: "..."
    compare:
      before: "/img/work/desert-outpost/clay.webp"
      after: "/img/work/desert-outpost/final.webp"
      before_label: "Clay"
      after_label: "Final"
  - title: "FX pass"
    text: "..."
    video: "/video/desert-outpost/sand-sim.mp4"   # silent autoplay loop
  - title: "Comp"
    text: "..."
    vimeo_id: "987654321"                          # full player, for longer breakdown videos
presentation: "/files/desert-outpost/desert-outpost-presentation.pdf"  # or a Google Slides URL
---
Overview: 2–3 short paragraphs.
```

Each step takes **one** media field: `compare`, `video`, `vimeo_id`, `youtube_id` or `image`. A step can also have no media. `compare` can also be a list of before/after pairs, which stacks several wipes in one step.

**Software** names show as logos when `src/components/ToolList.astro` has one (PNGs in `public/img/software/`); any other name shows as a text tag. For a new tool, add its official icon from the installed app.

Show as much real process as the material allows, playable where possible: wipes between stages from the same camera, and short looping build-ups.

**Overview** (the markdown body): what the piece is and the brief or goal, his role, and the one idea or challenge that drove it.

**Process steps**: 3–6 steps in the order he worked. Titles are short stage names ("Blockout", "Lookdev", "Sand sim", "Comp", "Edit & sync"). Each step's text says what he did, the decision that mattered and why, and any problem he solved, using the specific tools and techniques from the handoff. Use `compare` wherever there's a natural before/after (clay vs final, plate vs comp, raw vs graded); it's the most convincing breakdown format.

**Voice**: first person, plain, specific, short sentences. He's a student, so be honest and don't overclaim. No hype or filler ("stunning", "breathtaking", "seamlessly", "cutting-edge", "elevate", "showcase", "journey"). A recruiter should be able to skim the step titles and understand his pipeline.

**Order**: projects sort by `order` ascending, and the first 5 fill the carousel at the top of `/work`. New work goes first by default: use the lowest existing `order` minus 1 (it can be 0 or negative). Ask him if he'd rather place it lower.

**Category**: there's no dedicated school category yet. That's an open decision (see the project memory about school presentation projects). Until it's settled, school 3D/VFX work uses `vfx-3d` plus the `context` line. If he raises categorization, work it out with him before changing the schema.

## 5. Preview, then publish only after his OK

1. Sync and start the dev server. If an old one is stuck, stop it first with `wsl.exe -d Ubuntu -- bash -c "pkill -f 'astro [d]ev' || true"` (the brackets stop pkill from matching its own shell). Then `preview_start` with name `astro-dev`, which syncs and runs the server.
2. Open `/work/<slug>/` and check: dark and light theme, desktop and phone width, the compare wipe drags, loops play, the presentation embed loads, and there are no console errors.
3. Show him screenshots plus the full draft text. Point out anything you were unsure about.
4. **Only after he approves**: stage the project `.md` and its media files by name (never `git add -A`), commit, and push to `main`. GitHub Actions deploys it to dhruv-samuel.github.io in a couple of minutes.
5. Tell him the `inbox/<project-name>/` folder can be cleared. Don't delete it yourself.
