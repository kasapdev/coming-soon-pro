/* =====================================================================
   Coming Soon Builder Pro — templates.js
   Static data: default config, social platform catalog, template presets,
   and a realistic example. Exposed via window.CSB_DATA (classic script).
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Social platform catalog. Each entry carries a label and an inline
     SVG path-set string used both in the builder and the exported page.
     Icons are simple, monochrome, currentColor-based 24x24 glyphs.
     ------------------------------------------------------------------ */
  var SOCIAL = {
    x: {
      label: 'X (Twitter)', placeholder: 'https://x.com/yourhandle',
      svg: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'
    },
    instagram: {
      label: 'Instagram', placeholder: 'https://instagram.com/yourhandle',
      svg: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'
    },
    github: {
      label: 'GitHub', placeholder: 'https://github.com/yourname',
      svg: '<path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.8 1.08.8 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/>'
    },
    linkedin: {
      label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourname',
      svg: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>'
    },
    discord: {
      label: 'Discord', placeholder: 'https://discord.gg/yourserver',
      svg: '<path d="M20.32 4.37A19.8 19.8 0 0 0 15.41 3a.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.3 18.3 0 0 0-5.44 0c-.16-.39-.41-.87-.62-1.25A.08.08 0 0 0 8.58 3a19.74 19.74 0 0 0-4.92 1.37.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.29 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1 0-.13l.37-.29a.07.07 0 0 1 .08-.01 14.2 14.2 0 0 0 12.06 0 .07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.78 1.36 1.23 1.99a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.54-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/>'
    },
    tiktok: {
      label: 'TikTok', placeholder: 'https://tiktok.com/@yourhandle',
      svg: '<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>'
    },
    youtube: {
      label: 'YouTube', placeholder: 'https://youtube.com/@yourchannel',
      svg: '<path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.55 15.57V8.43L15.82 12z"/>'
    },
    website: {
      label: 'Website', placeholder: 'https://yoursite.com',
      svg: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" fill="none" stroke="currentColor" stroke-width="2"/>'
    }
  };

  /* Build a launch datetime string (datetime-local format) N days ahead. */
  function daysFromNow(days) {
    var d = new Date(Date.now() + days * 86400000);
    // normalize to a tidy time
    d.setHours(10, 0, 0, 0);
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* ------------------------------------------------------------------
     Default config — the shape of the entire app state.
     ------------------------------------------------------------------ */
  function defaults() {
    return {
      // 1) Content
      logo: 'Nova',
      headline: 'Something amazing is coming',
      tagline: 'We are putting the finishing touches on a product we can’t wait to share.',
      description: '',

      // 2) Launch & countdown
      launch: daysFromNow(30),
      countdownStyle: 'flip',      // flip | boxes | minimal | ring
      showLabels: true,
      timezone: 'local',           // local | utc
      launchedMsg: 'We’re live! Thanks for waiting.',

      // 3) Email capture
      emailOn: true,
      emailPlaceholder: 'you@example.com',
      emailButton: 'Notify me',
      emailSuccess: 'You’re on the list. We’ll be in touch.',

      // 4) Background
      bgStyle: 'gradient',         // gradient | mesh | stars | solid | split
      bgPrimary: '#6366f1',
      bgSecondary: '#0b1020',
      overlay: 0.35,

      // 5) Social links
      socials: [],

      // 6) Typography & style
      font: 'modern',              // modern | serif | mono
      textColor: '#f8fafc',
      accent: '#8b5cf6',

      // 7) Advanced
      customCss: '',
      headExtra: '',
      faviconEmoji: '🚀'  // rocket
    };
  }

  /* ------------------------------------------------------------------
     Template presets — each returns a full config object.
     ------------------------------------------------------------------ */
  var TEMPLATES = {
    startup: function () {
      var c = defaults();
      c.logo = 'Nova';
      c.headline = 'The future of teamwork is almost here';
      c.tagline = 'Nova is a calmer way to plan, build, and ship together. Join the early-access list.';
      c.description = 'No noise. No clutter. Just your team and the work that matters — launching soon.';
      c.countdownStyle = 'flip';
      c.bgStyle = 'gradient';
      c.bgPrimary = '#6366f1';
      c.bgSecondary = '#070815';
      c.overlay = 0.45;
      c.font = 'modern';
      c.textColor = '#f8fafc';
      c.accent = '#8b5cf6';
      c.emailButton = 'Get early access';
      c.faviconEmoji = '⚡';
      c.socials = [
        { id: 'x', platform: 'x', url: 'https://x.com/novahq' },
        { id: 'gh', platform: 'github', url: 'https://github.com/novahq' },
        { id: 'li', platform: 'linkedin', url: 'https://linkedin.com/company/novahq' }
      ];
      return c;
    },
    agency: function () {
      var c = defaults();
      c.logo = 'Atelier&Co';
      c.headline = 'A new studio. A bolder vision.';
      c.tagline = 'We design brands and digital experiences that people remember. Our new home opens soon.';
      c.description = '';
      c.countdownStyle = 'boxes';
      c.bgStyle = 'mesh';
      c.bgPrimary = '#f97316';
      c.bgSecondary = '#fde68a';
      c.overlay = 0.12;
      c.font = 'serif';
      c.textColor = '#1c1917';
      c.accent = '#ea580c';
      c.emailButton = 'Stay in the loop';
      c.emailSuccess = 'Lovely. We’ll send word the moment we open.';
      c.faviconEmoji = '✨';
      c.socials = [
        { id: 'ig', platform: 'instagram', url: 'https://instagram.com/atelier.co' },
        { id: 'web', platform: 'website', url: 'https://atelier.co' }
      ];
      return c;
    },
    minimal: function () {
      var c = defaults();
      c.logo = '●';
      c.headline = 'Coming soon';
      c.tagline = 'A small, focused project. Leave your email and you’ll be the first to know.';
      c.description = '';
      c.countdownStyle = 'minimal';
      c.showLabels = true;
      c.bgStyle = 'solid';
      c.bgPrimary = '#0a0a0a';
      c.bgSecondary = '#0a0a0a';
      c.overlay = 0;
      c.font = 'mono';
      c.textColor = '#ededed';
      c.accent = '#ffffff';
      c.emailButton = 'Notify me';
      c.faviconEmoji = '●';
      c.socials = [];
      return c;
    }
  };

  /* A polished, fully populated example (Load Example button). */
  function example() {
    var c = TEMPLATES.startup();
    c.logo = 'Lumina';
    c.headline = 'Lumina is launching soon';
    c.tagline = 'The analytics workspace your whole team will actually enjoy using. Be first in line.';
    c.description = 'Real-time dashboards, zero setup, and insights that read like plain English. Early members get lifetime founder pricing.';
    c.launch = daysFromNow(21);
    c.bgStyle = 'stars';
    c.bgPrimary = '#7c3aed';
    c.bgSecondary = '#05060f';
    c.overlay = 0.55;
    c.accent = '#22d3ee';
    c.emailButton = 'Claim my spot';
    c.emailSuccess = 'You’re in. Watch your inbox for an invite.';
    c.faviconEmoji = '🌟';
    c.socials = [
      { id: 'x', platform: 'x', url: 'https://x.com/luminahq' },
      { id: 'ig', platform: 'instagram', url: 'https://instagram.com/luminahq' },
      { id: 'li', platform: 'linkedin', url: 'https://linkedin.com/company/luminahq' },
      { id: 'gh', platform: 'github', url: 'https://github.com/luminahq' }
    ];
    return c;
  }

  window.CSB_DATA = {
    SOCIAL: SOCIAL,
    defaults: defaults,
    templates: TEMPLATES,
    example: example,
    daysFromNow: daysFromNow
  };
})();
