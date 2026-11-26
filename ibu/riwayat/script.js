/* Generasi Sehat — Ibu Riwayat Buku KIA Logic (ibu/riwayat/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  var JUAN_VACCINES = [
    { vaccine: 'Hepatitis B (HB-0)', targetAge: '0 Jam', dateGiven: '04 Feb 2022', place: 'Puskesmas Balige', status: 'Selesai' },
    { vaccine: 'BCG & Polio 1', targetAge: '1 Bulan', dateGiven: '08 Mar 2022', place: 'Posyandu Melati', status: 'Selesai' },
    { vaccine: 'DPT-HB-Hib 1–3, Polio 2–4 & PCV', targetAge: '2–4 Bulan', dateGiven: 'Jun 2022', place: 'Posyandu Melati', status: 'Selesai' },
    { vaccine: 'Campak-MR 1', targetAge: '9 Bulan', dateGiven: '10 Nov 2022', place: 'Posyandu Melati', status: 'Selesai' },
    { vaccine: 'DPT-HB-Hib 4 & Campak-MR 2', targetAge: '18 Bulan', dateGiven: '16 Agu 2023', place: 'Posyandu Melati', status: 'Selesai' }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'riwayat');

    var panels = {
      selesai: document.getElementById('riw-tab-selesai'),
      berjalan: document.getElementById('riw-tab-berjalan'),
      menunggu: document.getElementById('riw-tab-menunggu')
    };

    var headerMeta = {
      selesai: { title: 'Riwayat Buku KIA', sub: 'Catatan ANC selesai & imunisasi anak' },
      berjalan: { title: 'Riwayat Kehamilan', sub: 'Timeline pemantauan Trimester I–III' },
      menunggu: { title: 'Trimester Menunggu', sub: 'Persiapan persalinan & jadwal ANC mendatang' }
    };

    var tabBtns = document.querySelectorAll('.tab-pill[data-tab]');
    var activeChildId = 'c1';

    function switchTab(tabKey) {
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.toggle('is-hidden', k !== tabKey);
      });
      tabBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-tab') === tabKey);
      });
      var m = headerMeta[tabKey] || headerMeta.selesai;
      window.GSUI.renderIbuHeader(headerEl, { title: m.title, subtitle: m.sub });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    var params = new URLSearchParams(window.location.search);
    var initTab = params.get('tab');
    if (initTab === 'berjalan' || initTab === 'menunggu') {
      switchTab(initTab);
    } else {
      switchTab('selesai');
    }

    function renderAll() {
      var db = window.GSStore.getDB();

      // 1. ANC Done List
      var ancEl = document.getElementById('anc-done-list');
      if (ancEl) {
        ancEl.innerHTML = db.pregnancy.ancHistory.map(function (a) {
          return (
            '<div class="riw-item-card">' +
              '<div>' +
                '<div class="riw-item-title">' + window.GSUI.escapeHTML(a.visitLabel + ' · ' + a.date) + '</div>' +
                '<div class="riw-item-sub">Minggu ke-' + a.week + ' &middot; BB ' + a.weightKg + ' kg &middot; TD ' + window.GSUI.escapeHTML(a.bp) + ' mmHg<br>' + window.GSUI.escapeHTML(a.notes) + '</div>' +
              '</div>' +
              '<span class="badge badge-green">Selesai</span>' +
            '</div>'
          );
        }).join('');
      }

      // 2. Child Vaccine History
      var vaxEl = document.getElementById('vax-history-list');
      var records = activeChildId === 'c2'
        ? JUAN_VACCINES
        : db.vaccineRecords.filter(function (v) { return v.childId === 'c1'; });

      if (vaxEl) {
        vaxEl.innerHTML = records.map(function (r) {
          var badgeCls = r.status === 'Selesai'
            ? 'badge-green'
            : (r.status === 'Terlambat' ? 'badge-red' : (r.status === 'Terjadwal' ? 'badge-amber' : 'badge-neutral'));
          var subLine = r.status === 'Selesai'
            ? 'Diberikan: ' + r.dateGiven + ' · ' + r.place
            : 'Usia sasaran: ' + r.targetAge + ' · ' + r.place;

          return (
            '<div class="riw-item-card">' +
              '<div>' +
                '<div class="riw-item-title">' + window.GSUI.escapeHTML(r.vaccine) + '</div>' +
                '<div class="riw-item-sub">' + window.GSUI.escapeHTML(subLine) + '</div>' +
              '</div>' +
              '<span class="badge ' + badgeCls + '">' + window.GSUI.escapeHTML(r.status) + '</span>' +
            '</div>'
          );
        }).join('');
      }

      // 3. Timeline Berjalan
      var tlEl = document.getElementById('timeline-berjalan');
      var myDanger = db.dangerReports.filter(function (d) { return d.motherId === 'm1'; })[0];
      var dangerAlertHTML = myDanger
        ? '<div class="tl-danger-pill">Laporan Gejala (' + window.GSUI.escapeHTML(myDanger.reportCode) + '): ' + window.GSUI.escapeHTML(myDanger.status) + '</div>'
        : '';

      if (tlEl) {
        tlEl.innerHTML =
          '<div class="tl-card">' +
            '<div class="tl-top">' +
              '<span class="tl-dot-title"><span class="tl-dot is-green"></span>Trimester I (Minggu 1–12)</span>' +
              '<span class="badge badge-green">Selesai</span>' +
            '</div>' +
            '<div class="tl-bullets">' +
              '<span>&bull; 2 Kunjungan ANC &amp; USG awal tuntas</span>' +
              '<span>&bull; BB 54,0 &rarr; 55,2 kg &middot; TD 112/72 mmHg</span>' +
              '<span>&bull; Konsumsi TTD &amp; Asam Folat sesuai jadwal</span>' +
            '</div>' +
          '</div>' +
          '<div class="tl-card is-active-tm">' +
            '<div class="tl-top">' +
              '<span class="tl-dot-title"><span class="tl-dot is-blue"></span>Trimester II (Minggu 13–27)</span>' +
              '<span class="badge badge-blue">Berjalan</span>' +
            '</div>' +
            '<div class="tl-bullets">' +
              '<span>&bull; Usia saat ini: ' + db.pregnancy.weeks + ' minggu ' + db.pregnancy.days + ' hari</span>' +
              '<span>&bull; BB ' + db.pregnancy.weightKg + ' kg &middot; TD ' + window.GSUI.escapeHTML(db.pregnancy.bp) + ' mmHg &middot; DJJ ' + db.pregnancy.fetalHeartRate + ' dpm</span>' +
              '<span>&bull; ANC berikutnya: ' + window.GSUI.formatDateIndo(db.pregnancy.nextAncDate) + ' (' + window.GSUI.escapeHTML(db.pregnancy.nextAncTime) + ')</span>' +
            '</div>' +
            dangerAlertHTML +
          '</div>' +
          '<div class="tl-card">' +
            '<div class="tl-top">' +
              '<span class="tl-dot-title"><span class="tl-dot is-amber"></span>Trimester III (Minggu 28–40)</span>' +
              '<span class="badge badge-amber">Menunggu</span>' +
            '</div>' +
            '<div class="tl-bullets">' +
              '<span>&bull; Target minimal 3 kali pemeriksaan ANC &amp; USG akhir</span>' +
              '<span>&bull; Estimasi HPL: ' + window.GSUI.escapeHTML(db.pregnancy.hpl) + '</span>' +
            '</div>' +
          '</div>';
      }

      // 4. Tab Menunggu: Countdown, TM3 Schedule & P4K Checklist
      var daysLeft = Math.max(0, (28 - db.pregnancy.weeks) * 7 - db.pregnancy.days);
      var daysLeftEl = document.getElementById('tm3-days-left');
      if (daysLeftEl) daysLeftEl.textContent = String(daysLeft);

      var tm3AncEl = document.getElementById('tm3-anc-list');
      if (tm3AncEl) {
        tm3AncEl.innerHTML = db.pregnancy.trimester3Schedule.map(function (s) {
          var cls = s.status === 'Terjadwal' ? 'badge-blue' : 'badge-amber';
          return (
            '<div class="riw-item-card">' +
              '<div>' +
                '<div class="riw-item-title">' + window.GSUI.escapeHTML(s.title) + '</div>' +
                '<div class="riw-item-sub">' + window.GSUI.escapeHTML(s.date + ' · ' + s.place) + '</div>' +
              '</div>' +
              '<span class="badge ' + cls + '">' + window.GSUI.escapeHTML(s.status) + '</span>' +
            '</div>'
          );
        }).join('');
      }

      var prepBox = document.getElementById('prep-checklist-box');
      if (prepBox) {
        prepBox.innerHTML = db.pregnancy.prepChecklist.map(function (item) {
          return (
            '<button type="button" class="prep-item-btn' + (item.done ? ' is-done' : '') + '" data-prep="' + item.id + '">' +
              '<span class="prep-check">&#10003;</span>' +
              '<span>' + window.GSUI.escapeHTML(item.label) + '</span>' +
            '</button>'
          );
        }).join('');

        prepBox.querySelectorAll('.prep-item-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-prep');
            var freshDb = window.GSStore.getDB();
            freshDb.pregnancy.prepChecklist.forEach(function (p) {
              if (p.id === id) p.done = !p.done;
            });
            window.GSStore.saveDB(freshDb);
            renderAll();
          });
        });
      }
    }

    var childSelect = document.getElementById('select-riw-child');
    if (childSelect) {
      childSelect.addEventListener('change', function () {
        activeChildId = childSelect.value;
        renderAll();
      });
    }

    renderAll();
  });
})();
