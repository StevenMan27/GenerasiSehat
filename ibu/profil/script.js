/* Generasi Sehat — Ibu Profil & Ringkasan Buku KIA Logic (ibu/profil/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'beranda');

    var viewMain = document.getElementById('prof-view-main');
    var viewKia = document.getElementById('prof-view-kia');
    var tabBtns = document.querySelectorAll('.tab-pill[data-view]');

    function switchView(key) {
      viewMain.classList.toggle('is-hidden', key !== 'profile');
      viewKia.classList.toggle('is-hidden', key !== 'kia');
      tabBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-view') === key);
      });
      window.GSUI.renderIbuHeader(headerEl, {
        title: key === 'kia' ? 'Ringkasan Buku KIA' : 'Profil & Akun Ibu',
        subtitle: key === 'kia' ? 'Dokumen siap cetak & bagikan ke keluarga' : 'Identitas Ibu, keluarga & preferensi pengingat',
        backHref: '../dashboard/index.html'
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-view'));
      });
    });

    function renderProfileAndKia() {
      var db = window.GSStore.getDB();
      var p = db.ibuProfile;
      var preg = db.pregnancy;

      document.getElementById('prof-ibu-name').textContent = p.name;
      document.getElementById('prof-ibu-meta').textContent = 'NIK ' + p.nik + ' · ' + p.phone;
      document.getElementById('prof-posyandu-badge').textContent = p.posyandu.split('—')[0].trim();
      document.getElementById('prof-bidan-name').textContent = p.bidanName;
      document.getElementById('prof-bidan-place').textContent = p.puskesmas + ' · ' + p.posyandu;

      var childListEl = document.getElementById('prof-children-list');
      childListEl.innerHTML = p.children.map(function (c) {
        return (
          '<div class="prof-child-item">' +
            '<div>' +
              '<strong>' + window.GSUI.escapeHTML(c.name) + '</strong>' +
              '<span>' + window.GSUI.escapeHTML(c.ageLabel + ' · BB ' + c.weightKg + ' kg') + '</span>' +
            '</div>' +
            '<span class="badge badge-blue">' + window.GSUI.escapeHTML(c.nutritionStatus) + '</span>' +
          '</div>'
        );
      }).join('');

      document.getElementById('prof-sw-wa').checked = !!p.whatsappReminder;
      document.getElementById('prof-sw-app').checked = !!p.appNotification;

      // Render Ringkasan Buku KIA Fields
      var vaxDone = db.vaccineRecords.filter(function (v) { return v.childId === 'c1' && v.status === 'Selesai'; }).map(function (v) {
        return v.vaccine.split(' ')[0];
      }).join(', ');

      var kiaFields = [
        { label: 'Nama Ibu & NIK', val: p.name + ' (' + p.nik + ')' },
        { label: 'Alamat & Wilayah', val: p.address },
        { label: 'Usia Kehamilan & HPL', val: preg.weeks + ' mgg ' + preg.days + ' hr (TM ' + preg.trimester + ') · HPL ' + preg.hpl },
        { label: 'Pemeriksaan Terakhir', val: 'BB ' + preg.weightKg + ' kg · TD ' + preg.bp + ' mmHg · Hb ' + preg.hb + ' · DJJ ' + preg.fetalHeartRate + ' dpm' },
        { label: 'Kepatuhan Tablet TTD', val: preg.ttdTaken + ' dari ' + preg.ttdTarget + ' tablet tercatat' },
        { label: 'Anak Balita Utama', val: p.children[0].name + ' (' + p.children[0].ageLabel + ' · BB ' + p.children[0].weightKg + ' kg)' },
        { label: 'Imunisasi Tercatat', val: vaxDone || 'HB-0, BCG, Polio, DPT-HB-Hib, MR' },
        { label: 'Bidan Pendamping', val: p.bidanName + ' (' + p.puskesmas + ')' }
      ];

      document.getElementById('kia-sheet-loc').textContent = p.posyandu + ' · ' + p.puskesmas;
      document.getElementById('kia-fields-stack').innerHTML = kiaFields.map(function (f) {
        return (
          '<div class="kia-field-box">' +
            '<span class="kia-field-label">' + window.GSUI.escapeHTML(f.label) + '</span>' +
            '<span class="kia-field-val">' + window.GSUI.escapeHTML(f.val) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    // Switches
    ['prof-sw-wa', 'prof-sw-app'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', function () {
        var db = window.GSStore.getDB();
        db.ibuProfile.whatsappReminder = document.getElementById('prof-sw-wa').checked;
        db.ibuProfile.appNotification = document.getElementById('prof-sw-app').checked;
        window.GSStore.saveDB(db);
        window.GSUI.showToast('Pengaturan notifikasi Ibu diperbarui.');
      });
    });

    document.getElementById('btn-jump-kia').addEventListener('click', function () {
      switchView('kia');
    });

    document.getElementById('btn-reset-data-ibu').addEventListener('click', function () {
      window.GSStore.resetDB();
      renderProfileAndKia();
      window.GSUI.showToast('Seluruh data demo Buku KIA dikembalikan ke kondisi awal.');
    });

    // Edit Ibu Modal
    var editModal = document.getElementById('modal-edit-ibu');
    document.getElementById('btn-edit-ibu-profile').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      document.getElementById('edit-ibu-name').value = db.ibuProfile.name;
      document.getElementById('edit-ibu-phone').value = db.ibuProfile.phone;
      document.getElementById('edit-ibu-address').value = db.ibuProfile.address;
      editModal.classList.add('is-open');
    });
    document.getElementById('btn-cancel-edit-ibu').addEventListener('click', function () {
      editModal.classList.remove('is-open');
    });
    document.getElementById('form-edit-ibu').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var db = window.GSStore.getDB();
      var newName = document.getElementById('edit-ibu-name').value.trim();
      var newPhone = document.getElementById('edit-ibu-phone').value.trim();
      var newAddr = document.getElementById('edit-ibu-address').value.trim();
      if (!newName) return;

      db.ibuProfile.name = newName;
      db.ibuProfile.phone = newPhone;
      db.ibuProfile.address = newAddr;

      var m1 = db.mothers.filter(function (m) { return m.id === 'm1'; })[0];
      if (m1) {
        m1.name = newName;
        m1.phone = newPhone;
      }

      window.GSStore.saveDB(db);
      editModal.classList.remove('is-open');
      renderProfileAndKia();
      window.GSUI.showToast('Profil Ibu berhasil diperbarui dan disinkronkan ke Portal Bidan.');
    });

    // Add Child Modal
    var addChildModal = document.getElementById('modal-add-child');
    document.getElementById('btn-open-add-child').addEventListener('click', function () {
      addChildModal.classList.add('is-open');
    });
    document.getElementById('btn-cancel-add-child').addEventListener('click', function () {
      addChildModal.classList.remove('is-open');
    });
    document.getElementById('form-add-child').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var cName = document.getElementById('child-name-in').value.trim();
      var cAge = document.getElementById('child-age-in').value.trim();
      var cWeight = parseFloat(document.getElementById('child-weight-in').value) || 4.5;
      if (!cName) return;

      var db = window.GSStore.getDB();
      var newId = 'c_' + Date.now();
      db.ibuProfile.children.push({
        id: newId,
        name: cName,
        gender: 'Anak',
        birthDate: '2026-09-10',
        ageLabel: cAge,
        weightKg: cWeight,
        heightCm: 56,
        nutritionStatus: 'Terdaftar Baru'
      });
      db.childImmunizationSummary.unshift({
        childId: newId,
        childName: cName,
        motherName: db.ibuProfile.name,
        ageLabel: cAge,
        completed: 1,
        total: 9,
        lastVaccine: 'HB-0',
        status: 'Sesuai Usia'
      });
      window.GSStore.saveDB(db);
      document.getElementById('form-add-child').reset();
      addChildModal.classList.remove('is-open');
      renderProfileAndKia();
      window.GSUI.showToast('Data ananda ' + cName + ' berhasil ditambahkan!');
    });

    // Print & Share KIA
    document.getElementById('btn-print-kia').addEventListener('click', function () {
      window.print();
    });

    document.getElementById('btn-share-kia').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      var summaryTxt = 'Ringkasan Buku KIA Generasi Sehat — Ibu ' + db.ibuProfile.name + ', Kehamilan ' + db.pregnancy.weeks + ' minggu, HPL ' + db.pregnancy.hpl + '.';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summaryTxt);
      }
      window.GSUI.showToast('Ringkasan Buku KIA disalin & siap dibagikan ke WhatsApp keluarga!');
    });

    // Logout
    document.getElementById('btn-ibu-logout').addEventListener('click', function () {
      window.GSAuth.logout('../../index.html');
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('kia') === '1') {
      switchView('kia');
    } else {
      switchView('profile');
    }
    renderProfileAndKia();
  });
})();
