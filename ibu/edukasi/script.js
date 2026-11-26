/* Generasi Sehat — Ibu Edukasi Kesehatan Logic (ibu/edukasi/script.js) */
(function () {
  'use strict';

  var session = window.GSAuth ? window.GSAuth.requireRole('ibu') : null;
  if (!session) return;

  var IBU_CATS = [
    { key: 'Kehamilan', label: 'Kehamilan', short: 'TM', cls: 'is-blue' },
    { key: 'Melahirkan', label: 'Melahirkan', short: 'P4K', cls: 'is-red' },
    { key: 'Setelah Melahirkan', label: 'Setelah Melahirkan', short: 'KF', cls: 'is-green' },
    { key: 'Menyusui', label: 'Menyusui', short: 'ASI', cls: 'is-amber' }
  ];

  var ANAK_CATS = [
    { key: 'Anak 0 - 6 Bulan', label: '0 – 6 Bulan', short: '0-6', cls: 'is-blue' },
    { key: 'Anak 6 - 12 Bulan', label: '6 – 12 Bulan', short: '6-12', cls: 'is-amber' },
    { key: 'Anak 12 - 24 Bulan', label: '12 – 24 Bulan', short: '12-24', cls: 'is-green' },
    { key: 'Anak 2 - 5 Tahun', label: '2 – 5 Tahun', short: '2-5', cls: 'is-purple' }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    var headerEl = document.getElementById('ibu-header');
    window.GSUI.renderIbuBottomNav(document.getElementById('ibu-bottom-nav'), 'edukasi');

    var viewHome = document.getElementById('edu-view-home');
    var viewList = document.getElementById('edu-view-list');
    var viewDetail = document.getElementById('edu-view-detail');
    var searchRow = document.getElementById('edu-search-row');
    var searchInput = document.getElementById('edu-search-input');

    var currentMode = 'home'; // 'home' | 'list' | 'detail'
    var selectedCategory = 'Semua';
    var savedOnly = false;
    var activeArticleId = null;

    function getPublishedArticles() {
      var db = window.GSStore.getDB();
      return db.articles.filter(function (a) {
        return a.status === 'Dipublikasikan';
      });
    }

    function updateSavedCounter() {
      var arts = getPublishedArticles();
      var cnt = arts.filter(function (a) { return a.bookmarked; }).length;
      var lbl = document.getElementById('saved-count-label');
      if (lbl) lbl.textContent = String(cnt);
    }

    function renderHome() {
      var arts = getPublishedArticles();
      updateSavedCounter();

      var heroArt = arts[0];
      var heroTitle = document.getElementById('edu-hero-title');
      var heroBtn = document.getElementById('edu-featured-card');
      if (heroArt && heroTitle && heroBtn) {
        heroTitle.textContent = heroArt.title;
        heroBtn.onclick = function () {
          openArticleDetail(heroArt.id);
        };
      }

      function buildCatCards(catArr, containerId) {
        var el = document.getElementById(containerId);
        if (!el) return;
        el.innerHTML = catArr.map(function (c) {
          var count = arts.filter(function (a) { return a.category === c.key; }).length;
          return (
            '<button type="button" class="edu-cat-card hover-lift" data-cat="' + window.GSUI.escapeHTML(c.key) + '">' +
              '<span class="cat-icon ' + c.cls + '">' + c.short + '</span>' +
              '<div>' +
                '<div class="cat-card-title">' + window.GSUI.escapeHTML(c.label) + '</div>' +
                '<div class="cat-card-count">' + count + ' artikel KIA</div>' +
              '</div>' +
            '</button>'
          );
        }).join('');

        el.querySelectorAll('.edu-cat-card').forEach(function (btn) {
          btn.addEventListener('click', function () {
            savedOnly = false;
            selectedCategory = btn.getAttribute('data-cat');
            switchMode('list');
          });
        });
      }

      buildCatCards(IBU_CATS, 'grid-perjalanan-ibu');
      buildCatCards(ANAK_CATS, 'grid-perjalanan-anak');
    }

    function renderList() {
      var arts = getPublishedArticles();
      updateSavedCounter();
      var q = searchInput ? searchInput.value.trim().toLowerCase() : '';

      var allCats = ['Semua', 'Kehamilan', 'Melahirkan', 'Setelah Melahirkan', 'Menyusui', 'Anak 0 - 6 Bulan', 'Anak 6 - 12 Bulan', 'Anak 12 - 24 Bulan', 'Anak 2 - 5 Tahun', 'Informasi Umum'];
      var chipsEl = document.getElementById('edu-subfilter-pills');
      if (chipsEl) {
        chipsEl.innerHTML = allCats.map(function (c) {
          var activeCls = (!savedOnly && selectedCategory === c) ? ' is-active' : '';
          return '<button type="button" class="edu-chip' + activeCls + '" data-chip="' + window.GSUI.escapeHTML(c) + '">' + window.GSUI.escapeHTML(c) + '</button>';
        }).join('');

        chipsEl.querySelectorAll('.edu-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            savedOnly = false;
            selectedCategory = btn.getAttribute('data-chip');
            renderList();
          });
        });
      }

      var filtered = arts.filter(function (a) {
        if (savedOnly && !a.bookmarked) return false;
        if (!savedOnly && selectedCategory !== 'Semua' && a.category !== selectedCategory) return false;
        if (q) {
          var hay = (a.title + ' ' + a.summary + ' ' + a.category + ' ' + (a.trimesterTag || '')).toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });

      var listEl = document.getElementById('edu-articles-list');
      if (!listEl) return;

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="card"><p class="detail-p">Belum ada artikel yang cocok dengan pencarian atau filter ini.</p></div>';
        return;
      }

      listEl.innerHTML = filtered.map(function (a) {
        var readTag = a.read ? '<span class="badge badge-green">Sudah Dibaca</span>' : '';
        var savedTag = a.bookmarked ? '<span class="badge badge-amber">Tersimpan</span>' : '';
        return (
          '<button type="button" class="edu-art-row hover-lift" data-art="' + a.id + '">' +
            '<div>' +
              '<div class="edu-art-title">' + window.GSUI.escapeHTML(a.title) + '</div>' +
              '<div class="edu-art-sum">' + window.GSUI.escapeHTML(a.summary) + '</div>' +
              '<div class="edu-art-tags">' +
                '<span class="badge badge-blue">' + window.GSUI.escapeHTML(a.trimesterTag || a.category) + '</span>' +
                readTag +
                savedTag +
                '<span>' + a.readMinutes + ' mnt baca</span>' +
              '</div>' +
            '</div>' +
            '<span>&rsaquo;</span>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('.edu-art-row').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openArticleDetail(btn.getAttribute('data-art'));
        });
      });
    }

    function openArticleDetail(artId) {
      var db = window.GSStore.getDB();
      var art = db.articles.filter(function (a) { return a.id === artId; })[0];
      if (!art) return;

      activeArticleId = art.id;
      document.getElementById('detail-cat-badge').textContent = art.category;
      document.getElementById('detail-read-time').textContent = art.readMinutes + ' menit baca';
      document.getElementById('detail-title').textContent = art.title;
      document.getElementById('detail-updated').textContent = 'Terverifikasi Buku KIA · Diperbarui ' + art.updatedAt;
      document.getElementById('detail-summary').textContent = art.summary;

      var points = Array.isArray(art.keyPoints) && art.keyPoints.length > 0
        ? art.keyPoints
        : ['Ikuti jadwal pemeriksaan rutin di Posyandu & Puskesmas.', 'Catat setiap perkembangan pada Buku KIA Digital Ibu.'];

      document.getElementById('detail-keypoints').innerHTML = points.map(function (pt, idx) {
        return '<li><span class="detail-step-num">' + (idx + 1) + '</span><span>' + window.GSUI.escapeHTML(pt) + '</span></li>';
      }).join('');

      document.getElementById('detail-warning').textContent = art.warningNote || 'Segera konsultasikan ke Bidan wilayah apabila Ibu memiliki keluhan kesehatan.';

      var bmBtn = document.getElementById('btn-toggle-bookmark');
      var rdBtn = document.getElementById('btn-toggle-read');
      bmBtn.textContent = art.bookmarked ? 'Tersimpan ✓' : 'Simpan Bacaan';
      rdBtn.textContent = art.read ? 'Sudah Dibaca ✓' : 'Tandai Dibaca';

      switchMode('detail');
    }

    function switchMode(mode) {
      currentMode = mode;
      viewHome.classList.toggle('is-hidden', mode !== 'home');
      viewList.classList.toggle('is-hidden', mode !== 'list');
      viewDetail.classList.toggle('is-hidden', mode !== 'detail');
      searchRow.classList.toggle('is-hidden', mode === 'detail');

      if (mode === 'home') {
        window.GSUI.renderIbuHeader(headerEl, {
          title: 'Edukasi Kesehatan',
          subtitle: 'Panduan resmi Buku KIA untuk Ibu & Anak'
        });
        renderHome();
      } else if (mode === 'list') {
        var hdrTitle = savedOnly ? 'Bacaan Tersimpan' : (selectedCategory === 'Semua' ? 'Cari Topik KIA' : selectedCategory);
        window.GSUI.renderIbuHeader(headerEl, {
          title: hdrTitle,
          subtitle: 'Pustaka edukasi terkurasi Bidan KIA'
        });
        renderList();
      } else {
        window.GSUI.renderIbuHeader(headerEl, {
          title: 'Detail Artikel',
          subtitle: 'Panduan Kesehatan Ibu & Anak'
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Event Bindings
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        if (searchInput.value.trim().length > 0) {
          savedOnly = false;
          if (currentMode !== 'list') switchMode('list');
          else renderList();
        } else if (currentMode === 'list') {
          renderList();
        }
      });
    }

    document.getElementById('btn-open-saved').addEventListener('click', function () {
      savedOnly = true;
      selectedCategory = 'Semua';
      switchMode('list');
    });

    document.getElementById('btn-see-all-articles').addEventListener('click', function () {
      savedOnly = false;
      selectedCategory = 'Semua';
      switchMode('list');
    });

    document.getElementById('btn-cat-umum').addEventListener('click', function () {
      savedOnly = false;
      selectedCategory = 'Informasi Umum';
      switchMode('list');
    });

    document.getElementById('btn-back-edu-home').addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      savedOnly = false;
      switchMode('home');
    });

    document.getElementById('btn-close-detail').addEventListener('click', function () {
      switchMode('list');
    });

    document.getElementById('btn-toggle-bookmark').addEventListener('click', function () {
      if (!activeArticleId) return;
      var db = window.GSStore.getDB();
      var art = db.articles.filter(function (a) { return a.id === activeArticleId; })[0];
      if (!art) return;
      art.bookmarked = !art.bookmarked;
      window.GSStore.saveDB(db);
      openArticleDetail(activeArticleId);
      updateSavedCounter();
      window.GSUI.showToast(art.bookmarked ? 'Artikel disimpan ke Bacaan Tersimpan.' : 'Artikel dihapus dari Bacaan Tersimpan.');
    });

    document.getElementById('btn-toggle-read').addEventListener('click', function () {
      if (!activeArticleId) return;
      var db = window.GSStore.getDB();
      var art = db.articles.filter(function (a) { return a.id === activeArticleId; })[0];
      if (!art) return;
      art.read = !art.read;
      window.GSStore.saveDB(db);
      openArticleDetail(activeArticleId);
      window.GSUI.showToast(art.read ? 'Artikel ditandai Sudah Dibaca!' : 'Status baca dikembalikan.');
    });

    var params = new URLSearchParams(window.location.search);
    var reqArt = params.get('article');
    if (reqArt) {
      renderHome();
      openArticleDetail(reqArt);
    } else {
      switchMode('home');
    }
  });
})();
