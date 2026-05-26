import { Pane } from 'https://cdn.jsdelivr.net/npm/tweakpane@4.0.5/dist/tweakpane.min.js';

const canvas = document.getElementById('dots');
const ctx = canvas.getContext('2d');

const PARAMS = {
  spacing:        16,
  baseRadius:     0.5,
  maxRadius:      5,
  effectRadius:   80,
  dotColor:       '#000000',
  waveSpeed:      200,
  waveWidth:      36,
  rippleBoost:    4,
  rippleDuration: 2200,
};

const pane = new Pane({ title: 'Background Dots' });

const dotFolder = pane.addFolder({ title: 'Dots' });
dotFolder.addBinding(PARAMS, 'spacing',      { min: 8,   max: 48,  step: 1,    label: 'spacing' });
dotFolder.addBinding(PARAMS, 'baseRadius',   { min: 0.1, max: 3,   step: 0.1,  label: 'base radius' });
dotFolder.addBinding(PARAMS, 'maxRadius',    { min: 1,   max: 16,  step: 0.5,  label: 'max radius' });
dotFolder.addBinding(PARAMS, 'effectRadius', { min: 20,  max: 250, step: 1,    label: 'effect radius' });
dotFolder.addBinding(PARAMS, 'dotColor',                                        { label: 'color' });

const rippleFolder = pane.addFolder({ title: 'Ripple' });
rippleFolder.addBinding(PARAMS, 'waveSpeed',      { min: 50,  max: 600,  step: 10,  label: 'speed' });
rippleFolder.addBinding(PARAMS, 'waveWidth',      { min: 5,   max: 120,  step: 1,   label: 'ring width' });
rippleFolder.addBinding(PARAMS, 'rippleBoost',    { min: 0.5, max: 12,   step: 0.5, label: 'boost' });
rippleFolder.addBinding(PARAMS, 'rippleDuration', { min: 300, max: 6000, step: 100, label: 'duration (ms)' });

const mouse = { x: -9999, y: -9999 };
const ripples = [];

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function draw() {
  const now = performance.now();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = PARAMS.dotColor;

  for (let i = ripples.length - 1; i >= 0; i--) {
    if (now - ripples[i].startTime > PARAMS.rippleDuration) ripples.splice(i, 1);
  }

  const { spacing, baseRadius, maxRadius, effectRadius,
          waveSpeed, waveWidth, rippleBoost, rippleDuration } = PARAMS;

  for (let x = spacing; x < canvas.width; x += spacing) {
    for (let y = spacing; y < canvas.height; y += spacing) {

      const mdx = mouse.x - x;
      const mdy = mouse.y - y;
      const mouseDist = Math.sqrt(mdx * mdx + mdy * mdy);
      const mouseFactor = Math.max(0, 1 - mouseDist / effectRadius);
      let radius = baseRadius + mouseFactor * (maxRadius - baseRadius);

      for (const ripple of ripples) {
        const elapsed = now - ripple.startTime;
        const waveRadius = (elapsed / 1000) * waveSpeed;
        const rdx = x - ripple.x;
        const rdy = y - ripple.y;
        const dotDist = Math.sqrt(rdx * rdx + rdy * rdy);
        const distFromWave = Math.abs(dotDist - waveRadius);

        if (distFromWave < waveWidth) {
          const decay = 1 - elapsed / rippleDuration;
          const wave  = Math.sin((1 - distFromWave / waveWidth) * Math.PI);
          radius += wave * rippleBoost * decay;
        }
      }

      if (radius < 0.1) continue;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  requestAnimationFrame(draw);
}

canvas.addEventListener('click', (e) => {
  ripples.push({ x: e.clientX, y: e.clientY, startTime: performance.now() });
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = -9999;
  mouse.y = -9999;
});

window.addEventListener('resize', resize);

resize();
draw();
