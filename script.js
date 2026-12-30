const map = document.getElementById('map');
const energy = document.getElementById('energy');
const mood = document.getElementById('mood');
const list = document.getElementById('songs');

// Energy runs left to right. Mood runs bottom to top, so it is flipped for drawing.
function nearest(x, y, count = 5) {
  return songs
    .map(song => ({ ...song, distance: Math.hypot(song.energy - x, song.mood - y) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count);
}

function draw() {
  const x = Number(energy.value);
  const y = Number(mood.value);
  const picks = nearest(x, y);
  const picked = new Set(picks.map(p => p.title));

  map.innerHTML = `
    <text x="-2" y="106">calm and sad</text>
    <text x="102" y="106" text-anchor="end">energetic and sad</text>
    <text x="-2" y="-4">calm and happy</text>
    <text x="102" y="-4" text-anchor="end">energetic and happy</text>
    ${picks.map(p => `<line x1="${x}" y1="${100 - y}" x2="${p.energy}" y2="${100 - p.mood}"/>`).join('')}
    ${songs.map(s => `<circle cx="${s.energy}" cy="${100 - s.mood}" r="${picked.has(s.title) ? 1.9 : 1.1}"/>`).join('')}
    <circle class="you" cx="${x}" cy="${100 - y}" r="3"/>`;

  list.innerHTML = picks.map(p => `<li><a href="${p.link}" target="_blank" rel="noopener">${p.title}</a><br>${p.artist}</li>`).join('');
}

function pick(event) {
  // Screen position to map position. The map has a margin round it for the labels.
  const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform(map.getScreenCTM().inverse());
  energy.value = spot.x;
  mood.value = 100 - spot.y;
  draw();
}

map.addEventListener('pointerdown', event => {
  map.setPointerCapture(event.pointerId);
  pick(event);
});
map.addEventListener('pointermove', event => {
  if (map.hasPointerCapture(event.pointerId)) pick(event);
});
energy.addEventListener('input', draw);
mood.addEventListener('input', draw);

draw();
