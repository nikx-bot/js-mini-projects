/**
 * app.js — Main controller for the User Registration project.
 *
 * Responsibilities:
 *  - Wire up DOM events (submit, reset, delete, clear-all, show/hide password)
 *  - Orchestrate Validator and DB modules
 *  - Render the database table
 *  - Show toast notifications
 *  - Drive the password-strength indicator
 */

(function () {
  'use strict';

  // ── DOM references ────────────────────────────────────────────────────────
  const submitBtn  = document.getElementById('submitBtn');
  const resetBtn   = document.getElementById('resetBtn');
  const clearDbBtn = document.getElementById('clearDbBtn');
  const dbBody     = document.getElementById('dbBody');
  const dbCount    = document.getElementById('dbCount');
  const toast      = document.getElementById('toast');
  const passInput  = document.getElementById('f_pass');
  const pass2Input = document.getElementById('f_pass2');
  const strengthBar = document.getElementById('strengthBar');
  const togglePass  = document.getElementById('togglePass');
  const togglePass2 = document.getElementById('togglePass2');

  let toastTimer = null;

  // ── Toast ─────────────────────────────────────────────────────────────────
  function showToast(message, duration = 2800) {
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
  }

  // ── Password strength ─────────────────────────────────────────────────────
  /**
   * Score a password from 0 (empty) to 4 (very strong).
   * Criteria: length ≥8, has lowercase, has uppercase, has digit, has symbol.
   */
  function scorePassword(password) {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8)          score++;
    if (/[a-z]/.test(password))        score++;
    if (/[A-Z]/.test(password))        score++;
    if (/[0-9]/.test(password))        score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    return score;            // 0–5; treat 5 as 4 for display
  }

  const STRENGTH_STYLES = [
    { width: '0%',   bg: 'transparent' },    // 0 — empty
    { width: '25%',  bg: '#ef4444' },         // 1 — weak
    { width: '50%',  bg: '#f59e0b' },         // 2 — fair
    { width: '75%',  bg: '#3b82f6' },         // 3 — good
    { width: '100%', bg: '#22c55e' },         // 4–5 — strong
  ];

  function updateStrength() {
    const score  = Math.min(scorePassword(passInput.value), 4);
    const style  = STRENGTH_STYLES[score];
    strengthBar.style.width      = style.width;
    strengthBar.style.background = style.bg;
  }

  // ── Show / hide password ──────────────────────────────────────────────────
  function toggleVisibility(inputEl, btnEl) {
    const isHidden = inputEl.type === 'password';
    inputEl.type   = isHidden ? 'text' : 'password';
    btnEl.style.opacity = isHidden ? '1' : '0.4';
  }

  // ── Form helpers ──────────────────────────────────────────────────────────
  function getFormData() {
    return {
      firstName: document.getElementById('f_first').value.trim(),
      lastName:  document.getElementById('f_last').value.trim(),
      email:     document.getElementById('f_email').value.trim(),
      phone:     document.getElementById('f_phone').value.trim(),
      dob:       document.getElementById('f_dob').value,
      gender:    document.getElementById('f_gender').value,
      country:   document.getElementById('f_country').value,
    };
  }

  function resetForm() {
    ['f_first','f_last','f_email','f_phone','f_dob','f_pass','f_pass2'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.getElementById('f_gender').value  = '';
    document.getElementById('f_country').value = '';
    strengthBar.style.width      = '0%';
    strengthBar.style.background = 'transparent';
    Validator.clearAll();
  }

  // ── Table rendering ───────────────────────────────────────────────────────
  function renderTable() {
    const records = DB.getAll();
    const total   = DB.count();

    dbCount.textContent = total + (total === 1 ? ' record' : ' records');

    if (total === 0) {
      dbBody.innerHTML = `
        <tr class="empty-row">
          <td colspan="7">No users registered yet. Fill in the form above.</td>
        </tr>`;
      return;
    }

    dbBody.innerHTML = records.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(r.firstName)} ${escapeHtml(r.lastName)}</td>
        <td>${escapeHtml(r.email)}</td>
        <td>${escapeHtml(r.country)}</td>
        <td>${r.createdAt}</td>
        <td><span class="badge badge-${r.status}">${r.status}</span></td>
        <td>
          <button class="action-del" data-id="${r.id}" title="Delete record">
            Delete
          </button>
        </td>
      </tr>
    `).join('');
  }

  /** Minimal HTML escaping to prevent XSS from user input. */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Event: Submit ─────────────────────────────────────────────────────────
  submitBtn.addEventListener('click', () => {
    if (!Validator.validate()) return;

    const data = getFormData();
    DB.insert(data);
    renderTable();
    resetForm();
    showToast('User registered successfully!');
  });

  // ── Event: Reset ──────────────────────────────────────────────────────────
  resetBtn.addEventListener('click', () => {
    resetForm();
    showToast('Form cleared.');
  });

  // ── Event: Delete (delegated) ─────────────────────────────────────────────
  dbBody.addEventListener('click', (e) => {
    const btn = e.target.closest('.action-del');
    if (!btn) return;
    const id = parseInt(btn.dataset.id, 10);
    if (DB.delete(id)) {
      renderTable();
      showToast('Record deleted.');
    }
  });

  // ── Event: Clear all records ──────────────────────────────────────────────
  clearDbBtn.addEventListener('click', () => {
    if (DB.count() === 0) { showToast('Database is already empty.'); return; }
    DB.clear();
    renderTable();
    showToast('All records cleared.');
  });

  // ── Event: Password strength ──────────────────────────────────────────────
  passInput.addEventListener('input', () => {
    updateStrength();
    Validator.clearError('f_pass');
  });
  pass2Input.addEventListener('input', () => Validator.clearError('f_pass2'));

  // ── Event: Show / hide password ───────────────────────────────────────────
  togglePass.addEventListener('click',  () => toggleVisibility(passInput,  togglePass));
  togglePass2.addEventListener('click', () => toggleVisibility(pass2Input, togglePass2));

  // ── Event: Clear errors on typing ────────────────────────────────────────
  ['f_first','f_last','f_email','f_country'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input',  () => Validator.clearError(id));
      el.addEventListener('change', () => Validator.clearError(id));
    }
  });

  // ── Init ──────────────────────────────────────────────────────────────────
  renderTable();
})();
