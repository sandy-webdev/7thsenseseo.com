import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type FallingFlake = {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  sway: number;
  phase: number;
  phaseSpeed: number;
  angle: number;
  spin: number;
  opacity: number;
  settlingAt: number | null;
};

type SettledFlake = {
  xRatio: number;
  offset: number;
  size: number;
  angle: number;
  opacity: number;
};

function createFlake(width: number, height: number, anywhere: boolean): FallingFlake {
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -20 - Math.random() * height * 0.3,
    size: 2 + Math.random() * 3.5,
    speed: 22 + Math.random() * 38,
    drift: -7 + Math.random() * 14,
    sway: 5 + Math.random() * 15,
    phase: Math.random() * Math.PI * 2,
    phaseSpeed: 0.5 + Math.random() * 0.8,
    angle: Math.random() * Math.PI,
    spin: -0.45 + Math.random() * 0.9,
    opacity: 0.45 + Math.random() * 0.45,
    settlingAt: null,
  };
}

function drawFlake(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  opacity: number,
) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.lineCap = "round";

  for (let pass = 0; pass < 2; pass += 1) {
    context.beginPath();
    for (let arm = 0; arm < 6; arm += 1) {
      const armAngle = (arm * Math.PI) / 3;
      const endX = Math.cos(armAngle) * size;
      const endY = Math.sin(armAngle) * size;
      context.moveTo(0, 0);
      context.lineTo(endX, endY);

      if (size > 3.2) {
        const branchX = endX * 0.6;
        const branchY = endY * 0.6;
        const branchSize = size * 0.3;
        context.moveTo(branchX, branchY);
        context.lineTo(
          branchX + Math.cos(armAngle + Math.PI / 3) * branchSize,
          branchY + Math.sin(armAngle + Math.PI / 3) * branchSize,
        );
        context.moveTo(branchX, branchY);
        context.lineTo(
          branchX + Math.cos(armAngle - Math.PI / 3) * branchSize,
          branchY + Math.sin(armAngle - Math.PI / 3) * branchSize,
        );
      }
    }
    context.globalAlpha = pass === 0 ? opacity * 0.35 : opacity;
    context.strokeStyle = pass === 0 ? "#242324" : "#ffffff";
    context.lineWidth = pass === 0 ? 2.2 : 0.9;
    context.stroke();
  }
  context.restore();
}

export function ChristmasSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flakesRef = useRef<FallingFlake[]>([]);
  const settledRef = useRef<SettledFlake[]>([]);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motionPreference.matches);

    const stopForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    motionPreference.addEventListener("change", stopForReducedMotion);
    return () => motionPreference.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!canvas || !footer) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const flakes = flakesRef.current;
    const settled = settledRef.current;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;
    let previousTime = performance.now();

    const draw = (footerRect = footer.getBoundingClientRect()) => {
      context.clearRect(0, 0, width, height);

      for (const flake of settled) {
        const y = footerRect.top + flake.offset;
        if (y > -20 && y < height + 20) {
          drawFlake(
            context,
            flake.xRatio * width,
            y,
            flake.size,
            flake.angle,
            Math.min(1, flake.opacity + 0.1),
          );
        }
      }

      for (const flake of flakes) {
        drawFlake(
          context,
          flake.x + Math.sin(flake.phase) * flake.sway,
          flake.y,
          flake.size,
          flake.angle,
          flake.opacity,
        );
      }
      canvas.dataset["settledFlakes"] = String(settled.length);
    };

    const resize = () => {
      const previousWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (previousWidth !== width) {
        for (const flake of flakes) flake.x = (flake.x / previousWidth) * width;
      }
      const targetCount = Math.max(24, Math.min(64, Math.round(width / 22)));
      while (flakes.length < targetCount) flakes.push(createFlake(width, height, true));
      if (flakes.length > targetCount) flakes.length = targetCount;
      draw();
    };

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.04);
      previousTime = time;
      const footerRect = footer.getBoundingClientRect();
      const footerVisible = footerRect.top < height && footerRect.bottom > 0;

      for (const flake of flakes) {
        flake.phase += flake.phaseSpeed * delta;
        flake.angle += flake.spin * delta;
        flake.y += flake.speed * delta;
        flake.x += flake.drift * delta;

        if (flake.x < -25) flake.x = width + 25;
        if (flake.x > width + 25) flake.x = -25;

        const currentFooterOffset = flake.y - footerRect.top;
        if (footerVisible && flake.y + flake.size >= Math.max(0, footerRect.top + 4)) {
          flake.settlingAt ??= Math.min(
            footerRect.height - 8,
            currentFooterOffset + 18 + Math.random() * 45,
          );
        } else {
          flake.settlingAt = null;
        }

        if (flake.settlingAt !== null && currentFooterOffset >= flake.settlingAt) {
          settled.push({
            xRatio: Math.max(0, Math.min(1, (flake.x + Math.sin(flake.phase) * flake.sway) / width)),
            offset: flake.settlingAt,
            size: flake.size,
            angle: flake.angle,
            opacity: flake.opacity,
          });
          if (settled.length > 100) settled.shift();
          Object.assign(flake, createFlake(width, height, false));
        } else if (flake.y - flake.size > height) {
          Object.assign(flake, createFlake(width, height, false));
        }
      }

      draw(footerRect);
      frameId = requestAnimationFrame(animate);
    };

    const redrawWhilePaused = () => {
      if (!playing) draw();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", redrawWhilePaused, { passive: true });
    if (playing) frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", redrawWhilePaused);
    };
  }, [playing]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="snowfall-canvas"
        aria-hidden="true"
        data-testid="christmas-snowfall"
        data-settled-flakes="0"
      />
      <button
        type="button"
        className="snowfall-toggle"
        onClick={() => setPlaying((current) => !current)}
      >
        {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        {playing ? "Pause snowfall" : "Play snowfall"}
      </button>
    </>
  );
}
