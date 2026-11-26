/* Generasi Sehat — Ibu Pemantauan Kehamilan Logic (ibu/kehamilan/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    window.GSUI.renderIbuHeader(document.getElementById('ibu-header'), {
      title: 'Pemantauan Kehamilan',
      subtitle: 'Kondisi janin, tanda vital & jadwal ANC Ibu'
    });
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'kehamilan');

    function renderPregnancy() {
      var db = window.GSStore.getDB();
      var p = db.pregnancy;

      document.getElementById('preg-ring-num').textContent = p.weeks;
      document.getElementById('preg-tm-badge').textContent = 'Trimester ' + (p.trimester === 1 ? 'I' : (p.trimester === 2 ? 'II' : 'III'));
      document.getElementById('preg-age-full').textContent = p.weeks + ' minggu ' + p.days + ' hari';
      document.getElementById('preg-hpl-text').textContent = 'HPL: ' + p.hpl;

      // Update SVG circle stroke-dashoffset (circumference ~207, 40 weeks full)
      var ringFg = document.getElementById('preg-ring-fg');
      if (ringFg) {
        var ratio = Math.min(1, Math.max(0.05, p.weeks / 40));
        ringFg.setAttribute('stroke-dashoffset', String(Math.round(207 * (1 - ratio))));
      }

      document.getElementById('vital-weight').textContent = p.weightKg;
      document.getElementById('vital-bp').textContent = p.bp;
      document.getElementById('vital-fhr').textContent = p.fetalHeartRate;

      var ttdCaption = document.getElementById('ttd-caption');
      var ttdBar = document.getElementById('ttd-progress-bar');
      var ttdPct = Math.min(100, Math.round((p.ttdTaken / p.ttdTarget) * 100));
      if (ttdCaption) ttdCaption.textContent = p.ttdTaken + ' dari target minimal ' + p.ttdTarget + ' tablet diminum (' + ttdPct + '%)';
      if (ttdBar) ttdBar.style.width = ttdPct + '%';

      document.getElementById('next-anc-datetime').textContent = window.GSUI.formatDateIndo(p.nextAncDate) + ' · ' + p.nextAncTime;
      document.getElementById('next-anc-place').textContent = p.nextAncPlace;
      document.getElementById('preg-tips-text').textContent = p.tips;
    }

    var logTtdBtn = document.getElementById('btn-log-ttd');
    if (logTtdBtn) {
      logTtdBtn.addEventListener('click', function () {
        var db = window.GSStore.getDB();
        if (db.pregnancy.ttdTaken < 120) {
          db.pregnancy.ttdTaken += 1;
          window.GSStore.saveDB(db);
          renderPregnancy();
          window.GSUI.showToast('Konsumsi 1 tablet TTD hari ini berhasil dicatat!');
        }
      });
    }

    var ancModal = document.getElementById('modal-anc-info');
    var ancDetailBtn = document.getElementById('btn-anc-detail');
    var closeAncBtn = document.getElementById('btn-close-anc-modal');

    if (ancDetailBtn && ancModal) {
      ancDetailBtn.addEventListener('click', function () {
        var db = window.GSStore.getDB();
        var p = db.pregnancy;
        document.getElementById('anc-modal-body').innerHTML =
          '<div><strong>Jadwal:</strong> ' + window.GSUI.formatDateIndo(p.nextAncDate) + ' pukul ' + window.GSUI.escapeHTML(p.nextAncTime) + '</div>' +
          '<div><strong>Lokasi:</strong> ' + window.GSUI.escapeHTML(p.nextAncPlace) + '</div>' +
          '<div><strong>Bidan Pemeriksa:</strong> ' + window.GSUI.escapeHTML(db.ibuProfile.bidanName) + '</div>' +
          '<div><strong>Status Risiko Saat Ini:</strong> ' + window.GSUI.escapeHTML(p.riskStatus) + ' (Hb ' + window.GSUI.escapeHTML(p.hb) + ')</div>' +
          '<div><strong>Persiapan:</strong> Bawa Buku KIA, kartu BPJS Kesehatan, dan catat keluhan bila ada.</div>';
        ancModal.classList.add('is-open');
      });
    }

    if (closeAncBtn && ancModal) {
      closeAncBtn.addEventListener('click', function () {
        ancModal.classList.remove('is-open');
      });
      ancModal.addEventListener('click', function (ev) {
        if (ev.target === ancModal) ancModal.classList.remove('is-open');
      });
    }

    renderPregnancy();
  });
})();
