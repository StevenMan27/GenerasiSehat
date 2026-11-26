/* Generasi Sehat — Bidan Rekap & Grafik Logic (bidan/laporan/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  var PERIOD_DATA = {
    bulan: {
      cov: '89%',
      anc: 24,
      uci: 86,
      hbars: [
        { label: 'HB-0 & BCG Bayi Baru Lahir', pct: 95, cls: 'is-red' },
        { label: 'DPT-HB-Hib 1–3 & Polio', pct: 89, cls: 'is-red' },
        { label: 'PCV Pneumokokus', pct: 82, cls: '' },
        { label: 'Campak-MR Dasar (9 Bulan)', pct: 86, cls: '' },
        { label: 'Booster 18 Bulan (DPT-4 & MR-2)', pct: 76, cls: 'is-navy' }
      ],
      vbars: [
        { label: 'Tindak Lanjut', val: 14, h: 72, cls: 'is-green' },
        { label: 'Imunisasi', val: 48, h: 148, cls: 'is-blue' },
        { label: 'Kunjungan ANC', val: 31, h: 108, cls: 'is-navy' }
      ],
      leg1: '88%',
      leg2: '84%'
    },
    triwulan: {
      cov: '91%',
      anc: 74,
      uci: 89,
      hbars: [
        { label: 'HB-0 & BCG Bayi Baru Lahir', pct: 96, cls: 'is-red' },
        { label: 'DPT-HB-Hib 1–3 & Polio', pct: 91, cls: 'is-red' },
        { label: 'PCV Pneumokokus', pct: 85, cls: '' },
        { label: 'Campak-MR Dasar (9 Bulan)', pct: 88, cls: '' },
        { label: 'Booster 18 Bulan (DPT-4 & MR-2)', pct: 80, cls: 'is-navy' }
      ],
      vbars: [
        { label: 'Tindak Lanjut', val: 39, h: 82, cls: 'is-green' },
        { label: 'Imunisasi', val: 142, h: 156, cls: 'is-blue' },
        { label: 'Kunjungan ANC', val: 92, h: 118, cls: 'is-navy' }
      ],
      leg1: '90%',
      leg2: '87%'
    },
    tahun: {
      cov: '93%',
      anc: 286,
      uci: 92,
      hbars: [
        { label: 'HB-0 & BCG Bayi Baru Lahir', pct: 98, cls: 'is-red' },
        { label: 'DPT-HB-Hib 1–3 & Polio', pct: 94, cls: 'is-red' },
        { label: 'PCV Pneumokokus', pct: 89, cls: '' },
        { label: 'Campak-MR Dasar (9 Bulan)', pct: 91, cls: '' },
        { label: 'Booster 18 Bulan (DPT-4 & MR-2)', pct: 84, cls: 'is-navy' }
      ],
      vbars: [
        { label: 'Tindak Lanjut', val: 128, h: 88, cls: 'is-green' },
        { label: 'Imunisasi', val: 540, h: 162, cls: 'is-blue' },
        { label: 'Kunjungan ANC', val: 364, h: 126, cls: 'is-navy' }
      ],
      leg1: '93%',
      leg2: '91%'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var activePeriod = 'bulan';

    window.GSUI.renderBidanShell({
      active: 'laporan',
      title: 'Rekap & Grafik Layanan KIA'
    });

    function renderCharts() {
      var db = window.GSStore.getDB();
      var d = PERIOD_DATA[activePeriod];
      var totalCases = db.dangerReports.length + db.kipiReports.length;

      document.getElementById('lap-kpi-cov').textContent = d.cov;
      document.getElementById('lap-kpi-cases').textContent = String(totalCases);
      document.getElementById('lap-kpi-anc').textContent = String(d.anc);
      document.getElementById('lap-kpi-uci').textContent = d.uci + '%';

      var hbarEl = document.getElementById('lap-hbar-list');
      hbarEl.innerHTML = d.hbars.map(function (item, idx) {
        return (
          '<div>' +
            '<div class="hbar-item-head"><span>' + window.GSUI.escapeHTML(item.label) + '</span><span>' + item.pct + '%</span></div>' +
            '<div class="progress-track"><div id="hbar-fill-' + idx + '" class="progress-fill ' + item.cls + '"></div></div>' +
          '</div>'
        );
      }).join('');

      d.hbars.forEach(function (item, idx) {
        var fill = document.getElementById('hbar-fill-' + idx);
        if (fill) fill.style.width = item.pct + '%';
      });

      var vbarEl = document.getElementById('lap-vbar-stage');
      vbarEl.innerHTML = d.vbars.map(function (col, idx) {
        return (
          '<div class="vbar-col">' +
            '<span class="vbar-val">' + col.val + '</span>' +
            '<div id="vbar-rect-' + idx + '" class="vbar-rect ' + col.cls + '"></div>' +
            '<span class="vbar-lbl">' + window.GSUI.escapeHTML(col.label) + '</span>' +
          '</div>'
        );
      }).join('');

      d.vbars.forEach(function (col, idx) {
        var rect = document.getElementById('vbar-rect-' + idx);
        if (rect) rect.style.height = col.h + 'px';
      });

      var donutFg = document.getElementById('lap-donut-fg');
      var offset = Math.round(289 * (1 - d.uci / 100));
      donutFg.setAttribute('stroke-dashoffset', String(offset));
      document.getElementById('lap-donut-pct').textContent = d.uci + '%';
      document.getElementById('leg-val-1').textContent = d.leg1;
      document.getElementById('leg-val-2').textContent = d.leg2;
    }

    document.querySelectorAll('.lap-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activePeriod = btn.getAttribute('data-p');
        document.querySelectorAll('.lap-pill').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderCharts();
      });
    });

    document.getElementById('btn-export-csv').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      var lines = ['Nama Anak,Nama Ibu,Vaksin,Tanggal,Lokasi,Status'];
      db.schedules.forEach(function (s) {
        lines.push('"' + s.childName + '","' + s.motherName + '","' + s.vaccine + '","' + s.date + '","' + s.location + '","' + s.status + '"');
      });
      var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'rekap-imunisasi-generasi-sehat-' + activePeriod + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.GSUI.showToast('File CSV rekap layanan berhasil diunduh!');
    });

    document.getElementById('btn-print-report').addEventListener('click', function () {
      window.print();
    });

    renderCharts();
  });
})();
