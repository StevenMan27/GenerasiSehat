/* Generasi Sehat — Bidan Kelola Konten Edukasi Logic (bidan/edukasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('bidan') : null;
  if (!session) return;

  document.addEventListener('DOMContentLoaded', function () {
    var selectedArtId = null;
    var editingArtId = null;
    var searchInput = document.getElementById('ek-search');
    var catFilter = document.getElementById('ek-cat-filter');

    var listView = document.getElementById('edu-admin-list-view');
    var editorView = document.getElementById('edu-admin-editor-view');
    var delModal = document.getElementById('modal-delete-article');

    window.GSUI.renderBidanShell({
      active: 'edukasi',
      title: 'Manajemen Konten Edukasi KIA',
      onSearch: function (q) {
        searchInput.value = q;
        renderList();
      }
    });

    function showMode(mode) {
      listView.classList.toggle('is-hidden', mode !== 'list');
      editorView.classList.toggle('is-hidden', mode !== 'editor');
    }

    function renderList() {
      var db = window.GSStore.getDB();
      var total = db.articles.length;
      var pub = db.articles.filter(function (a) { return a.status === 'Dipublikasikan'; }).length;
      var draft = total - pub;
      var totalViews = db.articles.reduce(function (acc, a) { return acc + (a.views || 0); }, 0);

      document.getElementById('ek-kpi-total').textContent = String(total);
      document.getElementById('ek-kpi-pub').textContent = String(pub);
      document.getElementById('ek-kpi-draft').textContent = String(draft);
      document.getElementById('ek-kpi-views').textContent = String(totalViews);

      var q = searchInput.value.trim().toLowerCase();
      var cat = catFilter.value;

      var rows = db.articles.filter(function (a) {
        if (cat !== 'Semua' && a.category !== cat) return false;
        if (q) {
          return (a.title + ' ' + a.summary + ' ' + a.category).toLowerCase().indexOf(q) !== -1;
        }
        return true;
      });

      var tbody = document.getElementById('ek-tbody');
      var sideEl = document.getElementById('ek-side-preview');

      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Tidak ada artikel edukasi yang cocok.</td></tr>';
        sideEl.innerHTML = '<p class="ek-side-p">Pilih atau tambahkan artikel baru.</p>';
        return;
      }

      var current = rows.filter(function (a) { return a.id === selectedArtId; })[0] || rows[0];
      selectedArtId = current.id;

      tbody.innerHTML = rows.map(function (a) {
        var bCls = a.status === 'Dipublikasikan' ? 'badge-green' : 'badge-amber';
        var selCls = a.id === selectedArtId ? 'is-selected' : '';
        return (
          '<tr class="' + selCls + '" data-id="' + a.id + '">' +
            '<td><strong>' + window.GSUI.escapeHTML(a.title) + '</strong></td>' +
            '<td><span class="badge badge-blue">' + window.GSUI.escapeHTML(a.category) + '</span></td>' +
            '<td>' + a.readMinutes + ' mnt</td>' +
            '<td><span class="badge ' + bCls + '">' + window.GSUI.escapeHTML(a.status) + '</span></td>' +
          '</tr>'
        );
      }).join('');

      tbody.querySelectorAll('tr[data-id]').forEach(function (tr) {
        tr.addEventListener('click', function () {
          selectedArtId = tr.getAttribute('data-id');
          renderList();
        });
      });

      sideEl.innerHTML =
        '<div class="ek-side-banner">' +
          '<span>' + window.GSUI.escapeHTML(current.category + ' · ' + (current.trimesterTag || 'KIA')) + '</span>' +
          '<h3>' + window.GSUI.escapeHTML(current.title) + '</h3>' +
        '</div>' +
        '<p class="ek-side-p">' + window.GSUI.escapeHTML(current.summary) + '</p>' +
        '<div class="ek-side-meta"><span>Durasi Baca</span><strong>' + current.readMinutes + ' menit</strong></div>' +
        '<div class="ek-side-meta"><span>Terakhir Diperbarui</span><strong>' + window.GSUI.escapeHTML(current.updatedAt) + '</strong></div>' +
        '<div class="ek-side-meta"><span>Pembaca Ibu</span><strong>' + (current.views || 0) + ' pembaca</strong></div>' +
        '<div class="ek-side-btns">' +
          '<button type="button" id="btn-edit-selected" class="btn btn-outline btn-sm">Edit Konten</button>' +
          '<button type="button" id="btn-del-selected" class="btn btn-danger-outline btn-sm">Hapus</button>' +
        '</div>';

      document.getElementById('btn-edit-selected').addEventListener('click', function () {
        openEditor(current);
      });
      document.getElementById('btn-del-selected').addEventListener('click', function () {
        openDeleteModal(current);
      });
    }

    function updateLivePreview() {
      document.getElementById('prev-cat').textContent = document.getElementById('ed-category').value;
      document.getElementById('prev-title').textContent = document.getElementById('ed-title').value || 'Judul Artikel Edukasi';
      document.getElementById('prev-summary').textContent = document.getElementById('ed-summary').value || 'Ringkasan artikel akan tampil di sini...';
    }

    function openEditor(articleOrNull) {
      editingArtId = articleOrNull ? articleOrNull.id : null;
      document.getElementById('editor-crumb-label').textContent = articleOrNull ? 'Edit Konten' : 'Tambah Konten';
      document.getElementById('editor-heading').textContent = articleOrNull ? 'Edit Konten Edukasi' : 'Tambah Konten Edukasi Baru';

      document.getElementById('ed-title').value = articleOrNull ? articleOrNull.title : '';
      document.getElementById('ed-category').value = articleOrNull ? articleOrNull.category : 'Kehamilan';
      document.getElementById('ed-tag').value = articleOrNull ? (articleOrNull.trimesterTag || 'Buku KIA') : 'Buku KIA';
      document.getElementById('ed-minutes').value = articleOrNull ? articleOrNull.readMinutes : 4;
      document.getElementById('ed-summary').value = articleOrNull ? articleOrNull.summary : '';
      document.getElementById('ed-points').value = articleOrNull && Array.isArray(articleOrNull.keyPoints)
        ? articleOrNull.keyPoints.join('\n')
        : '';
      document.getElementById('ed-warning').value = articleOrNull ? (articleOrNull.warningNote || '') : 'Segera konsultasikan ke Bidan wilayah apabila Ibu mengalami keluhan.';
      document.getElementById('ed-status').value = articleOrNull ? articleOrNull.status : 'Dipublikasikan';

      updateLivePreview();
      showMode('editor');
    }

    ['ed-title', 'ed-category', 'ed-summary'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', updateLivePreview);
    });

    document.getElementById('btn-new-article').addEventListener('click', function () {
      openEditor(null);
    });
    document.getElementById('btn-back-to-list').addEventListener('click', function () {
      showMode('list');
    });
    document.getElementById('btn-cancel-editor').addEventListener('click', function () {
      showMode('list');
    });

    document.getElementById('form-article-editor').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var title = document.getElementById('ed-title').value.trim();
      var category = document.getElementById('ed-category').value;
      var tag = document.getElementById('ed-tag').value.trim();
      var minutes = parseInt(document.getElementById('ed-minutes').value, 10) || 4;
      var summary = document.getElementById('ed-summary').value.trim();
      var points = document.getElementById('ed-points').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var warning = document.getElementById('ed-warning').value.trim();
      var status = document.getElementById('ed-status').value;

      var db = window.GSStore.getDB();

      if (editingArtId) {
        var target = db.articles.filter(function (a) { return a.id === editingArtId; })[0];
        if (target) {
          target.title = title;
          target.category = category;
          target.trimesterTag = tag;
          target.readMinutes = minutes;
          target.summary = summary;
          target.keyPoints = points;
          target.warningNote = warning;
          target.status = status;
          target.updatedAt = '26 Nov 2026';
        }
      } else {
        var newId = 'art_' + Date.now();
        db.articles.unshift({
          id: newId,
          title: title,
          category: category,
          trimesterTag: tag,
          readMinutes: minutes,
          status: status,
          featured: true,
          bookmarked: false,
          read: false,
          views: 1,
          updatedAt: '26 Nov 2026',
          summary: summary,
          keyPoints: points,
          warningNote: warning
        });
        selectedArtId = newId;

        if (status === 'Dipublikasikan') {
          db.ibuNotifications.unshift({
            id: 'in_art_' + Date.now(),
            category: 'Kehamilan',
            type: 'info',
            title: 'Artikel Edukasi Baru: ' + title,
            body: summary.slice(0, 95) + '...',
            timeLabel: 'Baru saja',
            unread: true,
            targetHref: '../edukasi/index.html?article=' + newId
          });
        }
      }

      window.GSStore.saveDB(db);
      showMode('list');
      renderList();
      window.GSUI.showToast('Konten edukasi berhasil disimpan & disinkronkan ke aplikasi Ibu!');
    });

    // Delete Modal Controls
    var pendingDeleteId = null;
    function openDeleteModal(art) {
      pendingDeleteId = art.id;
      document.getElementById('chk-confirm-del').checked = false;
      document.getElementById('del-art-summary-box').innerHTML =
        '<strong>' + window.GSUI.escapeHTML(art.title) + '</strong><br>' +
        '<span>Kategori: ' + window.GSUI.escapeHTML(art.category) + ' &bull; ' + (art.views || 0) + ' pembaca</span>';
      delModal.classList.add('is-open');
    }

    document.getElementById('btn-cancel-del').addEventListener('click', function () {
      delModal.classList.remove('is-open');
    });

    document.getElementById('btn-confirm-del').addEventListener('click', function () {
      if (!document.getElementById('chk-confirm-del').checked) {
        window.GSUI.showToast('Centang konfirmasi penghapusan terlebih dahulu.', 'error');
        return;
      }
      var db = window.GSStore.getDB();
      db.articles = db.articles.filter(function (a) { return a.id !== pendingDeleteId; });
      selectedArtId = null;
      window.GSStore.saveDB(db);
      delModal.classList.remove('is-open');
      renderList();
      window.GSUI.showToast('Artikel edukasi berhasil dihapus.');
    });

    searchInput.addEventListener('input', renderList);
    catFilter.addEventListener('change', renderList);
    renderList();
  });
})();
