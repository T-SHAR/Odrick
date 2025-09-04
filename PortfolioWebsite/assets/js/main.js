// Navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// Role rotator
const roles = [
  'Website Developer',
  'Website Designer',
  'Video Editor',
  'Game Designer',
  'Animator'
];
const roleEl = document.querySelector('.role-rotator');
if (roleEl) {
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % roles.length;
    roleEl.textContent = roles[idx];
  }, 1800);
}

// Projects demos toggles
document.querySelectorAll('[data-demo-target]')?.forEach(btn => {
  btn.addEventListener('click', () => {
    const sel = btn.getAttribute('data-demo-target');
    if (!sel) return;
    const panel = document.querySelector(sel);
    if (panel) {
      panel.hidden = !panel.hidden;
    }
  });
});

// E-commerce cart demo
(() => {
  const cartCount = document.querySelector('[data-cart-count]');
  const addButtons = document.querySelectorAll('[data-add-to-cart]');
  if (!cartCount || !addButtons.length) return;
  let count = 0;
  addButtons.forEach(b => b.addEventListener('click', () => {
    count += 1;
    cartCount.textContent = String(count);
  }));
})();

// Reflex mini-game demo
(() => {
  const area = document.querySelector('[data-play-area]');
  const target = document.querySelector('[data-target]');
  const startBtn = document.querySelector('[data-start-game]');
  const bestEl = document.querySelector('[data-best]');
  if (!area || !target || !startBtn || !bestEl) return;
  let start = 0; let best = null;
  function randomizeTarget() {
    const rect = area.getBoundingClientRect();
    const x = Math.random() * (rect.width - 30) + 15;
    const y = Math.random() * (rect.height - 30) + 15;
    target.style.left = x + 'px';
    target.style.top = y + 'px';
  }
  startBtn.addEventListener('click', () => {
    randomizeTarget();
    start = performance.now();
  });
  target.addEventListener('click', () => {
    if (!start) return;
    const t = performance.now() - start;
    if (best === null || t < best) best = t;
    bestEl.textContent = (best / 1000).toFixed(3) + 's';
    start = 0;
  });
})();

// Advisor personality mock
(() => {
  const persona = document.querySelector('[data-persona]');
  const input = document.querySelector('[data-user-q]');
  const chat = document.querySelector('[data-chat]');
  const askBtn = document.querySelector('[data-ask]');
  if (!persona || !input || !chat || !askBtn) return;
  function replyStyle(p) {
    switch (p) {
      case 'Best Friend': return "Hey! I'd totally go for it if it makes you happy. 😊";
      case 'Lover': return "My love, choose what brings you joy—I'm here for you. ❤️";
      case 'Coach': return "Focus on goals, evaluate pros/cons, then commit with confidence.";
      default: return "Considering specs, budget, and value, here is a balanced view.";
    }
  }
  askBtn.addEventListener('click', () => {
    const q = input.value.trim();
    if (!q) return;
    const p = persona.value;
    const u = document.createElement('div'); u.className = 'bubble user'; u.textContent = q; chat.appendChild(u);
    const b = document.createElement('div'); b.className = 'bubble bot'; b.textContent = replyStyle(p); chat.appendChild(b);
    input.value = '';
    chat.scrollTop = chat.scrollHeight;
  });
})();

// Health helper mock
(() => {
  const btn = document.querySelector('[data-check-health]');
  const symptoms = document.querySelector('[data-symptoms]');
  const tips = document.querySelector('[data-tips]');
  if (!btn || !symptoms || !tips) return;
  const advice = [
    'This is not medical advice. For emergencies, contact professionals immediately.',
    'Consider hydration and rest; track your temperature if feverish.',
    'Practice regular sleep (7–9h), consistent bedtime, and balanced meals.',
    'If symptoms persist or worsen, seek medical attention.',
    'For headaches: try a dark room, limit screen time, breathe, and hydrate.'
  ];
  btn.addEventListener('click', () => {
    const s = symptoms.value.trim();
    tips.innerHTML = '';
    if (!s) return;
    advice.forEach(t => { const li = document.createElement('li'); li.textContent = t; tips.appendChild(li); });
  });
})();

// Contact form submission
(() => {
  const form = document.getElementById('contactForm');
  const status = document.querySelector('.form-status');
  if (!form || !status) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending...';
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (res.ok) {
        status.textContent = 'Thanks! Your message has been sent.';
        form.reset();
      } else {
        status.textContent = json?.error || 'Something went wrong.';
      }
    } catch (err) {
      status.textContent = 'Server unreachable. Please try again later.';
    }
  });
})();


