/**
 * Re:Wire Interest Submission Service
 *
 * Structured to separate UI logic from persistence/transport so a real backend,
 * Supabase table, or form service (e.g. Formspree) can be connected later with
 * minimal changes.
 *
 * Current mode: 'prototype'
 * Submissions are validated and stored only in the browser's sessionStorage
 * for demonstration purposes. No data is transmitted to a remote server.
 */
(function (global) {
  'use strict';

  const SERVICE_CONFIG = {
    mode: 'prototype', // Change to 'api' when connecting a live backend or form endpoint
    endpointUrl: '', // e.g. 'https://formspree.io/f/your-form-id' or '/api/interest'
    storageKey: 'rewire_prototype_interest_submissions'
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Validates raw form input and returns normalized data + field errors.
   * @param {{ name?: string, email: string, interest: string }} payload
   * @returns {{ valid: boolean, errors: Record<string, string>, normalized: object }}
   */
  function validateInterestPayload(payload) {
    const name = (payload.name || '').trim();
    const email = (payload.email || '').trim();
    const interest = (payload.interest || '').trim();

    const errors = {};

    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address (for example, name@domain.com).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
      normalized: {
        name: name || null,
        email: email,
        interest: interest || 'Just interested in the concept.',
        submittedAt: new Date().toISOString()
      }
    };
  }

  /**
   * Simulates a local prototype submission without sending data externally.
   * @param {object} normalizedPayload
   * @returns {Promise<{ ok: boolean, mode: string, record: object }>}
   */
  function submitPrototypeDemo(normalizedPayload) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        try {
          const existingRaw = global.sessionStorage.getItem(SERVICE_CONFIG.storageKey);
          const existing = existingRaw ? JSON.parse(existingRaw) : [];
          existing.push(normalizedPayload);
          global.sessionStorage.setItem(SERVICE_CONFIG.storageKey, JSON.stringify(existing));
        } catch (_err) {
          // Ignore storage quota/privacy mode errors in prototype mode
        }

        resolve({
          ok: true,
          mode: 'prototype',
          record: normalizedPayload
        });
      }, 280);
    });
  }

  /**
   * Ready-to-use adapter for connecting a live backend or form service later.
   * @param {object} normalizedPayload
   * @returns {Promise<{ ok: boolean, mode: string, record: object }>}
   */
  async function submitToApiEndpoint(normalizedPayload) {
    if (!SERVICE_CONFIG.endpointUrl) {
      throw new Error('API endpointUrl is not configured.');
    }

    const response = await fetch(SERVICE_CONFIG.endpointUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(normalizedPayload)
    });

    if (!response.ok) {
      throw new Error('Failed to submit interest expression (HTTP ' + response.status + ').');
    }

    return {
      ok: true,
      mode: 'api',
      record: normalizedPayload
    };
  }

  /**
   * Public entry point called by the landing page form handler.
   * @param {{ name?: string, email: string, interest: string }} rawPayload
   */
  async function submitInterestExpression(rawPayload) {
    const validation = validateInterestPayload(rawPayload);
    if (!validation.valid) {
      return {
        ok: false,
        errors: validation.errors
      };
    }

    if (SERVICE_CONFIG.mode === 'api') {
      return submitToApiEndpoint(validation.normalized);
    }

    return submitPrototypeDemo(validation.normalized);
  }

  global.ReWireInterestService = {
    config: SERVICE_CONFIG,
    validateInterestPayload: validateInterestPayload,
    submitInterestExpression: submitInterestExpression
  };
})(window);
