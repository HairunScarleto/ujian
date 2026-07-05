const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const quoteBtn = document.getElementById('quoteBtn');
const quoteBox = document.getElementById('quoteBox');
const confettiBtn = document.getElementById('confettiBtn');
const finalBtn = document.getElementById('finalBtn');
const doaBox = document.getElementById('doaBox');
const pills = document.querySelectorAll('.pill');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const messages = [
  '“Rizqatul Jannah, pelan-pelan saja. Soal sulit bukan berarti kamu tidak bisa, hanya butuh lebih tenang.”',
  '“Kamu sudah belajar, kamu sudah berusaha, dan besok kamu akan membuktikan bahwa usahamu tidak sia-sia.”',
  '“Kalau mulai gugup, tarik napas. Ingat, kamu lebih besar daripada rasa takutmu.”',
  '“Aku percaya sama kamu. Kerjakan dari yang mudah dulu, lalu hadapi sisanya dengan kepala dingin.”',
  '“Nilai memang penting, tapi keberanianmu untuk mencoba dan berjuang juga sangat berharga.”',
  '“Rizqatul, semoga Allah mudahkan setiap langkahmu dan lancarkan semua jawabanmu.”',
  '“Besok kamu tidak sendirian. Ada doa dan dukungan yang selalu menemani kamu.”'
];

quoteBtn.addEventListener('click', () => {
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  quoteBox.classList.remove('visible');
  quoteBox.style.transform = 'scale(0.98)';
  setTimeout(() => {
    quoteBox.innerHTML = `<p>${randomMessage}</p>`;
    quoteBox.style.transform = 'scale(1)';
    burstConfetti(60);
  }, 180);
});

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(item => item.classList.remove('active'));
    pill.classList.add('active');
    doaBox.textContent = pill.dataset.text;
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createConfettiPiece() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 8 + 4,
    speed: Math.random() * 3 + 2,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 8 - 4,
    drift: Math.random() * 2 - 1,
    shape: Math.random() > 0.55 ? 'heart' : 'rect',
    color: ['#e95b9f', '#ffd166', '#ff8ac2', '#ffffff', '#c83f82'][Math.floor(Math.random() * 5)]
  };
}

function burstConfetti(amount = 90) {
  for (let i = 0; i < amount; i++) {
    const piece = createConfettiPiece();
    piece.y = Math.random() * canvas.height * 0.45;
    confettiPieces.push(piece);
  }
}

function drawHeart(x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y + size / 4);
  ctx.bezierCurveTo(x - size, y - size / 2, x - size, y + size, x, y + size * 1.35);
  ctx.bezierCurveTo(x + size, y + size, x + size, y - size / 2, x, y + size / 4);
  ctx.fill();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces = confettiPieces.filter(piece => piece.y < canvas.height + 40);

  confettiPieces.forEach(piece => {
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;

    if (piece.shape === 'heart') {
      drawHeart(0, 0, piece.size / 2);
    } else {
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.72);
    }

    ctx.restore();
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += piece.rotationSpeed;
  });

  requestAnimationFrame(animateConfetti);
}

animateConfetti();

confettiBtn.addEventListener('click', () => burstConfetti(120));
finalBtn.addEventListener('click', () => {
  burstConfetti(180);
  finalBtn.textContent = 'HOONNNEEEYY Pasti Bisa 💗';
  setTimeout(() => finalBtn.textContent = 'Aku Pasti Bisa ✨', 2600);
});

setTimeout(() => burstConfetti(90), 900);
