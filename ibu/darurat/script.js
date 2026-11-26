/* Generasi Sehat — Ibu Bantuan Darurat Logic (ibu/darurat/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  var STAGES = ['Siaga', 'Diproses', 'Dirujuk'];

  document.addEventListener('DOMContentLoaded', function () {
    window.GSUI.renderIbuHeader(document.getElementById('ibu-header'), {
      title: 'Bantuan Darurat',
      subtitle: 'Hubungi layanan cepat 119 & rujukan Bidan',
      backHref: '../dashboard/index.html'
    });
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'kehamilan');

    function renderReferral() {
      var db = window.GSStore.getDB();
      var ref = db.referral;

      document.getElementById('darurat-bidan-name').textContent = db.ibuProfile.bidanName;
      document.getElementById('darurat-bidan-sub').textContent = 'Bidan Wilayah · ' + db.ibuProfile.bidanPhone;
      document.getElementById('ref-updated-text').textContent = 'Pembaruan terakhir: ' + ref.updatedAt;

      var badgeEl = document.getElementById('ref-stage-badge');
      badgeEl.textContent = ref.stage;
      badgeEl.className = 'badge ' + (ref.stage === 'Dirujuk' ? 'badge-red' : (ref.stage === 'Diproses' ? 'badge-green' : 'badge-blue'));

      var curIdx = STAGES.indexOf(ref.stage);
      if (curIdx === -1) curIdx = 1;

      var stepperEl = document.getElementById('ref-stepper');
      stepperEl.innerHTML = STAGES.map(function (label, idx) {
        var done = idx <= curIdx;
        return (
          '<div class="ref-step' + (done ? ' is-done' : '') + '">' +
            '<span class="ref-step-circle">' + (done ? '&#10003;' : (idx + 1)) + '</span>' +
            '<span class="ref-step-label">' + label + '</span>' +
          '</div>'
        );
      }).join('');

      document.getElementById('ref-note-text').textContent =
        ref.diagnosisNote + ' (' + ref.ambulanceStatus + ')';
    }

    var sosModal = document.getElementById('modal-sos-call');
    var sosTitle = document.getElementById('sos-modal-title');
    var sosDesc = document.getElementById('sos-modal-desc');

    function openSosModal(title, desc) {
      sosTitle.textContent = title;
      sosDesc.textContent = desc;
      sosModal.classList.add('is-open');
    }

    document.getElementById('btn-call-119').addEventListener('click', function () {
      openSosModal(
        'Panggilan Gawat Darurat 119',
        'Jalur prioritas PSC 119 Kab. Toba & Ambulans Puskesmas Balige siap dihubungi. Anda juga dapat mengirim sinyal darurat instan ke layar Bidan Lestari.'
      );
    });

    document.getElementById('btn-call-bidan').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      openSosModal(
        'Hubungi ' + db.ibuProfile.bidanName,
        'Nomor siaga: ' + db.ibuProfile.bidanPhone + '. Klik tombol di bawah untuk mengirim peringatan panggilan darurat ke portal Bidan.'
      );
    });

    document.getElementById('btn-wa-bidan').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      openSosModal(
        'Pesan Darurat WhatsApp Bidan',
        'Pesan cepat berisi identitas Ibu ' + db.ibuProfile.name + ' (Usia Kehamilan ' + db.pregnancy.weeks + ' minggu, Gol. Darah ' + db.ibuProfile.bloodType + ') siap diteruskan ke Bidan Lestari.'
      );
    });

    document.querySelectorAll('.btn-faskes-route').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var faskes = btn.getAttribute('data-faskes');
        window.GSUI.showToast('Tujuan rujukan dipilih: ' + faskes + '. Siapkan Buku KIA & KTP.');
      });
    });

    document.getElementById('btn-send-sos-ping').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      db.referral.stage = 'Diproses';
      db.referral.updatedAt = 'Baru saja';
      db.referral.diagnosisNote = 'Sinyal bantuan darurat diaktifkan oleh Ibu ' + db.ibuProfile.name + '. Koordinasi ambulans desa berjalan.';

      db.bidanNotifications.unshift({
        id: 'bn_sos_' + Date.now(),
        category: 'Darurat',
        severity: 'Tinggi',
        title: 'DARURAT 119: Sinyal Bantuan dari Ibu ' + db.ibuProfile.name,
        body: 'Ibu mengaktifkan tombol Bantuan Darurat. Segera koordinasikan rujukan Puskesmas Balige / RS HKBP Balige.',
        timeLabel: 'Baru saja',
        unread: true,
        targetHref: '../tindak-lanjut/index.html'
      });

      window.GSStore.saveDB(db);
      sosModal.classList.remove('is-open');
      renderReferral();
      window.GSUI.showToast('Sinyal darurat terkirim ke Portal Bidan Lestari!');
    });

    document.getElementById('btn-close-sos-modal').addEventListener('click', function () {
      sosModal.classList.remove('is-open');
    });
    sosModal.addEventListener('click', function (ev) {
      if (ev.target === sosModal) sosModal.classList.remove('is-open');
    });

    renderReferral();
  });
})();
