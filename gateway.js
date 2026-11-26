/* Generasi Sehat — Gateway Role Selection Logic (gateway.js) */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Ensure seed database is initialized in localStorage on first visit
    if (window.GSStore) {
      window.GSStore.getDB();
    }

    // Active session banner check
    var session = window.GSAuth ? window.GSAuth.getSession() : null;
    var banner = document.getElementById('active-session-banner');
    var label = document.getElementById('active-session-label');
    var continueBtn = document.getElementById('btn-continue-session');
    var clearBtn = document.getElementById('btn-clear-session');

    if (session && banner && label && continueBtn) {
      var roleLabel = session.role === 'bidan' ? 'Bidan (' + session.username + ')' : 'Ibu (' + session.username + ')';
      label.textContent = 'Anda sedang masuk sebagai ' + roleLabel + '.';
      continueBtn.setAttribute('href', session.role === 'bidan' ? './bidan/dashboard/index.html' : './ibu/dashboard/index.html');
      banner.classList.remove('is-hidden');
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        window.localStorage.removeItem('gs_session');
        if (banner) banner.classList.add('is-hidden');
        if (window.GSUI) {
          window.GSUI.showToast('Sesi login berhasil diakhiri.', 'info');
        }
      });
    }

    // Make entire role card clickable without interfering with inner anchor clicks
    var roleCards = document.querySelectorAll('.role-card[data-target]');
    roleCards.forEach(function (card) {
      card.addEventListener('click', function (ev) {
        if (ev.target.closest('a, button')) return;
        var target = card.getAttribute('data-target');
        if (target) {
          window.location.href = target;
        }
      });
    });

    // Demo Info Modal controls
    var modal = document.getElementById('demo-info-modal');
    var openBtn = document.getElementById('btn-open-demo-info');
    var closeBtn = document.getElementById('btn-close-demo-info');
    var okBtn = document.getElementById('btn-ok-demo-info');

    function closeModal() {
      if (modal) modal.classList.remove('is-open');
    }

    if (openBtn && modal) {
      openBtn.addEventListener('click', function () {
        modal.classList.add('is-open');
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (okBtn) okBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeModal();
      });
    }

    // Reset Demo Data button
    var resetBtn = document.getElementById('btn-reset-demo-home');
    if (resetBtn && window.GSStore && window.GSUI) {
      resetBtn.addEventListener('click', function () {
        window.GSStore.resetDB();
        window.GSUI.showToast('Data demo Generasi Sehat berhasil dikembalikan ke kondisi awal.');
      });
    }
  });
})();
