// ===== Breathing Exercise =====
const breatheBtn = document.getElementById('breatheBtn');
const overlay = document.getElementById('breathingOverlay');
const circle = document.getElementById('breathingCircle');
const instruction = document.getElementById('breathingText');
const closeBtn = document.getElementById('closeBreathing');

let breathingInterval = null;
let isBreathing = false;

function startBreathing() {
  overlay.classList.add('active');
  isBreathing = true;
  let phase = 'inhale';

  // Initial state
  instruction.textContent = 'Inhale';
  circle.classList.add('expand');

  breathingInterval = setInterval(() => {
    if (phase === 'inhale') {
      phase = 'exhale';
      instruction.textContent = 'Exhale';
      circle.classList.remove('expand');
    } else {
      phase = 'inhale';
      instruction.textContent = 'Inhale';
      circle.classList.add('expand');
    }
  }, 4000); // 4 seconds per phase
}

function stopBreathing() {
  overlay.classList.remove('active');
  isBreathing = false;
  clearInterval(breathingInterval);
  circle.classList.remove('expand');
  instruction.textContent = 'Inhale';
}

breatheBtn.addEventListener('click', startBreathing);
closeBtn.addEventListener('click', stopBreathing);

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isBreathing) {
    stopBreathing();
  }
});

// ===== Subscribe Form =====
const form = document.getElementById('subscribeForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.querySelector('input').value;

  // Simple feedback (no actual backend)
  message.textContent = 'Thank you. A quiet note is on its way.';
  form.reset();

  setTimeout(() => {
    message.textContent = '';
  }, 4000);
});

// ===== Smooth reveal on scroll (lightweight) =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .about-content, .contact').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});