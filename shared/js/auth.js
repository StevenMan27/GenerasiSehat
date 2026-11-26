/* Generasi Sehat — Authentication & Cross-Folder Route Guard (localStorage) */
(function (window) {
  'use strict';

  var SESSION_KEY = 'gs_session';
  var CUSTOM_ACCOUNTS_KEY = 'gs_custom_accounts';

  var DEMO_CREDENTIALS = {
    ibu: {
      username: 'IbuSehat',
      password: 'ibu@sehat.2026',
      displayName: 'Ibu Rehani Situmorang'
    },
    bidan: {
      username: 'BidanKuat',
      password: 'bidan@kuat.2026',
      displayName: 'Bidan Lestari, A.Md.Keb'
    }
  };

  function getSession() {
    try {
      var raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.loggedIn === true && (parsed.role === 'ibu' || parsed.role === 'bidan')) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function getCustomAccounts() {
    try {
      var raw = window.localStorage.getItem(CUSTOM_ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function registerIbuAccount(accountData) {
    var accounts = getCustomAccounts();
    accounts.push({
      role: 'ibu',
      username: accountData.username,
      phone: accountData.phone || '',
      password: accountData.password,
      name: accountData.name || accountData.username,
      nik: accountData.nik || '',
      address: accountData.address || 'Desa Lumban Gaol, Kec. Balige',
      posyandu: accountData.posyandu || 'Posyandu Melati — Dusun II'
    });
    window.localStorage.setItem(CUSTOM_ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  function login(role, username, password) {
    var expected = DEMO_CREDENTIALS[role];
    if (!expected) {
      return { ok: false, message: 'Peran pengguna tidak valid.' };
    }

    var cleanUser = String(username || '').trim();
    var cleanPass = String(password || '');

    // Strict case-sensitive match for primary demo credentials
    if (cleanUser === expected.username && cleanPass === expected.password) {
      var session = {
        role: role,
        username: expected.username,
        loggedIn: true,
        loginAt: new Date().toISOString()
      };
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return { ok: true, session: session };
    }

    // Also support accounts created via interactive Buat Akun Ibu flow
    if (role === 'ibu') {
      var custom = getCustomAccounts();
      for (var i = 0; i < custom.length; i++) {
        var acc = custom[i];
        if ((acc.username === cleanUser || acc.phone === cleanUser) && acc.password === cleanPass) {
          var customSession = {
            role: 'ibu',
            username: acc.username || acc.name,
            loggedIn: true,
            loginAt: new Date().toISOString()
          };
          window.localStorage.setItem(SESSION_KEY, JSON.stringify(customSession));
          return { ok: true, session: customSession };
        }
      }
    }

    return {
      ok: false,
      message: 'Username atau kata sandi tidak sesuai (perhatikan huruf besar & kecil).'
    };
  }

  function requireRole(requiredRole) {
    var session = getSession();
    if (!session || session.role !== requiredRole) {
      window.location.replace('../login/index.html');
      return null;
    }
    return session;
  }

  function redirectIfLoggedIn(role, targetUrl) {
    var session = getSession();
    if (session && session.role === role) {
      window.location.replace(targetUrl || '../dashboard/index.html');
      return true;
    }
    return false;
  }

  function logout(redirectUrl) {
    window.localStorage.removeItem(SESSION_KEY);
    window.location.href = redirectUrl || '../../index.html';
  }

  window.GSAuth = {
    SESSION_KEY: SESSION_KEY,
    DEMO_CREDENTIALS: DEMO_CREDENTIALS,
    getSession: getSession,
    login: login,
    registerIbuAccount: registerIbuAccount,
    requireRole: requireRole,
    redirectIfLoggedIn: redirectIfLoggedIn,
    logout: logout
  };
})(window);
