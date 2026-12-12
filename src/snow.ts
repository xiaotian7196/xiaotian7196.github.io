export interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  opacity: number;
  rotation: number;
  spin: number;
  crystal: boolean;
}

const CRYSTAL_RADIUS_THRESHOLD = 3.2;
const WRAP_MARGIN = 12;

export function flakeCountForWidth(width: number): number {
  if (!Number.isFinite(width) || width <= 0) {
    return 0;
  }
  return Math.min(80, Math.max(28, Math.round(width / 20)));
}

export function createFlake(
  width: number,
  height: number,
  randomY = true,
  rand: () => number = Math.random,
): Snowflake {
  const crystal = rand() < 0.32;
  const radius = crystal ? CRYSTAL_RADIUS_THRESHOLD + rand() * 3.3 : 1 + rand() * 1.9;
  return {
    x: rand() * width,
    y: randomY ? rand() * height : -WRAP_MARGIN - rand() * 24,
    radius,
    speedY: 22 + radius * 10 + rand() * 14,
    driftAmp: 10 + rand() * 20,
    driftSpeed: 0.6 + rand() * 1.1,
    phase: rand() * Math.PI * 2,
    opacity: crystal ? 0.42 + rand() * 0.42 : 0.28 + rand() * 0.48,
    rotation: rand() * Math.PI * 2,
    spin: (rand() - 0.5) * 1.1,
    crystal,
  };
}

export function stepFlake(
  flake: Snowflake,
  width: number,
  height: number,
  dt: number,
  rand: () => number = Math.random,
): void {
  if (width <= 0 || height <= 0 || dt <= 0) {
    return;
  }

  flake.phase += flake.driftSpeed * dt;
  flake.y += flake.speedY * dt;
  flake.x += Math.sin(flake.phase) * flake.driftAmp * dt;
  if (flake.crystal) {
    flake.rotation += flake.spin * dt;
  }

  if (flake.y > height + WRAP_MARGIN) {
    flake.y = -WRAP_MARGIN;
    flake.x = rand() * width;
  } else if (flake.x < -WRAP_MARGIN) {
    flake.x = width + WRAP_MARGIN;
  } else if (flake.x > width + WRAP_MARGIN) {
    flake.x = -WRAP_MARGIN;
  }
}

function drawCrystal(ctx: CanvasRenderingContext2D, radius: number): void {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = (i * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * radius, sin * radius);

    const bx = cos * radius * 0.58;
    const by = sin * radius * 0.58;
    const branch = radius * 0.34;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle + 0.6) * branch, by + Math.sin(angle + 0.6) * branch);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(angle - 0.6) * branch, by + Math.sin(angle - 0.6) * branch);
  }
  ctx.stroke();
}

let mounted = false;

export function initializeSnow(): void {
  if (mounted) {
    return;
  }
  mounted = true;

  const canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let flakes: Snowflake[] = [];
  let rafId = 0;
  let lastTime = 0;

  const resize = (): void => {
    const prevWidth = width;
    const prevHeight = height;
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prevWidth > 0 && prevHeight > 0 && width > 0 && height > 0) {
      const scaleX = width / prevWidth;
      const scaleY = height / prevHeight;
      for (const flake of flakes) {
        flake.x *= scaleX;
        flake.y *= scaleY;
      }
    }

    const target = flakeCountForWidth(width);
    while (flakes.length < target) {
      flakes.push(createFlake(width, height, true));
    }
    if (flakes.length > target) {
      flakes.length = target;
    }
  };

  const drawFrame = (now: number): void => {
    rafId = 0;
    if (document.hidden || reducedMotion?.matches) {
      return;
    }

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    ctx.clearRect(0, 0, width, height);
    // Use cool ice-blue flakes in light mode so snow stays legible on #f7f7f7 / #fff.
    const rgb =
      document.documentElement.dataset.theme === "light" ? "105, 145, 195" : "255, 255, 255";
    ctx.lineCap = "round";

    for (const flake of flakes) {
      stepFlake(flake, width, height, dt);
      const color = `rgba(${rgb}, ${flake.opacity.toFixed(2)})`;
      if (flake.crystal) {
        ctx.save();
        ctx.translate(flake.x, flake.y);
        ctx.rotate(flake.rotation);
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(0.9, flake.radius * 0.18);
        drawCrystal(ctx, flake.radius);
        ctx.restore();
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = window.requestAnimationFrame(drawFrame);
  };

  const syncRunning = (): void => {
    if (document.hidden || reducedMotion?.matches) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
      if (reducedMotion?.matches) {
        ctx.clearRect(0, 0, width, height);
      }
      return;
    }
    if (!rafId) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(drawFrame);
    }
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", syncRunning);
  reducedMotion?.addEventListener?.("change", syncRunning);
  syncRunning();
}
