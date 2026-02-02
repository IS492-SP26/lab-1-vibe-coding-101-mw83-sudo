document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  const W = canvas.width;
  const H = canvas.height;

  // Game constants
  const PADDLE_W = 12;
  const PADDLE_H = 100;
  const PADDLE_MARGIN = 20;
  const PADDLE_SPEED = 420; // pixels per second

  const BALL_R = 8;
  const BALL_SPEED = 320; // initial speed

  // DOM elements
  const leftScoreEl = document.getElementById('leftScore');
  const rightScoreEl = document.getElementById('rightScore');

  // State
  const left = { x: PADDLE_MARGIN, y: (H - PADDLE_H) / 2, w: PADDLE_W, h: PADDLE_H, score: 0 };
  const right = { x: W - PADDLE_MARGIN - PADDLE_W, y: (H - PADDLE_H) / 2, w: PADDLE_W, h: PADDLE_H, score: 0 };

  const ball = { x: W / 2, y: H / 2, vx: BALL_SPEED, vy: 0, r: BALL_R };

  let paused = false;
  const keys = { w: false, s: false, ArrowUp: false, ArrowDown: false };

  function resetBall(servingToRight = Math.random() < 0.5) {
    ball.x = W / 2;
    ball.y = H / 2;
    const angle = (Math.random() * Math.PI / 3) - (Math.PI / 6); // -30deg .. 30deg
    ball.vx = BALL_SPEED * (servingToRight ? 1 : -1) * Math.cos(angle);
    ball.vy = BALL_SPEED * Math.sin(angle);
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function update(dt) {
    // paddles
    if (keys.w) left.y -= PADDLE_SPEED * dt;
    if (keys.s) left.y += PADDLE_SPEED * dt;
    if (keys.ArrowUp) right.y -= PADDLE_SPEED * dt;
    if (keys.ArrowDown) right.y += PADDLE_SPEED * dt;

    left.y = clamp(left.y, 0, H - left.h);
    right.y = clamp(right.y, 0, H - right.h);

    // ball movement
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    // top/bottom collision
    if (ball.y - ball.r <= 0) {
      ball.y = ball.r;
      ball.vy = -ball.vy;
    } else if (ball.y + ball.r >= H) {
      ball.y = H - ball.r;
      ball.vy = -ball.vy;
    }

    // left paddle collision
    if (ball.x - ball.r <= left.x + left.w) {
      if (ball.y >= left.y && ball.y <= left.y + left.h) {
        // reflect
        ball.x = left.x + left.w + ball.r; // prevent sticking
        reflectFromPaddle(left);
      }
    }

    // right paddle collision
    if (ball.x + ball.r >= right.x) {
      if (ball.y >= right.y && ball.y <= right.y + right.h) {
        ball.x = right.x - ball.r;
        reflectFromPaddle(right);
      }
    }

    // scoring
    if (ball.x < 0) {
      right.score += 1;
      rightScoreEl.textContent = right.score;
      resetBall(true);
    } else if (ball.x > W) {
      left.score += 1;
      leftScoreEl.textContent = left.score;
      resetBall(false);
    }
  }

  function reflectFromPaddle(paddle) {
    // determine hit position relative to paddle center (-1..1)
    const relativeY = (ball.y - (paddle.y + paddle.h / 2)) / (paddle.h / 2);
    const maxBounceAngle = (5 * Math.PI) / 12; // 75 deg
    const bounceAngle = relativeY * maxBounceAngle;

    const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
    const dir = paddle === left ? 1 : -1;
    ball.vx = dir * Math.cos(bounceAngle) * Math.max(speed, BALL_SPEED);
    ball.vy = Math.sin(bounceAngle) * Math.max(speed, BALL_SPEED);

    // slightly increase speed each paddle hit for challenge
    const speedUp = 1.03;
    ball.vx *= speedUp;
    ball.vy *= speedUp;
  }

  function draw() {
    // clear
    ctx.fillStyle = '#071022';
    ctx.fillRect(0, 0, W, H);

    // middle dashed line
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 12]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 0);
    ctx.lineTo(W / 2, H);
    ctx.stroke();
    ctx.setLineDash([]);

    // paddles
    ctx.fillStyle = '#e6eef6';
    ctx.fillRect(left.x, left.y, left.w, left.h);
    ctx.fillRect(right.x, right.y, right.w, right.h);

    // ball
    ctx.beginPath();
    ctx.fillStyle = '#00d4ff';
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    // pause overlay
    if (paused) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      ctx.font = '28px system-ui, Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Paused — Space to resume', W / 2, H / 2);
    }
  }

  let last = performance.now();
  function loop(t) {
    const dt = Math.min(0.033, (t - last) / 1000); // cap dt to avoid big jumps
    last = t;

    if (!paused) update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  // input
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.code === 'Space') {
      paused = !paused;
      e.preventDefault();
      return;
    }
    if (e.key === 'w' || e.key === 'W') keys.w = true;
    if (e.key === 's' || e.key === 'S') keys.s = true;
    if (e.key === 'ArrowUp') keys.ArrowUp = true;
    if (e.key === 'ArrowDown') keys.ArrowDown = true;
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'w' || e.key === 'W') keys.w = false;
    if (e.key === 's' || e.key === 'S') keys.s = false;
    if (e.key === 'ArrowUp') keys.ArrowUp = false;
    if (e.key === 'ArrowDown') keys.ArrowDown = false;
  });

  // initialize
  resetBall(Math.random() < 0.5);
  leftScoreEl.textContent = left.score;
  rightScoreEl.textContent = right.score;

  requestAnimationFrame(loop);
});
