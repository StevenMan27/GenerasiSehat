/* Generasi Sehat — Bidan Dashboard Logic (bidan/dashboard/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    window.GSUI.renderBidanShell({
      active: 'dashboard',
      title: 'Dashboard Bidan Lestari'
    });

    var db = window.GSStore.getDB();
    var counts = window.GSStore.getCounts();

    document.getElementById('bidan-greet-title').textContent =
      'Selamat bertugas, ' + db.bidanSettings.name.split(',')[0];

    document.getElementById('kpi-total-patients').textContent =
      String(db.mothers.length + db.childImmunizationSummary.length);
    document.getElementById('kpi-active-schedules').textContent =
      String(db.schedules.filter(function (s) { return s.status !== 'Selesai'; }).length);
    document.getElementById('kpi-pending-res').textContent =
      String(counts.pendingReschedules);
    document.getElementById('kpi-alerts-total').textContent =
      String(counts.activeDanger + counts.activeKipi);

    // Priority Alerts (Danger Signs + Pending Reschedules + KIPI)
    var prioEl = document.getElementById('dash-priority-alerts');
    var alertsHTML = [];

    db.dangerReports.slice(0, 2).forEach(function (d) {
      alertsHTML.push(
        '<div class="prio-row">' +
          '<div>' +
            '<div class="prio-row-title">' + window.GSUI.escapeHTML(d.motherName + ' · TM ' + d.trimester + ' (' + d.weeks + ' mgg)') + '</div>' +
            '<div class="prio-row-sub">' + window.GSUI.escapeHTML(d.symptoms.slice(0, 2).join(', ')) + '</div>' +
          '</div>' +
          '<a href="../tindak-lanjut/index.html" class="btn btn-danger btn-sm">Tindak Lanjut</a>' +
        '</div>'
      );
    });

    var pendingReq = db.rescheduleRequests.filter(function (r) { return r.status === 'Menunggu'; })[0];
    if (pendingReq) {
      alertsHTML.push(
        '<div class="prio-row is-amber">' +
          '<div>' +
            '<div class="prio-row-title">Ubah Jadwal: ' + window.GSUI.escapeHTML(pendingReq.childName) + '</div>' +
            '<div class="prio-row-sub">' + window.GSUI.escapeHTML(pendingReq.vaccine + ' -> ' + window.GSUI.formatDateIndo(pendingReq.newDate) + ' (' + pendingReq.newTime + ')') + '</div>' +
          '</div>' +
          '<a href="../pengajuan-jadwal/index.html" class="btn btn-primary btn-sm">Konfirmasi</a>' +
        '</div>'
      );
    }

    var activeKipi = db.kipiReports.filter(function (k) { return k.status !== 'Selesai'; })[0];
    if (activeKipi) {
      alertsHTML.push(
        '<div class="prio-row is-amber">' +
          '<div>' +
            '<div class="prio-row-title">Laporan KIPI: ' + window.GSUI.escapeHTML(activeKipi.childName) + ' (' + activeKipi.tempC + '°C)</div>' +
            '<div class="prio-row-sub">' + window.GSUI.escapeHTML(activeKipi.symptom) + '</div>' +
          '</div>' +
          '<a href="../catatan-imunisasi/index.html" class="btn btn-outline btn-sm">Detail KIPI</a>' +
        '</div>'
      );
    }

    prioEl.innerHTML = alertsHTML.join('');

    // Upcoming Posyandu Agenda
    var agendaEl = document.getElementById('dash-upcoming-agenda');
    agendaEl.innerHTML = db.schedules.slice(0, 4).map(function (s) {
      var bCls = s.status === 'Terlambat' ? 'badge-red' : (s.status === 'Terkirim' || s.status === 'Selesai' ? 'badge-green' : 'badge-blue');
      return (
        '<div class="agenda-row">' +
          '<div>' +
            '<strong>' + window.GSUI.escapeHTML(s.childName + ' — ' + s.vaccine) + '</strong>' +
            '<span>Ibu ' + window.GSUI.escapeHTML(s.motherName) + ' &bull; ' + window.GSUI.formatDateIndo(s.date) + ' (' + window.GSUI.escapeHTML(s.time) + ')</span>' +
          '</div>' +
          '<span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(s.status) + '</span>' +
        '</div>'
      );
    }).join('');

    // Referral Stepper
    var stages = ['Siaga', 'Diproses', 'Dirujuk'];
    var curIdx = stages.indexOf(db.referral.stage);
    if (curIdx === -1) curIdx = 1;
    document.getElementById('dash-ref-badge').textContent = db.referral.stage;
    document.getElementById('dash-ref-mother').textContent =
      'Pasien: Ibu ' + db.referral.motherName + ' · ' + db.referral.primaryFacility.split('(')[0];
    document.getElementById('dash-ref-steps').innerHTML = stages.map(function (st, idx) {
      return '<div class="d-step' + (idx <= curIdx ? ' is-done' : '') + '">' + (idx <= curIdx ? '✓ ' : '') + st + '</div>';
    }).join('');
  });
})();
