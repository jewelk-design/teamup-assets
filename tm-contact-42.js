/* TeamUp Contact Us page (new design, module style). Root class .tc. Keeps the site's own contact form (Alpine, POST /contact, Turnstile). */
(function () {
  var P = ['/contact-us', '/contact-us-new'];
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (!window.__TC_FORCE && P.indexOf(path) === -1) return;
  var form = document.querySelector('form[action$="/contact"]');
  if (!form || form.dataset.tc) return;
  form.dataset.tc = '1';
  var main = document.querySelector('main');
  var section = form.closest('section');
  var card = form.parentElement;
  var grid = card.parentElement;
  if (!main || !section || !grid) return;

  var CAL = 'https://calendly.com/goldeninfotechbd/30min';
  var PHONE = '+880 17 4310 2642', TEL = 'tel:+8801743102642', WA = 'https://wa.me/8801743102642', MAIL = 'teamup@goldeninfosystems.com';
  var MAPQ = 'https://www.google.com/maps/search/?api=1&query=Golden+Info+Systems+Ltd+Uttara+Dhaka';

  if (!document.getElementById('tc-font')) {
    var fl = document.createElement('link'); fl.id = 'tc-font'; fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap';
    document.head.appendChild(fl);
  }

  var css = '' +
  '.tc-on main .space-y-12>*:not(.tc-keep){display:none!important}' +
  '.tc{--bg:#fff;--soft:#f3f6f5;--ink:#0c1412;--mut:#5a6663;--fade:#9aa6a3;--line:#e2e8e6;--teal:#10B5A4;--tealD:#0a7c71;--dark:#0b1210;--on:#e9f0ee;--onm:#94a6a1;' +
  'color:var(--ink);font-family:"Inter Tight",Figtree,system-ui,sans-serif;font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}' +
  '.tc *{box-sizing:border-box;min-width:0}.tc a{color:inherit}.tc p,.tc h1,.tc h2,.tc h3,.tc ul,.tc ol{margin:0}.tc ul,.tc ol{padding:0;list-style:none}' +
  '.tc .w{max-width:1240px;margin:0 auto;padding:0 32px;position:relative}' +
  '.tc.sec{padding:104px 0}' +
  '.tc .kick{display:inline-flex;align-items:center;gap:10px;font-size:17px;font-weight:600;color:var(--tealD)}.tc .sq{width:10px;height:10px;background:var(--teal);display:inline-block;flex:none}' +
  '.tc .h2{font-weight:600;font-size:clamp(32px,4.2vw,56px);line-height:1.05;letter-spacing:-.04em;margin-top:16px;text-wrap:balance}.tc .h2 .g{color:var(--tealD);display:block}' +
  '.tc .lede{color:var(--mut);font-size:19px;line-height:1.55;max-width:620px}' +
  '.tc .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;border-radius:6px;background:var(--ink);color:#fff!important;font-weight:600;font-size:16px;text-decoration:none;border:1px solid var(--ink);transition:background .25s,color .25s,border-color .25s}' +
  '.tc .btn:hover{background:var(--tealD);border-color:var(--tealD)}.tc .btn.o{background:transparent;color:var(--ink)!important}.tc .btn.o:hover{background:var(--ink);color:#fff!important}' +
  '.tc .btn.t{background:var(--teal);border-color:var(--teal);color:var(--dark)!important}.tc .btn.t:hover{background:#fff;border-color:#fff}' +
  '.tc .btn.ow{background:transparent;color:#fff!important;border-color:#fff}.tc .btn.ow:hover{background:#fff;color:var(--dark)!important}' +
  '.tc .btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}' +
  /* crumb */
  '.tc.crumb{padding:22px 0;border-bottom:1px solid var(--line);font-size:14px;color:var(--mut);background:#fff}.tc.crumb ol{display:flex;gap:8px}.tc.crumb li+li:before{content:"/";margin-right:8px;color:var(--fade)}.tc.crumb a{text-decoration:none}.tc.crumb a:hover{color:var(--tealD)}.tc.crumb [aria-current]{color:var(--ink);font-weight:600}' +
  /* hero section = the site form section */
  'section.tc.tc-hero{background:linear-gradient(180deg,var(--soft) 0,#fff 85%)!important;padding:72px 0 96px!important;animation:none!important;opacity:1!important;transform:none!important}' +
  '.tc-hero [x-data]{max-width:1240px!important;padding:0 32px!important}' +
  '.tc-hero .tc-grid{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,560px)!important;gap:64px!important;align-items:start}' +
  '.tc-hero .tc-intro h1{font-weight:600;font-size:clamp(34px,3.7vw,54px);line-height:1.06;letter-spacing:-.045em;margin:20px 0 0;color:var(--ink);text-align:left}' +
  '.tc-hero .tc-intro h1 .g{color:var(--tealD);display:block}' +
  '.tc-hero .tc-intro .lede{margin-top:24px}' +
  '.tc-hero .tc-pts{margin-top:28px;display:grid;gap:14px}.tc-hero .tc-pts li{display:flex;gap:12px;font-size:17px;color:var(--ink)}' +
  '.tc-hero .tc-pts svg{width:22px;height:22px;flex:none;margin-top:2px;fill:none;stroke:var(--tealD);stroke-width:2}' +
  '.tc-hero .tc-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}' +
  '.tc-hero .tc-mail{margin-top:22px;font-size:15.5px;color:var(--mut)}.tc-hero .tc-mail a{color:var(--ink);font-weight:600;text-decoration:none;border-bottom:2px solid var(--teal)}' +
  /* form card */
  '.tc-hero .tc-card{border-radius:14px!important;border:1px solid var(--line)!important;background:#fff!important;box-shadow:0 30px 80px -30px rgba(12,20,18,.25)!important;padding:36px!important;font-family:"Inter Tight",Figtree,system-ui,sans-serif}' +
  '.tc-hero .tc-card *{font-family:inherit!important}' +
  '.tc-hero .tc-card .tc-ch{font-size:24px;font-weight:600;letter-spacing:-.025em;color:var(--ink);margin:0 0 4px}.tc-hero .tc-card .tc-cs{font-size:15px;color:var(--mut);margin:0 0 24px}' +
  '.tc-hero form label{font-size:14px!important;font-weight:600!important;color:var(--ink)!important;margin-bottom:6px!important;line-height:1.4!important}' +
  '.tc-hero form input[type=text],.tc-hero form input[type=email],.tc-hero form input[type=tel],.tc-hero form textarea{width:100%;border:1px solid #cfd8d5!important;border-radius:8px!important;background:#fff!important;font-size:16px!important;color:var(--ink)!important;box-shadow:none!important;outline:0}' +
  '.tc-hero form input[type=text],.tc-hero form input[type=email],.tc-hero form input[type=tel]{min-height:48px}' +
  '.tc-hero form input:focus,.tc-hero form textarea:focus{border-color:var(--teal)!important;box-shadow:0 0 0 3px rgba(16,181,164,.18)!important}' +
  '.tc-hero form textarea{min-height:104px}' +
  '.tc-hero form .grid{gap:18px!important}.tc-hero form.space-y-6>*+*{margin-top:20px!important}' +
  '.tc-hero .tc-full{grid-column:1/-1}' +
  '.tc-names{display:grid;grid-template-columns:1fr 1fr;gap:18px}.tc-names input{padding:0 14px}.tc-names label{display:block}' +
  '.tc-emp>label{display:block}.tc-emp-opts{display:flex;flex-wrap:wrap;gap:10px}.tc-emp-opts label{display:inline-flex!important;align-items:center;gap:8px;border:1px solid #cfd8d5;border-radius:999px;padding:9px 16px!important;margin:0!important;cursor:pointer;font-weight:500!important}' +
  '.tc-emp-opts label:has(input:checked){border-color:var(--tealD);background:#e8f6f3;color:var(--tealD)!important}.tc-emp-opts input{accent-color:var(--tealD)}' +
  '.tc-hero form button[type=submit]{width:100%;min-height:54px;border-radius:6px!important;background:var(--ink)!important;color:#fff!important;font-weight:600!important;font-size:16px!important;border:0!important;transition:background .25s}' +
  '.tc-hero form button[type=submit]:hover{background:var(--tealD)!important}' +
  '.tc-hero form a{color:var(--tealD)!important}' +
  '.tc-hero form input[type=checkbox]{accent-color:var(--tealD)}' +
  /* reach cards */
  '.tc .tc-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:end}' +
  '.tc .tc-ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--ink);margin-top:56px}' +
  '.tc .tc-way{display:block;text-decoration:none;padding:30px 28px 34px 0;border-bottom:1px solid var(--line)}' +
  '.tc .tc-way+.tc-way{padding-left:28px;border-left:1px solid var(--line)}' +
  '.tc .tc-way i{display:grid;place-items:center;width:46px;height:46px;border-radius:10px;background:#e8f6f3;color:var(--tealD)}.tc .tc-way i svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8}' +
  '.tc .tc-way b{display:block;font-size:22px;font-weight:600;letter-spacing:-.02em;margin-top:22px}.tc .tc-way span{display:block;color:var(--mut);font-size:16px;margin-top:6px}' +
  '.tc .tc-way em{display:inline-block;font-style:normal;font-weight:600;font-size:16.5px;margin-top:16px;border-bottom:2px solid var(--teal)}.tc .tc-way:hover em{color:var(--tealD)}' +
  /* steps (dark) */
  '.tc.tc-dark{background:var(--dark);color:var(--on)}.tc.tc-dark .kick{color:var(--teal)}.tc.tc-dark .h2 .g{color:var(--teal)}.tc.tc-dark .lede{color:var(--onm)}' +
  '.tc .tc-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:64px;border-top:1px solid #2a3633}' +
  '.tc .tc-step{padding:36px 32px 0 0}.tc .tc-step+.tc-step{padding-left:32px;border-left:1px solid #2a3633}' +
  '.tc .tc-step .n{font-size:64px;font-weight:600;letter-spacing:-.05em;color:var(--teal);line-height:1}.tc .tc-step h3{font-size:22px;font-weight:600;letter-spacing:-.02em;margin:22px 0 10px;color:#fff}.tc .tc-step p{color:var(--onm);font-size:16px}' +
  /* offices */
  '.tc .tc-off{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:56px;align-items:stretch;margin-top:56px}' +
  '.tc .tc-addr{border-top:1px solid var(--ink)}.tc .tc-addr div{padding:26px 0;border-bottom:1px solid var(--line)}.tc .tc-addr b{display:block;font-size:13px;font-weight:600;color:var(--tealD)}.tc .tc-addr p{font-size:20px;font-weight:600;letter-spacing:-.02em;margin-top:8px;line-height:1.3}' +
  '.tc .tc-addr .more{display:inline-flex;margin-top:24px;font-weight:600;text-decoration:none;border-bottom:2px solid var(--teal);padding-bottom:2px}' +
  '.tc .tc-map{border-radius:14px;overflow:hidden;min-height:380px;box-shadow:0 0 0 1px var(--line)}.tc .tc-map iframe{width:100%;height:100%;min-height:380px;border:0;display:block}' +
  /* faq */
  '.tc .faq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:64px}' +
  '.tc details{border-top:1px solid var(--line)}.tc details:last-child{border-bottom:1px solid var(--line)}' +
  '.tc summary{list-style:none;cursor:pointer;padding:24px 40px 24px 0;font-size:20px;font-weight:600;letter-spacing:-.02em;position:relative}.tc summary::-webkit-details-marker{display:none}' +
  '.tc summary:after{content:"";position:absolute;right:6px;top:50%;width:11px;height:11px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:translateY(-70%) rotate(45deg);transition:transform .3s}' +
  '.tc details[open] summary:after{transform:translateY(-30%) rotate(-135deg)}.tc details p{color:var(--mut);padding:0 40px 26px 0}.tc details a{color:var(--tealD);font-weight:600}' +
  /* cta */
  '.tc.tc-cta{background:var(--dark);color:#fff;text-align:center;padding:112px 0}.tc.tc-cta .h2{margin-left:auto;margin-right:auto;max-width:18ch;color:#fff}.tc.tc-cta .h2 .g{color:var(--teal)}' +
  '.tc.tc-cta .lede{margin:24px auto 0;color:var(--onm)}.tc.tc-cta .acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:38px}' +
  '.tc-hero form .tc-row{flex-direction:column!important;align-items:stretch!important;gap:18px!important}.tc-hero form .tc-row label{width:auto!important;font-weight:400!important;font-size:14.5px!important;color:var(--mut)!important;margin:0!important}' +
  'body.tc-on main{background:#fff;padding-top:0!important}.tc-on main .space-y-12{background:#fff}.tc-on main .space-y-12>.tc-keep{margin-top:0!important;margin-bottom:0!important}.tc.sec{background:#fff}.tc.tc-dark{background:var(--dark)!important}.tc.tc-dark .h2{color:#fff}' +
  '.tc a:focus-visible,.tc button:focus-visible,.tc summary:focus-visible{outline:2px solid var(--teal);outline-offset:3px}' +
  '@media (max-width:1100px){.tc-hero .tc-grid{grid-template-columns:1fr!important;gap:44px!important}.tc .faq,.tc .tc-head{grid-template-columns:1fr;gap:28px}}' +
  '@media (max-width:820px){.tc .w,.tc-hero [x-data]{padding:0 20px!important}.tc.sec{padding:72px 0}section.tc.tc-hero{padding:44px 0 64px!important}' +
  '.tc-hero .tc-card{padding:24px!important}.tc-names{grid-template-columns:1fr}' +
  '.tc .tc-ways,.tc .tc-steps{grid-template-columns:1fr}.tc .tc-way+.tc-way{padding-left:0;border-left:0}.tc .tc-step+.tc-step{padding-left:0;border-left:0;margin-top:28px;border-top:1px solid #2a3633}' +
  '.tc .tc-off{grid-template-columns:1fr;gap:32px}.tc.tc-cta{padding:84px 0}.tc-hero .tc-acts .btn{flex:1 1 auto}}';
  var st = document.createElement('style'); st.id = 'tc-style'; st.textContent = css; document.head.appendChild(st);
  document.body.classList.add('tc-on');

  var ic = {
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M8 12.5l2.6 2.6L16 9.6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 20l1.4-4.2A8 8 0 1112 20a8 8 0 01-3.7-.9z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
  };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* keep only the form section (and our parts) visible */
  section.classList.add('tc', 'tc-hero', 'tc-keep');
  var stack = section.parentElement;

  /* breadcrumb */
  var crumb = el('nav', 'tc crumb tc-keep', '<div class="w"><ol><li><a href="/">Home</a></li><li><span aria-current="page">Contact Us</span></li></ol></div>');
  crumb.setAttribute('aria-label', 'Breadcrumb');
  stack.insertBefore(crumb, section);

  /* hero intro column: uses the page H1 from the admin block if present */
  var h1 = document.createElement('h1');
  h1.innerHTML = 'Talk to the TeamUp team <span class="g">about your HR and payroll</span>';
  var intro = el('div', 'tc-intro');
  intro.innerHTML = '<span class="kick"><i class="sq"></i>Contact Us</span>';
  intro.appendChild(h1);
  intro.insertAdjacentHTML('beforeend',
    '<p class="lede">Tell us about your company and our team will contact you to set up a free demo of attendance, leave, payroll and income tax in TeamUp.</p>' +
    '<ul class="tc-pts">' +
    '<li>' + ic.check + '<span>A free 30-minute demo with one of our product experts</span></li>' +
    '<li>' + ic.check + '<span>See TeamUp with your own salary structure, tax and PF questions</span></li>' +
    '<li>' + ic.check + '<span>Built and supported by Golden Info Systems in Dhaka</span></li></ul>' +
    '<div class="tc-acts"><a class="btn" href="' + TEL + '">' + ic.phone + 'Call ' + PHONE + '</a><a class="btn o" href="' + WA + '" target="_blank" rel="noopener">' + ic.chat + 'WhatsApp us</a></div>' +
    '<p class="tc-mail">Or email <a href="mailto:' + MAIL + '">' + MAIL + '</a></p>');

  grid.classList.add('tc-grid');
  card.classList.add('tc-card');
  var others = [].slice.call(grid.children).filter(function (c) { return c !== card; });
  var mapFrame = null;
  others.forEach(function (c) { var f = c.querySelector('iframe'); if (f && !mapFrame) mapFrame = f; c.style.display = 'none'; });
  grid.insertBefore(intro, card);

  /* form card heading */
  var head = el('div', '', '<p class="tc-ch">Book a free demo</p><p class="tc-cs">Fill in the form and we will get in touch.</p>');
  card.insertBefore(head, form);
  var okBox = card.querySelector('[x-show="submitted"]');
  if (okBox) { var syncHead = function () { head.style.display = okBox.style.display === 'none' ? '' : 'none'; }; syncHead(); new MutationObserver(syncHead).observe(okBox, { attributes: true, attributeFilter: ['style'] }); }

  /* fields: first/last name, required company, optional message, employees */
  var q = function (n) { return form.querySelector('[name="' + n + '"]'); };
  var realName = q('name'), email = q('email'), phone = q('phone'), company = q('company_name'), msg = q('message');
  var wrapOf = function (i) { if (!i) return null; var w = i; while (w.parentElement && w.parentElement !== form && !(w.parentElement.classList && w.parentElement.classList.contains('grid'))) w = w.parentElement; return w; };
  var first = null, last = null;
  var syncName = function () { if (first) realName.value = (first.value.trim() + ' ' + last.value.trim()).trim(); };
  var nameWrap = wrapOf(realName);
  if (nameWrap) {
    nameWrap.classList.add('tc-full'); nameWrap.style.order = '0';
    [].slice.call(nameWrap.children).forEach(function (ch) { ch.style.display = 'none'; });
    var names = el('div', 'tc-names',
      '<div><label for="tc-first">First Name <span style="color:#ef4444">*</span></label><input id="tc-first" type="text" placeholder="First name" required autocomplete="given-name"></div>' +
      '<div><label for="tc-last">Last Name</label><input id="tc-last" type="text" placeholder="Last name" autocomplete="family-name"></div>');
    nameWrap.appendChild(names);
    realName.required = false;
    first = names.querySelector('#tc-first'); last = names.querySelector('#tc-last');
    first.addEventListener('input', syncName); last.addEventListener('input', syncName);
  }
  var setLabel = function (w, text, req) { var l = w && w.querySelector('label'); if (!l) return; l.innerHTML = text + (req ? ' <span style="color:#ef4444">*</span>' : ''); };
  var ew = wrapOf(email), pw = wrapOf(phone), cw = wrapOf(company);
  if (ew) { ew.style.order = '1'; setLabel(ew, 'Work Email', true); email.placeholder = 'name@company.com'; }
  if (pw) { pw.style.order = '2'; setLabel(pw, 'Phone Number', true); phone.placeholder = '01XXXXXXXXX'; phone.setAttribute('inputmode', 'tel'); }
  if (cw) { cw.style.order = '3'; cw.classList.add('tc-full'); setLabel(cw, 'Company Name', true); company.placeholder = 'Your company name'; company.required = true; }
  var msgWrap = msg ? wrapOf(msg) : null;
  if (msg) { msg.required = false; msg.placeholder = 'Tell us what you need (optional)'; if (msgWrap) setLabel(msgWrap, 'Message', false); }
  var EMP = ['1-30', '31-50', '51-100', '101+'];
  var emp = el('div', 'tc-emp',
    '<label>How many employees do you have? <span style="color:#ef4444">*</span></label><div class="tc-emp-opts">' +
    EMP.map(function (v, i) { return '<label><input type="radio" name="tc_employees" value="' + v + '"' + (i === 0 ? ' required' : '') + '> ' + v + '</label>'; }).join('') + '</div>');
  if (msgWrap && msgWrap.parentNode) msgWrap.parentNode.insertBefore(emp, msgWrap.nextSibling);
  var btn = form.querySelector('button[type=submit]');
  if (btn) {
    btn.parentElement.classList.add('tc-row');
    var setT = function (root) { [].slice.call(root.querySelectorAll('span')).forEach(function (sp) { [].slice.call(sp.childNodes).forEach(function (n) { if (n.nodeType === 3 && /Submit form/.test(n.textContent)) n.textContent = n.textContent.replace('Submit form', 'Submit'); }); }); };
    [].slice.call(btn.querySelectorAll('template')).forEach(function (t) { setT(t.content); }); setT(btn);
  }

  /* before the site's own submit handler builds FormData */
  document.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    syncName();
    var picked = form.querySelector('input[name=tc_employees]:checked');
    if (msg) { var base = msg.value.replace(/^Employees: [^\n]*\n?/, ''); msg.value = (picked ? 'Employees: ' + picked.value + '\n' : '') + base; }
    var radios = form.querySelectorAll('input[name=tc_employees]');
    radios.forEach(function (r) { r.dataset.n = r.name; r.removeAttribute('name'); });
    setTimeout(function () { radios.forEach(function (r) { r.name = r.dataset.n || 'tc_employees'; }); }, 0);
  }, true);

  /* success: go to the Thank You page (shares window.__hrmTY with the GTM redirect) */
  if (okBox && window.MutationObserver) {
    var go = function () { if (window.__hrmTY) return; window.__hrmTY = true; window.location.href = '/thank-you'; };
    new MutationObserver(function () {
      if (okBox.style.display !== 'none' && okBox.offsetParent !== null) { okBox.style.visibility = 'hidden'; setTimeout(go, 1200); }
    }).observe(okBox, { attributes: true, attributeFilter: ['style'] });
  }

  /* sections after the form */
  var after = document.createDocumentFragment();
  var ways = el('section', 'tc sec tc-keep',
    '<div class="w"><div class="tc-head"><div><span class="kick"><i class="sq"></i>Other ways to reach us</span>' +
    '<h2 class="h2">Prefer to call, <span class="g">chat or email?</span></h2></div>' +
    '<p class="lede">Talk to our sales team directly. We can answer questions about TeamUp and set up your free demo.</p></div>' +
    '<div class="tc-ways">' +
    '<a class="tc-way" href="' + TEL + '"><i>' + ic.phone + '</i><b>Call sales</b><span>Talk to our team on the phone.</span><em>' + PHONE + '</em></a>' +
    '<a class="tc-way" href="' + WA + '" target="_blank" rel="noopener"><i>' + ic.chat + '</i><b>WhatsApp</b><span>Send us a message on WhatsApp.</span><em>Chat on WhatsApp</em></a>' +
    '<a class="tc-way" href="mailto:' + MAIL + '"><i>' + ic.mail + '</i><b>Email</b><span>Write to our sales team.</span><em>' + MAIL + '</em></a>' +
    '</div></div>');
  var steps = el('section', 'tc tc-dark sec tc-keep',
    '<div class="w"><span class="kick"><i class="sq"></i>What happens next</span>' +
    '<h2 class="h2">From your message <span class="g">to a working system.</span></h2>' +
    '<div class="tc-steps">' +
    '<div class="tc-step"><div class="n">01</div><h3>We contact you</h3><p>Our team reads your message and contacts you by phone or email to understand your company.</p></div>' +
    '<div class="tc-step"><div class="n">02</div><h3>Free 30-minute demo</h3><p>A walkthrough of TeamUp using your salary structure, tax and PF questions.</p></div>' +
    '<div class="tc-step"><div class="n">03</div><h3>Setup together</h3><p>We set up branches, departments, shifts, leave types, payroll and tax rules with your team, import your employees from Excel and train your HR team.</p></div>' +
    '</div></div>');
  var mapSrc = mapFrame ? mapFrame.getAttribute('src') : '';
  var offices = el('section', 'tc sec tc-keep',
    '<div class="w"><span class="kick"><i class="sq"></i>Our offices</span>' +
    '<h2 class="h2">Visit us <span class="g">in Dhaka.</span></h2>' +
    '<div class="tc-off"><div class="tc-addr">' +
    '<div><b>Uttara office</b><p>House #13, Garib-E-Nawaz Avenue, Uttara, Dhaka 1230</p></div>' +
    '<div><b>Banani office</b><p>House #13, Road #27, Banani, Dhaka</p></div>' +
    '<div><b>Company</b><p>Golden Info Systems Ltd.</p></div>' +
    '<a class="more" href="' + MAPQ + '" target="_blank" rel="noopener">Open in Google Maps &rarr;</a></div>' +
    '<div class="tc-map">' + (mapSrc ? '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Golden Info Systems Ltd. on Google Maps" src="' + mapSrc.replace(/"/g, '&quot;') + '"></iframe>' : '') + '</div>' +
    '</div></div>');
  var FAQ = [
    ['Is the demo free?', 'Yes. The demo is free and takes about 30 minutes, with one of our product experts.'],
    ['What should I bring to the demo?', 'Your salary structure and any income tax or provident fund questions. We show you how TeamUp handles them.'],
    ['How much does TeamUp cost?', 'See our <a href="/pricing">pricing page</a>, or ask in the form and we will talk you through the price for your company.'],
    ['Can you move our current employee data into TeamUp?', 'Yes. During setup we import your employees and attendance from Excel.'],
    ['Is there a mobile app for employees?', 'Yes. The Android app is on Google Play, and an iPhone version is coming soon. See the <a href="/mobile-app">mobile app</a> page.'],
    ['Who helps us after go-live?', 'Our team in Dhaka stays available after launch for support and training.']
  ];
  var faq = el('section', 'tc sec tc-keep',
    '<div class="w faq"><div><span class="kick"><i class="sq"></i>FAQ</span><h2 class="h2">Contact and demo <span class="g">questions.</span></h2></div><div>' +
    FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div>');
  var cta = el('section', 'tc tc-cta tc-keep',
    '<div class="w"><h2 class="h2">Prefer to pick a time? <span class="g">Book a free demo.</span></h2>' +
    '<p class="lede">Choose a time that suits you for a 30-minute walkthrough of TeamUp.</p>' +
    '<div class="acts"><a class="btn t" href="' + CAL + '" target="_blank" rel="noopener">' + ic.cal + 'Book a Free Demo</a><a class="btn ow" href="' + TEL + '">' + ic.phone + 'Call ' + PHONE + '</a></div></div>');
  [ways, steps, offices, faq, cta].forEach(function (s) { after.appendChild(s); });
  stack.insertBefore(after, section.nextSibling);

  /* FAQPage schema if the page has none */
  if (!document.querySelector('script[type="application/ld+json"]') || ![].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).some(function (s) { return /FAQPage/.test(s.textContent); })) {
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (f) { return { '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1].replace(/<[^>]+>/g, '') } }; }) });
    document.head.appendChild(ld);
  }
})();
