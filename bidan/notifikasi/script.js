/* Generasi Sehat — Bidan Pusat Notifikasi Logic (bidan/notifikasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var activeCat = 'Semua';
    var selectedId = null;

    function renderAll() {
      window.GSUI.renderBidanShell({
        active: 'notifikasi',
        title: 'Pusat Notifikasi Bidan'
      });

      var db = window.GSStore.getDB();
      var items = db.bidanNotifications.filter(function (n) {
        return activeCat === 'Semua' || n.category === activeCat;
      });

      var listEl = document.getElementById('bn-list');
      var detailEl = document.getElementById('bn-detail');

      if (items.length === 0) {
        listEl.innerHTML = '<p class="bn-item-time">Tidak ada notifikasi pada kategori ini.</p>';
        detailEl.innerHTML = '<p class="bn-item-time">Pilih notifikasi untuk melihat detail tindakan.</p>';
        return;
      }

      var current = items.filter(function (n) { return n.id === selectedId; })[0] || items[0];
      selectedId = current.id;

      listEl.innerHTML = items.map(function (n) {
        var bCls = n.severity === 'Tinggi' ? 'badge-red' : (n.severity === 'Sedang' ? 'badge-amber' : 'badge-green');
        var cls = 'bn-item' + (n.unread ? ' is-unread' : '') + (n.id === selectedId ? ' is-selected' : '');
        return (
          '<button type="button" class="' + cls + '" data-id="' + n.id + '">' +
            '<div>' +
              '<div class="bn-item-title">' + window.GSUI.escapeHTML(n.title) + '</div>' +
              '<div class="bn-item-time">' + window.GSUI.escapeHTML(n.timeLabel + ' · ' + n.category) + '</div>' +
            '</div>' +
            '<span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(n.severity) + '</span>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('.bn-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedId = btn.getAttribute('data-id');
          var fresh = window.GSStore.getDB();
          fresh.bidanNotifications.forEach(function (x) {
            if (x.id === selectedId) x.unread = false;
          });
          window.GSStore.saveDB(fresh);
          renderAll();
        });
      });

      detailEl.innerHTML =
        '<h2 class="bn-title">' + window.GSUI.escapeHTML(current.title) + '</h2>' +
        '<span class="badge badge-blue">' + window.GSUI.escapeHTML(current.category + ' · ' + current.timeLabel) + '</span>' +
        '<div class="bn-detail-alert' + (current.severity === 'Tinggi' ? ' is-high' : '') + '">' +
          window.GSUI.escapeHTML(current.body) +
        '</div>' +
        '<div class="bn-detail-btns">' +
          '<a href="' + window.GSUI.escapeHTML(current.targetHref || '../dashboard/index.html') + '" class="' + (current.severity === 'Tinggi' ? 'btn btn-danger btn-block' : 'btn btn-primary btn-block') + '">Buka Halaman Tindakan Terkait &rarr;</a>' +
          '<button type="button" id="btn-del-one-bn" class="btn btn-ghost btn-sm btn-block">Arsipkan Notifikasi Ini</button>' +
        '</div>';

      document.getElementById('btn-del-one-bn').addEventListener('click', function () {
        var fresh = window.GSStore.getDB();
        fresh.bidanNotifications = fresh.bidanNotifications.filter(function (x) { return x.id !== current.id; });
        selectedId = null;
        window.GSStore.saveDB(fresh);
        renderAll();
        window.GSUI.showToast('Notifikasi diarsipkan.');
      });
    }

    document.querySelectorAll('.bn-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-cat');
        selectedId = null;
        document.querySelectorAll('.bn-pill').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderAll();
      });
    });

    document.getElementById('btn-mark-all-bidan-read').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      db.bidanNotifications.forEach(function (n) { n.unread = false; });
      window.GSStore.saveDB(db);
      renderAll();
      window.GSUI.showToast('Semua notifikasi Bidan ditandai sudah dibaca.');
    });

    renderAll();
  });
})();
