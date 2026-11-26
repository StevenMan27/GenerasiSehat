/* Generasi Sehat — Ibu Tanda Bahaya Logic (ibu/tanda-bahaya/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  var SYMPTOMS_BY_TM = {
    1: {
      range: 'Minggu 0–12',
      roman: 'I',
      items: [
        { title: 'Mual muntah terus-menerus & tidak bisa makan/minum', desc: 'Berisiko dehidrasi berat pada ibu & janin' },
        { title: 'Perdarahan atau bercak darah dari jalan lahir', desc: 'Waspada ancaman keguguran atau kehamilan ektopik' },
        { title: 'Demam tinggi lebih dari 2 hari atau menggigil', desc: 'Tanda infeksi akut yang memerlukan terapi medis' },
        { title: 'Nyeri perut bagian bawah yang sangat hebat', desc: 'Segera periksakan ke Bidan atau Puskesmas' },
        { title: 'Keputihan berbau menyengat, gatal, atau nyeri berkemih', desc: 'Indikasi infeksi saluran kemih / reproduksi' },
        { title: 'Jantung berdebar kencang disertai sesak napas', desc: 'Evaluasi anemia berat atau gangguan jantung' }
      ]
    },
    2: {
      range: 'Minggu 13–27',
      roman: 'II',
      items: [
        { title: 'Perdarahan segar maupun flek dari jalan lahir', desc: 'Segera istirahat baring & hubungi Bidan' },
        { title: 'Sakit kepala hebat yang tidak hilang dengan istirahat', desc: 'Tanda awal hipertensi kehamilan / preeklamsia' },
        { title: 'Bengkak mendadak di wajah, tangan, atau tungkai', desc: 'Waspada peningkatan tekanan darah' },
        { title: 'Pandangan kabur atau berkunang-kunang', desc: 'Perlu pemeriksaan tekanan darah & protein urin segera' },
        { title: 'Gerakan janin berkurang drastis atau tidak terasa', desc: 'Pantau minimal 10 gerakan dalam 12 jam' },
        { title: 'Demam tinggi > 38°C atau nyeri ulu hati hebat', desc: 'Segera konsultasikan ke fasilitas kesehatan' }
      ]
    },
    3: {
      range: 'Minggu 28–40',
      roman: 'III',
      items: [
        { title: 'Air ketuban keluar merembes/memancar sebelum waktunya', desc: 'Ketuban pecah dini — segera ke Puskesmas / RS' },
        { title: 'Perdarahan merah segar dari jalan lahir', desc: 'Waspada plasenta previa / solusio plasenta' },
        { title: 'Gerakan janin kurang dari 10 kali dalam 12 jam', desc: 'Perlu pemeriksaan denyut jantung janin (DJJ) segera' },
        { title: 'Sakit kepala hebat disertai bengkak wajah/tangan', desc: 'Tanda bahaya preeklamsia menjelang persalinan' },
        { title: 'Kontraksi kencang teratur sebelum usia 37 minggu', desc: 'Risiko persalinan prematur' },
        { title: 'Kejang atau penurunan kesadaran', desc: 'Kondisi gawat darurat 119' }
      ]
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuHeader(headerEl, {
      title: 'Tanda Bahaya Kehamilan',
      subtitle: 'Deteksi dini & pelaporan cepat ke Bidan',
      backHref: '../kehamilan/index.html'
    });
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'kehamilan');

    var activeMode = 'check'; // 'check' | 'learn' | 'sent'
    var activeTm = 2;
    var selectedIndices = [1, 2]; // Pre-select 2 realistic items for instant clarity, toggleable

    var topControls = document.getElementById('danger-top-controls');
    var panelCheck = document.getElementById('panel-danger-check');
    var panelLearn = document.getElementById('panel-danger-learn');
    var panelSent = document.getElementById('panel-danger-sent');

    function renderAll() {
      var data = SYMPTOMS_BY_TM[activeTm];

      document.querySelectorAll('.mode-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-mode') === activeMode);
      });
      document.querySelectorAll('.tab-pill[data-tm]').forEach(function (b) {
        b.classList.toggle('is-active', parseInt(b.getAttribute('data-tm'), 10) === activeTm);
      });

      if (activeMode === 'sent') {
        topControls.classList.add('is-hidden');
        panelCheck.classList.add('is-hidden');
        panelLearn.classList.add('is-hidden');
        panelSent.classList.remove('is-hidden');
        window.GSUI.renderIbuHeader(headerEl, {
          title: 'Laporan Terkirim',
          subtitle: 'Terhubung ke Portal Bidan Lestari',
          backHref: '../kehamilan/index.html'
        });
        return;
      }

      topControls.classList.remove('is-hidden');
      panelSent.classList.add('is-hidden');
      panelCheck.classList.toggle('is-hidden', activeMode !== 'check');
      panelLearn.classList.toggle('is-hidden', activeMode !== 'learn');

      window.GSUI.renderIbuHeader(headerEl, {
        title: activeMode === 'learn' ? 'Kenali Tanda Bahaya' : 'Tanda Bahaya Kehamilan',
        subtitle: activeMode === 'learn' ? 'Panduan Buku KIA per Trimester' : 'Deteksi dini & pelaporan cepat ke Bidan',
        backHref: '../kehamilan/index.html'
      });

      document.getElementById('tm-range-label').textContent = data.range;
      document.getElementById('learn-heading').textContent = '6 Tanda Bahaya Trimester ' + data.roman;
      document.getElementById('learn-range-label').textContent = data.range;

      // Render Checklist
      var listEl = document.getElementById('symptom-checklist');
      listEl.innerHTML = data.items.map(function (item, idx) {
        var isChecked = selectedIndices.indexOf(idx) !== -1;
        return (
          '<button type="button" class="symptom-item' + (isChecked ? ' is-checked' : '') + '" data-idx="' + idx + '">' +
            '<span class="symptom-dot">&#10003;</span>' +
            '<span>' + window.GSUI.escapeHTML(item.title) + '</span>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('.symptom-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var i = parseInt(btn.getAttribute('data-idx'), 10);
          var pos = selectedIndices.indexOf(i);
          if (pos === -1) selectedIndices.push(i);
          else selectedIndices.splice(pos, 1);
          renderAll();
        });
      });

      // Evaluation Alert Box
      var evalBox = document.getElementById('danger-eval-box');
      var evalTitle = document.getElementById('danger-eval-title');
      var evalDesc = document.getElementById('danger-eval-desc');
      if (selectedIndices.length > 0) {
        evalBox.classList.add('is-alert');
        evalTitle.textContent = 'Segera Hubungi Bidan! (' + selectedIndices.length + ' gejala dipilih)';
        evalDesc.textContent = 'Tanda bahaya Trimester ' + data.roman + ' terdeteksi. Kirim laporan sekarang ke Bidan Lestari atau hubungi 119 bila darurat.';
      } else {
        evalBox.classList.remove('is-alert');
        evalTitle.textContent = 'Tidak ada gejala bahaya yang dipilih';
        evalDesc.textContent = 'Pilih salah satu keluhan di atas apabila Ibu mengalaminya hari ini.';
      }

      // Render Learn List
      var learnList = document.getElementById('learn-cards-list');
      learnList.innerHTML = data.items.map(function (item) {
        return (
          '<div class="learn-card-item">' +
            '<span class="learn-x-badge">&#10005;</span>' +
            '<div>' +
              '<div class="learn-item-title">' + window.GSUI.escapeHTML(item.title) + '</div>' +
              '<div class="learn-item-desc">' + window.GSUI.escapeHTML(item.desc) + '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    document.querySelectorAll('.mode-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeMode = btn.getAttribute('data-mode');
        renderAll();
      });
    });

    document.querySelectorAll('.tab-pill[data-tm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTm = parseInt(btn.getAttribute('data-tm'), 10);
        selectedIndices = [];
        renderAll();
      });
    });

    var switchCheckBtn = document.getElementById('btn-switch-to-check');
    if (switchCheckBtn) {
      switchCheckBtn.addEventListener('click', function () {
        activeMode = 'check';
        renderAll();
      });
    }

    var submitBtn = document.getElementById('btn-submit-danger');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (selectedIndices.length === 0) {
          window.GSUI.showToast('Pilih minimal 1 gejala yang dialami Ibu sebelum mengirim laporan.', 'error');
          return;
        }

        var db = window.GSStore.getDB();
        var data = SYMPTOMS_BY_TM[activeTm];
        var chosenSymptoms = selectedIndices.map(function (i) {
          return data.items[i].title;
        });
        var extraNote = document.getElementById('danger-extra-note').value.trim();
        var code = 'KIA-2026-' + String(Math.floor(100 + Math.random() * 899));

        var reportObj = {
          id: 'dr_' + Date.now(),
          reportCode: code,
          motherId: 'm1',
          motherName: db.ibuProfile.name,
          phone: db.ibuProfile.phone,
          trimester: activeTm,
          weeks: db.pregnancy.weeks,
          symptoms: chosenSymptoms,
          notes: extraNote || 'Dilaporkan langsung dari aplikasi Buku KIA Digital Ibu.',
          severity: chosenSymptoms.length >= 2 ? 'Darurat' : 'Pantau',
          status: 'Menunggu Tindak Lanjut Bidan',
          createdAt: 'Baru saja',
          bidanResponse: 'Laporan diterima sistem, menunggu arahan Bidan Lestari.'
        };

        db.dangerReports.unshift(reportObj);
        db.bidanNotifications.unshift({
          id: 'bn_' + Date.now(),
          category: 'Darurat',
          severity: 'Tinggi',
          title: 'Laporan Tanda Bahaya: ' + db.ibuProfile.name + ' (' + code + ')',
          body: 'Melaporkan ' + chosenSymptoms.length + ' gejala Trimester ' + data.roman + ': ' + chosenSymptoms.join('; '),
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../tindak-lanjut/index.html'
        });

        // Update mother risk status in Bidan registry
        var mRef = db.mothers.filter(function (m) { return m.id === 'm1'; })[0];
        if (mRef) {
          mRef.riskStatus = chosenSymptoms.length >= 2 ? 'Risiko Tinggi' : 'Pantau';
        }
        db.pregnancy.riskStatus = chosenSymptoms.length >= 2 ? 'Risiko Tinggi' : 'Pantau';

        window.GSStore.saveDB(db);

        document.getElementById('sent-report-code').textContent = code + ' · Dikirim ke Bidan Lestari';
        document.getElementById('sent-symptoms-summary').textContent = 'Gejala dilaporkan: ' + chosenSymptoms.join(', ');
        activeMode = 'sent';
        renderAll();
        window.GSUI.showToast('Laporan berhasil dikirim ke Bidan Lestari!');
      });
    }

    renderAll();
  });
})();
