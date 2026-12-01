/**
 * Re:Wire Landing Page Interactive Behaviour
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileMenu();
    initActiveNavTracking();
    initRevealAnimations();
    initMarketplaceModals();
    initInterestForm();
  });

  /**
   * Adds subtle border/shadow to the sticky header when scrolled.
   */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    function updateHeader() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /**
   * Handles mobile navigation drawer open/close and Escape handling.
   */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    function setMenuOpen(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !isOpen;
    }

    toggleBtn.addEventListener('click', function () {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /**
   * Highlights the matching nav link while scrolling through sections.
   */
  function initActiveNavTracking() {
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const sectionMap = new Map();
    navLinks.forEach(function (link) {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const sectionEl = document.querySelector(targetId);
        if (sectionEl) {
          sectionMap.set(sectionEl, link);
        }
      }
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeLink = sectionMap.get(entry.target);
          if (!activeLink) return;
          navLinks.forEach(function (l) {
            l.classList.remove('active');
          });
          activeLink.classList.add('active');
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sectionMap.forEach(function (_link, sectionEl) {
      observer.observe(sectionEl);
    });
  }

  /**
   * Subtle scroll-triggered entrance animations respecting reduced motion.
   */
  function initRevealAnimations() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Opens component prototype details or marketplace preview modal.
   */
  function initMarketplaceModals() {
    const modal = document.getElementById('component-modal');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = document.getElementById('modal-close-btn');
    const exploreBtn = document.getElementById('explore-marketplace-btn');
    const data = window.ReWireData ? window.ReWireData.EXAMPLE_COMPONENTS : {};

    if (!modal || !modalContent || !closeBtn) return;

    let lastFocusedElement = null;

    function openModal(html) {
      lastFocusedElement = document.activeElement;
      modalContent.innerHTML = html;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    function jumpToCommunity(preselectedInterest) {
      closeModal();
      const selectEl = document.getElementById('interest-topic');
      if (selectEl && preselectedInterest) {
        selectEl.value = preselectedInterest;
      }
      const communitySection = document.getElementById('join-community');
      if (communitySection) {
        communitySection.scrollIntoView({ behavior: 'smooth' });
        const emailInput = document.getElementById('interest-email');
        if (emailInput) {
          setTimeout(function () {
            emailInput.focus({ preventScroll: true });
          }, 420);
        }
      }
    }

    document.querySelectorAll('.view-component-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const componentId = btn.getAttribute('data-component-id');
        const item = data[componentId];
        if (!item) return;

        const specsMarkup = item.specs
          .map(function (spec) {
            return (
              '<div class="modal-spec-item">' +
              '<span class="modal-spec-label">' + escapeHtml(spec.label) + '</span>' +
              '<span class="modal-spec-value">' + escapeHtml(spec.value) + '</span>' +
              '</div>'
            );
          })
          .join('');

        openModal(
          '<div class="modal-header-row">' +
            '<span class="prototype-badge">Example Listing (Prototype)</span>' +
            '<span class="prototype-badge">' + escapeHtml(item.category) + '</span>' +
          '</div>' +
          '<h3 class="modal-title" id="modal-title">' + escapeHtml(item.name) + '</h3>' +
          '<img class="modal-image" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" />' +
          '<div class="modal-price-row">' +
            '<span class="product-price">' + escapeHtml(item.price) + '</span>' +
            '<span class="condition-badge" style="position:static;">Condition: ' + escapeHtml(item.condition) + '</span>' +
          '</div>' +
          '<p class="card-text" style="margin-bottom:16px;">' + escapeHtml(item.summary) + '</p>' +
          '<div class="modal-specs">' + specsMarkup + '</div>' +
          '<div class="modal-note"><strong>Repair &amp; Compatibility Note:</strong> ' + escapeHtml(item.guideHint) + '</div>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-primary" id="modal-interest-cta">Notify Me When Marketplace Launches</button>' +
            '<button type="button" class="btn btn-secondary" id="modal-dismiss-btn">Close Preview</button>' +
          '</div>'
        );

        const ctaBtn = document.getElementById('modal-interest-cta');
        const dismissBtn = document.getElementById('modal-dismiss-btn');
        if (ctaBtn) {
          ctaBtn.addEventListener('click', function () {
            jumpToCommunity('Finding second-hand components.');
          });
        }
        if (dismissBtn) {
          dismissBtn.addEventListener('click', closeModal);
        }
      });
    });

    if (exploreBtn) {
      exploreBtn.addEventListener('click', function () {
        openModal(
          '<div class="modal-header-row">' +
            '<span class="prototype-badge">Marketplace Prototype</span>' +
          '</div>' +
          '<h3 class="modal-title" id="modal-title">Full Marketplace Launching Soon</h3>' +
          '<p class="card-text" style="margin-top:10px; margin-bottom:16px;">' +
            'Re:Wire is currently in concept validation. The full marketplace will let you filter components by socket, model, and condition, post component requests, and access matching repair guides.' +
          '</p>' +
          '<div class="modal-note">' +
            '<strong>Want early access?</strong> Leave your email in the community form and tell us whether you want to buy, sell, or request rare components.' +
          '</div>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-primary" id="modal-join-cta">Join the Community</button>' +
            '<button type="button" class="btn btn-secondary" id="modal-dismiss-btn">Back to Page</button>' +
          '</div>'
        );

        const joinBtn = document.getElementById('modal-join-cta');
        const dismissBtn = document.getElementById('modal-dismiss-btn');
        if (joinBtn) {
          joinBtn.addEventListener('click', function () {
            jumpToCommunity('Finding second-hand components.');
          });
        }
        if (dismissBtn) {
          dismissBtn.addEventListener('click', closeModal);
        }
      });
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /**
   * Handles validation and prototype/demo submission for the Join the Community form.
   */
  function initInterestForm() {
    const form = document.getElementById('interest-form');
    const nameInput = document.getElementById('interest-name');
    const emailInput = document.getElementById('interest-email');
    const interestSelect = document.getElementById('interest-topic');
    const emailErrorEl = document.getElementById('email-error');
    const submitBtn = document.getElementById('submit-interest-btn');
    const confirmationPanel = document.getElementById('interest-confirmation');
    const confirmationSummary = document.getElementById('confirmation-summary');
    const resetBtn = document.getElementById('reset-interest-form-btn');

    if (!form || !emailInput || !window.ReWireInterestService) return;

    function clearEmailError() {
      emailInput.classList.remove('is-invalid');
      emailErrorEl.textContent = '';
      emailErrorEl.hidden = true;
    }

    function showEmailError(message) {
      emailInput.classList.add('is-invalid');
      emailErrorEl.textContent = message;
      emailErrorEl.hidden = false;
    }

    emailInput.addEventListener('input', function () {
      if (emailInput.classList.contains('is-invalid')) {
        clearEmailError();
      }
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      clearEmailError();

      const payload = {
        name: nameInput ? nameInput.value : '',
        email: emailInput.value,
        interest: interestSelect ? interestSelect.value : ''
      };

      submitBtn.disabled = true;
      submitBtn.textContent = 'Registering...';

      try {
        const result = await window.ReWireInterestService.submitInterestExpression(payload);

        if (!result.ok) {
          if (result.errors && result.errors.email) {
            showEmailError(result.errors.email);
            emailInput.focus();
          }
          return;
        }

        const record = result.record;
        const greeting = record.name ? 'Thank you, ' + record.name + '!' : 'Thank you!';
        confirmationSummary.innerHTML =
          escapeHtml(greeting) +
          ' We recorded your interest in <strong>' +
          escapeHtml(record.interest) +
          '</strong> for <strong>' +
          escapeHtml(record.email) +
          '</strong>.';

        form.hidden = true;
        confirmationPanel.hidden = false;
      } catch (err) {
        showEmailError(err && err.message ? err.message : 'Something went wrong. Please try again.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register My Interest';
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        clearEmailError();
        confirmationPanel.hidden = true;
        form.hidden = false;
        if (nameInput) {
          nameInput.focus();
        }
      });
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
