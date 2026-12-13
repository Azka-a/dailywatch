(function () {
  var STORAGE_KEY = 'dailywatch_report_manual_v1';
  var TOKEN_KEY = 'dw_report_token';
  var latestStats = null;

  var authGate = document.getElementById('auth-gate');
  var protectedContent = document.getElementById('report-protected-content');
  var refreshBtn = document.getElementById('refresh-btn');
  var lockBtn = document.getElementById('lock-btn');
  var gateForm = document.getElementById('gate-auth-form');
  var gatePwInput = document.getElementById('gate-password-input');
  var gatePwToggle = document.getElementById('gate-password-toggle');
  var gatePwError = document.getElementById('gate-password-error');
  var gateSubmitBtn = document.getElementById('gate-auth-submit');

  function getSavedToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function saveToken(token) {
    try {
      if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function setLocked(locked) {
    authGate.hidden = !locked;
    protectedContent.hidden = locked;
    refreshBtn.hidden = locked;
    lockBtn.hidden = locked;
    if (locked && gatePwInput) {
      gatePwInput.value = '';
      gatePwError.hidden = true;
      setTimeout(function () { gatePwInput.focus(); }, 20);
    }
  }

  var inputs = {
    reach: document.getElementById('in-reach'),
    followers: document.getElementById('in-followers'),
    igInteract: document.getElementById('in-ig-interact'),
    messages: document.getElementById('in-messages'),
    orders: document.getElementById('in-orders')
  };

  function loadManualInputs() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.keys(inputs).forEach(function (k) {
        if (saved[k] !== undefined && saved[k] !== '') {
          inputs[k].value = saved[k];
        }
      });
    } catch (e) {
      // Ignore storage failures
    }
  }

  function saveManualInputs() {
    try {
      var data = {};
      Object.keys(inputs).forEach(function (k) {
        data[k] = inputs[k].value;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // Ignore storage failures
    }
    updateCalculatedCells();
  }

  function updateCalculatedCells() {
    var msgs = Number(inputs.messages.value) || 0;
    var orders = Number(inputs.orders.value) || 0;
    var conv = msgs > 0 ? Math.round((orders / msgs) * 1000) / 10 : 0;
    document.getElementById('tbl-conversion').textContent = conv + '%';
  }

  Object.keys(inputs).forEach(function (k) {
    inputs[k].addEventListener('input', saveManualInputs);
  });

  function renderBars(containerId, items, emptyText, isDark) {
    var container = document.getElementById(containerId);
    container.innerHTML = '';
    if (!items || items.length === 0) {
      container.innerHTML = '<p style="font-size:13px;color:#8b8982;">' + emptyText + '</p>';
      return;
    }
    var maxVal = Math.max.apply(null, items.map(function (it) { return it.value; }).concat([1]));
    items.forEach(function (item) {
      var pct = Math.round((item.value / maxVal) * 100);
      var row = document.createElement('div');
      row.innerHTML =
        '<div class="bar-item-head"><span>' + item.label + '</span><span>' + item.value + '</span></div>' +
        '<div class="bar-track"><div class="bar-fill' + (isDark ? ' is-dark' : '') + '" style="width:' + pct + '%"></div></div>';
      container.appendChild(row);
    });
  }

  function formatEventLabel(type) {
    var labels = {
      visit: 'Kunjungan Halaman',
      interact: 'Interaksi Fitur',
      product_view: 'Lihat / Simpan Produk',
      click_tiktok: 'Klik ke TikTok',
      click_instagram: 'Klik ke Instagram',
      click_whatsapp: 'Klik ke WhatsApp'
    };
    return labels[type] || type;
  }

  function formatWIB(isoStr) {
    try {
      var d = new Date(isoStr);
      return d.toLocaleString('id-ID', {
        timeZone: 'Asia/Jakarta',
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      }) + ' WIB';
    } catch (e) {
      return isoStr;
    }
  }

  function renderStats(data) {
    latestStats = data;
    document.getElementById('kpi-visits').textContent = String(data.totalVisits || 0);
    document.getElementById('kpi-unique').textContent = String(data.uniqueVisitors || 0);
    document.getElementById('kpi-clicks').textContent = String((data.clicks && data.clicks.total) || 0);
    document.getElementById('kpi-tt').textContent = String((data.clicks && data.clicks.tiktok) || 0);
    document.getElementById('kpi-ig').textContent = String((data.clicks && data.clicks.instagram) || 0);
    document.getElementById('kpi-wa').textContent = String((data.clicks && data.clicks.whatsapp) || 0);
    document.getElementById('kpi-rate').textContent = (data.interactionRate || 0) + '%';
    document.getElementById('kpi-interactions').textContent = String(data.totalInteractions || 0);
    document.getElementById('kpi-bio').textContent = String(data.bioClicks || 0);

    document.getElementById('tbl-interact-auto').textContent = (data.interactionRate || 0) + '%';
    document.getElementById('tbl-bio-clicks').textContent = (data.bioClicks || 0) + ' klik';
    document.getElementById('tbl-chat-clicks').textContent = String(((data.clicks && data.clicks.instagram) || 0) + ((data.clicks && data.clicks.whatsapp) || 0));
    document.getElementById('tbl-traffic').textContent = (data.totalVisits || 0) + ' kunjungan';
    document.getElementById('tbl-unique').textContent = String(data.uniqueVisitors || 0);
    document.getElementById('last-updated').textContent = formatWIB(data.updatedAt);

    renderBars('channel-bars', [
      { label: 'Klik ke TikTok (@dailyy.watchh)', value: (data.clicks && data.clicks.tiktok) || 0 },
      { label: 'Klik ke WhatsApp (0882-2582-7454)', value: (data.clicks && data.clicks.whatsapp) || 0 },
      { label: 'Klik ke Instagram (@thedailywatch_)', value: (data.clicks && data.clicks.instagram) || 0 }
    ], 'Belum ada klik kanal penjualan.', false);

    renderBars('device-bars', [
      { label: 'Perangkat Mobile (HP)', value: (data.devices && data.devices.mobile) || 0 },
      { label: 'Perangkat Desktop / Laptop', value: (data.devices && data.devices.desktop) || 0 },
      { label: 'Perangkat Tablet', value: (data.devices && data.devices.tablet) || 0 }
    ], 'Belum ada data perangkat.', true);

    renderBars('product-bars', (data.topProducts || []).map(function (p) {
      return { label: p.name, value: p.count };
    }), 'Belum ada interaksi produk yang tercatat.', false);

    var sourceItems = Object.keys(data.sources || {}).map(function (k) {
      return { label: k === 'ig_bio' ? 'Bio Instagram (ig_bio)' : k, value: data.sources[k] };
    }).sort(function (a, b) { return b.value - a.value; });
    renderBars('source-bars', sourceItems, 'Belum ada kunjungan tercatat.', true);

    var tbody = document.getElementById('recent-tbody');
    tbody.innerHTML = '';
    if (!data.recent || data.recent.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5">Belum ada aktivitas pengunjung yang tercatat.</td></tr>';
    } else {
      data.recent.forEach(function (ev) {
        var tr = document.createElement('tr');
        tr.innerHTML =
          '<td>' + formatWIB(ev.time) + '</td>' +
          '<td><strong>' + formatEventLabel(ev.type) + '</strong></td>' +
          '<td>' + ev.source + '</td>' +
          '<td>' + ev.device + '</td>' +
          '<td>' + ev.product + '</td>';
        tbody.appendChild(tr);
      });
    }
  }

  function fetchStats() {
    refreshBtn.textContent = 'Memuat...';
    refreshBtn.disabled = true;

    var token = getSavedToken();
    var headers = token ? { 'x-report-token': token } : {};

    fetch('/api/stats', { cache: 'no-store', headers: headers })
      .then(function (r) {
        if (r.status === 401) {
          saveToken('');
          setLocked(true);
          return null;
        }
        return r.json();
      })
      .then(function (json) {
        if (json && json.ok) {
          setLocked(false);
          renderStats(json);
        }
      })
      .catch(function (err) {
        console.error('Gagal memuat statistik:', err);
      })
      .finally(function () {
        refreshBtn.textContent = 'Refresh Data';
        refreshBtn.disabled = false;
      });
  }

  refreshBtn.addEventListener('click', fetchStats);

  if (gatePwToggle) {
    gatePwToggle.addEventListener('click', function () {
      var show = gatePwInput.type === 'password';
      gatePwInput.type = show ? 'text' : 'password';
      gatePwToggle.textContent = show ? 'Tutup' : 'Lihat';
      gatePwInput.focus();
    });
  }

  if (gateForm) {
    gateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var password = gatePwInput.value;
      gatePwError.hidden = true;
      gateSubmitBtn.disabled = true;
      gateSubmitBtn.textContent = 'Memeriksa...';

      fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password })
      })
        .then(function (r) {
          return r.json().then(function (json) {
            return { ok: r.ok, json: json };
          });
        })
        .then(function (res) {
          if (res.ok && res.json && res.json.ok) {
            if (res.json.token) {
              saveToken(res.json.token);
            }
            fetchStats();
            return;
          }
          gatePwError.textContent = (res.json && res.json.error) || 'Password salah. Silakan coba lagi.';
          gatePwError.hidden = false;
          gatePwInput.select();
        })
        .catch(function () {
          gatePwError.textContent = 'Gagal memverifikasi password. Coba lagi.';
          gatePwError.hidden = false;
        })
        .finally(function () {
          gateSubmitBtn.disabled = false;
          gateSubmitBtn.textContent = 'Buka Halaman Laporan';
        });
    });
  }

  if (lockBtn) {
    lockBtn.addEventListener('click', function () {
      saveToken('');
      fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' })
      }).finally(function () {
        setLocked(true);
      });
    });
  }

  document.querySelectorAll('.copy-utm-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = document.getElementById(btn.dataset.copy).textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
      }
      var old = btn.textContent;
      btn.textContent = 'Tersalin!';
      setTimeout(function () { btn.textContent = old; }, 1600);
    });
  });

  document.getElementById('copy-report-btn').addEventListener('click', function () {
    var stats = latestStats || { totalVisits: 0, uniqueVisitors: 0, bioClicks: 0, interactionRate: 0 };
    var interactText = inputs.igInteract.value !== '' ? inputs.igInteract.value + '%' : (stats.interactionRate || 0) + '%';
    var reachVal = (inputs.reach.value || '0') + ' akun';
    var followVal = (inputs.followers.value || '0') + ' pengikut';
    var msgsVal = (inputs.messages.value || '0') + ' pesan';
    var ordersVal = (inputs.orders.value || '0') + ' pesanan';
    var convVal = document.getElementById('tbl-conversion').textContent;

    var summary =
      '5.2.1 Kinerja Instagram dan Landing Page (Daily Watch)\n' +
      '- Jangkauan (reach): ' + reachVal + ' (Sasaran: 300 akun)\n' +
      '- Jumlah pengikut: ' + followVal + ' (Sasaran: 40 pengikut)\n' +
      '- Tingkat interaksi: ' + interactText + ' (Sasaran: Minimal 5%)\n' +
      '- Klik tautan bio: ' + (stats.bioClicks || 0) + ' klik (Sasaran: 15 klik)\n' +
      '- Pesan masuk: ' + msgsVal + ' (Sasaran: 3 pesan)\n' +
      '- Pesanan: ' + ordersVal + ' (Sasaran: Minimal 1 pesanan)\n' +
      '- Tingkat konversi: ' + convVal + ' (Sasaran: Sekitar 33%)\n' +
      '- Traffic landing page: ' + (stats.totalVisits || 0) + ' kunjungan / ' + (stats.uniqueVisitors || 0) + ' pengunjung unik';

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary);
    }
    var status = document.getElementById('copy-status');
    status.hidden = false;
    setTimeout(function () { status.hidden = true; }, 2200);
  });

  loadManualInputs();
  updateCalculatedCells();
  fetchStats();
})();
