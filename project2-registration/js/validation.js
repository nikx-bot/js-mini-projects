/**
 * validation.js — Form validation helpers.
 *
 * Exported interface (attached to window.Validator):
 *   Validator.validate()          → true if all rules pass, false otherwise
 *   Validator.clearError(fieldId) → clear the error for a single field
 *   Validator.clearAll()          → clear every error
 */

(function () {
  'use strict';

  // ── Helpers ──────────────────────────────────────────────────────────────

  function getEl(id)  { return document.getElementById(id); }
  function val(id)    { return getEl(id) ? getEl(id).value.trim() : ''; }

  /**
   * Mark a field as invalid and show an error message.
   * @param {string} fieldId  - id of the <input> / <select>
   * @param {string} errorId  - id of the error <span>
   * @param {string} message
   */
  function setError(fieldId, errorId, message) {
    const field = getEl(fieldId);
    const err   = getEl(errorId);
    if (field) field.classList.add('invalid');
    if (err)   err.textContent = message;
  }

  /**
   * Clear the error state for one field.
   * @param {string} fieldId - id of the <input> / <select>
   */
  function clearError(fieldId) {
    const field = getEl(fieldId);
    if (!field) return;
    field.classList.remove('invalid');

    // Derive the matching error-span id by convention: f_xxx → e_xxx
    const errorId = fieldId.replace('f_', 'e_');
    const err = getEl(errorId);
    if (err) err.textContent = '';
  }

  /** Clear every validation error on the page. */
  function clearAll() {
    ['f_first', 'f_last', 'f_email', 'f_country', 'f_pass', 'f_pass2'].forEach(clearError);
  }

  // ── Rules ─────────────────────────────────────────────────────────────────

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Run all validation rules.
   * @returns {boolean} true if the form is valid.
   */
  function validate() {
    let isValid = true;

    const first   = val('f_first');
    const last    = val('f_last');
    const email   = val('f_email');
    const country = val('f_country');
    const pass    = getEl('f_pass')  ? getEl('f_pass').value  : '';
    const pass2   = getEl('f_pass2') ? getEl('f_pass2').value : '';

    if (!first) {
      setError('f_first', 'e_first', 'First name is required.');
      isValid = false;
    }

    if (!last) {
      setError('f_last', 'e_last', 'Last name is required.');
      isValid = false;
    }

    if (!email) {
      setError('f_email', 'e_email', 'Email address is required.');
      isValid = false;
    } else if (!EMAIL_RE.test(email)) {
      setError('f_email', 'e_email', 'Please enter a valid email address.');
      isValid = false;
    }

    if (!country) {
      setError('f_country', 'e_country', 'Please select your country.');
      isValid = false;
    }

    if (pass.length < 8) {
      setError('f_pass', 'e_pass', 'Password must be at least 8 characters.');
      isValid = false;
    }

    if (pass !== pass2) {
      setError('f_pass2', 'e_pass2', 'Passwords do not match.');
      isValid = false;
    }

    return isValid;
  }

  // ── Expose on window ─────────────────────────────────────────────────────
  window.Validator = { validate, clearError, clearAll };
})();
