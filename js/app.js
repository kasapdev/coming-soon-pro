/* =====================================================================
   Coming Soon Builder Pro — app.js
   Builds the accordion editor, binds state, renders the live preview,
   and handles export / copy / reset / templates / shortcuts / autosave.
   Classic script. Depends on: core.js (WUS), templates.js (CSB_DATA),
   generator.js (CSB_GEN).
   ===================================================================== */
(function () {
  'use strict';

  var WUS = window.WUS;
  var DATA = window.CSB_DATA;
  var GEN = window.CSB_GEN;
  var PREFIX = 'csb.'; // our sub-prefix within WUS store

  /* ----------------------------- State ----------------------------- */
  var state = WUS.store.get(PREFIX + 'config', null);
  if (!state || typeof state !== 'object') state = DATA.defaults();
  else state = Object.assign(DATA.defaults(), state); // forward-compat with new keys

  var openPanels = WUS.store.get(PREFIX + 'open', { content: true }) || { content: true };

  var saveSoon = WUS.debounce(function () {
    try { WUS.store.set(PREFIX + 'config', state); } catch (e) {}
  }, 250);

  /* small svg icon helper */
  function ico(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }

  /* ------------------------- Accordion schema ------------------------- */
  var PANELS = [
    { id: 'content', n: 1, title: 'Content',
      icon: ico('<path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6M12 4v16"/>') },
    { id: 'launch', n: 2, title: 'Launch & Countdown',
      icon: ico('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>') },
    { id: 'email', n: 3, title: 'Email Capture',
      icon: ico('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>') },
    { id: 'background', n: 4, title: 'Background',
      icon: ico('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.6-3.6a2 2 0 0 0-2.8 0L7 19"/>') },
    { id: 'social', n: 5, title: 'Social Links',
      icon: ico('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>') },
    { id: 'type', n: 6, title: 'Typography & Style',
      icon: ico('<path d="M4 7V4h16v3M9 20h6M12 4v16"/>') },
    { id: 'advanced', n: 7, title: 'Advanced',
      icon: ico('<path d="m8 18 4-12M16 18l4-12M3 12h2M19 12h2"/><circle cx="12" cy="12" r="9"/>') }
  ];

  /* --------------------- Field builder helpers ----------------------- */
  function field(label, controlHtml, hint) {
    return '<div class="field"><label>' + label + '</label>' + controlHtml +
      (hint ? '<span class="help-txt">' + hint + '</span>' : '') + '</div>';
  }
  function textInput(key, ph, type) {
    return '<input type="' + (type || 'text') + '" data-bind="' + key + '" value="' + WUS.escapeHtml(state[key]) + '" placeholder="' + WUS.escapeHtml(ph || '') + '">';
  }
  function textarea(key, ph, rows) {
    return '<textarea data-bind="' + key + '" rows="' + (rows || 3) + '" placeholder="' + WUS.escapeHtml(ph || '') + '">' + WUS.escapeHtml(state[key]) + '</textarea>';
  }
  function switchRow(label, key) {
    return '<div class="field-inline"><label>' + label + '</label>' +
      '<span class="switch"><input type="checkbox" data-bind="' + key + '"' + (state[key] ? ' checked' : '') + ' aria-label="' + label + '"><span class="track"></span><span class="thumb"></span></span></div>';
  }
  function choiceGrid(key, options) {
    var btns = options.map(function (o) {
      var on = state[key] === o.val;
      return '<button class="choice" type="button" data-choice="' + key + '" data-val="' + o.val + '" aria-pressed="' + on + '">' +
        (o.mini ? '<span class="mini" style="' + o.mini + '"></span>' : '') + o.label + '</button>';
    }).join('');
    return '<div class="choice-grid">' + btns + '</div>';
  }
  function colorField(label, key) {
    return '<div class="field color-field"><label>' + label + '</label>' +
      '<div class="color-pick">' +
      '<input type="color" data-bind="' + key + '" data-colorpair="' + key + '" value="' + WUS.escapeHtml(state[key]) + '" aria-label="' + label + ' picker">' +
      '<input type="text" data-bind="' + key + '" data-colortext="' + key + '" value="' + WUS.escapeHtml(state[key]) + '" aria-label="' + label + ' hex">' +
      '</div></div>';
  }
  function rangeRow(label, key, min, max, step, fmt) {
    return '<div class="field"><label>' + label + '</label><div class="range-row">' +
      '<input type="range" data-bind="' + key + '" data-range min="' + min + '" max="' + max + '" step="' + step + '" value="' + state[key] + '">' +
      '<span class="range-val" data-rangeval="' + key + '">' + fmt(state[key]) + '</span></div></div>';
  }
  function selectField(label, key, options) {
    var opts = options.map(function (o) {
      return '<option value="' + o.val + '"' + (state[key] === o.val ? ' selected' : '') + '>' + o.label + '</option>';
    }).join('');
    return field(label, '<select data-bind="' + key + '">' + opts + '</select>');
  }

  /* ---------------------- Panel body renderers ----------------------- */
  function bodyFor(id) {
    switch (id) {
      case 'content':
        return field('Logo (text or emoji)', textInput('logo', 'Your brand'), 'Short brand name, wordmark, or an emoji.') +
          field('Headline', textInput('headline', 'Something amazing is coming')) +
          field('Tagline', textarea('tagline', 'One sentence on what people are waiting for.', 2)) +
          field('Description (optional)', textarea('description', 'Add a little more detail…', 2));

      case 'launch':
        return field('Launch date & time', '<input type="datetime-local" data-bind="launch" value="' + WUS.escapeHtml(state.launch) + '">') +
          selectField('Timezone', 'timezone', [
            { val: 'local', label: 'Visitor’s local time' },
            { val: 'utc', label: 'UTC (fixed)' }
          ]) +
          field('Countdown style', choiceGrid('countdownStyle', [
            { val: 'flip', label: 'Flip cards' },
            { val: 'boxes', label: 'Clean boxes' },
            { val: 'minimal', label: 'Minimal text' },
            { val: 'ring', label: 'Ring' }
          ])) +
          switchRow('Show unit labels', 'showLabels') +
          field('“Launched!” message', textInput('launchedMsg', 'We’re live!'), 'Replaces the headline when the timer hits zero.');

      case 'email':
        return switchRow('Enable email capture', 'emailOn') +
          field('Input placeholder', textInput('emailPlaceholder', 'you@example.com')) +
          field('Button label', textInput('emailButton', 'Notify me')) +
          field('Success message', textInput('emailSuccess', 'You’re on the list!'),
            'In the exported page, emails save to localStorage. View them at <span class="mono">?admin=1</span>.');

      case 'background':
        return field('Background style', choiceGrid('bgStyle', [
            { val: 'gradient', label: 'Animated gradient' },
            { val: 'mesh', label: 'Mesh' },
            { val: 'stars', label: 'Particle stars' },
            { val: 'solid', label: 'Solid' },
            { val: 'split', label: 'Split' }
          ])) +
          '<div class="field-row">' + colorField('Primary color', 'bgPrimary') + colorField('Secondary color', 'bgSecondary') + '</div>' +
          rangeRow('Dark overlay', 'overlay', 0, 0.85, 0.05, function (v) { return Math.round(v * 100) + '%'; });

      case 'social':
        return '<div class="social-list" id="socialList"></div>' +
          '<button class="btn btn--sm btn--add btn--block" id="addSocial" type="button" style="margin-top:var(--space-3)">' +
          ico('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>') + ' Add social link</button>';

      case 'type':
        return field('Font style', choiceGrid('font', [
            { val: 'modern', label: 'Modern (system-ui)' },
            { val: 'serif', label: 'Serif (Georgia)' },
            { val: 'mono', label: 'Mono' }
          ])) +
          '<div class="field-row">' + colorField('Text color', 'textColor') + colorField('Accent color', 'accent') + '</div>';

      case 'advanced':
        return field('Favicon emoji', textInput('faviconEmoji', '🚀'), 'Shown in the browser tab of the exported page.') +
          field('Custom CSS', textarea('customCss', '/* Override anything. e.g. h1 { letter-spacing: -2px } */', 4)) +
          field('Extra &lt;head&gt; HTML', textarea('headExtra', '<!-- analytics, meta tags, etc. -->', 3),
            'Injected verbatim into the exported page’s head.');
    }
    return '';
  }

  /* --------------------------- Render editor ------------------------- */
  var accordionEl = document.getElementById('accordion');

  function renderAccordion() {
    accordionEl.innerHTML = PANELS.map(function (p) {
      var open = !!openPanels[p.id];
      return '<div class="acc-item' + (open ? ' open' : '') + '" data-panel="' + p.id + '">' +
        '<button class="acc-head" type="button" aria-expanded="' + open + '" data-acc-toggle="' + p.id + '">' +
          '<span class="acc-ico">' + p.icon + '</span>' +
          '<span class="acc-label">' + p.title + '</span>' +
          '<span class="acc-num">0' + p.n + '</span>' +
          '<span class="acc-chevron">' + ico('<polyline points="6 9 12 15 18 9"/>') + '</span>' +
        '</button>' +
        '<div class="acc-body">' + bodyFor(p.id) + '</div>' +
      '</div>';
    }).join('');
    if (openPanels.social) renderSocials();
  }

  /* ------------------------ Social links list ------------------------ */
  function renderSocials() {
    var list = document.getElementById('socialList');
    if (!list) return;
    if (!state.socials.length) {
      list.innerHTML = '<p class="social-empty">No links yet. Add one below to show an icon row on your page.</p>';
      return;
    }
    var opts = Object.keys(DATA.SOCIAL).map(function (k) { return { k: k, label: DATA.SOCIAL[k].label }; });
    list.innerHTML = state.socials.map(function (s) {
      var sel = opts.map(function (o) {
        return '<option value="' + o.k + '"' + (s.platform === o.k ? ' selected' : '') + '>' + o.label + '</option>';
      }).join('');
      var ph = DATA.SOCIAL[s.platform] ? DATA.SOCIAL[s.platform].placeholder : 'https://…';
      return '<div class="social-row" data-sid="' + s.id + '">' +
        '<select data-social-platform="' + s.id + '" aria-label="Platform">' + sel + '</select>' +
        '<input type="url" data-social-url="' + s.id + '" value="' + WUS.escapeHtml(s.url) + '" placeholder="' + WUS.escapeHtml(ph) + '" aria-label="Profile URL">' +
        '<button class="btn btn--icon btn--ghost" type="button" data-social-remove="' + s.id + '" aria-label="Remove link">' +
        ico('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>') + '</button>' +
      '</div>';
    }).join('');
  }

  /* ----------------------------- Preview ----------------------------- */
  var frame = document.getElementById('previewFrame');
  var urlPill = document.getElementById('urlPill');
  var adminToggle = document.getElementById('adminToggle');
  var adminMode = false;

  var renderPreview = WUS.debounce(function () {
    try {
      var html = GEN.build(state, { forceAdmin: adminMode });
      frame.srcdoc = html;
      urlPill.textContent = (adminMode ? 'yoursite.com/?admin=1' : 'yoursite.com');
      updateSubsBadge();
    } catch (e) {
      WUS.toast('Preview failed to render', 'error');
      console.error(e);
    }
  }, 300);

  function refreshPreviewNow() { renderPreview(); }

  /* Subscriber count badge — reads the iframe's localStorage namespace.
     Since the iframe shares our origin (allow-same-origin), we can read it. */
  function updateSubsBadge() {
    try {
      var doc = frame.contentWindow;
      // The exported page keys by location.pathname; in srcdoc the path is "about:srcdoc"
      // or the parent path. We read all csb_subscribers_* keys to be safe.
      var ls = doc && doc.localStorage;
      var count = 0;
      if (ls) {
        for (var i = 0; i < ls.length; i++) {
          var k = ls.key(i);
          if (k && k.indexOf('csb_subscribers_') === 0) {
            try { count += (JSON.parse(ls.getItem(k)) || []).length; } catch (e) {}
          }
        }
      }
      document.getElementById('subsCount').textContent = count;
    } catch (e) {
      // cross-origin or not ready — leave as is
    }
  }

  /* --------------------------- Event wiring -------------------------- */
  // Accordion toggle (event delegation)
  accordionEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-acc-toggle]');
    if (!t) return;
    var id = t.getAttribute('data-acc-toggle');
    var item = accordionEl.querySelector('[data-panel="' + id + '"]');
    var nowOpen = !item.classList.contains('open');
    item.classList.toggle('open', nowOpen);
    t.setAttribute('aria-expanded', nowOpen);
    openPanels[id] = nowOpen;
    WUS.store.set(PREFIX + 'open', openPanels);
    if (id === 'social' && nowOpen) renderSocials();
  });

  // Generic bound inputs (text / textarea / select / range / color / checkbox)
  accordionEl.addEventListener('input', onBoundInput);
  accordionEl.addEventListener('change', onBoundInput);

  function onBoundInput(e) {
    var el = e.target;
    var key = el.getAttribute('data-bind');
    if (!key) return;
    var val;
    if (el.type === 'checkbox') val = el.checked;
    else if (el.type === 'range') val = parseFloat(el.value);
    else val = el.value;
    state[key] = val;

    // keep color picker + hex text in sync
    if (el.getAttribute('data-colorpair')) {
      var txt = accordionEl.querySelector('[data-colortext="' + key + '"]');
      if (txt) txt.value = val;
    }
    if (el.getAttribute('data-colortext')) {
      var v = val.trim();
      if (/^#?[0-9a-fA-F]{6}$/.test(v)) {
        if (v[0] !== '#') v = '#' + v;
        state[key] = v;
        var pick = accordionEl.querySelector('[data-colorpair="' + key + '"]');
        if (pick) pick.value = v;
      }
    }
    // range value label
    if (el.getAttribute('data-range')) {
      var lbl = accordionEl.querySelector('[data-rangeval="' + key + '"]');
      if (lbl && key === 'overlay') lbl.textContent = Math.round(val * 100) + '%';
    }
    saveSoon();
    renderPreview();
  }

  // Choice grids (countdown style, background, font)
  accordionEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-choice]');
    if (!btn) return;
    var key = btn.getAttribute('data-choice');
    var val = btn.getAttribute('data-val');
    state[key] = val;
    // update pressed states within this group
    var group = btn.closest('.choice-grid');
    group.querySelectorAll('[data-choice="' + key + '"]').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn);
    });
    saveSoon();
    renderPreview();
  });

  // Social add / remove / change (delegation on document for robustness)
  accordionEl.addEventListener('click', function (e) {
    if (e.target.closest('#addSocial')) {
      var used = state.socials.map(function (s) { return s.platform; });
      var next = Object.keys(DATA.SOCIAL).find(function (k) { return used.indexOf(k) === -1; }) || 'website';
      state.socials.push({ id: WUS.uid(), platform: next, url: '' });
      saveSoon(); renderSocials(); renderPreview();
      return;
    }
    var rm = e.target.closest('[data-social-remove]');
    if (rm) {
      var id = rm.getAttribute('data-social-remove');
      state.socials = state.socials.filter(function (s) { return s.id !== id; });
      saveSoon(); renderSocials(); renderPreview();
    }
  });
  accordionEl.addEventListener('input', function (e) {
    var u = e.target.getAttribute('data-social-url');
    if (u) {
      var s = state.socials.find(function (x) { return x.id === u; });
      if (s) { s.url = e.target.value; saveSoon(); renderPreview(); }
    }
  });
  accordionEl.addEventListener('change', function (e) {
    var p = e.target.getAttribute('data-social-platform');
    if (p) {
      var s = state.socials.find(function (x) { return x.id === p; });
      if (s) {
        s.platform = e.target.value;
        // refresh placeholder for the row
        var row = e.target.closest('.social-row');
        var input = row && row.querySelector('[data-social-url]');
        if (input && DATA.SOCIAL[s.platform]) input.placeholder = DATA.SOCIAL[s.platform].placeholder;
        saveSoon(); renderPreview();
      }
    }
  });

  /* ----------------------------- Templates --------------------------- */
  document.querySelectorAll('[data-template]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-template');
      var fn = DATA.templates[name];
      if (!fn) return;
      state = fn();
      WUS.store.set(PREFIX + 'config', state);
      renderAccordion();
      renderPreview();
      WUS.toast('Applied “' + btn.textContent.trim() + '” template');
    });
  });

  /* --------------------------- Load example -------------------------- */
  function loadExample() {
    state = DATA.example();
    WUS.store.set(PREFIX + 'config', state);
    renderAccordion();
    renderPreview();
    WUS.toast('Example loaded — tweak away');
  }
  document.getElementById('loadExampleBtn').addEventListener('click', loadExample);

  /* ------------------------------ Reset ------------------------------ */
  var confirmModal = document.getElementById('confirmModal');
  function openConfirm() { confirmModal.hidden = false; }
  function closeConfirm() { confirmModal.hidden = true; }
  document.getElementById('resetBtn').addEventListener('click', openConfirm);
  confirmModal.querySelector('[data-confirm-cancel]').addEventListener('click', closeConfirm);
  confirmModal.addEventListener('click', function (e) { if (e.target === confirmModal) closeConfirm(); });
  document.getElementById('confirmReset').addEventListener('click', function () {
    state = DATA.defaults();
    WUS.store.set(PREFIX + 'config', state);
    openPanels = { content: true };
    WUS.store.set(PREFIX + 'open', openPanels);
    renderAccordion();
    renderPreview();
    closeConfirm();
    WUS.toast('Reset to defaults');
  });

  /* ------------------------- Export / Copy --------------------------- */
  var exportModal = document.getElementById('exportModal');
  var exportFilename = document.getElementById('exportFilename');
  var exportSource = document.getElementById('exportSource');

  function openExport() {
    try {
      var html = GEN.build(state);
      exportSource.textContent = html;
      exportModal.hidden = false;
    } catch (e) {
      WUS.toast('Could not generate HTML', 'error');
    }
  }
  function closeExport() { exportModal.hidden = true; }
  function doDownload() {
    try {
      var name = (exportFilename.value || 'index.html').trim();
      if (!/\.html?$/i.test(name)) name += '.html';
      WUS.download(name, GEN.build(state), 'text/html;charset=utf-8');
      WUS.toast('Downloaded ' + name);
      closeExport();
    } catch (e) { WUS.toast('Export failed', 'error'); }
  }
  function doCopy() {
    try {
      WUS.copy(GEN.build(state), 'HTML copied to clipboard');
    } catch (e) { WUS.toast('Copy failed', 'error'); }
  }

  document.getElementById('exportBtn').addEventListener('click', openExport);
  document.getElementById('exportBtn2').addEventListener('click', openExport);
  document.getElementById('copyBtn').addEventListener('click', doCopy);
  document.getElementById('doDownload').addEventListener('click', doDownload);
  document.getElementById('doCopy').addEventListener('click', function () { doCopy(); closeExport(); });
  exportModal.querySelector('[data-close-export]').addEventListener('click', closeExport);
  exportModal.addEventListener('click', function (e) { if (e.target === exportModal) closeExport(); });

  /* ------------------------- Preview controls ------------------------ */
  document.getElementById('refreshPreview').addEventListener('click', function () {
    refreshPreviewNow();
    WUS.toast('Preview refreshed');
  });
  adminToggle.addEventListener('click', function () {
    adminMode = !adminMode;
    adminToggle.classList.toggle('is-active', adminMode);
    renderPreview();
  });

  /* ----------------------------- Mobile tabs ------------------------- */
  var workspace = document.querySelector('.workspace');
  document.querySelectorAll('[data-mobile-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-mobile-tab');
      workspace.setAttribute('data-mobile-view', view);
      document.querySelectorAll('[data-mobile-tab]').forEach(function (b) {
        b.setAttribute('aria-selected', b === btn);
      });
      if (view === 'preview') refreshPreviewNow();
    });
  });

  /* ------------------------------ Help modal ------------------------- */
  var helpModal = document.getElementById('helpModal');
  function openHelp() { helpModal.hidden = false; }
  function closeHelp() { helpModal.hidden = true; }
  document.querySelectorAll('[data-shortcut-help]').forEach(function (b) { b.addEventListener('click', openHelp); });
  helpModal.querySelector('[data-close-help]').addEventListener('click', closeHelp);
  helpModal.addEventListener('click', function (e) { if (e.target === helpModal) closeHelp(); });

  // Global ESC closes any open modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!helpModal.hidden) closeHelp();
      if (!exportModal.hidden) closeExport();
      if (!confirmModal.hidden) closeConfirm();
    }
  });

  /* ----------------------------- Shortcuts --------------------------- */
  WUS.registerShortcut('mod+e', function () { openExport(); }, 'Export standalone HTML');
  WUS.registerShortcut('mod+shift+c', function () { doCopy(); }, 'Copy HTML to clipboard');
  WUS.registerShortcut('mod+s', function () {
    WUS.store.set(PREFIX + 'config', state);
    WUS.toast('Snapshot saved');
  }, 'Save snapshot');
  WUS.registerShortcut('?', function () { openHelp(); }, 'Show keyboard shortcuts');

  /* ------------------------------- Init ------------------------------ */
  renderAccordion();
  renderPreview();
  // Re-read subscriber count once the iframe has loaded.
  frame.addEventListener('load', updateSubsBadge);
})();
