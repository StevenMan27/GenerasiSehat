/* Generasi Sehat — Bidan Pencatatan Imunisasi & KIPI Logic (bidan/catatan-imunisasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var kipiFilter = 'Semua';
    var regFilter = 'Semua';

    function refreshShell() {
      window.GSUI.renderBidanShell({
        active: 'catatan-imunisasi',
        title: 'Pencatatan Imunisasi & Laporan KIPI'
      });
    }

    var modeRecord = document.getElementById('ci-mode-record');
    var modeReg = document.getElementById('ci-mode-registry');
    document.querySelectorAll('.ci-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var m = tab.getAttribute('data-mode');
        document.querySelectorAll('.ci-tab').forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        modeRecord.classList.toggle('is-hidden', m !== 'record');
        modeReg.classList.toggle('is-hidden', m !== 'registry');
      });
    });

    var hasKipiCheck = document.getElementById('ci-has-kipi');
    var kipiExtra = document.getElementById('ci-kipi-extra');
    hasKipiCheck.addEventListener('change', function () {
      kipiExtra.classList.toggle('is-hidden', !hasKipiCheck.checked);
    });

    function renderKipiAndRegistry() {
      refreshShell();
      var db = window.GSStore.getDB();

      var kipiItems = db.kipiReports.filter(function (k) {
        return kipiFilter === 'Semua' || k.status !== 'Selesai';
      });

      var kipiList = document.getElementById('ci-kipi-list');
      kipiList.innerHTML = kipiItems.map(function (k) {
        var bCls = k.status === 'Selesai' ? 'badge-green' : (k.severity === 'Tinggi' ? 'badge-red' : 'badge-amber');
        var btnHTML = k.status !== 'Selesai'
          ? '<div class="kipi-actions">' +
              '<button type="button" class="btn btn-primary btn-sm btn-resolve-kipi" data-id="' + k.id + '">Tandai Tertangani</button>' +
            '</div>'
          : '';

        return (
          '<div class="kipi-card sev-' + (k.severity || 'Ringan') + '">' +
            '<div class="kipi-top">' +
              '<div>' +
                '<div class="kipi-name">' + window.GSUI.escapeHTML(k.childName + ' · Suhu ' + k.tempC + '°C') + '</div>' +
                '<div class="kipi-meta">Vaksin: ' + window.GSUI.escapeHTML(k.vaccine) + ' &bull; Ibu ' + window.GSUI.escapeHTML(k.motherName) + '</div>' +
              '</div>' +
              '<span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(k.status) + '</span>' +
            '</div>' +
            '<p class="kipi-desc">' + window.GSUI.escapeHTML(k.symptom) + '<br><em>Arahan: ' + window.GSUI.escapeHTML(k.actionNote) + '</em></p>' +
            btnHTML +
          '</div>'
        );
      }).join('');

      kipiList.querySelectorAll('.btn-resolve-kipi').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var fresh = window.GSStore.getDB();
          fresh.kipiReports.forEach(function (item) {
            if (item.id === id) {
              item.status = 'Selesai';
              item.severity = 'Normal';
            }
          });
          window.GSStore.saveDB(fresh);
          renderKipiAndRegistry();
          window.GSUI.showToast('Laporan KIPI ditandai selesai ditindaklanjuti.');
        });
      });

      // Registry Table
      var children = db.childImmunizationSummary.filter(function (c) {
        if (regFilter === 'Lengkap') return c.status === 'Lengkap';
        if (regFilter === 'Belum') return c.status !== 'Lengkap';
        return true;
      });

      var regTbody = document.getElementById('ci-reg-tbody');
      regTbody.innerHTML = children.map(function (c) {
        var pct = Math.min(100, Math.round((c.completed / c.total) * 100));
        var bCls = c.status === 'Lengkap' ? 'badge-green' : (c.status === 'Terlambat' ? 'badge-red' : 'badge-blue');
        return (
          '<tr>' +
            '<td><strong>' + window.GSUI.escapeHTML(c.childName) + '</strong></td>' +
            '<td>Ibu ' + window.GSUI.escapeHTML(c.motherName) + '</td>' +
            '<td>' + window.GSUI.escapeHTML(c.ageLabel) + '</td>' +
            '<td>' +
              '<div class="dose-prog-wrap">' +
                '<div class="dose-prog-label">' + c.completed + '/' + c.total + ' dosis (' + pct + '%)</div>' +
                '<div class="progress-track"><div class="progress-fill' + (pct === 100 ? ' is-green' : '') + '" style="width:' + pct + '%"></div></div>' +
              '</div>' +
            '</td>' +
            '<td>' + window.GSUI.escapeHTML(c.lastVaccine) + '</td>' +
            '<td><span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(c.status) + '</span></td>' +
          '</tr>'
        );
      }).join('');
    }

    document.querySelectorAll('[data-kf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        kipiFilter = btn.getAttribute('data-kf');
        document.querySelectorAll('[data-kf]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderKipiAndRegistry();
      });
    });

    document.querySelectorAll('[data-rf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        regFilter = btn.getAttribute('data-rf');
        document.querySelectorAll('[data-rf]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderKipiAndRegistry();
      });
    });

    // Submit Vaccine Record -> Updates Ibu's Vaccine History & Completion %!
    document.getElementById('form-record-vaccine').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var parts = document.getElementById('ci-child-select').value.split('|');
      var childId = parts[0];
      var childName = parts[1];
      var motherName = parts[2];
      var phone = parts[3];
      var vaxName = document.getElementById('ci-vax-name').value;
      var batch = document.getElementById('ci-batch').value.trim();
      var weight = parseFloat(document.getElementById('ci-weight').value) || 10.5;
      var temp = document.getElementById('ci-temp').value.trim();
      var hasKipi = hasKipiCheck.checked;
      var kipiDesc = document.getElementById('ci-kipi-desc').value.trim();

      var db = window.GSStore.getDB();

      // Update or add in vaccineRecords
      var matchedRec = db.vaccineRecords.filter(function (v) {
        return v.childId === childId && v.vaccine.indexOf(vaxName.split(' ')[0]) !== -1 && v.status !== 'Selesai';
      })[0];

      if (matchedRec) {
        matchedRec.status = 'Selesai';
        matchedRec.dateGiven = '26 Nov 2026';
        matchedRec.batch = batch;
      } else {
        db.vaccineRecords.push({
          id: 'v_' + Date.now(),
          childId: childId,
          childName: childName,
          vaccine: vaxName,
          targetAge: 'Sesuai Usia',
          dateGiven: '26 Nov 2026',
          batch: batch,
          place: 'Posyandu Melati',
          status: 'Selesai'
        });
      }

      // Mark matching schedule Selesai
      db.schedules.forEach(function (s) {
        if (s.childId === childId && s.vaccine.indexOf(vaxName.split(' ')[0]) !== -1) {
          s.status = 'Selesai';
        }
      });

      // Update child summary
      var sumItem = db.childImmunizationSummary.filter(function (c) { return c.childId === childId; })[0];
      if (sumItem) {
        sumItem.completed = Math.min(sumItem.total, sumItem.completed + 1);
        sumItem.lastVaccine = vaxName;
        if (sumItem.completed >= sumItem.total) sumItem.status = 'Lengkap';
        else sumItem.status = 'Sesuai Usia';
      }

      if (childId === 'c1' && db.ibuProfile.children[0]) {
        db.ibuProfile.children[0].weightKg = weight;
        db.ibuNotifications.unshift({
          id: 'in_vax_' + Date.now(),
          category: 'Imunisasi',
          type: 'success',
          title: 'Imunisasi Tercatat: ' + vaxName,
          body: 'Ananda ' + childName + ' telah menerima vaksin ' + vaxName + ' (Batch ' + batch + ', BB ' + weight + ' kg).',
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../riwayat/index.html'
        });
      }

      if (hasKipi) {
        db.kipiReports.unshift({
          id: 'kipi_' + Date.now(),
          childName: childName,
          motherName: motherName,
          phone: phone,
          vaccine: vaxName,
          tempC: temp,
          symptom: kipiDesc || 'Keluhan reaksi lokal / demam pasca penyuntikan',
          severity: parseFloat(temp) >= 38.5 ? 'Tinggi' : 'Ringan',
          status: 'Perlu Tindakan',
          reportedAt: 'Baru saja',
          actionNote: 'Observasi suhu berkala & berikan antipiretik sesuai berat badan.'
        });
      }

      window.GSStore.saveDB(db);
      kipiExtra.classList.add('is-hidden');
      hasKipiCheck.checked = false;
      document.getElementById('ci-kipi-desc').value = '';
      renderKipiAndRegistry();
      window.GSUI.showToast('Pencatatan imunisasi ' + childName + ' berhasil disimpan & disinkronkan ke Buku KIA Ibu!');
    });

    renderKipiAndRegistry();
  });
})();
