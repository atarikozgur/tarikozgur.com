document.getElementById('year').textContent = new Date().getFullYear();

if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hero = document.querySelector('.hero');
  const identity = document.querySelector('.identity');
  const panels = document.querySelectorAll('.panel');

  hero.addEventListener('pointermove', (event) => {
    const r = hero.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - .5;
    const y = (event.clientY - r.top) / r.height - .5;
    identity.style.marginLeft = `${x * 8}px`;
    identity.style.marginTop = `${y * 8}px`;
  });

  hero.addEventListener('pointerleave', () => {
    identity.style.marginLeft = '0';
    identity.style.marginTop = '0';
  });

  panels.forEach((panel) => {
    panel.addEventListener('pointermove', (event) => {
      const r = panel.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      panel.style.transform = `translate3d(${x * 3}px, ${y * 3}px, 0)`;
    });
    panel.addEventListener('pointerleave', () => {
      panel.style.transform = 'translate3d(0,0,0)';
    });
  });
}
