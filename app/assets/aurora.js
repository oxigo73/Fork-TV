// Layer translucent filaments into two moving sheets of light.
(() => {
  const panel = document.getElementById('at-cinema');
  const root = document.getElementById('apsodia-tv');
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let previous = 0;
  let time = 0;
  const frameInterval = 1000 / 30;

  function paint(now) {
    frame = 0;
    if (panel.hidden || document.hidden) return;
    if (previous && now - previous < frameInterval - 2) {
      frame = requestAnimationFrame(paint);
      return;
    }
    if (previous) time += Math.min(now - previous, 80) / 1000;
    previous = now;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (let layer = 0; layer < 2; layer++) {
      const ink = ctx.createLinearGradient(0, h, w, 0);
      ink.addColorStop(0, layer ? '#315580' : '#852b23');
      ink.addColorStop(0.47, layer ? '#7f72ae' : '#ffba78');
      ink.addColorStop(1, layer ? '#35616d' : '#b04558');
      ctx.strokeStyle = ink;
      for (let i = 0; i < 32; i++) {
        const v = i / 31;
        ctx.beginPath();
        for (let j = 0; j <= 56; j++) {
          const u = j / 56;
          const phase = u * 6.8 + time * .24 + layer * 2.8;
          const fold = Math.sin(phase + v * 1.65 + .75 * Math.sin(time * .17 - u * 5));
          const y = .48 + .23 * fold + .13 * Math.sin(phase * 1.73 - v * 2)
            + (v - .5) * .27 * Math.cos(u * 5 - time * .19);
          const x = (u * 1.12 - .06 + .047 * Math.sin(phase + v * 3)) * w;
          if (!j) ctx.moveTo(x, y * h);
          else ctx.lineTo(x, y * h);
        }
        ctx.lineWidth = h * .009;
        ctx.globalAlpha = .052;
        ctx.stroke();
        ctx.lineWidth = h * .0014;
        ctx.globalAlpha = .34;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (!preference.matches && !root.classList.contains('at-reduced'))
      frame = requestAnimationFrame(paint);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (panel.hidden || document.hidden) return;
    const scale = Math.min(1, 800 / panel.clientWidth, 540 / panel.clientHeight);
    canvas.width = Math.max(1, Math.round(panel.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(panel.clientHeight * scale));
    frame = requestAnimationFrame(paint);
  }
  new MutationObserver(refresh).observe(panel, {attributes:true, attributeFilter:['hidden']});
  if (preference.addEventListener) preference.addEventListener('change', refresh);
  else preference.addListener(refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('resize', refresh);
})();
