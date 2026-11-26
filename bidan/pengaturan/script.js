/* Generasi Sehat — Bidan Profil & Pengaturan Logic (bidan/pengaturan/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    window.GSUI.renderBidanShell({
      active: 'pengaturan',
      title: 'Pengaturan & Profil Bidan'
    });

    var panels = {
      profil: document.getElementById('pg-panel-profil'),
      notif: document.getElementById('pg-panel-notif'),
      keamanan: document.getElementById('pg-panel-keamanan'),
      data: document.getElementById('pg-panel-data')
    };

    document.querySelectorAll('.pg-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-tab');
        document.querySelectorAll('.pg-tab').forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].classList.toggle('is-hidden', k !== target);
        });
      });
    });

    function loadSettings() {
      var db = window.GSStore.getDB();
      var s = db.bidanSettings;
      document.getElementById('pg-display-name').textContent = s.name;
      document.getElementById('pg-name').value = s.name;
      document.getElementById('pg-nip').value = s.nip;
      document.getElementById('pg-str').value = s.str;
      document.getElementById('pg-phone').value = s.phone;
      document.getElementById('pg-puskesmas').value = s.puskesmas;
      document.getElementById('pg-wilayah').value = s.wilayah;
      document.getElementById('pg-sw-h7').checked = !!s.autoWaH7;
    }

    document.getElementById('form-bidan-profile').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var db = window.GSStore.getDB();
      var newName = document.getElementById('pg-name').value.trim();
      var newPhone = document.getElementById('pg-phone').value.trim();

      db.bidanSettings.name = newName;
      db.bidanSettings.nip = document.getElementById('pg-nip').value.trim();
      db.bidanSettings.str = document.getElementById('pg-str').value.trim();
      db.bidanSettings.phone = newPhone;
      db.bidanSettings.puskesmas = document.getElementById('pg-puskesmas').value.trim();
      db.bidanSettings.wilayah = document.getElementById('pg-wilayah').value.trim();

      // Also sync midwife contact displayed on Ibu's mobile app!
      db.ibuProfile.bidanName = newName;
      db.ibuProfile.bidanPhone = newPhone;

      window.GSStore.saveDB(db);
      loadSettings();
      window.GSUI.renderBidanShell({ active: 'pengaturan', title: 'Pengaturan & Profil Bidan' });
      window.GSUI.showToast('Profil Bidan berhasil diperbarui & disinkronkan ke aplikasi Ibu!');
    });

    document.getElementById('btn-save-pref-tab').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      db.bidanSettings.autoWaH7 = document.getElementById('pg-sw-h7').checked;
      window.GSStore.saveDB(db);
      window.GSUI.showToast('Preferensi pengingat otomatis berhasil disimpan.');
    });

    document.getElementById('form-change-bidan-pwd').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var np = document.getElementById('sec-new-pwd').value;
      if (!np || np.length < 6) {
        window.GSUI.showToast('Kata sandi baru minimal 6 karakter.', 'error');
        return;
      }
      document.getElementById('form-change-bidan-pwd').reset();
      window.GSUI.showToast('Simulasi pembaruan sandi berhasil (akun demo BidanKuat tetap aktif).');
    });

    // Export JSON Backup
    document.getElementById('btn-export-json').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      var blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'generasi-sehat-backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.GSUI.showToast('Cadangan database JSON berhasil diunduh.');
    });

    // Reset Demo Database
    document.getElementById('btn-reset-db-bidan').addEventListener('click', function () {
      window.GSStore.resetDB();
      loadSettings();
      window.GSUI.renderBidanShell({ active: 'pengaturan', title: 'Pengaturan & Profil Bidan' });
      window.GSUI.showToast('Seluruh data aplikasi berhasil di-reset ke kondisi awal!');
    });

    // Logout Buttons
    ['btn-pg-logout', 'btn-sec-logout'].forEach(function (id) {
      document.getElementById(id).addEventListener('click', function () {
        window.GSAuth.logout('../../index.html');
      });
    });

    loadSettings();
  });
})();
