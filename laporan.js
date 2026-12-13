(function () {
  var STORAGE_KEY = 'dailywatch_report_manual_v1';
  var TOKEN_KEY = 'dw_report_token';
  var latestStats = null;

  var authGate = document.getElementById('auth-gate');
  var protectedContent = document.getElementById('report-protected-content');
  var refreshBtn = document.getElementById('refresh-btn');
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
    if (locked && gatePwInput) {
      gatePwInput.value = '';
      gatePwError.hidden = true;
      setTimeout(function () { gatePwInput.focus(); }, 20);
    }
  }

  var inputs = {
    reach: document.getElementById('in-reach'),
    followers: document.getElementById('in-followers'),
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

  // ==================== LEAVE CONFIRMATION ====================
  var leaveModal = document.getElementById('leave-confirm-modal');
  var leaveClose = document.getElementById('leave-confirm-close');
  var leaveCancel = document.getElementById('leave-cancel-btn');
  var leaveProceed = document.getElementById('leave-proceed-btn');
  var pendingLeaveHref = '/';

  function openLeaveModal(targetHref) {
    if (!leaveModal) {
      window.location.href = targetHref;
      return;
    }
    pendingLeaveHref = targetHref || '/';
    leaveModal.hidden = false;
    document.body.style.overflow = 'hidden';
    leaveProceed.focus();
  }

  function closeLeaveModal() {
    if (!leaveModal) return;
    leaveModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('a[href="/"], a[href^="/#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (!protectedContent.hidden) {
        e.preventDefault();
        openLeaveModal(link.getAttribute('href') || '/');
      }
    });
  });

  if (leaveModal) {
    leaveClose.addEventListener('click', closeLeaveModal);
    leaveCancel.addEventListener('click', closeLeaveModal);
    leaveModal.addEventListener('click', function (e) {
      if (e.target === leaveModal) {
        closeLeaveModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !leaveModal.hidden) {
        closeLeaveModal();
      }
    });
    leaveProceed.addEventListener('click', function () {
      saveToken('');
      fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
        keepalive: true
      }).finally(function () {
        window.location.href = pendingLeaveHref;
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

  function getJakartaFileDate() {
    try {
      var d = new Date(Date.now() + 7 * 60 * 60 * 1000);
      return d.toISOString().slice(0, 10);
    } catch (e) {
      return 'report';
    }
  }

  function buildReportRows() {
    var stats = latestStats || { totalVisits: 0, uniqueVisitors: 0, bioClicks: 0, interactionRate: 0 };
    var interactText = (stats.interactionRate || 0) + '%';
    var reachVal = (inputs.reach.value || '0') + ' akun';
    var followVal = (inputs.followers.value || '0') + ' pengikut';
    var msgsVal = (inputs.messages.value || '0') + ' pesan';
    var ordersVal = (inputs.orders.value || '0') + ' pesanan';
    var convVal = document.getElementById('tbl-conversion').textContent;
    var trafficVal = (stats.totalVisits || 0) + ' kunjungan (' + (stats.uniqueVisitors || 0) + ' unik)';

    return [
      ['Indikator', 'Sasaran', 'Realisasi', 'Sumber Data'],
      ['Jangkauan (reach)', '300 akun', reachVal, 'Input IG Insights'],
      ['Jumlah pengikut', '40 pengikut', followVal, 'Input IG Insights'],
      ['Tingkat interaksi', 'Minimal 5%', interactText, 'Otomatis Landing Page'],
      ['Klik tautan bio', '15 klik', (stats.bioClicks || 0) + ' klik', 'Otomatis (?utm_source=ig_bio)'],
      ['Pesan masuk', '3 pesan', msgsVal, 'Input Chat Masuk'],
      ['Pesanan', 'Minimal 1 pesanan', ordersVal, 'Input Penjualan'],
      ['Tingkat konversi', 'Sekitar 33%', convVal, 'Hitung Otomatis (Pesanan / Pesan)'],
      ['Traffic landing page', 'Tidak ditetapkan', trafficVal, 'Otomatis Real-Time']
    ];
  }

  function buildStatsDetailRows() {
    var stats = latestStats || {
      totalVisits: 0,
      uniqueVisitors: 0,
      totalInteractions: 0,
      interactionRate: 0,
      bioClicks: 0,
      clicks: { tiktok: 0, instagram: 0, whatsapp: 0, total: 0 },
      devices: { mobile: 0, desktop: 0, tablet: 0 },
      sources: {},
      topProducts: []
    };

    var rows = [
      ['Kategori', 'Metrik', 'Jumlah'],
      ['Traffic', 'Total Kunjungan', stats.totalVisits || 0],
      ['Traffic', 'Pengunjung Unik', stats.uniqueVisitors || 0],
      ['Traffic', 'Total Interaksi Halaman', stats.totalInteractions || 0],
      ['Traffic', 'Tingkat Interaksi (%)', stats.interactionRate || 0],
      ['Traffic', 'Klik Tautan Bio IG', stats.bioClicks || 0],
      ['Kanal Order', 'Klik TikTok (@dailyy.watchh)', (stats.clicks && stats.clicks.tiktok) || 0],
      ['Kanal Order', 'Klik WhatsApp (0882-2582-7454)', (stats.clicks && stats.clicks.whatsapp) || 0],
      ['Kanal Order', 'Klik Instagram (@thedailywatch_)', (stats.clicks && stats.clicks.instagram) || 0],
      ['Perangkat', 'Mobile (HP)', (stats.devices && stats.devices.mobile) || 0],
      ['Perangkat', 'Desktop / Laptop', (stats.devices && stats.devices.desktop) || 0],
      ['Perangkat', 'Tablet', (stats.devices && stats.devices.tablet) || 0]
    ];

    Object.keys(stats.sources || {}).forEach(function (src) {
      rows.push(['Sumber Trafik', src === 'ig_bio' ? 'Bio Instagram (ig_bio)' : src, stats.sources[src]]);
    });

    (stats.topProducts || []).forEach(function (p) {
      rows.push(['Produk Diminati', p.name, p.count]);
    });

    return rows;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function toTsv(rows) {
    return rows.map(function (row) {
      return row.map(function (cell) {
        return String(cell).replace(/[\t\r\n]+/g, ' ');
      }).join('\t');
    }).join('\n');
  }

  function toCsv(rows) {
    return rows.map(function (row) {
      return row.map(function (cell) {
        var s = String(cell);
        if (/[",\r\n]/.test(s)) {
          return '"' + s.replace(/"/g, '""') + '"';
        }
        return s;
      }).join(',');
    }).join('\r\n');
  }

  function toHtmlTable(rows) {
    var html = '<table><thead><tr>' +
      rows[0].map(function (h) { return '<th>' + escapeXml(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>';
    for (var i = 1; i < rows.length; i++) {
      html += '<tr>' + rows[i].map(function (c) { return '<td>' + escapeXml(c) + '</td>'; }).join('') + '</tr>';
    }
    html += '</tbody></table>';
    return html;
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // Minimal zero-dependency OpenXML (.xlsx) builder (Store-mode ZIP)
  var crcTable = (function () {
    var table = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) {
      c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZip(files) {
    var encoder = new TextEncoder();
    var localParts = [];
    var centralParts = [];
    var offset = 0;

    files.forEach(function (file) {
      var nameBytes = encoder.encode(file.name);
      var dataBytes = typeof file.content === 'string' ? encoder.encode(file.content) : file.content;
      var crc = crc32(dataBytes);

      var localHeader = new Uint8Array(30 + nameBytes.length);
      var lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      var centralHeader = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    });

    var cdSize = centralParts.reduce(function (acc, p) { return acc + p.length; }, 0);
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob(localParts.concat(centralParts, [eocd]), {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
  }

  function colLetters(index) {
    var s = '';
    var n = index + 1;
    while (n > 0) {
      var rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildWorksheetXml(rows, colWidths) {
    var colsXml = '<cols>' + colWidths.map(function (w, i) {
      return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>';
    }).join('') + '</cols>';

    var rowsXml = rows.map(function (row, rIdx) {
      var rNum = rIdx + 1;
      var styleAttr = rIdx === 0 ? ' s="1"' : '';
      var cellsXml = row.map(function (val, cIdx) {
        var ref = colLetters(cIdx) + rNum;
        if (typeof val === 'number' && isFinite(val)) {
          return '<c r="' + ref + '"' + styleAttr + '><v>' + val + '</v></c>';
        }
        return '<c r="' + ref + '" t="inlineStr"' + styleAttr + '><is><t>' + escapeXml(val) + '</t></is></c>';
      }).join('');
      return '<row r="' + rNum + '">' + cellsXml + '</row>';
    }).join('');

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      colsXml + '<sheetData>' + rowsXml + '</sheetData></worksheet>';
  }

  function buildXlsxBlob(sheets) {
    var sheetOverrides = sheets.map(function (_, i) {
      return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
    }).join('');

    var wbRels = sheets.map(function (_, i) {
      return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
    }).join('') +
      '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';

    var wbSheets = sheets.map(function (s, i) {
      return '<sheet name="' + escapeXml(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>';
    }).join('');

    var files = [
      {
        name: '[Content_Types].xml',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          sheetOverrides +
          '</Types>'
      },
      {
        name: '_rels/.rels',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          '</Relationships>'
      },
      {
        name: 'xl/_rels/workbook.xml.rels',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          wbRels +
          '</Relationships>'
      },
      {
        name: 'xl/workbook.xml',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
          '<sheets>' + wbSheets + '</sheets></workbook>'
      },
      {
        name: 'xl/styles.xml',
        content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
          '<fonts count="2">' +
          '<font><sz val="11"/><name val="Calibri"/></font>' +
          '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
          '</fonts>' +
          '<fills count="3">' +
          '<fill><patternFill patternType="none"/></fill>' +
          '<fill><patternFill patternType="gray125"/></fill>' +
          '<fill><patternFill patternType="solid"><fgColor rgb="FF111111"/></patternFill></fill>' +
          '</fills>' +
          '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
          '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
          '<cellXfs count="2">' +
          '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
          '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
          '</cellXfs>' +
          '</styleSheet>'
      }
    ];

    sheets.forEach(function (s, i) {
      files.push({
        name: 'xl/worksheets/sheet' + (i + 1) + '.xml',
        content: buildWorksheetXml(s.rows, s.widths)
      });
    });

    return buildZip(files);
  }

  document.getElementById('copy-report-btn').addEventListener('click', function () {
    var rows = buildReportRows();
    var tsv = toTsv(rows);
    var html = toHtmlTable(rows);
    var status = document.getElementById('copy-status');

    function showCopied() {
      status.hidden = false;
      setTimeout(function () { status.hidden = true; }, 2600);
    }

    if (navigator.clipboard && window.ClipboardItem) {
      var item = new ClipboardItem({
        'text/plain': new Blob([tsv], { type: 'text/plain' }),
        'text/html': new Blob([html], { type: 'text/html' })
      });
      navigator.clipboard.write([item]).then(showCopied).catch(function () {
        navigator.clipboard.writeText(tsv).then(showCopied);
      });
      return;
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(tsv).then(showCopied);
    }
  });

  document.getElementById('export-csv-btn').addEventListener('click', function () {
    var csv = '\uFEFF' + toCsv(buildReportRows());
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, 'laporan-dailywatch-' + getJakartaFileDate() + '.csv');
  });

  document.getElementById('export-xlsx-btn').addEventListener('click', function () {
    var xlsxBlob = buildXlsxBlob([
      {
        name: 'Kinerja Landing Page',
        rows: buildReportRows(),
        widths: [26, 20, 30, 32]
      },
      {
        name: 'Statistik Web',
        rows: buildStatsDetailRows(),
        widths: [20, 34, 16]
      }
    ]);
    triggerDownload(xlsxBlob, 'laporan-dailywatch-' + getJakartaFileDate() + '.xlsx');
  });

  loadManualInputs();
  updateCalculatedCells();
  fetchStats();
})();
