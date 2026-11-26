/* Generasi Sehat — Ibu Notifikasi Logic (ibu/notifikasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  var CATS = ['Semua', 'Imunisasi', 'Kehamilan', 'Laporan'];

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'beranda');

    var activeCat = 'Semua';

    function renderNotifs() {
      var db = window.GSStore.getDB();
      var unreadCount = db.ibuNotifications.filter(function (n) { return n.unread; }).length;

      window.GSUI.renderIbuHeader(headerEl, {
        title: 'Notifikasi',
        subtitle: unreadCount + ' pesan belum dibaca',
        backHref: '../dashboard/index.html'
      });

      var tabsEl = document.getElementById('notif-filter-tabs');
      tabsEl.innerHTML = CATS.map(function (c) {
        var label = c === 'Semua' ? 'Semua (' + db.ibuNotifications.length + ')' : c;
        var cls = 'tab-pill' + (c === activeCat ? ' is-active' : '');
        return '<button type="button" class="' + cls + '" data-cat="' + c + '">' + label + '</button>';
      }).join('');

      tabsEl.querySelectorAll('.tab-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.getAttribute('data-cat');
          renderNotifs();
        });
      });

      var items = db.ibuNotifications.filter(function (n) {
        return activeCat === 'Semua' || n.category === activeCat;
      });

      var listEl = document.getElementById('ibu-notif-list');
      if (items.length === 0) {
        listEl.innerHTML = '<div class="card"><p class="notif-desc">Belum ada notifikasi pada kategori ini.</p></div>';
        return;
      }

      listEl.innerHTML = items.map(function (n) {
        var iconTxt = n.type === 'success' ? '&#10003;' : (n.type === 'danger' ? '!' : (n.type === 'warning' ? 'H-7' : 'KIA'));
        var dotHTML = n.unread ? '<span class="unread-blue-dot" aria-label="Belum dibaca"></span>' : '';
        return (
          '<button type="button" class="notif-card hover-lift' + (n.unread ? ' is-unread' : '') + '" data-id="' + n.id + '">' +
            '<span class="notif-type-icon is-' + (n.type || 'info') + '">' + iconTxt + '</span>' +
            '<div class="notif-body-wrap">' +
              '<div class="notif-title">' + window.GSUI.escapeHTML(n.title) + '</div>' +
              '<p class="notif-desc">' + window.GSUI.escapeHTML(n.body) + '</p>' +
              '<span class="notif-time">' + window.GSUI.escapeHTML(n.timeLabel) + '</span>' +
            '</div>' +
            dotHTML +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('.notif-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var fresh = window.GSStore.getDB();
          var targetUrl = '';
          fresh.ibuNotifications.forEach(function (item) {
            if (item.id === id) {
              item.unread = false;
              targetUrl = item.targetHref || '';
            }
          });
          window.GSStore.saveDB(fresh);
          if (targetUrl) {
            window.location.href = targetUrl;
          } else {
            renderNotifs();
          }
        });
      });
    }

    document.getElementById('btn-mark-all-ibu-read').addEventListener('click', function () {
      var db = window.GSStore.getDB();
      db.ibuNotifications.forEach(function (n) { n.unread = false; });
      window.GSStore.saveDB(db);
      renderNotifs();
      window.GSUI.showToast('Semua notifikasi telah ditandai sudah dibaca.');
    });

    renderNotifs();
  });
})();
