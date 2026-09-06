/* =====================================================================
   Coming Soon Builder Pro — generator.js
   Pure function: takes a config object and returns a complete, standalone
   HTML document string. The SAME output powers the live <iframe srcdoc>
   and the exported file, so what you see is exactly what you ship.
   Exposed as window.CSB_GEN.build(config).
   ===================================================================== */
(function () {
  'use strict';

  var SOCIAL = window.CSB_DATA.SOCIAL;

  /* HTML-escape for text nodes. */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* Escape for a JS single-quoted string literal embedded in the page. */
  function jsStr(s) {
    return String(s == null ? '' : s)
      .replace(/\\/g, '\\\\').replace(/'/g, "\\'")
      .replace(/\r/g, '').replace(/\n/g, '\\n')
      .replace(/<\/script>/gi, '<\\/script>');
  }
  /* Escape a closing-style sequence inside <style>. */
  function cssSafe(s) { return String(s == null ? '' : s).replace(/<\/style>/gi, '<\\/style>'); }

  /* Font stacks (system only — no external fonts). */
  function fontStack(font) {
    if (font === 'serif') return "Georgia, 'Times New Roman', 'Iowan Old Style', serif";
    if (font === 'mono') return "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
    return "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  }

  /* Background CSS for the chosen style. */
  function backgroundCss(c) {
    var p = c.bgPrimary, s = c.bgSecondary;
    switch (c.bgStyle) {
      case 'solid':
        return 'background:' + p + ';';
      case 'split':
        return 'background:linear-gradient(105deg,' + p + ' 0%,' + p + ' 50%,' + s + ' 50%,' + s + ' 100%);';
      case 'mesh':
        return 'background-color:' + s + ';' +
          'background-image:' +
          'radial-gradient(at 18% 22%, ' + hexA(p, .55) + ' 0px, transparent 50%),' +
          'radial-gradient(at 82% 12%, ' + hexA(c.accent, .42) + ' 0px, transparent 50%),' +
          'radial-gradient(at 70% 80%, ' + hexA(p, .40) + ' 0px, transparent 50%),' +
          'radial-gradient(at 25% 88%, ' + hexA(c.accent, .30) + ' 0px, transparent 50%);';
      case 'stars':
        return 'background:radial-gradient(ellipse at 50% 30%,' + hexA(p, .35) + ' 0%, transparent 60%),' +
          'linear-gradient(180deg,' + s + ' 0%, #03040a 100%);';
      case 'gradient':
      default:
        return 'background:linear-gradient(135deg,' + p + ' 0%,' + mix(p, s) + ' 50%,' + s + ' 100%);' +
          'background-size:220% 220%;animation:csbGrad 16s ease infinite;';
    }
  }

  /* Convert #rrggbb + alpha to rgba(). */
  function hexA(hex, a) {
    var h = String(hex || '#000000').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 0;
    var g = parseInt(h.slice(2, 4), 16) || 0;
    var b = parseInt(h.slice(4, 6), 16) || 0;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  /* Midpoint mix of two hex colors. */
  function mix(a, b) {
    function rgb(hex) {
      var h = String(hex || '#000').replace('#', '');
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
    }
    var x = rgb(a), y = rgb(b);
    var m = x.map(function (v, i) { return Math.round((v + y[i]) / 2); });
    return 'rgb(' + m[0] + ',' + m[1] + ',' + m[2] + ')';
  }

  /* Countdown markup for a given style. The unit container ids are stable
     so the page script can update them. */
  function countdownMarkup(c) {
    var units = ['days', 'hours', 'mins', 'secs'];
    var labels = { days: 'Days', hours: 'Hours', mins: 'Minutes', secs: 'Seconds' };
    var cells = units.map(function (u) {
      var label = c.showLabels ? '<span class="cd-label">' + labels[u] + '</span>' : '';
      if (c.countdownStyle === 'ring') {
        return '<div class="cd-cell cd-ring" data-unit="' + u + '">' +
          '<svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52"/>' +
          '<circle class="ring-fg" cx="60" cy="60" r="52"/></svg>' +
          '<span class="cd-num" data-num>00</span>' + label + '</div>';
      }
      if (c.countdownStyle === 'flip') {
        return '<div class="cd-cell cd-flip" data-unit="' + u + '">' +
          '<span class="cd-num" data-num>00</span>' + label + '</div>';
      }
      // boxes + minimal share the same simple structure (styled differently)
      return '<div class="cd-cell" data-unit="' + u + '">' +
        '<span class="cd-num" data-num>00</span>' + label + '</div>';
    }).join(c.countdownStyle === 'minimal' ? '<span class="cd-sep">:</span>' : '');
    return '<div class="countdown cd-style-' + c.countdownStyle + '" id="countdown" aria-live="off">' + cells + '</div>';
  }

  /* Social row markup. */
  function socialMarkup(c) {
    if (!c.socials || !c.socials.length) return '';
    var items = c.socials.filter(function (s) { return s.url && SOCIAL[s.platform]; }).map(function (s) {
      var def = SOCIAL[s.platform];
      return '<a class="social" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(def.label) + '">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + def.svg + '</svg></a>';
    }).join('');
    if (!items) return '';
    return '<nav class="socials" aria-label="Social links">' + items + '</nav>';
  }

  /* The CSS for the generated page (string). */
  function pageCss(c) {
    var font = fontStack(c.font);
    var ringStyle = c.countdownStyle === 'ring';
    return cssSafe(
      '*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}' +
      'html{-webkit-text-size-adjust:100%}' +
      'body{min-height:100vh;font-family:' + font + ';color:' + c.textColor + ';' +
        'display:flex;flex-direction:column;align-items:center;justify-content:center;' +
        'text-align:center;padding:48px 22px;position:relative;overflow-x:hidden;line-height:1.55;' +
        '-webkit-font-smoothing:antialiased}' +
      // background layer
      '.bg{position:fixed;inset:0;z-index:-2;' + backgroundCss(c) + '}' +
      '.overlay{position:fixed;inset:0;z-index:-1;background:#000;opacity:' + c.overlay + ';pointer-events:none}' +
      '@keyframes csbGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
      // stars
      '.stars{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}' +
      '.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.0;' +
        'animation:twinkle 4s ease-in-out infinite}' +
      '@keyframes twinkle{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:.9;transform:scale(1.25)}}' +
      // content
      '.wrap{max-width:760px;width:100%;animation:rise .8s cubic-bezier(.16,1,.3,1) both}' +
      '@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}' +
      '.logo{font-size:clamp(1.2rem,1rem+1vw,1.6rem);font-weight:800;letter-spacing:-.02em;' +
        'margin-bottom:34px;display:inline-flex;align-items:center;gap:10px}' +
      '.eyebrow{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;' +
        'color:' + c.accent + ';border:1px solid ' + hexA(c.accent, .35) + ';background:' + hexA(c.accent, .12) + ';' +
        'padding:6px 14px;border-radius:999px;margin-bottom:22px}' +
      'h1{font-size:clamp(2rem,1.4rem+3.4vw,3.6rem);font-weight:800;letter-spacing:-.03em;line-height:1.08;margin-bottom:18px}' +
      '.tagline{font-size:clamp(1rem,.95rem+.5vw,1.25rem);opacity:.85;max-width:560px;margin:0 auto 14px}' +
      '.desc{font-size:.97rem;opacity:.62;max-width:520px;margin:0 auto 8px}' +
      // countdown base
      '.countdown{display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;margin:40px 0 8px}' +
      '.cd-cell{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:74px}' +
      '.cd-num{font-variant-numeric:tabular-nums;font-weight:800;line-height:1}' +
      '.cd-label{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;opacity:.6}' +
      // boxes
      '.cd-style-boxes .cd-num{font-size:clamp(2rem,1.4rem+2.4vw,3rem);background:' + hexA('#ffffff', .07) + ';' +
        'border:1px solid ' + hexA(c.textColor, .14) + ';border-radius:16px;padding:18px 8px;min-width:88px;' +
        'backdrop-filter:blur(8px);box-shadow:0 10px 30px -12px rgba(0,0,0,.5)}' +
      // flip
      '.cd-style-flip .cd-num{font-size:clamp(2rem,1.4rem+2.4vw,3rem);position:relative;min-width:96px;padding:20px 8px;' +
        'background:linear-gradient(180deg,' + hexA('#ffffff', .12) + ',' + hexA('#ffffff', .04) + ');' +
        'border:1px solid ' + hexA(c.textColor, .16) + ';border-radius:14px;' +
        'box-shadow:inset 0 -1px 0 rgba(0,0,0,.4),0 14px 34px -14px rgba(0,0,0,.6)}' +
      '.cd-style-flip .cd-num::after{content:"";position:absolute;left:8px;right:8px;top:50%;height:1px;' +
        'background:rgba(0,0,0,.35)}' +
      '.cd-flip.flipping .cd-num{animation:flip .4s ease}' +
      '@keyframes flip{0%{transform:rotateX(0)}50%{transform:rotateX(-12deg)}100%{transform:rotateX(0)}}' +
      // minimal
      '.cd-style-minimal{gap:6px;align-items:center}' +
      '.cd-style-minimal .cd-cell{min-width:auto}' +
      '.cd-style-minimal .cd-num{font-size:clamp(1.8rem,1.4rem+2vw,2.6rem);font-weight:700}' +
      '.cd-style-minimal .cd-sep{font-size:clamp(1.8rem,1.4rem+2vw,2.6rem);font-weight:300;opacity:.4;padding:0 2px;align-self:flex-start}' +
      // ring
      (ringStyle ?
        '.cd-style-ring .cd-cell{position:relative;width:120px;height:120px;justify-content:center}' +
        '.cd-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}' +
        '.cd-ring circle{fill:none;stroke-width:8}' +
        '.cd-ring .ring-bg{stroke:' + hexA(c.textColor, .12) + '}' +
        '.cd-ring .ring-fg{stroke:' + c.accent + ';stroke-linecap:round;transition:stroke-dashoffset .5s ease}' +
        '.cd-style-ring .cd-num{font-size:1.7rem;z-index:1}' +
        '.cd-style-ring .cd-label{position:absolute;bottom:-26px}' : '') +
      // email form
      '.capture{margin:38px auto 0;max-width:440px;width:100%}' +
      '.capture form{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}' +
      '.capture input{flex:1;min-width:200px;padding:14px 16px;font-size:15px;font-family:inherit;color:' + c.textColor + ';' +
        'background:' + hexA('#ffffff', .08) + ';border:1px solid ' + hexA(c.textColor, .2) + ';border-radius:12px;outline:none;' +
        'transition:border-color .2s,box-shadow .2s}' +
      '.capture input::placeholder{color:' + hexA(c.textColor, .5) + '}' +
      '.capture input:focus{border-color:' + c.accent + ';box-shadow:0 0 0 3px ' + hexA(c.accent, .25) + '}' +
      '.capture button{padding:14px 22px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;color:#fff;' +
        'background:' + c.accent + ';border:none;border-radius:12px;transition:transform .15s,filter .2s,box-shadow .2s;' +
        'box-shadow:0 10px 28px -10px ' + hexA(c.accent, .8) + '}' +
      '.capture button:hover{transform:translateY(-1px);filter:brightness(1.08)}' +
      '.capture button:active{transform:translateY(0)}' +
      '.capture .note{margin-top:12px;font-size:13px;opacity:.7;min-height:18px}' +
      '.capture.done form{display:none}' +
      '.capture .success{display:none;font-size:1.05rem;font-weight:600}' +
      '.capture.done .success{display:block;animation:rise .5s ease both}' +
      // socials
      '.socials{display:flex;gap:12px;justify-content:center;margin-top:38px}' +
      '.social{width:42px;height:42px;display:grid;place-items:center;border-radius:11px;color:' + c.textColor + ';' +
        'background:' + hexA('#ffffff', .08) + ';border:1px solid ' + hexA(c.textColor, .16) + ';opacity:.85;' +
        'transition:transform .18s,opacity .18s,background .2s}' +
      '.social:hover{transform:translateY(-2px);opacity:1;background:' + hexA(c.accent, .9) + ';color:#fff;border-color:transparent}' +
      '.social svg{width:19px;height:19px}' +
      '.launched h1{margin-bottom:8px}' +
      // admin panel
      '.admin{position:fixed;inset:0;z-index:50;background:#0b0c12;color:#e7e9f0;font-family:' + fontStack('modern') + ';' +
        'display:flex;flex-direction:column;align-items:center;padding:40px 20px;overflow:auto}' +
      '.admin .panel{width:100%;max-width:680px;background:#13141d;border:1px solid #262838;border-radius:18px;padding:26px}' +
      '.admin h2{font-size:1.4rem;margin-bottom:4px}' +
      '.admin .sub{color:#8a8fa3;font-size:14px;margin-bottom:20px}' +
      '.admin .stat{display:inline-block;font-size:13px;font-weight:700;color:#a5b4fc;background:#1e2030;border:1px solid #2c2f44;' +
        'padding:6px 12px;border-radius:999px;margin-bottom:18px}' +
      '.admin table{width:100%;border-collapse:collapse;font-size:14px}' +
      '.admin th,.admin td{text-align:left;padding:10px 12px;border-bottom:1px solid #232536}' +
      '.admin th{color:#8a8fa3;font-size:12px;text-transform:uppercase;letter-spacing:.06em}' +
      '.admin .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}' +
      '.admin button{padding:10px 16px;font-size:14px;font-weight:600;font-family:inherit;cursor:pointer;border-radius:10px;' +
        'border:1px solid #2c2f44;background:#1e2030;color:#e7e9f0;transition:background .2s}' +
      '.admin button:hover{background:#262a3d}' +
      '.admin .empty{color:#6b7080;padding:30px;text-align:center}' +
      '@media(max-width:520px){.cd-cell{min-width:62px}.cd-style-boxes .cd-num{min-width:68px}.cd-style-flip .cd-num{min-width:72px}}' +
      cssSafe(c.customCss || '')
    );
  }

  /* The page's own JS (string) — countdown ticking + email capture + admin. */
  function pageJs(c, forceAdmin) {
    var data = {
      launch: c.launch,
      tz: c.timezone,
      style: c.countdownStyle,
      launchedMsg: c.launchedMsg,
      success: c.emailSuccess,
      emailOn: !!c.emailOn,
      logo: c.logo,
      bgStyle: c.bgStyle
    };
    // Serialize config safely into the page.
    var json = JSON.stringify(data).replace(/</g, '\\u003c');
    return (
      '(function(){"use strict";\n' +
      (forceAdmin ? 'window.__CSB_ADMIN__=true;\n' : '') +
      'var CFG=' + json + ';\n' +
      'var KEY="csb_subscribers_"+location.pathname;\n' +
      'function getSubs(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}\n' +
      'function setSubs(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}\n' +
      // ---- Admin panel (?admin=1) ----
      'function isAdmin(){return /[?&]admin=1\\b/.test(location.search)||window.__CSB_ADMIN__===true}\n' +
      'function esc(s){return String(s).replace(/[&<>\"\\x27]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","\\x27":"&#39;"}[c]})}\n' +
      'function renderAdmin(){\n' +
      ' var subs=getSubs();\n' +
      ' var rows=subs.length?subs.map(function(s,i){return "<tr><td>"+(i+1)+"</td><td>"+esc(s.email)+"</td><td>"+new Date(s.ts).toLocaleString()+"</td></tr>"}).join(""):"";\n' +
      ' var body=subs.length?("<table><thead><tr><th>#</th><th>Email</th><th>Subscribed</th></tr></thead><tbody>"+rows+"</tbody></table>"):"<div class=\\"empty\\">No subscribers yet. Emails captured on this page appear here.</div>";\n' +
      ' var d=document.createElement("div");d.className="admin";\n' +
      ' d.innerHTML="<div class=\\"panel\\"><h2>Subscribers</h2><div class=\\"sub\\">"+esc(CFG.logo)+" — coming soon page</div>"+\n' +
      '  "<span class=\\"stat\\">"+subs.length+" total</span>"+body+\n' +
      '  "<div class=\\"row\\"><button id=\\"csb-export\\">Export CSV</button><button id=\\"csb-clear\\">Clear all</button><button id=\\"csb-back\\">Back to page</button></div></div>";\n' +
      ' document.body.innerHTML="";document.body.appendChild(d);\n' +
      ' document.getElementById("csb-back").onclick=function(){window.__CSB_ADMIN__=false;if(location.search)location.search="";else location.reload();};\n' +
      ' document.getElementById("csb-clear").onclick=function(){if(confirm("Delete all subscribers?")){setSubs([]);renderAdmin();}};\n' +
      ' document.getElementById("csb-export").onclick=function(){\n' +
      '  var s=getSubs();var csv="email,subscribed_at\\n"+s.map(function(x){return \'"\'+x.email.replace(/"/g,\'""\')+\'",\'+new Date(x.ts).toISOString()}).join("\\n");\n' +
      '  var b=new Blob([csv],{type:"text/csv"});var u=URL.createObjectURL(b);var a=document.createElement("a");a.href=u;a.download="subscribers.csv";a.click();setTimeout(function(){URL.revokeObjectURL(u)},800);\n' +
      ' };\n' +
      '}\n' +
      'if(isAdmin()){renderAdmin();return;}\n' +
      // ---- Countdown ----
      'function targetMs(){\n' +
      ' if(!CFG.launch)return 0;\n' +
      ' if(CFG.tz==="utc"){return new Date(CFG.launch+":00Z").getTime()}\n' +
      ' return new Date(CFG.launch).getTime();\n' +
      '}\n' +
      'var prev={};\n' +
      'function set(unit,val){\n' +
      ' var cell=document.querySelector(\'[data-unit="\'+unit+\'"]\');if(!cell)return;\n' +
      ' var el=cell.querySelector("[data-num]");if(!el)return;\n' +
      ' var str=String(val).padStart(2,"0");\n' +
      ' if(el.textContent!==str){\n' +
      '  el.textContent=str;\n' +
      '  if(CFG.style==="flip"){cell.classList.remove("flipping");void cell.offsetWidth;cell.classList.add("flipping");}\n' +
      '  if(CFG.style==="ring"){var fg=cell.querySelector(".ring-fg");if(fg){var max=unit==="days"?365:unit==="hours"?24:60;var C=2*Math.PI*52;fg.style.strokeDasharray=C;fg.style.strokeDashoffset=C*(1-val/max);}}\n' +
      ' }\n' +
      '}\n' +
      'function done(){\n' +
      ' var cd=document.getElementById("countdown");if(cd)cd.style.display="none";\n' +
      ' var h=document.querySelector("h1");if(h){h.textContent=CFG.launchedMsg||"We are live!";}\n' +
      ' var eb=document.querySelector(".eyebrow");if(eb)eb.textContent="Live now";\n' +
      ' document.body.classList.add("launched");\n' +
      '}\n' +
      'var T=targetMs();var ticking;\n' +
      'function tick(){\n' +
      ' var diff=T-Date.now();\n' +
      ' if(!T||diff<=0){set("days",0);set("hours",0);set("mins",0);set("secs",0);done();clearInterval(ticking);return;}\n' +
      ' var d=Math.floor(diff/86400000);diff-=d*86400000;\n' +
      ' var h=Math.floor(diff/3600000);diff-=h*3600000;\n' +
      ' var m=Math.floor(diff/60000);diff-=m*60000;\n' +
      ' var s=Math.floor(diff/1000);\n' +
      ' set("days",d);set("hours",h);set("mins",m);set("secs",s);\n' +
      '}\n' +
      'if(document.getElementById("countdown")){tick();ticking=setInterval(tick,1000);}\n' +
      // ---- Email capture ----
      'var cap=document.getElementById("capture");\n' +
      'if(cap){\n' +
      ' var form=cap.querySelector("form");var note=cap.querySelector(".note");\n' +
      ' form.addEventListener("submit",function(e){\n' +
      '  e.preventDefault();\n' +
      '  var input=form.querySelector("input");var email=(input.value||"").trim();\n' +
      '  if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){if(note)note.textContent="Please enter a valid email address.";return;}\n' +
      '  var subs=getSubs();\n' +
      '  if(subs.some(function(s){return s.email.toLowerCase()===email.toLowerCase()})){if(note)note.textContent="You are already on the list.";return;}\n' +
      '  subs.push({email:email,ts:Date.now()});setSubs(subs);\n' +
      '  cap.classList.add("done");\n' +
      ' });\n' +
      '}\n' +
      // ---- Stars background ----
      'if(CFG.bgStyle==="stars"){\n' +
      ' var sw=document.createElement("div");sw.className="stars";var html="";\n' +
      ' for(var i=0;i<70;i++){html+=\'<i style="left:\'+(Math.random()*100).toFixed(2)+\'%;top:\'+(Math.random()*100).toFixed(2)+\'%;animation-delay:\'+(Math.random()*4).toFixed(2)+\'s"></i>\';}\n' +
      ' sw.innerHTML=html;document.body.appendChild(sw);\n' +
      '}\n' +
      '})();'
    );
  }

  /* The full page <body> content. */
  function bodyHtml(c) {
    var eyebrow = '<span class="eyebrow">Coming soon</span>';
    var logo = c.logo ? '<div class="logo">' + esc(c.logo) + '</div>' : '';
    var desc = c.description ? '<p class="desc">' + esc(c.description) + '</p>' : '';
    var countdown = countdownMarkup(c);
    var capture = '';
    if (c.emailOn) {
      capture =
        '<div class="capture" id="capture">' +
          '<form novalidate>' +
            '<input type="email" inputmode="email" autocomplete="email" placeholder="' + esc(c.emailPlaceholder) + '" aria-label="Email address" required>' +
            '<button type="submit">' + esc(c.emailButton) + '</button>' +
          '</form>' +
          '<p class="note" aria-live="polite"></p>' +
          '<p class="success">' + esc(c.emailSuccess) + '</p>' +
        '</div>';
    }
    var socials = socialMarkup(c);
    return '<div class="bg"></div><div class="overlay"></div>' +
      '<main class="wrap">' + logo + eyebrow +
      '<h1>' + esc(c.headline) + '</h1>' +
      '<p class="tagline">' + esc(c.tagline) + '</p>' + desc +
      countdown + capture + socials +
      '</main>';
  }

  /* Favicon as inline SVG data URI from an emoji. */
  function faviconHref(emoji) {
    var e = emoji && emoji.trim() ? emoji.trim() : '🚀';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<text y="0.9em" font-size="84">' + esc(e) + '</text></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  /* Assemble the complete standalone document.
     opts.forceAdmin (preview only) renders the admin panel without ?admin=1. */
  function build(c, opts) {
    opts = opts || {};
    var title = (c.logo ? c.logo + ' — ' : '') + 'Coming Soon';
    var doc =
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
      '<meta charset="UTF-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
      '<title>' + esc(title) + '</title>\n' +
      '<meta name="description" content="' + esc(c.tagline) + '">\n' +
      '<meta property="og:title" content="' + esc(title) + '">\n' +
      '<meta property="og:description" content="' + esc(c.tagline) + '">\n' +
      '<link rel="icon" href="' + faviconHref(c.faviconEmoji) + '">\n' +
      (c.headExtra ? c.headExtra + '\n' : '') +
      '<style>\n' + pageCss(c) + '\n</style>\n' +
      '</head>\n<body>\n' +
      bodyHtml(c) + '\n' +
      '<script>\n' + pageJs(c, opts.forceAdmin) + '\n<\/script>\n' +
      '</body>\n</html>';
    return doc;
  }

  window.CSB_GEN = { build: build, esc: esc, jsStr: jsStr };
})();
