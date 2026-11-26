/* Generasi Sehat — Ibu Dashboard Logic (ibu/dashboard/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var db = window.GSStore.getDB();

    window.GSUI.renderIbuHeader(document.getElementById('ibu-header'), {
      title: 'Generasi Sehat',
      subtitle: 'Buku KIA Digital · Ibu ' + db.ibuProfile.name
    });
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'beranda');

    // Hero Summary Tiles
    var pregAgeEl = document.getElementById('dash-preg-age');
    var pregHplEl = document.getElementById('dash-preg-hpl');
    if (pregAgeEl) pregAgeEl.textContent = db.pregnancy.weeks + ' mgg ' + db.pregnancy.days + ' hr';
    if (pregHplEl) pregHplEl.textContent = 'HPL: ' + db.pregnancy.hpl;

    var ibuSchedules = db.schedules.filter(function (s) {
      return s.motherId === 'm1' && s.status !== 'Selesai';
    });
    var nextVax = ibuSchedules[0];
    var nextCountdownEl = document.getElementById('dash-next-countdown');
    var nextVaxEl = document.getElementById('dash-next-vaccine');

    if (nextVax) {
      if (nextCountdownEl) {
        nextCountdownEl.textContent = nextVax.status === 'Terlambat' ? 'Segera Hadir' : window.GSUI.formatDateIndo(nextVax.date);
      }
      if (nextVaxEl) {
        nextVaxEl.textContent = nextVax.vaccine + ' · ' + nextVax.childName.split(' ')[0];
      }
    } else {
      if (nextCountdownEl) nextCountdownEl.textContent = 'Tuntas';
      if (nextVaxEl) nextVaxEl.textContent = 'Semua jadwal selesai';
    }

    // Vaccine Completion Progress
    var doneCount = db.vaccineRecords.filter(function (v) {
      return v.childId === 'c1' && v.status === 'Selesai';
    }).length;
    var totalCount = db.vaccineRecords.filter(function (v) {
      return v.childId === 'c1';
    }).length || 9;
    var pct = Math.round((doneCount / totalCount) * 100);

    var captionEl = document.getElementById('dash-vax-caption');
    var pctEl = document.getElementById('dash-vax-pct');
    var barEl = document.getElementById('dash-vax-bar');
    if (captionEl) captionEl.textContent = doneCount + ' dari ' + totalCount + ' dosis imunisasi dasar & lanjutan selesai';
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) {
      var bucket = [0, 33, 56, 67, 78, 89, 100].reduce(function (prev, curr) {
        return Math.abs(curr - pct) < Math.abs(prev - pct) ? curr : prev;
      });
      barEl.className = 'progress-fill prog-w-' + bucket + (pct >= 100 ? ' is-green' : '');
    }

    // Agenda Terdekat (Immunizations + Next ANC)
    var agendaContainer = document.getElementById('dash-agenda-list');
    var agendaItems = [];
    ibuSchedules.slice(0, 2).forEach(function (s) {
      agendaItems.push({
        title: s.vaccine + ' · ' + s.childName.split(' ')[0],
        sub: window.GSUI.formatDateIndo(s.date) + ' · ' + s.time + ' · ' + s.location,
        status: s.status,
        badgeCls: s.status === 'Terlambat' ? 'badge-red' : 'badge-amber',
        dotCls: s.status === 'Terlambat' ? 'is-red' : 'is-amber',
        shortIcon: 'IM',
        notes: s.notes
      });
    });

    agendaItems.push({
      title: 'Pemeriksaan ANC Rutin (TM ' + db.pregnancy.trimester + ')',
      sub: window.GSUI.formatDateIndo(db.pregnancy.nextAncDate) + ' · ' + db.pregnancy.nextAncTime,
      status: 'Terjadwal',
      badgeCls: 'badge-blue',
      dotCls: 'is-blue',
      shortIcon: 'KIA',
      notes: 'Lokasi: ' + db.pregnancy.nextAncPlace + '. Bawa Buku KIA & hasil pantauan gerakan janin.'
    });

    var modal = document.getElementById('modal-agenda-detail');
    var modalTitle = document.getElementById('agenda-modal-title');
    var modalBody = document.getElementById('agenda-modal-body');
    var closeModalBtn = document.getElementById('btn-close-agenda-modal');

    if (agendaContainer) {
      agendaContainer.innerHTML = agendaItems.map(function (it, idx) {
        return (
          '<button type="button" class="agenda-item hover-lift" data-idx="' + idx + '">' +
            '<div class="agenda-item-left">' +
              '<span class="agenda-dot-icon ' + it.dotCls + '">' + it.shortIcon + '</span>' +
              '<div>' +
                '<div class="agenda-item-title">' + window.GSUI.escapeHTML(it.title) + '</div>' +
                '<div class="agenda-item-sub">' + window.GSUI.escapeHTML(it.sub) + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="badge ' + it.badgeCls + '">' + window.GSUI.escapeHTML(it.status) + '</span>' +
          '</button>'
        );
      }).join('');

      agendaContainer.querySelectorAll('.agenda-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = agendaItems[parseInt(btn.getAttribute('data-idx'), 10)];
          if (!item || !modal) return;
          modalTitle.textContent = item.title;
          modalBody.innerHTML =
            '<div><strong>Waktu &amp; Lokasi:</strong><br>' + window.GSUI.escapeHTML(item.sub) + '</div>' +
            '<div><strong>Status:</strong> ' + window.GSUI.escapeHTML(item.status) + '</div>' +
            '<div><strong>Catatan Bidan:</strong><br>' + window.GSUI.escapeHTML(item.notes) + '</div>';
          modal.classList.add('is-open');
        });
      });
    }

    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener('click', function () {
        modal.classList.remove('is-open');
      });
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) modal.classList.remove('is-open');
      });
    }

    // Reflect latest mother danger report if submitted
    var myReports = db.dangerReports.filter(function (r) { return r.motherId === 'm1'; });
    if (myReports.length > 0) {
      var latest = myReports[0];
      var repTitle = document.getElementById('dash-report-title');
      var repSub = document.getElementById('dash-report-sub');
      if (repTitle) repTitle.textContent = 'Laporan KIA (' + latest.reportCode + ') · ' + latest.status;
      if (repSub) repSub.textContent = latest.bidanResponse || 'Menunggu verifikasi tindak lanjut Bidan Lestari';
    }

    // Featured Article from Store
    var featuredArt = db.articles.filter(function (a) { return a.status === 'Dipublikasikan'; })[0];
    var featTitleEl = document.getElementById('dash-featured-title');
    if (featuredArt && featTitleEl) {
      featTitleEl.textContent = featuredArt.title;
      featTitleEl.closest('a').setAttribute('href', '../edukasi/index.html?article=' + encodeURIComponent(featuredArt.id));
    }

    // Session & Logout
    var loggedLabel = document.getElementById('dash-logged-label');
    if (loggedLabel) loggedLabel.textContent = 'Sesi aktif: ' + session.username;

    var logoutBtn = document.getElementById('btn-dash-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        window.GSAuth.logout('../../index.html');
      });
    }
  });
})();
