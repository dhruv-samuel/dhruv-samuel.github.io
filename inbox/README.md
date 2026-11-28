# Project inbox

Drop a finished project here before adding it to the site:

```
inbox/
  desert-outpost/
    handoff.md        <- summary from your claude.ai chat (prompt: .claude/skills/add-project/handoff-prompt.md)
    clay.png          <- breakdown renders, any names
    final.png
    sand-sim.mp4
    presentation.pdf
```

Then tell Claude Code: "update my website with desert-outpost".

Everything in this folder except this README is gitignored, so raw renders never end up in the repo. Only the resized copies Claude makes under `public/` get committed.
