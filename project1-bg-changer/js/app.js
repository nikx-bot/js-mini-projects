// ── Color Palette Data ──────────────────────────────────────────────────────
const COLORS = [
  { hex: '#1a1a2e', name: 'Midnight',  light: false },
  { hex: '#0f3460', name: 'Navy',      light: false },
  { hex: '#16213e', name: 'Abyss',     light: false },
  { hex: '#e94560', name: 'Crimson',   light: false },
  { hex: '#533483', name: 'Violet',    light: false },
  { hex: '#2b9348', name: 'Forest',    light: false },
  { hex: '#ff9f1c', name: 'Amber',     light: false },
  { hex: '#e9c46a', name: 'Sand',      light: true  },
  { hex: '#f4e285', name: 'Lemon',     light: true  },
  { hex: '#90e0ef', name: 'Sky',       light: true  },
  { hex: '#caf0f8', name: 'Ice',       light: true  },
  { hex: '#f8f9fa', name: 'Cloud',     light: true  },
];

// ── State ───────────────────────────────────────────────────────────────────
let currentHex   = '#1a1a2e';
let selectedIdx  = 0;
let colorHistory = [];

// ── DOM References ───────────────────────────────────────────────────────────
const stageCanvas  = document.getElementById('stageCanvas');
const stageLabel   = document.getElementById('stageLabel');
const hexBadge     = document.getElementById('hexBadge');
const colorTag     = document.getElementById('colorTag');
const paletteGrid  = document.getElementById('paletteGrid');
const colorPicker  = document.getElementById('colorPicker');
const hexInput     = document.getElementById('hexInput');
const applyBtn     = document.getElementById('applyBtn');
const randomBtn    = document.getElementById('randomBtn');
const clearBtn     = document.getElementById('clearBtn');
const historyStrip = document.getElementById('historyStrip');

// ── Core Functions ───────────────────────────────────────────────────────────

/**
 * Apply a color to the stage from the preset palette.
 * @param {object} colorObj - { hex, name, light }
 * @param {number} idx      - index in COLORS array
 */
function applyPresetColor(colorObj, idx) {
  selectedIdx = idx;
  currentHex  = colorObj.hex;

  updateStage(colorObj.hex, colorObj.name, colorObj.light);
  syncInputs(colorObj.hex);
  pushHistory(colorObj.hex);
  buildPalette();
}

/**
 * Apply any valid hex color (custom picker or hex input).
 * @param {string}  hex        - 6-digit hex string including '#'
 * @param {boolean} fromPicker - true if triggered by the native color picker
 */
function applyCustomColor(hex, fromPicker = false) {
  if (!isValidHex(hex)) return;

  const isLight = getPerceivedBrightness(hex) > 160;
  selectedIdx   = -1;
  currentHex    = hex;

  updateStage(hex, 'Custom', isLight);
  if (!fromPicker) colorPicker.value = hex;
  hexInput.value = hex;
  pushHistory(hex);
  buildPalette();
}

/** Update the preview canvas and metadata strip. */
function updateStage(hex, name, isLight) {
  stageCanvas.style.backgroundColor = hex;
  stageLabel.style.color             = isLight ? 'rgba(0,0,0,0.6)' : '#fff';
  stageLabel.textContent             = name;
  hexBadge.textContent               = hex;
  colorTag.textContent               = name;
}

/** Keep the color picker and hex text-input in sync. */
function syncInputs(hex) {
  colorPicker.value = hex;
  hexInput.value    = hex;
}

/** Add a hex color to the front of the history list (max 20 entries). */
function pushHistory(hex) {
  if (colorHistory[colorHistory.length - 1] === hex) return;
  colorHistory.push(hex);
  if (colorHistory.length > 20) colorHistory.shift();
  renderHistory();
}

/** Render the history dot strip. */
function renderHistory() {
  historyStrip.innerHTML = [...colorHistory]
    .reverse()
    .map(h =>
      `<div
        class="hist-dot"
        title="${h}"
        style="background:${h}"
        onclick="applyCustomColor('${h}')"
       ></div>`
    )
    .join('');
}

/** Build / rebuild the preset palette grid. */
function buildPalette() {
  paletteGrid.innerHTML = '';
  COLORS.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className             = 'color-btn' + (i === selectedIdx ? ' selected' : '');
    btn.style.background      = c.hex;
    btn.style.color           = c.light ? 'rgba(0,0,0,0.65)' : 'rgba(255,255,255,0.85)';
    btn.textContent           = c.name;
    btn.addEventListener('click', () => applyPresetColor(c, i));
    paletteGrid.appendChild(btn);
  });
}

/** Apply a random hex color. */
function applyRandom() {
  const randomHex = '#' + Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0');
  applyCustomColor(randomHex);
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function isValidHex(hex) {
  return /^#[0-9a-fA-F]{6}$/.test(hex);
}

/**
 * Returns perceived brightness (0–255) using the W3C formula.
 * Values > 160 are considered "light".
 */
function getPerceivedBrightness(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return r * 0.299 + g * 0.587 + b * 0.114;
}

// ── Event Listeners ──────────────────────────────────────────────────────────

// Native color picker – fires on every drag step
colorPicker.addEventListener('input', (e) => {
  hexInput.value = e.target.value;
  applyCustomColor(e.target.value, true);
});

// Hex text input – apply on valid input
hexInput.addEventListener('input', (e) => {
  const val = e.target.value.startsWith('#') ? e.target.value : '#' + e.target.value;
  if (isValidHex(val)) applyCustomColor(val);
});

// Apply button
applyBtn.addEventListener('click', () => {
  const val = hexInput.value.trim();
  const hex  = val.startsWith('#') ? val : '#' + val;
  applyCustomColor(hex);
});

// Random button
randomBtn.addEventListener('click', applyRandom);

// Clear history button
clearBtn.addEventListener('click', () => {
  colorHistory = [];
  renderHistory();
});

// ── Initialise ───────────────────────────────────────────────────────────────
buildPalette();
applyPresetColor(COLORS[0], 0);
