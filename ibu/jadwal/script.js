/* Generasi Sehat — Ibu Jadwal Imunisasi Logic (ibu/jadwal/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'jadwal');

    var panels = {
      main: document.getElementById('jadwal-view-main'),
      reschedule: document.getElementById('jadwal-view-reschedule'),
      guide: document.getElementById('jadwal-view-guide')
    };

    var tabBtns = document.querySelectorAll('.tab-pill[data-view]');
    var titles = {
      main: { title: 'Pengingat Imunisasi', sub: 'Jadwal vaksinasi buah hati & pengingat aktif' },
      reschedule: { title: 'Ubah Jadwal Imunisasi', sub: 'Ajukan tanggal pengganti ke Bidan wilayah' },
      guide: { title: 'Panduan Vaksin Anak', sub: 'Edukasi manfaat vaksin & perawatan pasca suntik' }
    };

    function setActiveView(viewKey) {
      Object.keys(panels).forEach(function (k) {
        if (panels[k]) panels[k].classList.toggle('is-hidden', k !== viewKey);
      });
      tabBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-view') === viewKey);
      });
      var meta = titles[viewKey] || titles.main;
      window.GSUI.renderIbuHeader(headerEl, {
        title: meta.title,
        subtitle: meta.sub,
        backHref: viewKey === 'main' ? '' : '../jadwal/index.html'
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActiveView(btn.getAttribute('data-view'));
      });
    });

    // Check URL query param (?mode=reschedule or ?mode=guide)
    var params = new URLSearchParams(window.location.search);
    var initialMode = params.get('mode');
    if (initialMode === 'reschedule' || initialMode === 'guide') {
      setActiveView(initialMode);
    } else {
      setActiveView('main');
    }

    var showCompleted = false;
    var selectedDate = '2026-12-05';
    var selectedTime = '09.00 WIB';
    var selectedReason = 'Sedang berhalangan';

    var DATE_OPTIONS = [
      { day: 'Rab', num: '02', iso: '2026-12-02' },
      { day: 'Kam', num: '05', iso: '2026-12-05' },
      { day: 'Sab', num: '07', iso: '2026-12-07' },
      { day: 'Rab', num: '09', iso: '2026-12-09' },
      { day: 'Sab', num: '12', iso: '2026-12-12' }
    ];
    var TIME_OPTIONS = ['08.30 WIB', '09.00 WIB', '10.00 WIB', '11.00 WIB'];
    var REASON_OPTIONS = ['Sedang berhalangan', 'Anak kurang sehat', 'Bepergian luar kota', 'Lainnya'];

    function renderMainSchedule() {
      var db = window.GSStore.getDB();
      var mySchedules = db.schedules.filter(function (s) {
        return s.motherId === 'm1';
      });
      var activeSchedules = mySchedules.filter(function (s) {
        return showCompleted ? true : s.status !== 'Selesai';
      });

      var prioEl = document.getElementById('priority-schedule-card');
      var topItem = mySchedules.filter(function (s) { return s.status !== 'Selesai'; })[0] || mySchedules[0];

      if (prioEl && topItem) {
        prioEl.innerHTML =
          '<span class="badge badge-amber">Tindakan Penting</span>' +
          '<div class="priority-title">' + window.GSUI.escapeHTML(topItem.vaccine) + '</div>' +
          '<div class="priority-sub">Untuk ' + window.GSUI.escapeHTML(topItem.childName) + ' &middot; ' + window.GSUI.escapeHTML(topItem.location) + '</div>' +
          '<div class="priority-datetime">' + window.GSUI.formatDateIndo(topItem.date) + ' &bull; ' + window.GSUI.escapeHTML(topItem.time) + '</div>' +
          '<div class="priority-btn-row">' +
            '<button type="button" id="btn-prio-guide" class="btn btn-outline btn-sm">Panduan Vaksin</button>' +
            '<button type="button" id="btn-prio-reschedule" class="btn btn-primary btn-sm" data-sch="' + topItem.id + '">Ubah Jadwal</button>' +
          '</div>';

        document.getElementById('btn-prio-guide').addEventListener('click', function () {
          setActiveView('guide');
        });
        document.getElementById('btn-prio-reschedule').addEventListener('click', function () {
          populateRescheduleForm(topItem.id);
          setActiveView('reschedule');
        });
      }

      var listEl = document.getElementById('ibu-schedule-list');
      if (listEl) {
        listEl.innerHTML = activeSchedules.map(function (s) {
          var badgeCls = s.status === 'Terlambat' ? 'badge-red' : (s.status === 'Selesai' ? 'badge-green' : 'badge-amber');
          var pendingReq = db.rescheduleRequests.filter(function (r) {
            return r.scheduleId === s.id && r.status === 'Menunggu';
          })[0];

          var pendingHTML = pendingReq
            ? '<div class="vax-pending-note">Menunggu persetujuan Bidan ke tanggal ' + window.GSUI.formatDateIndo(pendingReq.newDate) + ' (' + window.GSUI.escapeHTML(pendingReq.newTime) + ')</div>'
            : '';

          var actionHTML = s.status !== 'Selesai'
            ? '<div class="vax-item-actions">' +
                '<button type="button" class="btn btn-outline btn-sm btn-item-reschedule" data-sch="' + s.id + '">Ajukan Ubah Jadwal</button>' +
              '</div>'
            : '';

          return (
            '<div class="vax-list-item hover-lift">' +
              '<div class="vax-list-top">' +
                '<div>' +
                  '<div class="vax-list-name">' + window.GSUI.escapeHTML(s.vaccine) + '</div>' +
                  '<div class="vax-list-meta">' + window.GSUI.escapeHTML(s.childName) + ' &bull; ' + window.GSUI.formatDateIndo(s.date) + ' &middot; ' + window.GSUI.escapeHTML(s.time) + '</div>' +
                '</div>' +
                '<span class="badge ' + badgeCls + '">' + window.GSUI.escapeHTML(s.status) + '</span>' +
              '</div>' +
              pendingHTML +
              actionHTML +
            '</div>'
          );
        }).join('');

        listEl.querySelectorAll('.btn-item-reschedule').forEach(function (btn) {
          btn.addEventListener('click', function () {
            populateRescheduleForm(btn.getAttribute('data-sch'));
            setActiveView('reschedule');
          });
        });
      }

      // Switches state
      var swWa = document.getElementById('sw-wa-ibu');
      var swApp = document.getElementById('sw-app-ibu');
      if (swWa) swWa.checked = !!db.ibuProfile.whatsappReminder;
      if (swApp) swApp.checked = !!db.ibuProfile.appNotification;
    }

    function populateRescheduleForm(preferredId) {
      var db = window.GSStore.getDB();
      var selectEl = document.getElementById('res-select-schedule');
      var metaEl = document.getElementById('res-current-meta');
      var badgeEl = document.getElementById('res-current-badge');

      var candidates = db.schedules.filter(function (s) {
        return s.motherId === 'm1' && s.status !== 'Selesai';
      });

      if (selectEl) {
        selectEl.innerHTML = candidates.map(function (c) {
          var sel = c.id === preferredId ? ' selected' : '';
          return '<option value="' + c.id + '"' + sel + '>' + window.GSUI.escapeHTML(c.vaccine + ' — ' + c.childName) + '</option>';
        }).join('');

        var updateCurrentMeta = function () {
          var chosen = candidates.filter(function (c) { return c.id === selectEl.value; })[0] || candidates[0];
          if (!chosen) return;
          if (metaEl) metaEl.textContent = 'Jadwal asal: ' + window.GSUI.formatDateIndo(chosen.date) + ' · ' + chosen.time + ' (' + chosen.location + ')';
          if (badgeEl) {
            badgeEl.textContent = chosen.status;
            badgeEl.className = 'badge ' + (chosen.status === 'Terlambat' ? 'badge-red' : 'badge-amber');
          }
        };

        selectEl.onchange = updateCurrentMeta;
        updateCurrentMeta();
      }
    }

    function renderRescheduleChips() {
      var dateGrid = document.getElementById('date-chips-grid');
      var timeGrid = document.getElementById('time-chips-grid');
      var reasonWrap = document.getElementById('reason-chips-wrap');

      if (dateGrid) {
        dateGrid.innerHTML = DATE_OPTIONS.map(function (d) {
          var cls = 'date-chip' + (d.iso === selectedDate ? ' is-selected' : '');
          return (
            '<button type="button" class="' + cls + '" data-iso="' + d.iso + '">' +
              '<span class="date-chip-day">' + d.day + '</span>' +
              '<span class="date-chip-num">' + d.num + '</span>' +
            '</button>'
          );
        }).join('');

        dateGrid.querySelectorAll('.date-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedDate = btn.getAttribute('data-iso');
            renderRescheduleChips();
          });
        });
      }

      if (timeGrid) {
        timeGrid.innerHTML = TIME_OPTIONS.map(function (t) {
          var cls = 'time-chip' + (t === selectedTime ? ' is-selected' : '');
          return '<button type="button" class="' + cls + '" data-time="' + t + '">' + t.replace(' WIB', '') + '</button>';
        }).join('');

        timeGrid.querySelectorAll('.time-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedTime = btn.getAttribute('data-time');
            renderRescheduleChips();
          });
        });
      }

      if (reasonWrap) {
        reasonWrap.innerHTML = REASON_OPTIONS.map(function (r) {
          var cls = 'reason-chip' + (r === selectedReason ? ' is-selected' : '');
          return '<button type="button" class="' + cls + '" data-reason="' + r + '">' + r + '</button>';
        }).join('');

        reasonWrap.querySelectorAll('.reason-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedReason = btn.getAttribute('data-reason');
            renderRescheduleChips();
          });
        });
      }
    }

    // Filter completed toggle
    var filterBtn = document.getElementById('btn-filter-toggle');
    if (filterBtn) {
      filterBtn.addEventListener('click', function () {
        showCompleted = !showCompleted;
        filterBtn.textContent = showCompleted ? 'Sembunyikan Selesai' : 'Tampilkan Semua';
        renderMainSchedule();
      });
    }

    // Save Reminder Switch Preferences
    ['sw-wa-ibu', 'sw-app-ibu'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', function () {
          var db = window.GSStore.getDB();
          db.ibuProfile.whatsappReminder = document.getElementById('sw-wa-ibu').checked;
          db.ibuProfile.appNotification = document.getElementById('sw-app-ibu').checked;
          window.GSStore.saveDB(db);
          window.GSUI.showToast('Preferensi pengingat imunisasi berhasil diperbarui.');
        });
      }
    });

    // Submit Reschedule Request -> Syncs directly to Bidan's Pengajuan Jadwal!
    var resForm = document.getElementById('form-ibu-reschedule');
    var cancelResBtn = document.getElementById('btn-cancel-reschedule');

    if (cancelResBtn) {
      cancelResBtn.addEventListener('click', function () {
        setActiveView('main');
      });
    }

    if (resForm) {
      resForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var db = window.GSStore.getDB();
        var schId = document.getElementById('res-select-schedule').value;
        var notes = document.getElementById('res-notes').value.trim();
        var sch = db.schedules.filter(function (s) { return s.id === schId; })[0];
        if (!sch) return;

        var newReq = {
          id: 'req_' + Date.now(),
          scheduleId: sch.id,
          childName: sch.childName,
          motherName: sch.motherName,
          phone: sch.phone,
          vaccine: sch.vaccine,
          oldDate: sch.date,
          oldTime: sch.time,
          newDate: selectedDate,
          newTime: selectedTime,
          reason: selectedReason,
          notes: notes || 'Diajukan melalui Buku KIA Digital Ibu.',
          posyandu: sch.location,
          quotaInfo: 'Kuota sesi tersedia (Posyandu Melati)',
          status: 'Menunggu',
          bidanReply: '',
          createdAt: 'Baru saja'
        };

        // Replace existing pending request for same schedule or unshift new
        db.rescheduleRequests = db.rescheduleRequests.filter(function (r) {
          return !(r.scheduleId === sch.id && r.status === 'Menunggu');
        });
        db.rescheduleRequests.unshift(newReq);

        db.bidanNotifications.unshift({
          id: 'bn_' + Date.now(),
          category: 'Jadwal',
          severity: 'Sedang',
          title: 'Pengajuan Ubah Jadwal — ' + sch.childName,
          body: 'Ibu ' + sch.motherName + ' mengajukan ubah jadwal ' + sch.vaccine + ' ke ' + window.GSUI.formatDateIndo(selectedDate) + ' (' + selectedTime + ').',
          timeLabel: 'Baru saja',
          unread: true,
          targetHref: '../pengajuan-jadwal/index.html'
        });

        window.GSStore.saveDB(db);
        document.getElementById('res-notes').value = '';
        renderMainSchedule();
        setActiveView('main');
        window.GSUI.showToast('Pengajuan ubah jadwal terkirim ke Bidan Lestari!');
      });
    }

    // Guide Actions
    var saveGuideBtn = document.getElementById('btn-save-guide');
    var readGuideBtn = document.getElementById('btn-mark-guide-read');
    if (saveGuideBtn) {
      saveGuideBtn.addEventListener('click', function () {
        var db = window.GSStore.getDB();
        var art = db.articles.filter(function (a) { return a.id === 'art2'; })[0];
        if (art) art.bookmarked = true;
        window.GSStore.saveDB(db);
        window.GSUI.showToast('Panduan vaksin disimpan ke Bacaan Tersimpan.');
      });
    }
    if (readGuideBtn) {
      readGuideBtn.addEventListener('click', function () {
        var db = window.GSStore.getDB();
        var art = db.articles.filter(function (a) { return a.id === 'art2'; })[0];
        if (art) art.read = true;
        window.GSStore.saveDB(db);
        window.GSUI.showToast('Panduan ditandai sudah dibaca.');
        setActiveView('main');
      });
    }

    renderMainSchedule();
    populateRescheduleForm();
    renderRescheduleChips();
  });
})();
