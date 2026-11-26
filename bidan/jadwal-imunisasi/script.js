/* Generasi Sehat — Bidan Jadwal & Pengingat Logic (bidan/jadwal-imunisasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var statusFilter = 'Semua';
    var searchInput = document.getElementById('ji-search');

    window.GSUI.renderBidanShell({
      active: 'jadwal-imunisasi',
      title: 'Jadwal & Pengingat Imunisasi',
      onSearch: function (q) {
        searchInput.value = q;
        renderTable();
      }
    });

    function renderTable() {
      var db = window.GSStore.getDB();

      document.getElementById('ji-kpi-total').textContent = String(db.schedules.length);
      document.getElementById('ji-kpi-sent').textContent = String(db.schedules.filter(function (s) { return s.reminderSent; }).length);
      document.getElementById('ji-kpi-overdue').textContent = String(db.schedules.filter(function (s) { return s.status === 'Terlambat'; }).length);
      document.getElementById('ji-kpi-pending').textContent = String(db.schedules.filter(function (s) { return !s.reminderSent && s.status !== 'Selesai'; }).length);

      var q = searchInput.value.trim().toLowerCase();
      var rows = db.schedules.filter(function (s) {
        if (statusFilter !== 'Semua' && s.status !== statusFilter) return false;
        if (q) {
          var hay = (s.childName + ' ' + s.motherName + ' ' + s.vaccine + ' ' + s.location).toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });

      var tbody = document.getElementById('ji-table-body');
      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Tidak ada jadwal yang sesuai filter.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map(function (s) {
        var bCls = s.status === 'Terlambat' ? 'badge-red' : (s.status === 'Terkirim' || s.status === 'Selesai' ? 'badge-green' : 'badge-blue');
        return (
          '<tr>' +
            '<td>' +
              '<div class="cell-main">' + window.GSUI.escapeHTML(s.childName) + '</div>' +
              '<div class="cell-sub">Ibu ' + window.GSUI.escapeHTML(s.motherName) + '</div>' +
            '</td>' +
            '<td>' +
              '<div class="cell-main">' + window.GSUI.escapeHTML(s.vaccine) + '</div>' +
              '<div class="cell-sub">' + window.GSUI.escapeHTML(s.location) + '</div>' +
            '</td>' +
            '<td>' +
              '<div class="cell-main">' + window.GSUI.formatDateIndo(s.date) + '</div>' +
              '<div class="cell-sub">' + window.GSUI.escapeHTML(s.time) + '</div>' +
            '</td>' +
            '<td><span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(s.status) + '</span></td>' +
            '<td>' +
              '<div class="row-actions">' +
                '<button type="button" class="btn btn-outline btn-sm btn-remind-one" data-id="' + s.id + '">Ingatkan</button>' +
                '<button type="button" class="btn btn-ghost btn-sm btn-del-sch" data-id="' + s.id + '" title="Hapus Jadwal">&times;</button>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      tbody.querySelectorAll('.btn-remind-one').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var fresh = window.GSStore.getDB();
          var target = fresh.schedules.filter(function (x) { return x.id === id; })[0];
          if (!target) return;
          target.reminderSent = true;
          if (target.status === 'Terjadwal') target.status = 'Terkirim';

          if (target.motherId === 'm1') {
            fresh.ibuNotifications.unshift({
              id: 'in_' + Date.now(),
              category: 'Imunisasi',
              type: 'warning',
              title: 'Pengingat Bidan: ' + target.vaccine + ' (' + target.childName + ')',
              body: 'Bidan Lestari mengirimkan pengingat jadwal pada ' + window.GSUI.formatDateIndo(target.date) + ' pukul ' + target.time + ' di ' + target.location + '.',
              timeLabel: 'Baru saja',
              unread: true,
              targetHref: '../jadwal/index.html'
            });
          }
          window.GSStore.saveDB(fresh);
          renderTable();
          window.GSUI.showToast('Pengingat terkirim ke Ibu ' + target.motherName + '!');
        });
      });

      tbody.querySelectorAll('.btn-del-sch').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var fresh = window.GSStore.getDB();
          fresh.schedules = fresh.schedules.filter(function (x) { return x.id !== id; });
          window.GSStore.saveDB(fresh);
          renderTable();
          window.GSUI.showToast('Jadwal dihapus dari daftar.', 'info');
        });
      });
    }

    // Load Rules
    var dbInit = window.GSStore.getDB();
    document.getElementById('rule-h7').checked = !!dbInit.bidanSettings.autoWaH7;
    document.getElementById('rule-h1').checked = !!dbInit.bidanSettings.autoWaH1;
    document.getElementById('rule-overdue').checked = !!dbInit.bidanSettings.autoOverdueFollowup;
    document.getElementById('rule-app').checked = !!dbInit.bidanSettings.autoAppPush;
    document.getElementById('ji-wa-template').value = dbInit.bidanSettings.waTemplate;

    document.querySelectorAll('.ji-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        statusFilter = btn.getAttribute('data-st');
        document.querySelectorAll('.ji-pill').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderTable();
      });
    });

    searchInput.addEventListener('input', renderTable);

    document.getElementById('btn-broadcast-reminder').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      var count = 0;
      db.schedules.forEach(function (s) {
        if (s.status !== 'Selesai') {
          s.reminderSent = true;
          if (s.status === 'Terjadwal') s.status = 'Terkirim';
          count++;
        }
      });
      db.ibuNotifications.unshift({
        id: 'in_mass_' + Date.now(),
        category: 'Imunisasi',
        type: 'info',
        title: 'Pengingat Posyandu Melati Minggu Ini',
        body: 'Pastikan hadir tepat waktu sesuai jadwal sesi imunisasi buah hati Anda bersama Buku KIA.',
        timeLabel: 'Baru saja',
        unread: true,
        targetHref: '../jadwal/index.html'
      });
      window.GSStore.saveDB(db);
      renderTable();
      window.GSUI.showToast('Pengingat massal berhasil dikirim ke ' + count + ' Ibu terdaftar!');
    });

    document.getElementById('btn-save-ji-rules').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      db.bidanSettings.autoWaH7 = document.getElementById('rule-h7').checked;
      db.bidanSettings.autoWaH1 = document.getElementById('rule-h1').checked;
      db.bidanSettings.autoOverdueFollowup = document.getElementById('rule-overdue').checked;
      db.bidanSettings.autoAppPush = document.getElementById('rule-app').checked;
      db.bidanSettings.waTemplate = document.getElementById('ji-wa-template').value;
      window.GSStore.saveDB(db);
      window.GSUI.showToast('Aturan & template pengingat otomatis berhasil disimpan.');
    });

    // Add Schedule Modal
    var addModal = document.getElementById('modal-add-schedule');
    document.getElementById('btn-open-add-schedule').addEventListener('click', function () {
      addModal.classList.add('is-open');
    });
    document.getElementById('btn-cancel-add-sch').addEventListener('click', function () {
      addModal.classList.remove('is-open');
    });
    document.getElementById('form-add-schedule').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var parts = document.getElementById('add-sch-child').value.split('|');
      var vax = document.getElementById('add-sch-vaccine').value;
      var date = document.getElementById('add-sch-date').value;
      var time = document.getElementById('add-sch-time').value;
      var loc = document.getElementById('add-sch-loc').value.trim();

      var db = window.GSStore.getDB();
      var newSch = {
        id: 'sch_' + Date.now(),
        motherId: parts[0],
        childId: parts[1],
        childName: parts[2],
        motherName: parts[3],
        phone: parts[4],
        vaccine: vax,
        ageTarget: 'Sesuai Jadwal',
        date: date,
        time: time,
        location: loc,
        status: 'Terjadwal',
        reminderSent: false,
        priority: parts[0] === 'm1',
        notes: 'Dijadwalkan oleh Bidan Lestari.'
      };
      db.schedules.unshift(newSch);

      if (parts[0] === 'm1') {
        db.ibuNotifications.unshift({
          id: 'in_newsch_' + Date.now(),
          category: 'Imunisasi',
          type: 'info',
          title: 'Jadwal Imunisasi Baru: ' + vax,
          body: 'Bidan Lestari menambahkan jadwal ' + vax + ' untuk ' + parts[2] + ' pada ' + window.GSUI.formatDateIndo(date) + ' (' + time + ').',
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../jadwal/index.html'
        });
      }

      window.GSStore.saveDB(db);
      addModal.classList.remove('is-open');
      renderTable();
      window.GSUI.showToast('Jadwal baru tersimpan & disinkronkan ke aplikasi Ibu!');
    });

    renderTable();
  });
})();
