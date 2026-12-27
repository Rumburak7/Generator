const $ = (id) => document.getElementById(id);

const els = {
  password: $('password'),
  copyBtn: $('copyBtn'),
  generateBtn: $('generateBtn'),
  length: $('length'),
  lengthValue: $('lengthValue'),
  uppercase: $('uppercase'),
  lowercase: $('lowercase'),
  numbers: $('numbers'),
  symbols: $('symbols'),
  strengthFill: $('strengthFill'),
  strengthLabel: $('strengthLabel'),
  toast: $('toast'),
};

const CHARS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

function getPool() {
  let pool = '';
  if (els.uppercase.checked) pool += CHARS.uppercase;
  if (els.lowercase.checked) pool += CHARS.lowercase;
  if (els.numbers.checked) pool += CHARS.numbers;
  if (els.symbols.checked) pool += CHARS.symbols;
  return pool;
}

// Kryptograficznie bezpieczny generator
function randomInt(max) {
  if (window.crypto && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function generatePassword(length, pool) {
  let pwd = '';
  for (let i = 0; i < length; i++) {
    pwd += pool[randomInt(pool.length)];
  }
  return pwd;
}

// Zapewnia, że w haśle znajdzie się co najmniej jeden znak z każdej wybranej grupy
function ensureEachType(pwd) {
  const required = [];
  if (els.uppercase.checked) required.push(CHARS.uppercase);
  if (els.lowercase.checked) required.push(CHARS.lowercase);
  if (els.numbers.checked) required.push(CHARS.numbers);
  if (els.symbols.checked) required.push(CHARS.symbols);

  const chars = pwd.split('');
  required.forEach((set) => {
    const has = chars.some((c) => set.includes(c));
    if (!has && chars.length > 0) {
      chars[randomInt(chars.length)] = set[randomInt(set.length)];
    }
  });

  // Tasowanie Fishera-Yatesa
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

function entropyBits(pool, length) {
  if (pool.length === 0) return 0;
  return length * Math.log2(pool.length);
}

function strengthInfo(entropy) {
  if (entropy < 40) return { label: 'Słabe', color: 'var(--danger)', width: 25 };
  if (entropy < 60) return { label: 'Średnie', color: 'var(--warning)', width: 50 };
  if (entropy < 80) return { label: 'Dobre', color: '#3b82f6', width: 75 };
  return { label: 'Bardzo mocne', color: 'var(--success)', width: 100 };
}

function updateStrength(pwd, pool) {
  const info = strengthInfo(entropyBits(pool, pwd.length));
  els.strengthFill.style.width = info.width + '%';
  els.strengthFill.style.background = info.color;
  els.strengthLabel.textContent = info.label;
  els.strengthLabel.style.color = info.color;
}

function animatePulse() {
  els.password.classList.remove('pulse');
  void els.password.offsetWidth; // wymusza reflow
  els.password.classList.add('pulse');
}

function generate() {
  const pool = getPool();
  if (pool.length === 0) {
    els.password.textContent = 'Wybierz co najmniej jedną opcję';
    els.strengthFill.style.width = '0%';
    els.strengthLabel.textContent = '—';
    els.strengthLabel.style.color = 'var(--text-muted)';
    return;
  }
  const length = parseInt(els.length.value, 10);
  const pwd = ensureEachType(generatePassword(length, pool));
  els.password.textContent = pwd;
  updateStrength(pwd, pool);
  animatePulse();
}

function showToast() {
  els.toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove('show'), 1800);
}

function copyPassword() {
  const text = els.password.textContent.trim();
  if (!text || text === 'Kliknij „Generuj”' || text === 'Wybierz co najmniej jedną opcję') return;

  const onSuccess = () => {
    showToast();
    els.copyBtn.style.color = 'var(--success)';
    setTimeout(() => { els.copyBtn.style.color = ''; }, 1200);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
  } else {
    fallbackCopy(text, onSuccess);
  }
}

function fallbackCopy(text, callback) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); callback(); } catch (e) { /* ignore */ }
  document.body.removeChild(ta);
}

// Zdarzenia
els.generateBtn.addEventListener('click', generate);
els.copyBtn.addEventListener('click', copyPassword);

els.length.addEventListener('input', () => {
  els.lengthValue.textContent = els.length.value;
  generate();
});

[els.uppercase, els.lowercase, els.numbers, els.symbols].forEach((cb) => {
  cb.addEventListener('change', generate);
});

// Start
generate();