// Mapa de personalidades do mascote VENTRIX
const MASCOT_PERSONALITIES = {
  bravo:    { label: 'Bravo / Firme',   img: './ventrix-icon-red.png' },
  confuso:  { label: 'Confuso',         img: './mascot-confuso.png' },
  neutro:   { label: 'Equilibrado',     img: './mascot-neutro.png' },
  foco:     { label: 'Foco Total',      img: './mascot-foco.png' },
  feliz:    { label: 'Feliz / Animado', img: './mascot-feliz.png' },
  pensando: { label: 'Analisando',      img: './mascot-pensando.png' },
  alerta:   { label: 'Alerta',          img: './mascot-alerta.png' },
  sucesso:  { label: 'Sucesso',         img: './mascot-sucesso.png' },
  surpreso: { label: 'Surpreso',        img: './mascot-surpreso.png' }
};

function setMascotMood(mood) {
  const key = MASCOT_PERSONALITIES[mood] ? mood : 'bravo';
  state.settings.mascotMood = key;
  const img = MASCOT_PERSONALITIES[key].img;
  const topImg = document.getElementById('topbarMascotImg');
  const chatImg = document.getElementById('chatMascotImg');
  const chatLabel = document.getElementById('chatMascotLabel');
  if (topImg) topImg.src = img;
  if (chatImg) chatImg.src = img;
  if (chatLabel) chatLabel.textContent = MASCOT_PERSONALITIES[key].label;
}
