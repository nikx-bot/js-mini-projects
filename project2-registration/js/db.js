/**
 * db.js — In-memory "database" for storing registered users.
 *
 * In a real project this would communicate with a backend (Node.js / Express
 * + MySQL / MongoDB / PostgreSQL, etc.).  Here we simulate that with a plain
 * JS array so the project runs entirely in the browser with no server needed.
 *
 * Exported interface (attached to window.DB):
 *   DB.insert(record)   → saved record with auto-generated id & timestamp
 *   DB.getAll()         → array of all records (newest first)
 *   DB.delete(id)       → true if deleted, false if not found
 *   DB.clear()          → removes all records
 *   DB.count()          → number of records
 */

(function () {
  'use strict';

  // ── Private State ────────────────────────────────────────────────────────
  let _records = [];
  let _nextId  = 1;

  // ── Public API ───────────────────────────────────────────────────────────

  /**
   * Insert a new user record.
   * @param {object} data - Raw form data (firstName, lastName, email, …)
   * @returns {object}    - Saved record with id, createdAt, status added
   */
  function insert(data) {
    const record = {
      id:        _nextId++,
      firstName: data.firstName  || '',
      lastName:  data.lastName   || '',
      email:     data.email      || '',
      phone:     data.phone      || '—',
      dob:       data.dob        || '—',
      gender:    data.gender     || '—',
      country:   data.country    || '',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day:   '2-digit',
        month: 'short',
        year:  'numeric',
      }),
      status: 'active',
    };
    _records.unshift(record);   // newest first
    return record;
  }

  /**
   * Return a shallow copy of all records (newest first).
   * @returns {object[]}
   */
  function getAll() {
    return [..._records];
  }

  /**
   * Delete a record by its id.
   * @param {number} id
   * @returns {boolean} true if a record was removed
   */
  function deleteById(id) {
    const before = _records.length;
    _records = _records.filter(r => r.id !== id);
    return _records.length < before;
  }

  /** Remove every record. */
  function clear() {
    _records = [];
  }

  /** Return the total number of records. */
  function count() {
    return _records.length;
  }

  // ── Expose on window ─────────────────────────────────────────────────────
  window.DB = { insert, getAll, delete: deleteById, clear, count };
})();
