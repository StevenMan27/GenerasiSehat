/* Generasi Sehat — Ibu Login Logic (ibu/login/script.js) */
(function () {
  'use strict';

  // Auto-redirect if already authenticated as Ibu
  if (window.GSAuth && window.GSAuth.redirectIfLoggedIn('ibu', '../dashboard/index.html')) {
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var views = {
      login: document.getElementById('view-login'),
      forgotOtp: document.getElementById('view-forgot-otp'),
      newPwd: document.getElementById('view-new-pwd'),
      register: document.getElementById('view-register'),
      regVerify: document.getElementById('view-reg-verify'),
      regSuccess: document.getElementById('view-reg-success')
    };

    var headerTitle = document.getElementById('auth-header-title');
    var headerSub = document.getElementById('auth-header-sub');
    var headerBackBtn = document.getElementById('btn-header-back');

    var viewMeta = {
      login: { title: 'Generasi Sehat', sub: 'Buku KIA Digital · Ibu & Anak', showBack: false },
      forgotOtp: { title: 'Lupa Kata Sandi', sub: 'Langkah 1 dari 2 · Verifikasi OTP', showBack: true },
      newPwd: { title: 'Kata Sandi Baru', sub: 'Langkah 2 dari 2 · Buat sandi baru', showBack: true },
      register: { title: 'Buat Akun Ibu', sub: 'Langkah 1 dari 2 · Data Diri & Posyandu', showBack: true },
      regVerify: { title: 'Verifikasi Akun', sub: 'Langkah 2 dari 2 · Kode OTP & Kondisi', showBack: true },
      regSuccess: { title: 'Pendaftaran Berhasil', sub: 'Akun Buku KIA Digital Ibu siap digunakan', showBack: false }
    };

    function switchView(targetKey) {
      Object.keys(views).forEach(function (k) {
        if (views[k]) {
          views[k].classList.toggle('is-hidden', k !== targetKey);
        }
      });
      var meta = viewMeta[targetKey] || viewMeta.login;
      if (headerTitle) headerTitle.textContent = meta.title;
      if (headerSub) headerSub.textContent = meta.sub;
      if (headerBackBtn) headerBackBtn.classList.toggle('is-hidden', !meta.showBack);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (headerBackBtn) {
      headerBackBtn.addEventListener('click', function () {
        switchView('login');
      });
    }

    document.querySelectorAll('[data-back-login="true"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView('login');
      });
    });

    // Show/Hide Password Toggle
    var pwdInput = document.getElementById('ibu-password');
    var togglePwdBtn = document.getElementById('btn-toggle-ibu-pwd');
    var eyeIcon = document.getElementById('icon-eye-open');

    if (togglePwdBtn && pwdInput) {
      togglePwdBtn.addEventListener('click', function () {
        var isPwd = pwdInput.type === 'password';
        pwdInput.type = isPwd ? 'text' : 'password';
        if (eyeIcon) {
          eyeIcon.innerHTML = isPwd
            ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>'
            : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
        }
      });
    }

    // Quick Fill Demo Account
    var userInput = document.getElementById('ibu-username');
    var fillDemoBtn = document.getElementById('btn-fill-demo-ibu');
    var inlineErr = document.getElementById('login-inline-error');

    if (fillDemoBtn && userInput && pwdInput) {
      fillDemoBtn.addEventListener('click', function () {
        userInput.value = 'IbuSehat';
        pwdInput.value = 'ibu@sehat.2026';
        userInput.classList.remove('is-invalid');
        pwdInput.classList.remove('is-invalid');
        if (inlineErr) inlineErr.classList.add('is-hidden');
        if (window.GSUI) {
          window.GSUI.showToast('Kredensial IbuSehat diisi otomatis. Silakan klik Masuk.');
        }
      });
    }

    // Error Modal Controls
    var errModal = document.getElementById('modal-login-error');
    var errDesc = document.getElementById('err-modal-desc');
    var errOk = document.getElementById('btn-err-ok');
    var errRetry = document.getElementById('btn-err-retry');

    function closeErrModal() {
      if (errModal) errModal.classList.remove('is-open');
      if (pwdInput) pwdInput.focus();
    }

    if (errOk) errOk.addEventListener('click', closeErrModal);
    if (errRetry) errRetry.addEventListener('click', closeErrModal);
    if (errModal) {
      errModal.addEventListener('click', function (ev) {
        if (ev.target === errModal) closeErrModal();
      });
    }

    // Main Login Submit
    var loginForm = document.getElementById('form-ibu-login');
    if (loginForm && userInput && pwdInput) {
      loginForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var u = userInput.value;
        var p = pwdInput.value;
        var res = window.GSAuth.login('ibu', u, p);

        if (res.ok) {
          window.location.href = '../dashboard/index.html';
          return;
        }

        // Shake + Visual Error + Figma Modal
        userInput.classList.add('is-invalid');
        pwdInput.classList.add('is-invalid');
        if (inlineErr) {
          inlineErr.textContent = res.message;
          inlineErr.classList.remove('is-hidden');
        }
        if (views.login) {
          views.login.classList.remove('anim-shake');
          void views.login.offsetWidth;
          views.login.classList.add('anim-shake');
        }
        if (errDesc) errDesc.textContent = res.message;
        if (errModal) errModal.classList.add('is-open');
      });
    }

    // Forgot Password Flow
    var goForgotBtn = document.getElementById('btn-go-forgot');
    var forgotOtpForm = document.getElementById('form-forgot-otp');
    var newPwdForm = document.getElementById('form-new-pwd');

    if (goForgotBtn) {
      goForgotBtn.addEventListener('click', function () {
        switchView('forgotOtp');
      });
    }

    if (forgotOtpForm) {
      forgotOtpForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        switchView('newPwd');
      });
    }

    if (newPwdForm) {
      newPwdForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var p1 = document.getElementById('new-pwd-1').value;
        var p2 = document.getElementById('new-pwd-2').value;
        if (!p1 || p1.length < 6 || p1 !== p2) {
          window.GSUI.showToast('Pastikan kedua kolom kata sandi baru terisi sama (min. 6 karakter).', 'error');
          return;
        }
        window.GSUI.showToast('Simulasi berhasil! Gunakan akun utama IbuSehat / ibu@sehat.2026 untuk masuk.');
        switchView('login');
      });
    }

    // Registration + Bottom Sheet Pickers
    var goRegBtn = document.getElementById('btn-go-register');
    var regForm = document.getElementById('form-register-ibu');
    var regVerifyForm = document.getElementById('form-reg-verify');
    var enterAfterRegBtn = document.getElementById('btn-enter-after-reg');
    var pendingRegData = null;

    if (goRegBtn) {
      goRegBtn.addEventListener('click', function () {
        switchView('register');
      });
    }

    var sheet = document.getElementById('sheet-picker');
    var sheetTitle = document.getElementById('sheet-picker-title');
    var sheetList = document.getElementById('sheet-picker-list');
    var closeSheetBtn = document.getElementById('btn-close-sheet');
    var pickDesaBtn = document.getElementById('btn-pick-desa');
    var pickPosyanduBtn = document.getElementById('btn-pick-posyandu');
    var desaLabel = document.getElementById('picked-desa-label');
    var posyanduLabel = document.getElementById('picked-posyandu-label');

    var DESA_OPTIONS = [
      { title: 'Desa Lumban Gaol, Kec. Balige', sub: 'Kab. Toba · 3 Posyandu Aktif', badge: 'Terdekat' },
      { title: 'Desa Pardede Onan, Kec. Balige', sub: 'Kab. Toba · 2 Posyandu Aktif', badge: 'Posyandu' },
      { title: 'Desa Hinalang Bagasan, Kec. Balige', sub: 'Kab. Toba · 2 Posyandu Aktif', badge: 'Posyandu' },
      { title: 'Desa Lintong Nihuta, Kec. Tampahan', sub: 'Kab. Toba · 2 Posyandu Aktif', badge: 'Posyandu' }
    ];

    var POSYANDU_OPTIONS = [
      { title: 'Posyandu Melati — Dusun II', sub: 'Bidan Lestari · Jadwal Kamis 09.00 WIB', badge: 'Terdekat' },
      { title: 'Posyandu Anggrek — Dusun III', sub: 'Bidan Lestari · Jadwal Sabtu 09.00 WIB', badge: 'Aktif' },
      { title: 'Posyandu Kenanga — Dusun IV', sub: 'Puskesmas Balige · Jadwal Selasa 08.30 WIB', badge: 'Aktif' }
    ];

    function openPicker(title, items, currentVal, onSelect) {
      if (!sheet || !sheetList || !sheetTitle) return;
      sheetTitle.textContent = title;
      sheetList.innerHTML = items.map(function (it, i) {
        var selCls = it.title === currentVal ? ' is-selected' : '';
        return (
          '<button type="button" class="sheet-option-item' + selCls + '" data-idx="' + i + '">' +
            '<div>' +
              '<div class="sheet-option-title">' + window.GSUI.escapeHTML(it.title) + '</div>' +
              '<div class="sheet-option-sub">' + window.GSUI.escapeHTML(it.sub) + '</div>' +
            '</div>' +
            '<span class="badge badge-blue">' + window.GSUI.escapeHTML(it.badge) + '</span>' +
          '</button>'
        );
      }).join('');

      sheetList.querySelectorAll('.sheet-option-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var chosen = items[parseInt(btn.getAttribute('data-idx'), 10)];
          if (chosen) onSelect(chosen.title);
          sheet.classList.remove('is-open');
        });
      });

      sheet.classList.add('is-open');
    }

    if (pickDesaBtn && desaLabel) {
      pickDesaBtn.addEventListener('click', function () {
        openPicker('Pilih Tempat Tinggal', DESA_OPTIONS, desaLabel.textContent, function (val) {
          desaLabel.textContent = val;
        });
      });
    }

    if (pickPosyanduBtn && posyanduLabel) {
      pickPosyanduBtn.addEventListener('click', function () {
        openPicker('Pilih Posyandu Terdekat', POSYANDU_OPTIONS, posyanduLabel.textContent, function (val) {
          posyanduLabel.textContent = val;
        });
      });
    }

    if (closeSheetBtn && sheet) {
      closeSheetBtn.addEventListener('click', function () {
        sheet.classList.remove('is-open');
      });
      sheet.addEventListener('click', function (ev) {
        if (ev.target === sheet) sheet.classList.remove('is-open');
      });
    }

    if (regForm) {
      regForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var name = document.getElementById('reg-name').value.trim();
        var uname = document.getElementById('reg-username').value.trim();
        var nik = document.getElementById('reg-nik').value.trim();
        var phone = document.getElementById('reg-phone').value.trim();
        var pass = document.getElementById('reg-password').value;

        if (!name || !uname || !pass) {
          window.GSUI.showToast('Mohon lengkapi nama, username, dan kata sandi.', 'error');
          return;
        }
        pendingRegData = {
          name: name,
          username: uname,
          nik: nik,
          phone: phone,
          password: pass,
          address: desaLabel ? desaLabel.textContent : '',
          posyandu: posyanduLabel ? posyanduLabel.textContent : ''
        };
        switchView('regVerify');
      });
    }

    if (regVerifyForm) {
      regVerifyForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (pendingRegData && window.GSAuth) {
          window.GSAuth.registerIbuAccount(pendingRegData);
        }
        switchView('regSuccess');
      });
    }

    if (enterAfterRegBtn) {
      enterAfterRegBtn.addEventListener('click', function () {
        if (pendingRegData && window.GSAuth) {
          window.GSAuth.login('ibu', pendingRegData.username, pendingRegData.password);
          window.location.href = '../dashboard/index.html';
        } else {
          switchView('login');
        }
      });
    }
  });
})();
