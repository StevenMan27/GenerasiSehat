/* Generasi Sehat — Bidan Persetujuan Ubah Jadwal Logic (bidan/pengajuan-jadwal/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var activeFilter = 'Menunggu';
    var selectedId = null;

    function refreshShell() {
      window.GSUI.renderBidanShell({
        active: 'pengajuan-jadwal',
        title: 'Persetujuan Ubah Jadwal Imunisasi'
      });
    }

    function renderAll() {
      refreshShell();
      var db = window.GSStore.getDB();

      var pendingCnt = db.rescheduleRequests.filter(function (r) { return r.status === 'Menunggu'; }).length;
      document.querySelectorAll('.pj-tab').forEach(function (tab) {
        var st = tab.getAttribute('data-st');
        if (st === 'Menunggu') {
          tab.textContent = 'Menunggu (' + pendingCnt + ')';
        }
        tab.classList.toggle('is-active', st === activeFilter);
      });

      var filtered = db.rescheduleRequests.filter(function (r) {
        return activeFilter === 'Semua' || r.status === activeFilter;
      });

      var listEl = document.getElementById('pj-request-list');
      var detailEl = document.getElementById('pj-detail-panel');

      if (filtered.length === 0) {
        listEl.innerHTML = '<p class="pj-req-sub">Tidak ada pengajuan dengan status "' + activeFilter + '".</p>';
        detailEl.innerHTML = '<p class="pj-req-sub">Pilih salah satu pengajuan dari daftar di sebelah kiri untuk meninjau detail perubahan jadwal.</p>';
        return;
      }

      var current = filtered.filter(function (r) { return r.id === selectedId; })[0] || filtered[0];
      selectedId = current.id;

      listEl.innerHTML = filtered.map(function (r) {
        var bCls = r.status === 'Disetujui' ? 'badge-green' : (r.status === 'Ditolak' ? 'badge-red' : 'badge-amber');
        var selCls = r.id === selectedId ? ' is-selected' : '';
        return (
          '<button type="button" class="pj-req-item' + selCls + '" data-id="' + r.id + '">' +
            '<div>' +
              '<div class="pj-req-name">' + window.GSUI.escapeHTML(r.childName) + '</div>' +
              '<div class="pj-req-sub">Ibu ' + window.GSUI.escapeHTML(r.motherName) + ' &bull; ' + window.GSUI.escapeHTML(r.vaccine) + '</div>' +
              '<div class="pj-req-date">Usulan: ' + window.GSUI.formatDateIndo(r.newDate) + ' &middot; ' + window.GSUI.escapeHTML(r.newTime) + '</div>' +
            '</div>' +
            '<span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(r.status) + '</span>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('.pj-req-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedId = btn.getAttribute('data-id');
          renderAll();
        });
      });

      // Render Detail Panel
      var statusBadgeCls = current.status === 'Disetujui' ? 'badge-green' : (current.status === 'Ditolak' ? 'badge-red' : 'badge-amber');
      var decisionControlsHTML = current.status === 'Menunggu'
        ? '<div class="form-group">' +
            '<label for="pj-reply-note" class="form-label">Catatan Balasan Bidan untuk Ibu</label>' +
            '<textarea id="pj-reply-note" class="form-textarea" placeholder="Contoh: Disetujui Bu, mohon hadir 15 menit sebelumnya membawa Buku KIA.">' + window.GSUI.escapeHTML(current.bidanReply || '') + '</textarea>' +
          '</div>' +
          '<div class="pj-decision-btns">' +
            '<button type="button" id="btn-reject-req" class="btn btn-danger-outline">Tolak Pengajuan</button>' +
            '<button type="button" id="btn-approve-req" class="btn btn-primary">Setujui Jadwal Baru</button>' +
          '</div>'
        : '<div class="pj-reason-box"><strong>Catatan Keputusan Bidan:</strong>' + window.GSUI.escapeHTML(current.bidanReply || 'Telah diproses oleh Bidan wilayah.') + '</div>';

      detailEl.innerHTML =
        '<div class="pj-detail-head">' +
          '<div>' +
            '<h2 class="pj-panel-title">Detail Pengajuan Ubah Jadwal</h2>' +
            '<p class="pj-req-sub">' + window.GSUI.escapeHTML(current.childName) + ' (Ibu ' + window.GSUI.escapeHTML(current.motherName) + ' &middot; ' + window.GSUI.escapeHTML(current.phone) + ')</p>' +
          '</div>' +
          '<span class="badge ' + statusBadgeCls + '">' + window.GSUI.escapeHTML(current.status) + '</span>' +
        '</div>' +

        '<div class="pj-compare-grid">' +
          '<div class="pj-date-box">' +
            '<div class="pj-date-tag">Jadwal Semula</div>' +
            '<div class="pj-date-val">' + window.GSUI.formatDateIndo(current.oldDate) + '</div>' +
            '<div class="pj-date-time">' + window.GSUI.escapeHTML(current.oldTime + ' · ' + current.vaccine) + '</div>' +
          '</div>' +
          '<div class="pj-arrow">&rarr;</div>' +
          '<div class="pj-date-box is-new">' +
            '<div class="pj-date-tag">Jadwal Diajukan Ibu</div>' +
            '<div class="pj-date-val">' + window.GSUI.formatDateIndo(current.newDate) + '</div>' +
            '<div class="pj-date-time">' + window.GSUI.escapeHTML(current.newTime + ' · ' + current.posyandu) + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="pj-reason-box">' +
          '<strong>Alasan Perubahan (' + window.GSUI.escapeHTML(current.reason) + '):</strong>' +
          window.GSUI.escapeHTML(current.notes) +
        '</div>' +

        '<div class="pj-quota-list">' +
          '<div><span class="pj-quota-ok">&#10003;</span> ' + window.GSUI.escapeHTML(current.quotaInfo) + '</div>' +
          '<div><span class="pj-quota-ok">&#10003;</span> Stok vaksin ' + window.GSUI.escapeHTML(current.vaccine) + ' tersedia di cold-chain Puskesmas Balige</div>' +
        '</div>' +

        decisionControlsHTML;

      var approveBtn = document.getElementById('btn-approve-req');
      var rejectBtn = document.getElementById('btn-reject-req');

      if (approveBtn) {
        approveBtn.addEventListener('click', function () {
          handleDecision(current.id, 'Disetujui');
        });
      }
      if (rejectBtn) {
        rejectBtn.addEventListener('click', function () {
          handleDecision(current.id, 'Ditolak');
        });
      }
    }

    function handleDecision(reqId, newStatus) {
      var replyEl = document.getElementById('pj-reply-note');
      var replyText = replyEl ? replyEl.value.trim() : '';

      var db = window.GSStore.getDB();
      var req = db.rescheduleRequests.filter(function (r) { return r.id === reqId; })[0];
      if (!req) return;

      req.status = newStatus;
      req.bidanReply = replyText || (newStatus === 'Disetujui'
        ? 'Jadwal pengganti disetujui Bidan Lestari. Silakan hadir membawa Buku KIA.'
        : 'Mohon maaf kuota penuh, silakan pilih tanggal sesi Posyandu berikutnya.');

      if (newStatus === 'Disetujui') {
        var linkedSch = db.schedules.filter(function (s) { return s.id === req.scheduleId; })[0];
        if (linkedSch) {
          linkedSch.date = req.newDate;
          linkedSch.time = req.newTime;
          linkedSch.status = 'Terjadwal';
        }
      }

      // Notify Ibu if Nadia/Rehani
      if (req.motherName.indexOf('Rehani') !== -1 || req.scheduleId === 'sch1' || req.scheduleId === 'sch2' || req.scheduleId === 'sch3') {
        db.ibuNotifications.unshift({
          id: 'in_dec_' + Date.now(),
          category: 'Imunisasi',
          type: newStatus === 'Disetujui' ? 'success' : 'danger',
          title: 'Pengajuan Ubah Jadwal ' + newStatus + ' (' + req.vaccine + ')',
          body: req.bidanReply + ' Jadwal: ' + window.GSUI.formatDateIndo(req.newDate) + ' pukul ' + req.newTime + '.',
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../jadwal/index.html'
        });
      }

      window.GSStore.saveDB(db);
      renderAll();
      window.GSUI.showToast('Pengajuan ubah jadwal berhasil ' + newStatus.toLowerCase() + ' & disinkronkan ke Ibu!');
    }

    document.querySelectorAll('.pj-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-st');
        selectedId = null;
        renderAll();
      });
    });

    renderAll();
  });
})();
