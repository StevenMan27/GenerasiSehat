/* Generasi Sehat — Bidan Login Logic (bidan/login/script.js) */
(function () {
  'use strict';

  // Auto-redirect if already authenticated as Bidan
  if (window.GSAuth && window.GSAuth.redirectIfLoggedIn('bidan', '../dashboard/index.html')) {
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var views = {
      login: document.getElementById('bidan-view-login'),
      otp: document.getElementById('bidan-view-otp'),
      newpwd: document.getElementById('bidan-view-newpwd')
    };

    function showView(key) {
      Object.keys(views).forEach(function (k) {
        if (views[k]) {
          views[k].classList.toggle('is-hidden', k !== key);
        }
      });
    }

    var userInput = document.getElementById('bidan-username');
    var pwdInput = document.getElementById('bidan-password');
    var toggleBtn = document.getElementById('btn-toggle-bidan-pwd');
    var eyeIcon = document.getElementById('bidan-eye-icon');
    var errBanner = document.getElementById('bidan-login-error');

    if (toggleBtn && pwdInput) {
      toggleBtn.addEventListener('click', function () {
        var isHidden = pwdInput.type === 'password';
        pwdInput.type = isHidden ? 'text' : 'password';
        if (eyeIcon) {
          eyeIcon.innerHTML = isHidden
            ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>'
            : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
        }
      });
    }

    var fillBtn = document.getElementById('btn-fill-demo-bidan');
    if (fillBtn && userInput && pwdInput) {
      fillBtn.addEventListener('click', function () {
        userInput.value = 'BidanKuat';
        pwdInput.value = 'bidan@kuat.2026';
        userInput.classList.remove('is-invalid');
        pwdInput.classList.remove('is-invalid');
        if (errBanner) errBanner.classList.add('is-hidden');
        if (window.GSUI) {
          window.GSUI.showToast('Kredensial BidanKuat diisi otomatis. Silakan klik Masuk Portal Bidan.');
        }
      });
    }

    var loginForm = document.getElementById('form-bidan-login');
    if (loginForm && userInput && pwdInput) {
      loginForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var res = window.GSAuth.login('bidan', userInput.value, pwdInput.value);
        if (res.ok) {
          window.location.href = '../dashboard/index.html';
          return;
        }

        userInput.classList.add('is-invalid');
        pwdInput.classList.add('is-invalid');
        if (errBanner) {
          errBanner.textContent = res.message;
          errBanner.classList.remove('is-hidden');
        }
        if (views.login) {
          views.login.classList.remove('anim-shake');
          void views.login.offsetWidth;
          views.login.classList.add('anim-shake');
        }
      });
    }

    var forgotBtn = document.getElementById('btn-bidan-forgot');
    var otpForm = document.getElementById('form-bidan-otp');
    var newPwdForm = document.getElementById('form-bidan-newpwd');

    if (forgotBtn) {
      forgotBtn.addEventListener('click', function () {
        showView('otp');
      });
    }

    document.querySelectorAll('[data-bidan-back="true"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showView('login');
      });
    });

    if (otpForm) {
      otpForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        showView('newpwd');
      });
    }

    if (newPwdForm) {
      newPwdForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var p1 = document.getElementById('bidan-new-1').value;
        var p2 = document.getElementById('bidan-new-2').value;
        if (!p1 || p1.length < 6 || p1 !== p2) {
          window.GSUI.showToast('Kata sandi baru harus sama dan minimal 6 karakter.', 'error');
          return;
        }
        window.GSUI.showToast('Simulasi berhasil! Gunakan akun utama BidanKuat / bidan@kuat.2026 untuk masuk.');
        showView('login');
      });
    }
  });
})();
