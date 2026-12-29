import { useEffect, useRef } from 'react';

// Ordered-dithering Bayer matrix (4x4)
const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function getThreshold(x, y) {
  return bayerMatrix[y % 4][x % 4] / 16 - 0.5;
}

export default function DitherCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let time = 0;
    let frameId;

    function resize() {
      // Phones fire resize when the address bar hides or shows mid-scroll.
      // Rebuilding the canvas then makes the wave jump, so skip height-only
      // changes on touch screens.
      if (
        width === window.innerWidth &&
        window.matchMedia('(pointer: coarse)').matches
      ) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    function draw() {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const gridSize = 6;
      const cols = Math.ceil(width / gridSize);
      const rows = Math.ceil(height / gridSize);

      const waveCenterY = rows / 2;
      const waveAmplitude = rows / 4;
      const frequency = 0.05;
      const speed = 0.02;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const wave1 = Math.sin(x * frequency + time) * waveAmplitude;
          const wave2 = Math.cos(x * frequency * 0.5 - time) * (waveAmplitude * 0.5);
          const combinedWave = wave1 + wave2;

          const distFromWave = Math.abs(y - (waveCenterY + combinedWave));

          let intensity = Math.max(0, 1 - distFromWave / 15);
          intensity += (Math.random() - 0.5) * 0.1;

          const threshold = getThreshold(x, y);

          if (intensity + threshold > 0.5) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(x * gridSize, y * gridSize, gridSize - 1, gridSize - 1);
          }
        }
      }

      time += speed;
      frameId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();

    // Stop drawing while the hero is off screen, so the rest of the page
    // scrolls without this work running behind it.
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frameId);
      if (entries[entries.length - 1].isIntersecting) {
        frameId = requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas id="dither-canvas" ref={canvasRef} />;
}
