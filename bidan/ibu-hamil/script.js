/* Generasi Sehat — Bidan Data Ibu Hamil & ANC Logic (bidan/ibu-hamil/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var tmFilter = 0;
    var selectedMotherId = 'm1';
    var activeSubTab = 'anc';
    var searchInput = document.getElementById('ih-search');

    // Pick up global search query if navigated from another Bidan screen
    var globalQ = window.sessionStorage.getItem('gs_global_query');
    if (globalQ) {
      searchInput.value = globalQ;
      window.sessionStorage.removeItem('gs_global_query');
    }

    window.GSUI.renderBidanShell({
      active: 'ibu-hamil',
      title: 'Pemantauan Ibu Hamil & Pemeriksaan ANC',
      onSearch: function (q) {
        searchInput.value = q;
        renderAll();
      }
    });

    function buildWeightSvg(weights) {
      var pts = (weights && weights.length > 1) ? weights : [54, 56, 58];
      var minW = Math.min.apply(null, pts) - 2;
      var maxW = Math.max.apply(null, pts) + 2;
      var w = 320;
      var h = 120;
      var padX = 28;
      var padY = 20;

      var coords = pts.map(function (val, i) {
        var x = padX + (i / (pts.length - 1)) * (w - padX * 2);
        var y = h - padY - ((val - minW) / (maxW - minW || 1)) * (h - padY * 2);
        return { x: Math.round(x), y: Math.round(y), val: val };
      });

      var poly = coords.map(function (c) { return c.x + ',' + c.y; }).join(' ');
      var circles = coords.map(function (c) {
        return '<circle cx="' + c.x + '" cy="' + c.y + '" r="4.5" fill="#4686EC" stroke="#FFFFFF" stroke-width="2"/>' +
               '<text x="' + c.x + '" y="' + (c.y - 8) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#1A3969">' + c.val + '</text>';
      }).join('');

      return (
        '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Grafik Berat Badan">' +
          '<line x1="' + padX + '" y1="' + (h - padY) + '" x2="' + (w - padX) + '" y2="' + (h - padY) + '" stroke="#CBD5E1" stroke-dasharray="3 3"/>' +
          '<polyline fill="none" stroke="#4686EC" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + poly + '"/>' +
          circles +
        '</svg>'
      );
    }

    function renderAll() {
      var db = window.GSStore.getDB();

      document.getElementById('ih-kpi-total').textContent = String(db.mothers.length);
      document.getElementById('ih-kpi-normal').textContent = String(db.mothers.filter(function (m) { return m.riskStatus === 'Normal'; }).length);
      document.getElementById('ih-kpi-watch').textContent = String(db.mothers.filter(function (m) { return m.riskStatus === 'Pantau'; }).length);
      document.getElementById('ih-kpi-high').textContent = String(db.mothers.filter(function (m) { return m.riskStatus === 'Risiko Tinggi'; }).length);

      var q = searchInput.value.trim().toLowerCase();
      var rows = db.mothers.filter(function (m) {
        if (tmFilter !== 0 && m.trimester !== tmFilter) return false;
        if (q) {
          return (m.name + ' ' + m.desa + ' ' + m.posyandu).toLowerCase().indexOf(q) !== -1;
        }
        return true;
      });

      var tbody = document.getElementById('ih-tbody');
      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Tidak ada data Ibu hamil yang sesuai pencarian.</td></tr>';
      } else {
        var current = rows.filter(function (m) { return m.id === selectedMotherId; })[0] || rows[0];
        selectedMotherId = current.id;

        tbody.innerHTML = rows.map(function (m) {
          var bCls = m.riskStatus === 'Risiko Tinggi' ? 'badge-red' : (m.riskStatus === 'Pantau' ? 'badge-amber' : 'badge-green');
          var selCls = m.id === selectedMotherId ? 'is-selected' : '';
          return (
            '<tr class="' + selCls + '" data-id="' + m.id + '">' +
              '<td>' +
                '<div class="m-name">' + window.GSUI.escapeHTML(m.name) + '</div>' +
                '<div class="m-sub">' + window.GSUI.escapeHTML(m.desa) + ' &bull; ' + m.age + ' thn</div>' +
              '</td>' +
              '<td>TM ' + m.trimester + '</td>' +
              '<td>' + m.weeks + ' mgg</td>' +
              '<td>' +
                '<div class="m-name">' + window.GSUI.escapeHTML(m.bp) + '</div>' +
                '<div class="m-sub">Hb ' + window.GSUI.escapeHTML(m.hb) + ' g/dL</div>' +
              '</td>' +
              '<td><span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(m.riskStatus) + '</span></td>' +
            '</tr>'
          );
        }).join('');

        tbody.querySelectorAll('tr[data-id]').forEach(function (tr) {
          tr.addEventListener('click', function () {
            selectedMotherId = tr.getAttribute('data-id');
            renderAll();
          });
        });

        // Populate Right Detail Panel
        var riskCls = current.riskStatus === 'Risiko Tinggi' ? 'badge-red' : (current.riskStatus === 'Pantau' ? 'badge-amber' : 'badge-green');
        document.getElementById('ih-selected-header').innerHTML =
          '<div>' +
            '<h3 class="ih-title">' + window.GSUI.escapeHTML(current.name) + (current.id === 'm1' ? ' (Akun IbuSehat)' : '') + '</h3>' +
            '<p class="ih-sub">' + window.GSUI.escapeHTML(current.posyandu + ' · WA ' + current.phone) + '</p>' +
          '</div>' +
          '<span class="badge ' + riskCls + '">' + window.GSUI.escapeHTML(current.riskStatus) + '</span>';

        document.getElementById('anc-weeks').value = current.weeks;
        document.getElementById('anc-weight').value = current.weightKg;
        document.getElementById('anc-bp').value = current.bp;
        document.getElementById('anc-fhr').value = current.fhr;
        document.getElementById('anc-hb').value = current.hb;
        document.getElementById('anc-risk').value = current.riskStatus;
        document.getElementById('anc-notes').value = current.notes;

        document.getElementById('ih-svg-chart-wrap').innerHTML = buildWeightSvg(current.weightHistory);
        document.getElementById('ih-clinical-summary').innerHTML =
          '<strong>Catatan Klinis Terakhir:</strong><br>' +
          window.GSUI.escapeHTML(current.notes) +
          '<br><br><strong>Kontrol Berikutnya:</strong> ' + window.GSUI.escapeHTML(current.nextAnc);
      }
    }

    document.querySelectorAll('.ih-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tmFilter = parseInt(btn.getAttribute('data-tm'), 10);
        document.querySelectorAll('.ih-pill').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderAll();
      });
    });

    document.querySelectorAll('.ih-dtab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSubTab = btn.getAttribute('data-dtab');
        document.querySelectorAll('.ih-dtab').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        document.getElementById('form-record-anc').classList.toggle('is-hidden', activeSubTab !== 'anc');
        document.getElementById('panel-anc-chart').classList.toggle('is-hidden', activeSubTab !== 'chart');
      });
    });

    searchInput.addEventListener('input', renderAll);

    // Save ANC Checkup -> Syncs directly to Ibu's Pemantauan Kehamilan & Riwayat KIA!
    document.getElementById('form-record-anc').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var db = window.GSStore.getDB();
      var m = db.mothers.filter(function (x) { return x.id === selectedMotherId; })[0];
      if (!m) return;

      var weeks = parseInt(document.getElementById('anc-weeks').value, 10) || m.weeks;
      var weight = parseFloat(document.getElementById('anc-weight').value) || m.weightKg;
      var bp = document.getElementById('anc-bp').value.trim();
      var fhr = parseInt(document.getElementById('anc-fhr').value, 10) || m.fhr;
      var hb = document.getElementById('anc-hb').value.trim();
      var risk = document.getElementById('anc-risk').value;
      var notes = document.getElementById('anc-notes').value.trim();

      m.weeks = weeks;
      m.trimester = weeks <= 12 ? 1 : (weeks <= 27 ? 2 : 3);
      m.weightKg = weight;
      m.bp = bp;
      m.fhr = fhr;
      m.hb = hb;
      m.riskStatus = risk;
      m.notes = notes;
      m.weightHistory.push(weight);
      if (m.weightHistory.length > 6) m.weightHistory.shift();

      // Sync to Ibu Rehani's mobile dashboard & Buku KIA
      if (m.id === 'm1') {
        db.pregnancy.weeks = weeks;
        db.pregnancy.trimester = m.trimester;
        db.pregnancy.weightKg = weight;
        db.pregnancy.bp = bp;
        db.pregnancy.fetalHeartRate = fhr;
        db.pregnancy.hb = hb + ' g/dL';
        db.pregnancy.riskStatus = risk;
        db.pregnancy.ancHistory.unshift({
          id: 'anc_' + Date.now(),
          visitLabel: 'ANC Terbaru — TM ' + m.trimester,
          date: '26 Nov 2026',
          week: weeks,
          weightKg: weight,
          bp: bp,
          fhr: fhr,
          hb: hb + ' g/dL',
          place: 'Posyandu Melati — Dusun II',
          notes: notes || 'Pemeriksaan ANC rutin tercatat oleh Bidan Lestari.',
          status: 'Selesai'
        });
        db.ibuNotifications.unshift({
          id: 'in_anc_' + Date.now(),
          category: 'Kehamilan',
          type: 'success',
          title: 'Hasil Pemeriksaan ANC Diperbarui Bidan',
          body: 'Usia ' + weeks + ' minggu · BB ' + weight + ' kg · TD ' + bp + ' mmHg · DJJ ' + fhr + ' dpm (' + risk + ').',
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../kehamilan/index.html'
        });
      }

      window.GSStore.saveDB(db);
      renderAll();
      window.GSUI.showToast('Catatan pemeriksaan ANC Ibu ' + m.name + ' tersimpan & disinkronkan!');
    });

    // Add New Pregnant Mother Modal
    var addModal = document.getElementById('modal-add-mother');
    document.getElementById('btn-open-add-mother').addEventListener('click', function () {
      addModal.classList.add('is-open');
    });
    document.getElementById('btn-cancel-add-m').addEventListener('click', function () {
      addModal.classList.remove('is-open');
    });
    document.getElementById('form-add-mother').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = document.getElementById('new-m-name').value.trim();
      var age = parseInt(document.getElementById('new-m-age').value, 10) || 27;
      var weeks = parseInt(document.getElementById('new-m-weeks').value, 10) || 14;
      var desa = document.getElementById('new-m-desa').value.trim();
      if (!name) return;

      var db = window.GSStore.getDB();
      var newId = 'm_' + Date.now();
      db.mothers.unshift({
        id: newId,
        name: name,
        nik: '1212015001980009',
        age: age,
        phone: '0812-6000-4511',
        desa: desa,
        posyandu: 'Posyandu Melati — Dusun II',
        trimester: weeks <= 12 ? 1 : (weeks <= 27 ? 2 : 3),
        weeks: weeks,
        weightKg: 55.0,
        bp: '112/74',
        hb: '11.6',
        fhr: 142,
        riskStatus: 'Normal',
        nextAnc: '15 Des 2026',
        weightHistory: [53.5, 55.0],
        notes: 'Pasien baru terdaftar di Buku KIA Digital.'
      });
      selectedMotherId = newId;
      window.GSStore.saveDB(db);
      document.getElementById('form-add-mother').reset();
      addModal.classList.remove('is-open');
      renderAll();
      window.GSUI.showToast('Pasien Ibu ' + name + ' berhasil ditambahkan!');
    });

    renderAll();
  });
})();
