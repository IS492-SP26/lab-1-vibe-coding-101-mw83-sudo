# Ping-Pong (Copilot)

Simple browser Ping-Pong game for the lab. All game files are in this folder.

Files

- `index.html` — page and canvas host.
- `style.css` — styling for the page.
- `game.js` — game logic (paddles, ball, collisions, scoring, input).

Controls

- Left paddle: W (up), S (down)
- Right paddle: ↑ (up), ↓ (down)
- Space: pause / resume

How to run (recommended)

1. Start a simple static server (recommended because some browsers restrict local file access):

```bash
cd /Users/noir/Documents/GitHub/IS492/lab-1-vibe-coding-101-mw83-sudo
python3 -m http.server 8000
# then open http://localhost:8000/Copilot/index.html in your browser
```

Or with Node (if installed):

```bash
npx http-server -c-1 . -p 8000
# then open http://localhost:8000/Copilot/index.html
```

How to test (manual checklist)

- [ ] Open the page and confirm the canvas renders and the scoreboard shows 0 — 0.
- [ ] Move the left paddle with W/S and the right paddle with Up/Down. Paddles must stay inside the play area.
- [ ] Watch the ball bounce off the top/bottom walls.
- [ ] Bounce the ball with a paddle — it should reflect and speed up slightly.
- [ ] Let the ball pass a paddle — opponent's score should increase and ball should reset to center.
- [ ] Press Space to pause and resume.

Notes & small tweaks

- The canvas size is fixed (900x500) to keep logic simple. You can change the `width` and `height` attributes in `index.html` and adjust constants in `game.js` if you want different play area.
- The physics are intentionally simple for clarity; if you want more advanced behavior (spin, variable speeds, mobile/touch controls), I can add those.

Enjoy! If anything misbehaves (errors in Console), paste the console output and I'll fix it.
