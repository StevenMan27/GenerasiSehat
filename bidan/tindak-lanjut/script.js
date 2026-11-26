/* Generasi Sehat — Bidan Tindak Lanjut & Rujukan Logic (bidan/tindak-lanjut/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var activeTab = 'laporan';
    var selectedReportId = null;
    var chosenStage = 'Diproses';

    var panelLap = document.getElementById('tl-panel-laporan');
    var panelRuj = document.getElementById('tl-panel-rujukan');

    function setTab(tabKey) {
      activeTab = tabKey;
      document.querySelectorAll('.tl-tab').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-tab') === tabKey);
      });
      panelLap.classList.toggle('is-hidden', tabKey !== 'laporan');
      panelRuj.classList.toggle('is-hidden', tabKey !== 'rujukan');
    }

    document.querySelectorAll('.tl-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTab(btn.getAttribute('data-tab'));
      });
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'rujukan') {
      setTab('rujukan');
    }

    function renderAll() {
      window.GSUI.renderBidanShell({
        active: 'tindak-lanjut',
        title: 'Tindak Lanjut Laporan & Rujukan Darurat'
      });

      var db = window.GSStore.getDB();

      // 1. Render Danger Reports Master-Detail
      var listEl = document.getElementById('tl-report-list');
      var detailEl = document.getElementById('tl-report-detail');

      if (db.dangerReports.length === 0) {
        listEl.innerHTML = '<p class="tl-sub">Belum ada laporan tanda bahaya masuk.</p>';
        detailEl.innerHTML = '<p class="tl-sub">Tidak ada laporan terpilih.</p>';
      } else {
        var current = db.dangerReports.filter(function (r) { return r.id === selectedReportId; })[0] || db.dangerReports[0];
        selectedReportId = current.id;

        listEl.innerHTML = db.dangerReports.map(function (r) {
          var bCls = r.status === 'Selesai' ? 'badge-green' : (r.severity === 'Darurat' ? 'badge-red' : 'badge-amber');
          var selCls = r.id === selectedReportId ? ' is-selected' : '';
          return (
            '<button type="button" class="tl-rep-item' + selCls + '" data-id="' + r.id + '">' +
              '<div>' +
                '<div class="tl-rep-name">' + window.GSUI.escapeHTML(r.motherName) + '</div>' +
                '<div class="tl-rep-meta">' + window.GSUI.escapeHTML(r.reportCode + ' · TM ' + r.trimester + ' (' + r.weeks + ' mgg)') + '</div>' +
                '<div class="tl-rep-meta">' + window.GSUI.escapeHTML(r.createdAt) + '</div>' +
              '</div>' +
              '<span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(r.status) + '</span>' +
            '</button>'
          );
        }).join('');

        listEl.querySelectorAll('.tl-rep-item').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedReportId = btn.getAttribute('data-id');
            renderAll();
          });
        });

        var sympLi = current.symptoms.map(function (s) {
          return '<li>&bull; ' + window.GSUI.escapeHTML(s) + '</li>';
        }).join('');

        detailEl.innerHTML =
          '<h2 class="tl-title">Penanganan Laporan ' + window.GSUI.escapeHTML(current.reportCode) + '</h2>' +
          '<p class="tl-sub">Pasien: Ibu ' + window.GSUI.escapeHTML(current.motherName) + ' &bull; WA ' + window.GSUI.escapeHTML(current.phone) + ' &bull; Usia ' + current.weeks + ' minggu</p>' +
          '<div class="tl-symp-box">' +
            '<strong>Gejala Tanda Bahaya yang Dilaporkan:</strong>' +
            '<ul>' + sympLi + '</ul>' +
            '<p class="tl-rep-meta">Catatan Ibu: ' + window.GSUI.escapeHTML(current.notes) + '</p>' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="tl-response-in" class="form-label">Instruksi Klinis &amp; Tindak Lanjut Bidan</label>' +
            '<textarea id="tl-response-in" class="form-textarea">' + window.GSUI.escapeHTML(current.bidanResponse || '') + '</textarea>' +
          '</div>' +
          '<div class="tl-action-row">' +
            '<button type="button" id="btn-mark-followed" class="btn btn-primary">Simpan &amp; Kirim Arahan ke Ibu</button>' +
            '<button type="button" id="btn-escalate-referral" class="btn btn-danger">Buat Rujukan Darurat</button>' +
            '<button type="button" id="btn-mark-done-rep" class="btn btn-outline">Tandai Selesai</button>' +
          '</div>';

        document.getElementById('btn-mark-followed').addEventListener('click', function () {
          updateReport(current.id, 'Ditindaklanjuti', false);
        });
        document.getElementById('btn-mark-done-rep').addEventListener('click', function () {
          updateReport(current.id, 'Selesai', false);
        });
        document.getElementById('btn-escalate-referral').addEventListener('click', function () {
          updateReport(current.id, 'Dirujuk ke Faskes', true);
        });
      }

      // 2. Render Referral Coordination Form
      var ref = db.referral;
      chosenStage = ref.stage || 'Diproses';
      document.getElementById('ref-bidan-mother').textContent = 'Ibu ' + ref.motherName;
      document.getElementById('ref-current-pill').textContent = chosenStage;
      document.getElementById('ref-faskes-1').value = ref.primaryFacility;
      document.getElementById('ref-faskes-rs').value = ref.hospitalFacility;
      document.getElementById('ref-ambulance').value = ref.ambulanceStatus;
      document.getElementById('ref-diag-note').value = ref.diagnosisNote;

      syncStageButtons();
    }

    function syncStageButtons() {
      document.querySelectorAll('.stage-btn').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-stage') === chosenStage);
      });
    }

    document.querySelectorAll('.stage-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        chosenStage = btn.getAttribute('data-stage');
        syncStageButtons();
      });
    });

    function updateReport(repId, newStatus, escalateToReferral) {
      var respText = document.getElementById('tl-response-in').value.trim();
      var db = window.GSStore.getDB();
      var rep = db.dangerReports.filter(function (r) { return r.id === repId; })[0];
      if (!rep) return;

      rep.status = newStatus;
      rep.bidanResponse = respText || 'Telah ditinjau oleh Bidan Lestari.';

      if (rep.motherId === 'm1') {
        db.ibuNotifications.unshift({
          id: 'in_tl_' + Date.now(),
          category: 'Laporan',
          type: escalateToReferral ? 'danger' : 'success',
          title: 'Tindak Lanjut Laporan ' + rep.reportCode + ': ' + newStatus,
          body: rep.bidanResponse,
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: escalateToReferral ? '../darurat/index.html' : '../riwayat/index.html?tab=berjalan'
        });
      }

      if (escalateToReferral) {
        db.referral.motherName = rep.motherName;
        db.referral.stage = 'Dirujuk';
        db.referral.updatedAt = 'Baru saja';
        db.referral.diagnosisNote = 'Rujukan aktif atas laporan ' + rep.reportCode + ': ' + rep.bidanResponse;
        setTab('rujukan');
      }

      window.GSStore.saveDB(db);
      renderAll();
      window.GSUI.showToast('Tindak lanjut berhasil disimpan & dikirim ke aplikasi Ibu!');
    }

    document.getElementById('form-update-referral').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var db = window.GSStore.getDB();
      db.referral.stage = chosenStage;
      db.referral.primaryFacility = document.getElementById('ref-faskes-1').value.trim();
      db.referral.hospitalFacility = document.getElementById('ref-faskes-rs').value.trim();
      db.referral.ambulanceStatus = document.getElementById('ref-ambulance').value.trim();
      db.referral.diagnosisNote = document.getElementById('ref-diag-note').value.trim();
      db.referral.updatedAt = 'Baru saja';

      db.ibuNotifications.unshift({
        id: 'in_ref_' + Date.now(),
        category: 'Laporan',
        type: chosenStage === 'Dirujuk' ? 'danger' : 'info',
        title: 'Status Rujukan KIA Diperbarui: ' + chosenStage,
        body: db.referral.diagnosisNote,
        timeLabel: 'Baru saja',
        unread: true,
        targetHref: '../darurat/index.html'
      });

      window.GSStore.saveDB(db);
      renderAll();
      window.GSUI.showToast('Status rujukan diperbarui ke "' + chosenStage + '" & disinkronkan ke layar Darurat Ibu!');
    });

    renderAll();
  });
})();
