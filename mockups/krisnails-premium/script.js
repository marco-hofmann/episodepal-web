const shapeData = {
  almond: {
    title: 'Almond Sculpt',
    description: 'Soft tapered architecture with mirror-gloss chrome gradients for a clean, elegant silhouette.',
    notes: [
      'Best for elongated fingers',
      'Perfect with pearl/chrome overlays',
      'Signature KrisNails finish'
    ]
  },
  square: {
    title: 'Square Edge',
    description: 'Crisp geometry, sharp sidewalls, and high-reflective topcoat that amplifies every line.',
    notes: [
      'Bold, modern profile',
      'Great canvas for minimal art',
      'Ideal for glossy dark tones'
    ]
  },
  coffin: {
    title: 'Coffin Luxe',
    description: 'Long, tapered drama built for statement chrome, cat-eye effects, and editorial energy.',
    notes: [
      'High-impact silhouette',
      'Made for luxe detailing',
      'Most requested for statement sets'
    ]
  }
};

const tabs = document.querySelectorAll('.shape-tab');
const titleEl = document.getElementById('shape-title');
const descEl = document.getElementById('shape-description');
const notesEl = document.getElementById('shape-notes');

function setShape(shape) {
  const data = shapeData[shape];
  if (!data) return;

  titleEl.textContent = data.title;
  descEl.textContent = data.description;
  notesEl.innerHTML = data.notes.map((item) => `<li>${item}</li>`).join('');

  tabs.forEach((tab) => {
    const active = tab.dataset.shape === shape;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setShape(tab.dataset.shape));
});
