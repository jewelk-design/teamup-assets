/* TeamUp module page template + Payroll Management (design preview).
   One shared template renders any module from its config in MODULES. Runs only on PATHS. Needs a <main>.
   Copy is taken from the live hrmbangladesh.com pages and the real TeamUp dashboard (audited 2026-12-06). No invented features.
   Screenshots are existing TeamUp images in /storage on the live site (sample data). */
(function () {
  'use strict';
  var PATHS = ['/module-leave-test', '/leave-management', '/module-payroll-test', '/module-attendance-test', '/payroll-software', '/attendance-management', '/module-employee-test', '/employee-management', '/income-tax-management', '/provident-fund-loans-gratuity', '/mobile-app', '/gps-employee-tracking', '/reports-dashboard', '/final-settlement', '/expense-management', '/employee-self-service', '/approval-workflows', '/notice-board-announcements'];
  var SLUGS = { '/module-leave-test': 'leave', '/leave-management': 'leave', '/module-payroll-test': 'payroll', '/module-attendance-test': 'attendance', '/payroll-software': 'payroll', '/attendance-management': 'attendance', '/module-employee-test': 'employee', '/employee-management': 'employee', '/income-tax-management': 'tax', '/provident-fund-loans-gratuity': 'pf', '/mobile-app': 'mob', '/gps-employee-tracking': 'gps', '/reports-dashboard': 'rep', '/final-settlement': 'set', '/expense-management': 'exp', '/employee-self-service': 'ess', '/approval-workflows': 'apr', '/notice-board-announcements': 'nb' };
  var path = location.pathname.replace(/\/+$/, '') || '/';
  var KEY = window.__TM_PREVIEW ? (window.__TM_MODULE || 'payroll') : SLUGS[path];
  if (!KEY) return;
  var main = document.querySelector('main');
  if (!main || document.getElementById('tm')) return;
  document.body.classList.add('tm-on');
  if (!window.__TM_PREVIEW) {
    var fl = document.createElement('link'); fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap';
    document.head.appendChild(fl);
  }
  var CAL = 'https://calendly.com/goldeninfotechbd/30min';
  var S = 'https://hrmbangladesh.com/storage/', FT = S + 'feature-tabs/', GP = 'https://play-lh.googleusercontent.com/';
  var ASSETS = {
    /* web app screenshots */
    'dashboard-hero': { kind: 'teamup-web', src: S + '01M39J0QH163NA8QT21VW8EKW5.jpg', w: 1358, h: 597, alt: 'TeamUp dashboard overview: active employees, attendance rate, pending leaves, departments, attendance split and today’s leaves' },
    'reports-dashboard': { kind: 'teamup-web', src: S + '01M39J0QH163NA8QT21VW8EKW5.jpg', w: 1358, h: 597, alt: 'TeamUp dashboard overview used for the reports spotlight', note: 'Spotlight boxes (SPOTS) are positioned on this exact screen. If you replace it, update SPOTS percentages.' },
    'attendance-daily-report': { kind: 'teamup-web', src: S + '01M39HXXVZCD5NT4R1TDMKYKJ4.jpg', w: 1358, h: 597, alt: 'TeamUp daily activity report with the attendance time list and tracked locations on a map' },
    'attendance-monthly-summary': { kind: 'teamup-web', src: FT + '01M4DDNXA9N5TP6MMYZ2G2DJ8G.jpg', w: 1000, h: 885, alt: 'Monthly attendance summary with present, absent and holiday counts per employee' },
    'attendance-report-export': { kind: 'teamup-web', src: FT + '01M4DDNXB7DEED3KM1SMRH3RPZ.jpg', w: 1000, h: 885, alt: 'Attendance report with in-time, out-time and late columns and export buttons' },
    'payroll-salary-sheets': { kind: 'teamup-web', src: FT + '01M4DDNX90GWN7XTD6GF93FGB5.jpg', w: 1000, h: 885, alt: 'Payroll generation overview listing generated salary sheets by month' },
    'payroll-bank-advice': { kind: 'teamup-web', src: FT + '01M4DDNX9CSE688RBY5DF39AK6.jpg', w: 1000, h: 885, alt: 'Payroll report months list' },
    'tax-certificate': { kind: 'teamup-web', src: FT + '01M4DDNX9EG0BYCDMA8YSJ4Z00.jpg', w: 1000, h: 885, alt: 'Tax certificate form' },
    'provident-fund-ledger': { kind: 'teamup-web', src: FT + '01M4DDNX9GRE4ANP4K6P33ZB9W.jpg', w: 1000, h: 885, alt: 'Manage provident funds: employee and company contributions' },
    'gratuity-list': { kind: 'teamup-web', src: FT + '01M4DDNX9H4Y8A244A69SXF6HN.jpg', w: 1000, h: 885, alt: 'Gratuity list with joining date, basic salary and total working years' },
    'final-settlement': { kind: 'teamup-web', src: FT + '01M4DDNX9VN7SXVAQ4CR2KFJDB.jpg', w: 1000, h: 885, alt: 'Final settlement form with last basic salary, PF and leave encashment' },
    'expense-claims': { kind: 'teamup-web', src: FT + '01M4DDNX9WH6NGYZNJ1XASSHCV.jpg', w: 1000, h: 885, alt: 'Expense claims with month, amount and approval status' },
    'leave-requests': { kind: 'teamup-web', src: FT + '01M4DDNXA9N5TP6MMYZ2G2DJ8H.jpg', w: 1000, h: 885, alt: 'Leave requests by leave type and dates' },
    'gps-tracking-map': { kind: 'teamup-web', src: FT + '01M4DDNXAB0AXT7RETRY0X335W.jpg', w: 1000, h: 885, alt: 'Employee tracking map' },
    'employee-list': { kind: 'teamup-web', src: FT + '01M4DDNX9F98WG626B1W10HMB2.jpg', w: 1000, h: 885, alt: 'Employee list with employee ID, photo, name and email' },
    'hr-letter-generator': { kind: 'teamup-web', src: FT + '01M4DDNXAEHN1PYC8QKBX9DG82.jpg', w: 1000, h: 885, alt: 'HR letter generator: document type, template and employee' },
    'notice-board': { kind: 'teamup-web', src: FT + '01M4DDNXB4QEHWH9D0PYDSW67J.jpg', w: 1000, h: 885, alt: 'Announcements list' },
    'loan-approvals': { kind: 'teamup-web', src: FT + '01M4DDNX9GRE4ANP4K6P33ZB9X.jpg', w: 1000, h: 885, alt: 'Loan approval list in TeamUp' },
    'approvals-pending': { kind: 'teamup-web', src: S + 'feature-images/01M4B3TRMK9RRJ109ZE9WZF5ST.png', w: 1000, h: 885, alt: 'Pending approvals list with settlement requests waiting for a decision' },
    'messages-inbox': { kind: 'teamup-web', src: FT + '01M4DDNXB5BFVSCWMW89H2KC59.jpg', w: 1000, h: 885, alt: 'Internal messages list' },
    /* Android app screenshots (TeamUp's own Google Play listing, 1080x2424) */
    'app-hero': { kind: 'teamup-app', src: GP + 'dp1Sl7IhtVBRsYlPkEf8u56Dnq8JHlba6ft0isYEEY8l0EURxMq_YaIAONzXAvynt7FAKmAh-cC2umJSzi-y0A', w: 1080, h: 2424, alt: 'TeamUp Android app home screen with hours worked today, location and the check-out button' },
    'app-home-hours': { kind: 'teamup-app', src: GP + 'dp1Sl7IhtVBRsYlPkEf8u56Dnq8JHlba6ft0isYEEY8l0EURxMq_YaIAONzXAvynt7FAKmAh-cC2umJSzi-y0A', w: 1080, h: 2424, alt: 'TeamUp Android app: hours worked today dial with location and check-out button' },
    'app-gps-check': { kind: 'teamup-app', src: GP + '-ngD89CDkFwjEoUXeI1QoKTTEBKilHu4-p8pxI9rEQONfIeqtgiie2tpPFAKKrsYasdYi9Mi9RE9No6Fy6d2GaM', w: 1080, h: 2424, alt: 'TeamUp Android app: map showing the employee position before check-out' },
    'app-attendance-leave': { kind: 'teamup-app', src: GP + 'srpRzSnUooZsUkzfi1Xrl6Wf1CxUv_kNMZSTs6X1POUBKoqqX8lrPaXI7eCxxMKsRwK7uj6wwB-vKuhB_lDq', w: 1080, h: 2424, alt: 'TeamUp Android app: attendance summary and leave requests with their status' },
    'app-messages': { kind: 'teamup-app', src: GP + 'KUSmpUqOsSaZeR26ITew7kZBn4Sqz_PWQtXC5pAiSHwHTVmcXOZr70gXfG8cvu7lQeELKDEt6MmdHeXtQMYFfw', w: 1080, h: 2424, alt: 'TeamUp Android app: all messages and notifications' },
    'app-attendance-summary': { kind: 'teamup-app', src: GP + 'U1jlxMGY35JIkLbvhfFAwRpwnYgoyU1MiEHNCTK-8LBwstnyLBDgK5esyyWymKEVBL7Q4U9fjPOpJea-52etEA', w: 1080, h: 2424, alt: 'TeamUp Android app: monthly attendance summary with in and out times for each day' },
    'app-dashboard-menu': { kind: 'teamup-app', src: GP + 'kybhoKhnx6XMO4oLIQeK39lPmnWE7WRVGJ0Qc_RXLL7zxJPutdL3q-9hORPx4PvgAdSVFdHm-3Os-o-4LW6N_Q', w: 1080, h: 2424, alt: 'TeamUp Android app dashboard menu: my profile, my summary, my legal documents, my leave and holiday list' },
    /* app screens not on Google Play yet: set src to show them */
    'app-payslips': { kind: 'needed', src: '', w: 1080, h: 2424, alt: 'TeamUp Android app: payslips' },
    'app-tax-certificate': { kind: 'needed', src: '', w: 1080, h: 2424, alt: 'TeamUp Android app: tax certificate download' },
    'app-requests': { kind: 'needed', src: '', w: 1080, h: 2424, alt: 'TeamUp Android app: loan, settlement and expense requests' },
    /* photography (Pexels). pexels = photo id used to build responsive WebP sizes. Replace with your own photo by setting src and removing pexels. */
    'photo-payroll': { kind: 'stock-photo', pexels: 7654129, by: 'Pavel Danilyuk', page: 'https://www.pexels.com/photo/people-working-at-the-office-together-7654129/', alt: 'An accountant checks salary figures on paper with a calculator and laptop while a colleague reviews them' },
    'photo-fingerprint': { kind: 'stock-photo', pexels: 17155842, by: 'panumas nikhomkhai', page: 'https://www.pexels.com/photo/finger-scan-17155842/', alt: 'An employee presses a finger on a wall-mounted fingerprint attendance machine' },
    'photo-field-team': { kind: 'stock-photo', pexels: 33411898, by: 'Duc Nguyen', page: 'https://www.pexels.com/photo/courier-riding-motorcycle-for-fast-package-delivery-33411898/', alt: 'A field worker rides a motorcycle with packages through the city' },
    'photo-hr-team': { kind: 'stock-photo', pexels: 7581119, by: 'RDNE Stock project', page: 'https://www.pexels.com/photo/man-pointing-on-a-red-folder-7581119/', alt: 'Colleagues in an office review documents in coloured folders together' },
    'photo-reports-review': { kind: 'stock-photo', pexels: 34221175, by: 'Luis Sevilla', page: 'https://www.pexels.com/photo/business-meeting-presentation-in-modern-office-34221175/', alt: 'A manager presents figures on a wall screen to colleagues working on laptops' },
    'photo-mobile-user': { kind: 'stock-photo', pexels: 12167590, by: 'Marwan', page: 'https://www.pexels.com/photo/a-man-using-a-smartphone-12167590/', alt: 'A young man talks on his smartphone outdoors' },
    'photo-office-bangladesh': { kind: 'stock-photo', pexels: 8128190, by: 'Ofspace LLC, Culture', page: 'https://www.pexels.com/photo/high-angle-shot-of-four-men-using-laptops-in-the-office-8128190/', alt: 'Four colleagues work on laptops around a shared desk in an office in Sylhet, Bangladesh' },
    'photo-support': { kind: 'stock-photo', pexels: 7581007, by: 'RDNE Stock project', page: 'https://www.pexels.com/photo/man-in-black-long-sleeve-shirt-talking-on-the-phone-7581007/', alt: 'A man at his office desk talks on the phone' },
    'photo-demo-meeting': { kind: 'stock-photo', pexels: 7580751, by: 'RDNE Stock project', page: 'https://www.pexels.com/photo/people-talking-to-each-other-7580751/', alt: 'Three colleagues talk through a document at a desk in an office' },
    'photo-implementation': { kind: 'stock-photo', pexels: 7698712, by: 'Yan Krukau', page: 'https://www.pexels.com/photo/a-group-of-people-having-a-discussion-7698712/', alt: 'A team discusses a plan written on a whiteboard during a working session' }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function asset(slot) { var a = ASSETS[slot]; if (!a) throw new Error('TeamUp features: missing asset slot ' + slot); return a; }
  /* screenshots (web and app) */
  function img(slot, extra) {
    var a = asset(slot);
    if (!a.src) return needed(slot);
    var src = a.src, set = '';
    if (a.kind === 'teamup-app') { src = a.src + '=w720-rw'; set = ' srcset="' + a.src + '=w480-rw 480w, ' + a.src + '=w720-rw 720w, ' + a.src + '=w1080-rw 1080w" sizes="(max-width:820px) 60vw, 240px"'; }
    return '<img src="' + src + '"' + set + ' width="' + a.w + '" height="' + a.h + '" alt="' + esc(a.alt) + '" data-asset="' + slot + '" loading="' + (extra === 'eager' ? 'eager" fetchpriority="high' : 'lazy') + '" decoding="async">';
  }
  function needed(slot) { var a = asset(slot); return '<div class="needed" data-asset="' + slot + '" role="img" aria-label="' + esc(a.alt) + '"><b>Screenshot needed</b><span>' + slot + '</span></div>'; }
  function more(url, t) { return '<a class="more" href="' + url + '">' + t + '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"/></svg></a>'; }
  function pxu(id, w, h) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w + (h ? '&h=' + h + '&fit=crop' : ''); }
  /* photos: ratio = width/height of the box; pos = object-position */
  function photo(slot, ratio, sizes, pos, cls) {
    var a = asset(slot), ws = [480, 800, 1200, 1600, 2000], st = 'aspect-ratio:' + ratio + ';object-position:' + (pos || '50% 50%');
    var credit = a.by ? '<figcaption class="credit">Photo: <a href="' + a.page + '" rel="noopener">' + esc(a.by) + ' / Pexels</a></figcaption>' : '';
    if (!a.pexels) return '<figure class="ph0' + (cls ? ' ' + cls : '') + '"><img src="' + a.src + '" alt="' + esc(a.alt) + '" data-asset="' + slot + '" width="1200" height="' + Math.round(1200 / ratio) + '" loading="lazy" decoding="async" style="' + st + '">' + credit + '</figure>';
    var set = function (fm) { return ws.map(function (w) { return pxu(a.pexels, w, Math.round(w / ratio)) + (fm ? '&fm=' + fm : '') + ' ' + w + 'w'; }).join(', '); };
    return '<figure class="ph0' + (cls ? ' ' + cls : '') + '"><picture><source type="image/webp" srcset="' + set('webp') + '" sizes="' + sizes + '">' +
      '<img src="' + pxu(a.pexels, 1200, Math.round(1200 / ratio)) + '" srcset="' + set('') + '" sizes="' + sizes + '" width="1200" height="' + Math.round(1200 / ratio) + '" alt="' + esc(a.alt) + '" data-asset="' + slot + '" loading="lazy" decoding="async" style="' + st + '"></picture>' + credit + '</figure>';
  }
  function h2(id, a, b) { return '<h2 class="h2" id="' + id + '"><span class="ln"><span>' + a + '</span></span><span class="ln g"><span>' + b + '</span></span></h2>'; }
  function kicker(n, t) { return '<p class="kick"><span class="sq" aria-hidden="true"></span>' + (n ? n + ' &nbsp;' : '') + t + '</p>'; }

  var PAY = [
    { k: 'payroll-salary-sheets', n: 'Payroll Management', url: '/payroll-software', t: 'Generate the monthly salary sheet for the whole company or one employee, review every figure, then save and approve it. Nothing is saved until you store the sheet.',
      b: ['Salary structure per employee: earning and deduction types, and what counts in gross', 'Late and absence deductions come straight from attendance, using your rules', 'Lunch allowance and LTA configured once, applied every month', 'Each sheet moves from pending to approved or cancelled, with who did it recorded'] },
    { k: 'payroll-bank-advice', n: 'Bank advice, BEFTN & payslips', url: '/payroll-software', t: 'Export a bank advice letter and a BEFTN-format salary sheet with each employee’s account details, with amounts in words.',
      b: ['Ready to send to your bank', 'Employees open and download payslips on the web or the Android app', 'Grouped payroll reports for management in Excel or PDF'] },
    { k: 'tax-certificate', n: 'Income Tax Management', url: '/income-tax-management', t: 'Set tax slabs for each taxpayer category once. TeamUp works out yearly tax and spreads the deduction across the year.',
      b: ['Exempts the lower of one-third of yearly gross or your set limit', 'Investment rebate from declared investments, and minimum tax where needed', 'e-TIN, tax zone, circle and return date kept with salary details', 'Tax certificates for each income year, downloadable from the Android app'] },
    { k: 'provident-fund-ledger', n: 'Provident Fund', url: '/provident-fund-loans-gratuity', t: 'Employee and company contributions for every employee in one ledger, with an approval step for each record.',
      b: ['The company share vests after the years of service you set', 'Interest from your PF settings; balances recalculate when settings change', 'Employees see their own PF balance'] },
    { k: 'loan-approvals', n: 'Employee Loans', url: '/provident-fund-loans-gratuity', t: 'Employees request a loan from the Android app with the type, amount, instalments and an attachment.',
      b: ['Set who approves at each level; each approver has a queue', 'Cap loans at a percentage of the employee’s PF balance', 'One running loan at a time, with every instalment tracked'] },
    { k: 'gratuity-list', n: 'Gratuity', url: '/provident-fund-loans-gratuity', t: 'Set the years of service needed, the share of basic salary that counts and the maximum amount. TeamUp works out each employee’s gratuity.',
      b: ['Leave encashment values unused paid leave against basic salary, up to your limit', 'We recommend checking your gratuity policy with your legal adviser'] },
    { k: 'final-settlement', n: 'Final Settlement', url: '/final-settlement', t: 'A leaving employee submits a settlement request with up to three attachments. The line manager approves, then HR.',
      b: ['Gratuity, leave encashment, employee and vested company PF on one screen', 'Other earnings and deductions brought together', 'Settlement document for the employee file, and reports in Excel or PDF'] },
    { k: 'expense-claims', n: 'Expense Management', url: '/expense-management', t: 'Medical reps, sales officers and anyone who spends money on the road claim from their phone with a receipt.',
      b: ['Attach a photo, PDF or document as the receipt', 'Line manager first, then HR, with notifications at each step', 'Staff can edit a claim while it waits; receipts stay with the claim'] }
  ];
  /* ===================== CSS (design system) ===================== */
  var css = `
.tm-on main>*:not(#tm){display:none!important}
#tm{--bg:#fff;--soft:#f3f6f5;--ink:#0c1412;--mut:#5a6663;--fade:#9aa6a3;--line:#e2e8e6;--teal:#10B5A4;--tealD:#0a7c71;--dark:#0b1210;--dark2:#131c1a;--on:#e9f0ee;--onm:#94a6a1;
background:var(--bg);color:var(--ink);font-family:"Inter Tight",Figtree,system-ui,sans-serif;font-size:17px;line-height:1.55;overflow-x:clip;-webkit-font-smoothing:antialiased}
#tm *{box-sizing:border-box;min-width:0}#tm img{display:block;max-width:100%;height:auto}#tm a{color:inherit}
#tm p,#tm h1,#tm h2,#tm h3,#tm h4,#tm ul,#tm ol,#tm figure,#tm dl,#tm dd{margin:0}#tm ul,#tm ol{padding:0;list-style:none}
#tm .w{max-width:1240px;margin:0 auto;padding:0 32px;position:relative}
#tm .sec{padding:112px 0}
#tm .kick{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--tealD)}
#tm .sq{width:8px;height:8px;background:var(--teal);display:inline-block}
#tm .h2{font-weight:600;font-size:clamp(34px,4.6vw,62px);line-height:1.04;letter-spacing:-.04em;margin-top:16px;text-wrap:balance}
#tm .ln{display:block;overflow:hidden;padding-bottom:.22em;margin-bottom:-.16em}#tm .ln>span{display:block;transform:translateY(105%);transition:transform .9s cubic-bezier(.2,.75,.15,1)}
#tm .ln.g{color:var(--fade)}#tm .in .ln>span,#tm .ln.in>span{transform:none}#tm .ln.g>span{transition-delay:.12s}
#tm .lede{color:var(--mut);font-size:19px;line-height:1.55;max-width:600px}
#tm .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:6px;background:var(--ink);color:#fff;font-weight:600;font-size:16px;text-decoration:none;border:1px solid var(--ink);transition:background .25s,color .25s,border-color .25s}
#tm .btn:hover{background:var(--tealD);border-color:var(--tealD)}
#tm .btn.o{background:transparent;color:var(--ink)}#tm .btn.o:hover{background:var(--ink);color:#fff}
#tm .btn.t{background:var(--teal);border-color:var(--teal);color:var(--dark)}#tm .btn.t:hover{background:#fff;border-color:#fff}
#tm .btn.ow{background:transparent;color:#fff;border-color:#fff}#tm .btn.ow:hover{background:#fff;color:var(--dark)}
#tm .more{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:15.5px;color:var(--ink);text-decoration:none;padding:6px 0;background:linear-gradient(var(--teal),var(--teal)) 0 100%/0 2px no-repeat;transition:background-size .3s}
#tm .more:hover{background-size:100% 2px}#tm .more svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;transition:transform .25s}#tm .more:hover svg{transform:translateX(4px)}
#tm a:focus-visible,#tm button:focus-visible,#tm summary:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
#tm .dots li{position:relative;padding-left:18px;color:var(--mut);font-size:16px;margin-top:9px}#tm .dots li:before{content:"";position:absolute;left:0;top:.62em;width:6px;height:6px;background:var(--teal)}
#tm .rv{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.75,.15,1)}#tm .rv.in{opacity:1;transform:none}
/* breadcrumb */
#tm .crumb{padding:22px 0;border-bottom:1px solid var(--line);font-size:14px;color:var(--mut)}
#tm .crumb ol{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#tm .crumb li+li:before{content:"/";margin-right:8px;color:var(--fade)}
#tm .crumb a{text-decoration:none}#tm .crumb a:hover{color:var(--tealD)}#tm .crumb [aria-current]{color:var(--ink);font-weight:600}
/* hero */
#tm .hero{padding:72px 0 0;text-align:center;background:linear-gradient(180deg,var(--soft) 0,#fff 78%)}
#tm .hero h1{font-weight:600;font-size:clamp(30px,4.1vw,58px);line-height:1.06;letter-spacing:-.045em;margin:20px auto 0;max-width:none}#tm .hero h1 .ln{white-space:nowrap}
#tm .hero h1 .ln.g{color:var(--tealD)}
#tm .hero .lede{margin:26px auto 0}@media (min-width:900px){#tm .hero .lede{max-width:min(980px,100%);text-wrap:balance}}
#tm .acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:36px}
#tm .stage{margin:64px auto 0;max-width:1080px;position:relative;padding-bottom:0}
#tm .bf{background:#fff;border-radius:14px 14px 0 0;box-shadow:0 0 0 1px var(--line),0 50px 100px -50px rgba(12,20,18,.5);overflow:hidden;text-align:left}
#tm .bf .bar{display:flex;align-items:center;gap:7px;height:38px;padding:0 16px;background:var(--soft);border-bottom:1px solid var(--line);font-size:12.5px;color:var(--mut)}
#tm .bf .bar i{width:10px;height:10px;border-radius:50%;background:#d3dbd9;display:inline-block}#tm .bf .bar span{margin-left:10px}
#tm .bf .shot{position:relative;background:#eef3f1}#tm .bf img{width:100%}
#tm .note{font-size:13px;color:var(--mut);margin-top:14px}
#tm .hero .note{text-align:center;padding-bottom:16px}
/* why */
#tm .why{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--ink);margin-top:56px}
#tm .why>div{padding:28px 28px 8px 0;border-right:1px solid var(--line);margin-right:28px}#tm .why>div:last-child{border:0;margin-right:0}
#tm .why b{display:block;font-size:13px;color:var(--tealD);font-weight:600}#tm .why h3{font-size:23px;font-weight:600;letter-spacing:-.025em;line-height:1.15;margin:12px 0 10px}#tm .why p{color:var(--mut);font-size:16px}
#tm .intro{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:end}
/* showcase */
#tm .sc{display:grid;gap:20px}
#tm .row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:20px}#tm .row.rev{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
#tm .row.rev .tx{order:2}
#tm .tx{background:var(--soft);border-radius:18px;padding:48px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
#tm .tx .kick{margin-bottom:6px}#tm .tx h3{font-size:clamp(28px,3vw,40px);font-weight:600;letter-spacing:-.035em;line-height:1.06;margin:12px 0 16px;text-wrap:balance}
#tm .tx p{color:var(--mut)}#tm .tx .dots{margin:18px 0 26px}
#tm .vis{border-radius:18px;background:linear-gradient(145deg,#0a7c71,#0b2a26 78%);padding:40px 0 0 40px;overflow:hidden;display:flex;align-items:flex-end;min-height:440px}
#tm .row.rev .vis{padding:40px 40px 0 0;justify-content:flex-end}
#tm .vis .bf{width:100%;border-radius:12px 0 0 0;box-shadow:0 30px 60px -20px rgba(0,0,0,.55)}#tm .row.rev .vis .bf{border-radius:0 12px 0 0}

/* how */
#tm .dk{background:var(--dark);color:var(--on)}#tm .dk .lede{color:var(--onm)}#tm .dk .ln.g{color:#5f706c}#tm .dk .kick{color:var(--teal)}
#tm .steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:64px;border-top:1px solid #2a3633}
#tm .st{padding:30px 28px 0 0;position:relative}#tm .st+.st{padding-left:28px;border-left:1px solid #2a3633}
#tm .st .n{font-size:64px;font-weight:600;letter-spacing:-.05em;color:var(--teal);line-height:1}
#tm .st h3{font-size:22px;font-weight:600;letter-spacing:-.02em;margin:22px 0 10px;color:#fff}#tm .st p{color:var(--onm);font-size:16px}
#tm .flow{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:56px;padding:22px 26px;border:1px solid #2a3633;border-radius:12px;background:var(--dark2)}
#tm .flow>span{font-size:14px;color:var(--onm);margin-right:6px}
#tm .chip{padding:7px 14px;border-radius:99px;font-size:14px;font-weight:600;border:1px solid #2a3633;color:var(--on)}
#tm .chip.ok{background:rgba(16,181,164,.14);border-color:var(--teal);color:var(--teal)}#tm .chip.no{color:#c98a8a;border-color:#4a3434}
#tm .arr{color:var(--onm)}
/* includes */
#tm .inc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px;margin-top:56px}
#tm .ig{border-top:1px solid var(--ink);padding:26px 0 36px}#tm .ig h3{font-size:24px;font-weight:600;letter-spacing:-.03em;display:flex;gap:14px;align-items:baseline}
#tm .ig h3 i{font-style:normal;font-size:13px;color:var(--fade);font-weight:500}#tm .ig>p{color:var(--mut);margin-top:10px;font-size:16.5px}
#tm .ig .more{margin-top:14px}
/* related */
#tm .rel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--ink);margin-top:56px}
#tm .rl{display:block;text-decoration:none;padding:28px 28px 32px 0;border-bottom:1px solid var(--line);position:relative}
#tm .rl:nth-child(3n+2),#tm .rl:nth-child(3n+3){padding-left:28px;border-left:1px solid var(--line)}
#tm .rl b{display:flex;align-items:center;justify-content:space-between;font-size:21px;font-weight:600;letter-spacing:-.02em}
#tm .rl svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;transition:transform .25s,color .25s}#tm .rl:hover svg{transform:translateX(5px);color:var(--tealD)}
#tm .rl span{display:block;color:var(--mut);font-size:15.5px;margin-top:8px}#tm .rl:hover b{color:var(--tealD)}
/* faq */
#tm .faq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:64px}
#tm details{border-top:1px solid var(--line)}#tm details:last-child{border-bottom:1px solid var(--line)}
#tm summary{list-style:none;cursor:pointer;padding:24px 40px 24px 0;font-size:20px;font-weight:600;letter-spacing:-.02em;position:relative}
#tm summary::-webkit-details-marker{display:none}
#tm summary:after{content:"";position:absolute;right:6px;top:50%;width:11px;height:11px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:translateY(-70%) rotate(45deg);transition:transform .3s}
#tm details[open] summary:after{transform:translateY(-30%) rotate(-135deg)}
#tm details p{color:var(--mut);padding:0 40px 26px 0}
/* cta */
#tm .cta{text-align:center;padding:120px 0}#tm .cta .h2{margin-left:auto;margin-right:auto;max-width:16ch;color:#fff}#tm .cta .ln.g{color:var(--teal)}
#tm .cta .lede{margin:24px auto 0}#tm .cta .acts{margin-top:38px}
#tm .needed{display:grid;place-content:center;gap:4px;text-align:center;aspect-ratio:16/11;border:2px dashed var(--fade);color:var(--mut);background:#fff}
@media (max-width:1100px){#tm .why,#tm .steps{grid-template-columns:repeat(2,minmax(0,1fr))}#tm .why>div:nth-child(2){border-right:0;margin-right:0}
#tm .st:nth-child(3){padding-left:0;border-left:0}#tm .st:nth-child(n+3){margin-top:32px;border-top:1px solid #2a3633}
#tm .rel{grid-template-columns:repeat(2,minmax(0,1fr))}#tm .rl{padding-left:0!important;border-left:0!important}#tm .rl:nth-child(2n){padding-left:28px!important;border-left:1px solid var(--line)!important}
#tm .faq{grid-template-columns:1fr;gap:32px}}
@media (max-width:820px){#tm .w{padding:0 20px}#tm .sec{padding:72px 0}#tm .hero{padding-top:44px}#tm .stage{margin-top:40px}
#tm .intro,#tm .row,#tm .row.rev,#tm .inc{grid-template-columns:1fr}#tm .row.rev .tx{order:0}#tm .intro{gap:20px}
#tm .tx{padding:30px 24px}#tm .vis,#tm .row.rev .vis{padding:24px 0 0 24px;min-height:0;justify-content:flex-start}#tm .row.rev .vis{padding:24px 24px 0 0;justify-content:flex-end}
#tm .why{grid-template-columns:1fr}#tm .why>div{border-right:0;margin-right:0;border-bottom:1px solid var(--line);padding-right:0}
#tm .steps{grid-template-columns:1fr}#tm .st,#tm .st+.st{padding-left:0;border-left:0;border-top:1px solid #2a3633;padding-top:28px;margin-top:28px}#tm .st:first-child{border-top:0;margin-top:0;padding-top:28px}
#tm .rel{grid-template-columns:1fr}#tm .rl,#tm .rl:nth-child(2n){padding-left:0!important;border-left:0!important}
#tm .cta{padding:84px 0}#tm summary{font-size:18px}}

/* v2 additions */
#tm .hero{padding-bottom:0}
#tm .stage{max-width:1120px}
#tm .stack{position:relative;width:100%}
#tm .stack .bf{border-radius:12px;box-shadow:0 0 0 1px var(--line),0 40px 80px -36px rgba(12,20,18,.55)}
#tm .stack .l2{position:absolute;z-index:2;width:44%;right:-3%;bottom:-8%}
#tm .stack .l2.left{right:auto;left:-3%}
#tm .hero .stack{padding-bottom:9%}
#tm .hero .stack .bf{border-radius:14px 14px 0 0}
#tm .hero .stack .l2{bottom:0;right:-2%;border-radius:12px}
#tm .shot{overflow:hidden}#tm .shot img{display:block;width:100%;height:auto}#tm .shot[style] img{height:100%;object-fit:cover;object-position:0 0}
#tm .facts{background:var(--dark);color:var(--on);padding:84px 0}
#tm .facts h2{font-size:clamp(26px,3vw,40px);font-weight:600;letter-spacing:-.035em;text-align:center;max-width:22ch;margin:0 auto;line-height:1.1}
#tm .facts h2 i{font-style:normal;color:var(--teal)}
#tm .fc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:52px}
#tm .fc>div{box-sizing:border-box;padding:28px 26px 30px;border:1px solid #2a3633;border-radius:16px;background:#121b19}
#tm .fc .ic{display:flex;box-sizing:border-box;width:52px;height:52px;border-radius:14px;background:rgba(20,184,166,.14);align-items:center;justify-content:center;margin:0 0 22px}
#tm .fc .ic svg{width:26px;height:26px;fill:none;stroke:var(--teal);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#tm .fc b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;color:#fff;line-height:1.2}
#tm .fc .fd{display:block;margin-top:10px;color:#b5c4bf;font-size:16px;line-height:1.55}
#tm .fnote{text-align:center;color:#6f817c;font-size:13px;margin-top:36px}
#tm .vis{padding:48px 48px 56px;min-height:480px;display:grid;align-items:center}
#tm .row.rev .vis{padding:48px 48px 56px;justify-content:stretch}
#tm .vis .stack{max-width:620px;margin:0 auto}
#tm .vis .bf,#tm .row.rev .vis .bf{border-radius:12px}

#tm .vid{margin-top:56px;position:relative;border-radius:18px;overflow:hidden;background:var(--dark);aspect-ratio:16/8.4;max-width:1000px;margin-left:auto;margin-right:auto;box-shadow:0 50px 100px -50px rgba(12,20,18,.6)}
#tm .vid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:0 0;opacity:.55}
#tm .vid button,#tm .vid .soon{position:absolute;inset:0;width:100%;border:0;background:transparent;color:#fff;display:grid;place-content:center;justify-items:center;gap:14px;cursor:pointer;font:600 17px "Inter Tight",sans-serif}
#tm .vid .soon{cursor:default}
#tm .vid .pl{width:84px;height:84px;border-radius:50%;background:var(--teal);display:grid;place-items:center;transition:transform .25s}
#tm .vid button:hover .pl{transform:scale(1.08)}
#tm .vid .pl svg{width:30px;height:30px;fill:var(--dark);margin-left:4px}
#tm .vid iframe,#tm .vid video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
#tm .vid small{font-weight:500;font-size:14px;color:#cfe0db}
#tm .how2{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:56px;margin-top:56px;align-items:start}
#tm .hs{display:grid;gap:0;border-top:1px solid #2a3633}
#tm .hs button{all:unset;box-sizing:border-box;display:grid;grid-template-columns:56px 1fr;gap:6px 14px;padding:24px 0;border-bottom:1px solid #2a3633;cursor:pointer;width:100%;color:var(--onm)}
#tm .hs button:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
#tm .hs .n{font-size:30px;font-weight:600;letter-spacing:-.04em;color:#4b5d58;grid-row:1/3}
#tm .hs h3{font-size:22px;font-weight:600;letter-spacing:-.02em;color:#9fb0ab;margin:0}
#tm .hs p{font-size:16px;color:var(--onm);display:none;margin:0}
#tm .hs button[aria-selected=true] .n{color:var(--teal)}#tm .hs button[aria-selected=true] h3{color:#fff}#tm .hs button[aria-selected=true] p{display:block}
#tm .hshot .bf{box-shadow:0 40px 80px -30px rgba(0,0,0,.7);border-radius:14px}
#tm .hshot .pane{display:none}#tm .hshot .pane.on{display:block;animation:tmfade .5s ease}
@keyframes tmfade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#tm .gal{margin-top:48px}
#tm .tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
#tm .tabs button{all:unset;box-sizing:border-box;cursor:pointer;padding:10px 18px;border-radius:99px;border:1px solid var(--line);font-size:15px;font-weight:600;color:var(--mut);transition:all .2s}
#tm .tabs button:hover{border-color:var(--ink);color:var(--ink)}#tm .tabs button:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
#tm .tabs button[aria-selected=true]{background:var(--ink);border-color:var(--ink);color:#fff}
#tm .gp{display:none}#tm .gp.on{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.1fr);gap:40px;align-items:center;animation:tmfade .5s ease}
#tm .gp h3{font-size:clamp(24px,2.6vw,34px);font-weight:600;letter-spacing:-.03em;line-height:1.1}#tm .gp p{color:var(--mut);margin-top:14px}
#tm .gp .frame{background:linear-gradient(145deg,#0a7c71,#0b2a26 80%);padding:36px;border-radius:18px}
#tm .gp .shot{aspect-ratio:16/9.6}
#tm .tl{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin-top:56px}
#tm .tl li{border-top:2px solid var(--ink);padding-top:22px}#tm .tl i{font-style:normal;font-size:13px;color:var(--fade)}
#tm .tl h3{font-size:24px;font-weight:600;letter-spacing:-.03em;line-height:1.1;margin:8px 0 10px}#tm .tl p{color:var(--mut);font-size:16px}
#tm .setup{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px;margin-top:48px}
#tm .setup .ph0{margin:0;border-radius:18px;overflow:hidden;position:relative;min-height:360px}#tm .setup .ph0 img{width:100%;height:100%;object-fit:cover}
#tm .credit{position:absolute;left:12px;bottom:10px;font-size:11px;color:#fff;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:4px;margin:0}#tm .credit a{text-decoration:none}
#tm .rl .th{display:block;aspect-ratio:16/9;overflow:hidden;border-radius:8px;margin-bottom:18px;box-shadow:0 0 0 1px var(--line);background:var(--soft)}
#tm .rl .th img{width:100%;height:100%;object-fit:cover;object-position:0 0;transition:transform .5s}#tm .rl:hover .th img{transform:scale(1.04)}
#tm .rl{padding-top:24px}
@media (max-width:1100px){#tm .fc{grid-template-columns:repeat(2,minmax(0,1fr))}
#tm .how2,#tm .gp.on,#tm .setup{grid-template-columns:1fr}#tm .tl{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:820px){#tm .vis,#tm .row.rev .vis{padding:28px 20px 44px}#tm .stack .l2{width:50%;right:0;bottom:-10%}#tm .stack .l2.left{left:0}
#tm .fc{grid-template-columns:1fr}
#tm .tl{grid-template-columns:1fr}#tm .vid .pl{width:64px;height:64px}#tm .gp .frame{padding:18px}#tm .facts{padding:64px 0}
#tm .hs button{grid-template-columns:44px 1fr}#tm .hs .n{font-size:24px}}
@media (prefers-reduced-motion:reduce){#tm .rv,#tm .ln>span{transition:none;transform:none;opacity:1}}
#tm .bf .bar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#tm .l2 .bar{overflow:hidden}
@media (max-width:760px){#tm .hero h1{font-size:clamp(30px,8.6vw,44px)}#tm .hero h1 .ln{white-space:normal;text-wrap:balance}}
#tm .aud{box-sizing:border-box;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:40px}#tm .aud>div{box-sizing:border-box;border:1px solid var(--line);border-radius:16px;padding:28px 30px;background:#fff}#tm .aud h3{font-size:21px;font-weight:600;letter-spacing:-.02em;margin:0 0 14px}
@media (max-width:760px){#tm .aud{grid-template-columns:1fr}}
#tm .kick{font-size:19px;gap:10px;letter-spacing:-.005em}#tm .kick .sq{width:11px;height:11px;flex:none}
@media (max-width:760px){#tm .kick{font-size:17px}}
`;
  /* ===================== MODULE ASSET SLOTS (real TeamUp admin screenshots, sample data) =====================
     Each slot = one file. Replace a picture by changing only its file or URL here (or in __TM_ASSET_MAP). */
  var AB = window.__TM_ASSET_BASE || 'https://cdn.jsdelivr.net/gh/jewelk-design/teamup-assets@main/';
  var MAP = window.__TM_ASSET_MAP || {};
  function ms(slot, file, alt) { ASSETS[slot] = { kind: 'teamup-web', src: MAP[slot] || (AB + file), w: 1568, h: 720, alt: alt }; }
  ms('pay-manage', 'pay-manage.jpg', 'TeamUp Manage Payrolls table with employee, designation, month, total salary and a row menu with Payslip');
  ms('pay-generate', 'pay-generate.jpg', 'TeamUp Payroll Generation: a list of generated months with their status and a Generate New Payroll box for month and year');
  ms('pay-slip-top', 'pay-slip-top.jpg', 'TeamUp payslip for the month with employee details and Print and Download buttons');
  ms('pay-slip-bottom', 'pay-slip-bottom.jpg', 'TeamUp payslip earnings and deductions with the net amount payable to the bank');
  ms('pay-report', 'pay-report.jpg', 'TeamUp Payroll Report with gross salary, total addition, total deduction and net payable for each employee, and Generate PDF and Download Report buttons');
  ms('pay-report-months', 'pay-report-months.jpg', 'TeamUp Payroll Report Months list with month, year and who created each report');
  ms('pay-bank-form', 'pay-bank-form.jpg', 'TeamUp Generate Bank Advice form with month and year');
  ms('tax-form', 'tax-form.jpg', 'TeamUp Generate Tax Certificate form with challan year, salary sheet, challan number, date, bank, amount and payment type');
  ms('pf-manage', 'pf-manage.jpg', 'TeamUp Manage Provident Funds with employee contribution, company contribution and total fund amount');
  ms('pf-settings', 'pf-settings.jpg', 'TeamUp Provident Fund settings for contribution percentages, calculation base and minimum job age');
  function ms2(slot, file, w, h, alt) { ASSETS[slot] = { kind: 'teamup-web', src: MAP[slot] || (AB + file), w: w, h: h, alt: alt }; }
  ms2('att-daily', 'att-daily.jpg', 1568, 722, 'TeamUp Daily Attendance List with date, device ID, name, in time, out time, early, late and total break, and Update Attendance, Generate Pdf and Download Report buttons');
  ms2('att-summary', 'att-summary.jpg', 1568, 722, 'TeamUp Summary Attendance List with present, absence, holiday and leave counts for each employee, filtered by year and month');
  ms2('att-shift', 'att-shift.jpg', 1568, 722, 'TeamUp Office Shift List with the shift name, date and time, and an Add Shift button');
  ms2('att-config', 'att-config.jpg', 1568, 722, 'TeamUp Attendance Configure with early count and late count in minutes, and switches for online attendance and device attendance');
  ms2('att-bulk', 'att-bulk.jpg', 1568, 722, 'TeamUp Bulk Attendance upload with a sample Excel sheet download and a drop area for a CSV or Excel file');
  ms2('att-activity', 'att-activity.jpg', 1568, 722, 'TeamUp Daily Activity Report with working days, present, late, absent and leave counts, a list of in and out punches and a map of punch locations');
  ms2('att-dashboard', 'att-dashboard.jpg', 1568, 722, 'TeamUp dashboard with attendance rate, present and absent split, employee count and today\u2019s leaves');
  ms2('att-rep-daily', 'att-rep-daily.jpg', 1568, 722, 'TeamUp Attendance Daily report with status, start time, end time, overtime and total break for each employee');
  ms2('att-rep-summary', 'att-rep-summary.jpg', 1568, 722, 'TeamUp Attendance Summary report with total work days, present, absence, holiday and leave for each employee');
  ms2('att-tracking', 'att-tracking.jpg', 1568, 722, 'TeamUp Tracking map with employee locations for a chosen date');
  ms2('att-roster', 'att-roster.jpg', 1568, 722, 'Sample of a weekly shift roster with morning, evening, night and off days for each employee');
  ms2('att-night', 'att-night.jpg', 1568, 722, 'Sample of the daily attendance list with night shift rows that end on the next day');
  ms2('att-manager', 'att-manager.jpg', 1568, 722, 'Sample of a manager view that lists attendance for the manager\u2019s own team only');
  ms2('att-overtime', 'att-overtime.jpg', 1568, 722, 'TeamUp Attendance Daily report with an overtime column for each employee');
  ms2('att-geofence', 'att-geofence.jpg', 1568, 722, 'Sample of an office geofence drawn as a circle on a map');
  ms2('att-web', 'att-web.jpg', 1568, 722, 'Sample of web check-in with a My Attendance Check In card and a daily check-in table');
  ms2('att-phones', 'att-phones.jpg', 1568, 722, 'Sample of the TeamUp Android app checking in with GPS location and with a selfie');
  ms2('att-correction', 'att-correction.jpg', 1568, 722, 'Sample of an attendance correction request list with approve and reject buttons');
  ms2('att-fingerprint', 'att-fingerprint.jpg', 1568, 722, 'Sample of the Bulk Attendance page with an uploaded fingerprint device file and a preview before import');
  ms2('leave-manage', 'leave-manage.jpg', 1568, 722, 'Manage Leave list with employee, leave type, from date, to date, status and a row menu');
  ms2('leave-view', 'leave-view.jpg', 1568, 722, 'View Request with employee data, Take Action button and employee leave balance for each leave type');
  ms2('leave-types', 'leave-types.jpg', 1568, 722, 'Leave Type List with leave name, days, description and paid or unpaid');
  ms2('leave-encash', 'leave-encash.jpg', 1568, 722, 'Manage Leave Encashments with basic salary, per day salary, unutilized leaves and total leave encashment');
  ms2('leave-holiday', 'leave-holiday.jpg', 1568, 722, 'Holiday List with name, from date, to date and total holiday, with Export Holiday List and Add Holiday buttons');
  ms2('leave-report', 'leave-report.jpg', 1568, 722, 'Leave Report with filter by employee, columns to show and a Download Report button');
  ms2('leave-dash', 'leave-dash.jpg', 1568, 722, 'TeamUp dashboard with pending leaves, attendance split, today’s leaves and attendance count');
  ms2('leave-app', 'leave-app.jpg', 1568, 722, 'TeamUp Android app with attendance summary and leave requests with status');
  ms2('leave-sandwich', 'leave-sandwich.jpg', 1568, 722, 'Leave policy with a sandwich leave rule switch and an example calendar showing four counted days');
  ms2('leave-carry', 'leave-carry.jpg', 1568, 722, 'Year end carry forward and opening balance table for each employee');
  ms2('leave-entitle', 'leave-entitle.jpg', 1568, 722, 'Leave entitlement by employee with company defaults and per-employee overrides');
  ms2('leave-notify', 'leave-notify.jpg', 1568, 722, 'Email and Android app notifications for approved, new and rejected leave requests');
  ms2('emp-manage', 'emp-manage.jpg', 1568, 722, 'Manage Employees list with employee ID, photograph, name, email, mobile, status switch and a row menu');
  ms2('emp-add', 'emp-add.jpg', 1568, 722, 'Add Employees form with tabs for Basic Info, Payment Info, Salary Info, Leaves, Attachments, Reference, Nominee and Emergency Contact');
  ms2('emp-bulk', 'emp-bulk.jpg', 1568, 722, 'Bulk employee upload with a sample Excel sheet download, a drop area for a CSV or Excel file and a Preview Data button');
  ms2('emp-gen', 'emp-gen.jpg', 1568, 722, 'Doc Generate form with document type, template and employee, and a Generate button');
  ms2('emp-docs', 'emp-docs.jpg', 1568, 722, 'Legal Documents Manage list with employee ID, name, document type and date');
  ms2('emp-transfer', 'emp-transfer.jpg', 1568, 722, 'Transfer List with name, from branch, to branch, type and note, and an Add Transfer button');
  ms2('emp-structure', 'emp-structure.jpg', 1568, 722, 'Department List with department name and parent department, and an Add Department button');
  ms2('emp-roles', 'emp-roles.jpg', 1568, 722, 'Permission Role List with Super Admin, Line Manager, HR and Employee roles and a Permission button for each');
  ms2('emp-service', 'emp-service.jpg', 1568, 722, 'Employee Service Book with personal information, emergency contact and Print and Attachments buttons');
  ms2('emp-salary', 'emp-salary.jpg', 1568, 722, 'Service Book bank, positional, salary and general deduction sections');
  ms2('emp-sett-req', 'emp-sett-req.jpg', 1568, 722, 'Settlement Requests list with HR status and Line Manager status');
  ms2('emp-sett-new', 'emp-sett-new.jpg', 1568, 722, 'New Settlement form with separation date, addition and deduction fields');
  ms2('emp-onboard', 'emp-onboard.jpg', 1568, 722, 'Onboarding Tasks list with employee, task, assigned to, due date and status');
  ms2('emp-joiners', 'emp-joiners.jpg', 1568, 722, 'Dashboard New Joiners and Celebrations cards with joining dates, birthdays and work anniversaries');
  ms2('emp-asset', 'emp-asset.jpg', 1568, 722, 'Asset List with asset tag, employee, issue date, return date and status');
  ms2('emp-history', 'emp-history.jpg', 1568, 722, 'Employment History with previous company, designation, duration and last salary');
  ms2('tax-settings', 'tax-settings.jpg', 1568, 722, 'Manage Tax Settings with tax rules by step, minimum tax payable, rebate percentages and maximum allowed investment');
  ms2('tax-setup', 'tax-setup.jpg', 1568, 722, 'Manage Tax Category and Manage Tax Investment Type lists');
  ms2('tax-calc', 'tax-calc.jpg', 1568, 722, 'Employee Salary Info Tax Calculation with tax applicable, E-TIN, circle, zone, tax return date and investment allowance');
  ms2('tax-rebate', 'tax-rebate.jpg', 1568, 722, 'Employee vehicle tax rebate, rebate percentages, maximum allowed investment and net payable income tax');
  ms2('tax-gen', 'tax-gen.jpg', 1568, 722, 'Generate Tax Certificate form with challan year, salary sheet, challan number, date, bank name, cash amount and payment type');
  ms2('tax-list', 'tax-list.jpg', 1568, 722, 'Tax Certificate List with date, challan number, year, bank name and amount');
  ms2('tax-fiscal', 'tax-fiscal.jpg', 1568, 722, 'Fiscal Year Tax Certificate with employee and challan year selection and a Generate button');
  ms2('pf-manage', 'pf-manage.jpg', 1568, 722, 'Manage Provident Funds with employee contribution, company contribution and total fund amount for each employee');
  ms2('pf-details', 'pf-details.jpg', 1568, 722, 'Provident Fund Details statement with month, employee contribution, organization contribution, total amount and paid on date, with Print and Download buttons');
  ms2('pf-setup', 'pf-setup.jpg', 1568, 722, 'Provident Fund Contribution and Calculation Settings and PF Investment Interest Settings');
  ms2('loan-list', 'loan-list.jpg', 1568, 722, 'Loan Manage list with employee, designation, amount per installment, loan amount, loan status and approval status');
  ms2('loan-request', 'loan-request.jpg', 1568, 722, 'New Loan Request form with employee, loan type, amount, number of installments, reason and attachment');
  ms2('loan-setup', 'loan-setup.jpg', 1568, 722, 'Loan Type List with interest percent and Loan Approval List with employee and rank');
  ms2('grat-manage', 'grat-manage.jpg', 1568, 722, 'Manage Gratuities with join date, basic salary, total working years and gratuity amount for each employee');
  ms2('grat-settings', 'grat-settings.jpg', 1568, 722, 'Gratuity Settings with benefit percent of basic, eligibility years and quantity base');
  ms('gratuity-manage', 'gratuity-manage.jpg', 'TeamUp Manage Gratuities with join date, basic salary, total working years and gratuity amount');

  /* ===================== MODULE CONFIG (one entry per module) ===================== */
  ms2('mob-trio', 'mob-trio.jpg', 1568, 722, 'Three screens of the TeamUp Android app: Home with hours worked today, Attendance with the monthly summary, and the Dashboard menu');
  ms2('mob-home', 'mob-home.jpg', 1100, 860, 'TeamUp Android app Home screen with the hours worked today and a Check Out button, and the map that confirms the position');
  ms2('mob-month', 'mob-month.jpg', 1100, 860, 'TeamUp Android app Attendance screen with present, absent, leave, late, holiday and week off counts and in and out times, next to a list of leave requests with their status');
  ms2('mob-msg', 'mob-msg.jpg', 1100, 860, 'TeamUp Android app All Message list next to the Dashboard menu with My Profile, My Legal Documents, My Leave and Holiday List');
  ms2('mob-p1', 'mob-p1.jpg', 1200, 800, 'TeamUp Android app Home screen with a dial showing the hours worked today, the location and a Check Out button');
  ms2('mob-p2', 'mob-p2.jpg', 1200, 800, 'TeamUp Android app check out confirmation with a map of the employee position and a Check Out button');
  ms2('mob-p3', 'mob-p3.jpg', 1200, 800, 'TeamUp Android app Attendance Summary counts and a Leave Request list with leave type, dates and Pending status');
  ms2('mob-p4', 'mob-p4.jpg', 1200, 800, 'TeamUp Android app All Message list with the sender, message and time');
  ms2('mob-p5', 'mob-p5.jpg', 1200, 800, 'TeamUp Android app Attendance screen with the monthly summary and in time and out time for each date');
  ms2('mob-p6', 'mob-p6.jpg', 1200, 800, 'TeamUp Android app Dashboard menu with My Profile, My Summary, My Legal Documents, My Leave and Holiday List');
  ms2('gps-map', 'gps-map.jpg', 1568, 722, 'TeamUp Employee Tracking map with an employee filter, a date picker and a pin showing employee ID, accuracy, device and time');
  ms2('gps-expense', 'gps-expense.jpg', 1568, 722, 'TeamUp MR Expense Requests list with employee, application date, expense month, note, amount, HR status and line manager status');
  ms2('set-requests', 'set-requests.jpg', 1568, 722, 'TeamUp Settlement Requests list with application date, effective date, description, HR status and line manager status');
  ms2('set-req-view', 'set-req-view.jpg', 1568, 722, 'Settlement request view with employee details, request and effective dates, reason, and formal application, market clearance and other document attachments');
  ms2('set-new', 'set-new.jpg', 1568, 722, 'New Settlement form with employee, separation and effective dates, reason, and salary, PF, gratuity and leave encashment filled in from records');
  ms2('set-new-ded', 'set-new-ded.jpg', 1568, 722, 'New Settlement additions and deductions: overtime, lunch, other payable, advance, income tax, salary deduction, DA deduction, other receivable and employee purchase, with Generate Settlement');
  ms2('set-doc', 'set-doc.jpg', 1568, 722, 'Final settlement document with earnings, deductions, total earning, total deduction and net payment');
  ms2('set-list', 'set-list.jpg', 1568, 722, 'TeamUp Settlement List with separation date, effective date, reason, last salary and last basic');
  ms2('exp-list', 'exp-list.jpg', 1568, 722, 'TeamUp MR Expense Requests list with employee, application date, expense month, note, amount, HR status and line manager status');
  ms2('exp-view', 'exp-view.jpg', 1568, 722, 'Market Expense Request view with the employee details, request date, expense month, note and the attachment');
  ms2('exp-form', 'exp-form.jpg', 1568, 722, 'MR Expense request form with month, amount, attachment and note');
  ms2('ess-profile', 'ess-profile.jpg', 1568, 722, 'TeamUp Account Settings with Update Profile and Change Password, photo upload, full name, email, phone and address');
  ms2('ess-perm-leave', 'ess-perm-leave.jpg', 1568, 722, 'Role Permission list for the Employee role, Leave section, with own leave, create, show and update switched on and all-employee lists switched off');
  ms2('apr-chain', 'apr-chain.jpg', 1568, 722, 'Loan View Details with loan amount, installments, status and the three approvers in rank order, each marked Awaiting Approval');
  ms2('apr-ranks', 'apr-ranks.jpg', 1568, 722, 'Loan Approval List with each approver and their rank, and an Add Loan Rank button');
  ms2('nb-list', 'nb-list.jpg', 1568, 722, 'TeamUp Announcement List with title, date, description, search and an Add Announcement button');
  ms2('nb-form', 'nb-form.jpg', 1568, 722, 'Add New Announcement form with Select Permission open showing Line Manager, HR, Employee and Super Admin, plus title, date and descriptions');
  ms2('nb-self', 'nb-self.jpg', 1568, 722, 'My Announcement list with the Notifications panel open showing an Announcement Published notification');
  ms2('nb-inbox', 'nb-inbox.jpg', 1568, 722, 'TeamUp All Message List with sender, subject, date, New labels, search and a Compose button');
  ms2('nb-compose', 'nb-compose.jpg', 1568, 722, 'Compose Message form with Select User, Subject and Message');
  ms2('pay-saltype', 'pay-saltype.jpg', 1568, 722, 'TeamUp Salary Type List with Basic Salary, House Rent, Conveyance, Medical Allowance, Special Allowance, LFA, Bonus and Incentive, each with type, gross salary, show salary and order');
  ms2('pay-saltype-form', 'pay-saltype-form.jpg', 1568, 722, 'Add New Salary Type form with salary name, salary type, Is Gross, Show Salary, order and description');
  ms2('pay-rules', 'pay-rules.jpg', 1568, 722, 'TeamUp Lunch Allowance Settings, Leave Travel Allowance Settings and Absence Deduction Settings side by side');
  ms2('emp-form-grade', 'emp-form-grade.jpg', 1568, 722, 'Add Employees form with Employee Grade, Joining Date, Department, Designation, Tax Category, Job Contract, Pay Frequency, Office Shift, Role and Supervisor');
  ms2('emp-grade', 'emp-grade.jpg', 1568, 722, 'TeamUp Employee Grades list with grade names and an Add Grade button');
  ms2('emp-jobcontract', 'emp-jobcontract.jpg', 1568, 722, 'TeamUp Job Contract list with Part time, Fulltime - Contractual and Fulltime - Permanent, and an Add New Job button');
  ms2('pf-maxloan', 'pf-maxloan.jpg', 1568, 722, 'TeamUp Max Loan Amount PF Settings with the Max Loan PF percent');
  ms2('pay-company', 'pay-company.jpg', 1568, 722, 'TeamUp company settings side by side: App configuration with company name, TIN, contact details, working days per month and the leave encashment limit; General Configuration with tax certificate and HR details; Bank Configuration');
  ms2('rep-dash', 'rep-dash.jpg', 1568, 722, 'TeamUp Dashboard Overview with a period filter, Quick Action button, active employees, attendance rate, pending leaves, departments, attendance split, today’s leaves and attendance count');
  ms2('rep-dash-lists', 'rep-dash-lists.jpg', 1568, 722, 'TeamUp dashboard headcount by department chart, pending approvals list, pending leave requests and most late logins');
  ms2('rep-emp', 'rep-emp.jpg', 1568, 722, 'TeamUp Employee Report with Show Columns checkboxes and a Download Report button');
  ms2('rep-leave', 'rep-leave.jpg', 1568, 722, 'TeamUp Leave Report with column choices, from and to dates, total days, note, department, designation and leave type');
  ms2('rep-settle', 'rep-settle.jpg', 1568, 722, 'TeamUp Settlement Report with separation date, effective date, separation reason, last salary and last basic');
  ms2('rep-att-sum', 'rep-att-sum.jpg', 1568, 722, 'TeamUp Monthly Attendance Report with year and month filters, present, absence, holiday, leave and total work days, plus Generate Pdf and Download Report');
  var MODULES = {
    payroll: {
      name: 'Payroll Management', crumb: 'Payroll Management',
      h1: ['Simplify Payroll Management with', 'Accurate & Hassle Free Payroll Software'],
      sub: 'Create accurate monthly payroll for your entire organization or individual employees with ease. Review salary calculations, verify every detail, and approve payments confidently. Automatically calculate late arrivals and absence deductions based on attendance records and your company’s payroll policies.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'pay-report', l2: 'pay-generate', label: 'TeamUp · Payroll Report' },
      facts: { h: ['Everything payroll needs,', 'built into one system.'],
        items: [
          ['sheet', 'Salary sheets', 'One monthly sheet for the whole company or a single employee.'],
          ['slip', 'Payslips', 'Print or download a payslip, on the web or in the Android app.'],
          ['bank', 'Bank advice', 'A bank advice letter and a BEFTN-format salary sheet.'],
          ['report', 'Payroll reports', 'Monthly payroll reports as Excel or PDF.']] },
      why: { k: 'Why TeamUp Payroll', h: ['Pay your people', 'with figures you can check.'], lede: 'TeamUp brings each employee’s salary structure and attendance into one monthly salary sheet, so HR reviews the figures before anything is saved.',
        items: [
          ['01', 'Deductions come from attendance', 'Late and absence deductions come straight from attendance, using your rules.'],
          ['02', 'Nothing saved until you say so', 'Check every figure on the salary sheet, then store it. Nothing is saved until you store the sheet.'],
          ['03', 'Every sheet has a status', 'Each sheet moves from pending to approved or cancelled, with who did it recorded.'],
          ['04', 'Files your bank expects', 'Export a bank advice letter and a BEFTN-format salary sheet, with amounts in words.']],
        aud: [['For HR and finance', ['One monthly salary sheet for the whole company or a single employee', 'Review every figure, including attendance deductions, before you store the sheet', 'Bank advice letter and BEFTN-format salary sheet ready to export']],
              ['For employees', ['Open and download payslips on the web or the Android app', 'Basic salary, allowances, deductions and net payable on one page']]] },
      show: [
        { k: 'Salary sheets', h: 'One sheet for everyone, or just one person', main: 'pay-manage', l2: 'pay-generate', cap: 'Manage Payrolls', link: null,
          t: 'Generate the monthly salary sheet for the whole company or one employee, review every figure, then save and approve it.',
          b: ['Salary structure per employee: earning and deduction types, and what counts in gross', 'Lunch allowance and LTA configured once, applied every month', 'Find a sheet by employee, month or year'] },
        { k: 'Salary structure', h: 'Your own salary components', main: 'pay-saltype', l2: 'pay-saltype-form', cap: 'Salary Type List · Add New Salary Type', link: ['/employee-management', 'See employee management'],
          t: 'Set up the salary components your company uses, such as Basic Salary, House Rent, Conveyance, Medical Allowance, LFA, Bonus and Incentive, and deductions such as Income Tax and PF. For each one, choose addition or deduction, whether it counts in gross salary, whether it shows on the salary sheet, and its order.',
          b: ['Addition or deduction', 'Counted in gross salary, or not', 'Shown on the salary sheet, or not', 'Your own order, plus a description'] },
        { k: 'Allowances and deductions', h: 'Lunch, LTA and absence rules, set once', main: 'pay-rules', l2: null, cap: 'Lunch Allowance · Leave Travel Allowance · Absence Deduction', link: ['/attendance-management', 'See attendance management'],
          t: 'Switch on a lunch allowance as a fixed allowance or shared, with the meal cost and the company and employee share in percent. Set Leave Travel Allowance as a yearly percentage of basic or gross. For absence deduction, choose basic or gross as the source and set the absent and late salary cut values in days.',
          b: ['Lunch allowance: allowance or shared', 'Meal cost, company and employee share', 'LTA as a yearly % of basic or gross', 'Absence and late salary cut, from basic or gross'] },
        { k: 'Company settings', h: 'Your company details, set once', main: 'pay-company', l2: null, cap: 'Configure · General Configuration · Bank Configuration', link: ['/income-tax-management', 'See income tax management'],
          t: 'Enter your company name, TIN, email, phone and address once, and upload your logo. The same settings hold the total working days per month and the maximum paid leaves for leave encashment. Bank Configuration keeps your bank, branch, account holder and account number, and General Configuration keeps the tax certificate details and the HR name, position and signature.',
          b: ['Company name, TIN, contact details and logo', 'Working days per month and the encashment leave limit', 'Company bank account details', 'Tax certificate section, act and HR signature'] },
        { k: 'Payslips', h: 'A full payslip, ready to print or download', main: 'pay-slip-top', l2: 'pay-slip-bottom', cap: 'Payslip', link: null,
          t: 'Each payslip lists basic salary and allowances, bonus and incentive, then income tax, PF and other deductions, and ends with the net amount payable to the bank.',
          b: ['Print or download from the payslip page', 'Employees open and download payslips on the web or the Android app', 'Earnings, deductions and net payable on one page'] },
        { k: 'Payroll reports', h: 'A month of payroll for everyone, at a glance', main: 'pay-report', l2: 'pay-report-months', cap: 'Payroll Report', link: ['/reports-dashboard', 'Reports & Dashboard'],
          t: 'See gross salary, total addition, total deduction and net payable for each employee, then generate a PDF or download the report.',
          b: ['Grouped payroll reports for management in Excel or PDF', 'Every generated month is listed with who created it', 'Attendance, leave, settlement and employee reports sit beside it'] },
        { k: 'Bank advice', h: 'From approved payroll to the bank', main: 'pay-bank-form', l2: null, cap: 'Bank Advice', link: null, crop: 'bank',
          t: 'Export a bank advice letter and a BEFTN-format salary sheet with each employee’s account details, with amounts in words.',
          b: ['Pick the month and year, then generate', 'Ready to send to your bank', 'Employees see payslips on the web or the Android app'] },
        { k: 'Income tax', h: 'Yearly tax worked out and spread across the year', main: 'tax-form', l2: null, cap: 'Tax Certificate', link: ['/income-tax-management', 'Income Tax Management'],
          t: 'Set tax slabs for each taxpayer category once. TeamUp works out yearly tax and spreads the deduction across the year.',
          b: ['Investment rebate from declared investments, and minimum tax where needed', 'e-TIN, tax zone, circle and return date kept with salary details', 'Tax certificates for each income year, downloadable from the Android app'] },
        { k: 'Provident fund and gratuity', h: 'Contributions and gratuity beside payroll', main: 'pf-manage', l2: 'gratuity-manage', cap: 'Provident Fund', link: ['/provident-fund-loans-gratuity', 'Provident Fund, Loans & Gratuity'],
          t: 'Employee and company contributions for every employee in one ledger, and gratuity worked out from the years of service you set.',
          b: ['The company share vests after the years of service you set', 'Search and export both lists', 'Set contribution percentages, what they are calculated on and the minimum job age'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Payroll works.'], lede: 'A short walkthrough of generating payroll, reviewing a sheet and sharing payslips.', poster: 'pay-generate',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From month to', 'payslip in four steps.'], lede: 'This is the payroll flow inside the TeamUp web app. Choose a step to see its screen.',
        steps: [
          ['Choose the month', 'Pick the month and year and generate payroll. The overview lists every month already generated, with its status.', 'pay-generate', 'Payroll Generation'],
          ['Review each sheet', 'Open the sheet for the whole company or one employee and check every figure, including attendance deductions.', 'pay-manage', 'Manage Payrolls'],
          ['Store and approve', 'Store the sheet, then approve it. Nothing is saved until you store it, and the sheet records who approved or cancelled it.', 'pay-slip-top', 'Payslip'],
          ['Pay and share', 'Export the bank advice letter or BEFTN salary sheet. Employees open their payslips on the web or the Android app.', 'pay-report', 'Payroll Report']],
        flow: ['Sheet status', 'Pending', 'Approved', 'Cancelled'] },
      gal: { k: 'Inside the product', h: ['Real screens,', 'real workflow.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Generate payroll', 'pay-generate', 'Pick the month and year and generate payroll. The overview lists every month already generated, with its status.'],
          ['Salary types', 'pay-saltype', 'Your salary components, with addition or deduction, gross, show on sheet and order.'],
          ['Allowance and deduction rules', 'pay-rules', 'Lunch allowance, Leave Travel Allowance and absence deduction settings.'],
          ['Company settings', 'pay-company', 'Company details, working days, encashment limit, bank account and tax certificate details.'],
          ['Manage payrolls', 'pay-manage', 'Find a sheet by employee, month or year. Each row opens that employee’s payslip.'],
          ['Payslip', 'pay-slip-top', 'Employee details, then earnings and deductions, ready to print or download.'],
          ['Payroll report', 'pay-report', 'A month’s payroll for everyone, with a PDF and a downloadable report.'],
          ['Bank advice', 'pay-bank-form', 'Pick a month and year to generate the bank advice.'],
          ['Tax certificate', 'tax-form', 'Record challan details for an income year against a salary sheet.'],
          ['Provident fund', 'pf-manage', 'Employee contribution, company contribution and total fund for every employee, with search and export.'],
          ['PF settings', 'pf-settings', 'Set contribution percentages, what they are calculated on and the minimum job age for the organization benefit.'],
          ['Gratuity', 'gratuity-manage', 'Join date, basic salary, total working years and the gratuity amount, with search and export.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your payroll rules, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company pays people.'],
          ['Agree your rules', 'We set up your company structure, shifts, leave, payroll and tax rules with you, including the current NBR rates.'],
          ['Bring your data', 'We import your employees from Excel and map your fingerprint machine’s export to the TeamUp template.'],
          ['Run it yourself', 'Your team runs payroll each month and updates the tax slabs after each budget.']] },
      inc: { k: 'Everything in payroll', h: ['All of payroll,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Payroll Management', 0, '/payroll-software'], ['Bank advice, BEFTN and payslips', 1, '/payroll-software'],
          ['Income Tax Management', 2, '/income-tax-management'], ['Provident Fund', 3, '/provident-fund-loans-gratuity'],
          ['Employee Loans', 4, '/provident-fund-loans-gratuity'], ['Gratuity', 5, '/provident-fund-loans-gratuity'],
          ['Final Settlement', 6, '/final-settlement'], ['Expense Management', 7, '/expense-management']] },
      related: { k: 'Connected modules', h: ['Payroll works with', 'the rest of TeamUp.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Late and absence deductions in payroll come straight from attendance.', 'attendance-daily-report'],
          ['Leave Management', '/leave-management', 'Leave encashment values unused paid leave against basic salary in settlement and gratuity.', 'leave-requests'],
          ['Employee Management', '/employee-management', 'Salary structure, tax details and bank account details are set up for each employee.', 'employee-list'],
          ['Income Tax Management', '/income-tax-management', 'Set slabs once. Yearly tax is worked out and spread across the year.', 'tax-certificate'],
          ['Provident Fund, Loans & Gratuity', '/provident-fund-loans-gratuity', 'Contributions, loans and gratuity for every employee.', 'provident-fund-ledger'],
          ['Reports & Dashboard', '/reports-dashboard', 'Grouped payroll reports for management, in Excel or PDF.', 'dashboard-hero']] },
      faq: { h: ['Payroll', 'questions.'], lede: 'Short answers, based on how TeamUp payroll works today.',
        items: [
          ['Where do we set our company details?', 'In the app settings: company name, TIN, email, phone, address and logo, plus the working days per month and the maximum paid leaves for leave encashment. Bank details and tax certificate details have their own settings pages.'],
          ['Can I run payroll for one employee instead of everyone?', 'Yes. You can generate the monthly salary sheet for the whole company or for one employee.'],
          ['Are late and absence deductions calculated automatically?', 'They come straight from attendance, using the rules you set. You still review every figure before you store the sheet.'],
          ['What happens if I do not store the salary sheet?', 'Nothing is saved until you store the sheet. After that, each sheet moves from pending to approved or cancelled, and TeamUp records who did it.'],
          ['Can I send salaries through my bank?', 'You can export a bank advice letter and a BEFTN-format salary sheet with each employee’s account details, with amounts in words.'],
          ['Can we set our own salary components?', 'Yes. In Salary Type you add components such as House Rent or Conveyance, choose addition or deduction, whether each counts in gross, whether it shows on the salary sheet, and the order.'],
          ['Can TeamUp handle lunch allowance and LTA?', 'Yes. Lunch allowance can be a fixed allowance or shared between company and employee, and LTA is set as a yearly percentage of basic or gross.'],
          ['Can employees see their own payslips?', 'Yes. Employees open and download payslips on the web or on the TeamUp Android app.'],
          ['Does TeamUp work out income tax?', 'You set tax slabs for each taxpayer category once. TeamUp works out yearly tax and spreads the deduction across the year.']] },
      cta: { h: ['See how TeamUp', 'simplifies your payroll.'], lede: 'See TeamUp and talk to one of our product experts about how your company pays people.' }
    }
    ,attendance: {
      name: 'Attendance Management', crumb: 'Attendance Management',
      h1: ['Simplify Attendance Management with', 'Accurate & Reliable Attendance Software'],
      sub: 'See every employee’s attendance in one place, from in time and out time to early and late marks. Plan shifts and rosters, check in from the Android app with GPS or a selfie, approve corrections and review overtime. Late and absence deductions in payroll come straight from attendance.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'att-daily', l2: 'att-summary', label: 'TeamUp · Daily Attendance', l2label: 'TeamUp · Monthly Summary' },
      facts: { h: ['Everything attendance needs,', 'built into one system.'],
        items: [
          ['clock', 'Daily attendance', 'In time, out time, early, late and break for every employee, day by day.'],
          ['calendar', 'Monthly summary', 'Present, absence, holiday and leave counts for each employee, by month.'],
          ['shift', 'Office shifts', 'Set up shifts such as morning, evening and night.'],
          ['upload', 'Bulk upload', 'Add attendance for many employees from a CSV or Excel sheet.']] },
      why: { k: 'Why TeamUp Attendance', h: ['Attendance records', 'you can rely on.'], lede: 'TeamUp keeps every employee’s daily attendance and monthly summary in one place, so HR sees the same numbers that payroll uses.',
        items: [
          ['01', 'Every day on one list', 'See in time, out time, early, late and break for each employee, and filter by employee or date.'],
          ['02', 'You set the margins', 'Set the early count and late count in minutes in the attendance settings.'],
          ['03', 'Fix a missing punch', 'Add a time to an employee’s day, or update attendance when something is missing.'],
          ['04', 'Feeds payroll', 'Late and absence deductions in payroll come straight from attendance, using your rules.']],
        aud: [['For HR', ['Daily list for every employee, filtered by employee or date', 'Monthly summary of present, absence, holiday and leave days', 'Daily and summary reports to download, or as a PDF']],
              ['For employees', ['Check in and out from the TeamUp Android app', 'Today’s hours and the month’s attendance on the phone']]] },
      show: [
        { k: 'Daily attendance', h: 'Every employee, every day, on one list', main: 'att-daily', l2: null, cap: 'Daily Attendance List', link: null,
          t: 'Open the daily list to see each employee\u2019s in time, out time, early, late and total break for the day.',
          b: ['Filter by employee or date', 'Update attendance when a punch is missing', 'Generate a PDF or download the report'] },
        { k: 'Monthly summary', h: 'A month of attendance at a glance', main: 'att-summary', l2: null, cap: 'Summary Attendance List', link: null,
          t: 'Pick a year and month to see present, absence, holiday and leave counts for each employee.',
          b: ['Present, absence, holiday and leave for every employee', 'Filter by year and month', 'Generate a PDF or download the report'] },
        { k: 'Shift roster', h: 'Plan who works which shift, week by week', main: 'att-roster', l2: null, cap: 'Shift Roster', link: null,
          t: 'Assign morning, evening and night shifts to each employee and mark days off, one week at a time.',
          b: ['Morning, evening, night and off days', 'One row per employee, one column per day', 'Built on your own office shifts'] },
        { k: 'Night shifts', h: 'Night shifts counted on the right day', main: 'att-night', l2: null, cap: 'Daily Attendance List', link: null,
          t: 'A shift that starts at night and ends the next morning is counted as one working day.',
          b: ['Night shift rows are tagged on the daily list', 'Out time on the next day is shown with its date', 'Late and early marks follow the night shift times'] },
        { k: 'Overtime', h: 'See overtime for every employee', main: 'att-overtime', l2: null, cap: 'Attendance Daily Report', link: null,
          t: 'The attendance report shows overtime next to start time, end time and total break for each employee.',
          b: ['Overtime column in the attendance report', 'Choose which columns to show', 'Download the report'] },
        { k: 'Team view for managers', h: 'Managers see their own team only', main: 'att-manager', l2: null, cap: 'My Team Attendance', link: null,
          t: 'A manager opens the attendance list and sees only the people in their own team.',
          b: ['Team name and member count at the top', 'No access to other teams', 'Same daily list, filtered to the team'] },
        { k: 'Office geofence', h: 'Check-in only from the office area', main: 'att-geofence', l2: null, cap: 'Office geofence', link: null,
          t: 'Draw a circle around the office on the map. Employees can check in only from inside it.',
          b: ['Set the office location and radius', 'Outside the circle, check-in is blocked', 'Check the area on the same map'] },
        { k: 'Mobile check-in', h: 'Check in from the Android app, with GPS or a selfie', main: 'att-phones', l2: null, cap: 'TeamUp Android app', link: null,
          t: 'Employees check in from their phone. GPS confirms the office location, and a selfie can be taken at check-in.',
          b: ['Location and distance from the office shown at check-in', 'Selfie taken when the company asks for one', 'Time and place saved with the punch'] },
        { k: 'Check-in from the web', h: 'Check in from a browser too', main: 'att-web', l2: null, cap: 'My Attendance', link: null,
          t: 'Employees without the app check in and out from the web, and see their own daily table.',
          b: ['Check In button with the current time and shift', 'Daily table with status, check-in, check-out and worked hours', 'Online attendance switch in the settings'] },
        { k: 'Correction requests', h: 'Fix a missed punch with an approval trail', main: 'att-correction', l2: null, cap: 'Attendance Correction Requests', link: null,
          t: 'Employees request a correction with a reason, and the approver accepts or rejects it.',
          b: ['Original and requested time side by side', 'Approve or reject from the list', 'Status shown as pending, approved or rejected'] },
        { k: 'Fingerprint machine file', h: 'Bring in your fingerprint machine\u2019s export', main: 'att-fingerprint', l2: null, cap: 'Bulk Attendance', link: null,
          t: 'Export the log from your fingerprint machine, upload it, and check the rows before they are imported.',
          b: ['Upload a CSV or Excel file', 'Rows with a missing time or unknown device ID are flagged', 'Download the sample Excel sheet to see the format'] },
        { k: 'Reports and dashboard', h: 'Reports for HR, a dashboard for the day', main: 'att-rep-summary', l2: null, cap: 'Attendance Summary Report', link: ['/reports-dashboard', 'Reports & Dashboard'],
          t: 'Attendance reports sit with the other TeamUp reports, and the dashboard shows the attendance rate for today.',
          b: ['Attendance Daily and Attendance Summary reports', 'Attendance rate and today\u2019s leaves on the dashboard', 'Daily activity report with punch locations'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Attendance works.'], lede: 'A short walkthrough of the daily list, the monthly summary and the attendance settings.', poster: 'att-daily',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From settings to', 'monthly summary in four steps.'], lede: 'This is the attendance flow inside the TeamUp web app. Choose a step to see its screen.',
        steps: [
          ['Set your rules', 'Set the early and late counts in minutes, add your office shifts, and plan them week by week in the roster.', 'att-roster', 'Shift Roster'],
          ['Bring attendance in', 'Three ways in: online attendance, device attendance when you switch it on, or a CSV or Excel upload for many employees at once.', 'att-fingerprint', 'Bulk Attendance'],
          ['Check the day', 'Open the daily list for in time, out time, early, late and break. Update attendance if a punch is missing.', 'att-daily', 'Daily Attendance List'],
          ['Review the month', 'See present, absence, holiday and leave for each employee, and download a PDF or report. Payroll uses attendance for late and absence deductions.', 'att-summary', 'Summary Attendance List']] },
      gal: { k: 'Inside the product', h: ['Every screen,', 'one workflow.'], lede: 'Screens from the TeamUp web app and Android app, shown with sample data.',
        items: [
          ['Daily attendance', 'att-daily', 'In time, out time, early, late and total break for each employee, with filters, a PDF and a downloadable report.'],
          ['Monthly summary', 'att-summary', 'Present, absence, holiday and leave counts for each employee, by year and month.'],
          ['Daily activity', 'att-activity', 'One employee\u2019s day: working days, present, late, absent and leave, every in and out punch, and where each punch was made.'],
          ['Dashboard', 'att-dashboard', 'Attendance rate, present and absent split, and who is on leave today.'],
          ['Reports', 'att-rep-daily', 'Daily report with status, start time, end time, overtime and total break, with the columns you choose.'],
          ['Summary report', 'att-rep-summary', 'Total work days, present, absence, holiday and leave for each employee.'],
          ['Tracking', 'att-tracking', 'Employee locations on a map for a chosen date.'],
          ['Office shifts', 'att-shift', 'A list of your shifts with name, date and time, and an Add Shift button.'],
          ['Shift roster', 'att-roster', 'A week of shifts for each employee, with off days.'],
          ['Night shifts', 'att-night', 'Night shift rows that end on the next day.'],
          ['Overtime', 'att-overtime', 'Overtime for each employee in the attendance report.'],
          ['Manager view', 'att-manager', 'A manager sees the attendance of their own team only.'],
          ['Geofence', 'att-geofence', 'A circle around the office on the map.'],
          ['Mobile check-in', 'att-phones', 'Check in from the Android app with GPS or a selfie.'],
          ['Web check-in', 'att-web', 'Check in and out from a browser, with a daily table.'],
          ['Correction requests', 'att-correction', 'Requests for a corrected punch, with approve and reject.'],
          ['Attendance settings', 'att-config', 'Early count and late count in minutes, with switches for online attendance and device attendance.'],
          ['Bulk and fingerprint file', 'att-fingerprint', 'Drop a CSV or Excel file, such as your fingerprint machine\u2019s export, check the rows, then import.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your attendance rules, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company tracks attendance.'],
          ['Agree your rules', 'We set up your company structure, shifts, leave, payroll and tax rules with you.'],
          ['Bring your data', 'We import your employees from Excel and map your fingerprint machine’s export to the TeamUp template.'],
          ['Run it yourself', 'Your team checks attendance each day and reviews the monthly summary.']] },
      inc: { k: 'Everything in attendance', h: ['All of attendance,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Daily attendance', { t: 'A daily list of every employee’s attendance, with filters by employee and date.', b: ['In time, out time, early, late and total break', 'Update attendance when a punch is missing', 'Generate a PDF or download the report'] }, '/attendance-management'],
          ['Monthly summary', { t: 'Monthly counts for each employee, by year and month.', b: ['Present, absence, holiday and leave', 'Filter by year and month', 'Generate a PDF or download the report'] }, '/attendance-management'],
          ['Attendance reports', { t: 'Attendance reports sit with the other TeamUp reports.', b: ['Attendance Daily and Attendance Summary reports', 'Employee, leave, payroll and settlement reports beside them'] }, '/reports-dashboard'],
          ['Office shifts', { t: 'Add the shifts your company works and keep them in one list.', b: ['Shifts such as morning, evening and night', 'Search the shift list'] }, '/attendance-management'],
          ['Early and late settings', { t: 'Decide what counts as early and late, and how attendance comes in.', b: ['Early count and late count, in minutes', 'Online attendance and device attendance switches'] }, '/attendance-management'],
          ['Bulk upload and fingerprint file', { t: 'Add attendance for many employees from one sheet, or from your fingerprint machine’s export.', b: ['Sample Excel sheet to download', 'CSV or Excel file with each employee’s Primary ID', 'Rows checked before import'] }, '/attendance-management'],
          ['Shift roster and night shifts', { t: 'Plan shifts week by week, including night shifts.', b: ['Morning, evening, night and off days', 'Night shifts counted on the correct day'] }, '/attendance-management'],
          ['Mobile and web check-in', { t: 'Employees check in from the Android app or a browser.', b: ['GPS location, with a selfie when required', 'Geofence around the office', 'Check in from the web'] }, '/attendance-management'],
          ['Corrections and approval', { t: 'Fix a missed punch with an approval trail.', b: ['Correction requests with a reason', 'Approve or reject from one list'] }, '/attendance-management'],
          ['Manager team view and overtime', { t: 'Managers see their own team, and overtime is reported for each employee.', b: ['Team-only attendance list for managers', 'Overtime column in the attendance report'] }, '/attendance-management'],
          ['Employee tracking', { t: 'A real-time employee location map.', b: ['Choose an employee and a date', 'Refresh or open the map full screen'] }, '/gps-employee-tracking'],
          ['Attendance in payroll', { t: 'Late and absence deductions in payroll come straight from attendance, using your rules.', b: ['You review every figure before you store the salary sheet'] }, '/payroll-software']] },
      related: { k: 'Connected modules', h: ['Attendance works with', 'the rest of TeamUp.'],
        items: [
          ['Payroll Management', '/payroll-software', 'Late and absence deductions in payroll come straight from attendance.', 'pay-report'],
          ['Leave Management', '/leave-management', 'Leave requests and approved leave sit beside attendance.', 'leave-requests'],
          ['Employee Management', '/employee-management', 'Employees are set up once, and attendance is recorded against each one.', 'employee-list'],
          ['GPS Employee Tracking', '/gps-employee-tracking', 'See employee locations on a map for a chosen date.', 'attendance-daily-report'],
          ['Reports & Dashboard', '/reports-dashboard', 'Attendance reports sit with the other TeamUp reports.', 'dashboard-hero']] },
      faq: { h: ['Attendance', 'questions.'], lede: 'Short answers, based on how TeamUp attendance works today.',
        items: [
          ['Can I see each employee’s in time and out time?', 'Yes. The daily attendance list shows in time, out time, early, late and total break for every employee, and you can filter by employee or date.'],
          ['Can I fix a missing punch?', 'Yes. You can add a time to an employee’s day, or use Update Attendance.'],
          ['How do I add attendance for many employees at once?', 'Open Bulk Attendance, download the sample Excel sheet, fill it in using each employee’s Primary ID, then upload the CSV or Excel file.'],
          ['How does TeamUp decide who is early or late?', 'You set the early count and late count in minutes in the attendance settings.'],
          ['Does attendance affect payroll?', 'Yes. Late and absence deductions in payroll come straight from attendance, using the rules you set. You still review every figure before you store the salary sheet.'],
          ['Can employees check in from their phone?', 'Yes. Employees check in from the TeamUp Android app. The check-in can use GPS location, and a selfie when your company asks for one.'],
          ['Can I limit check-in to the office area?', 'Yes. Draw a geofence around the office on the map, and employees can check in only from inside it.'],
          ['Can I run night shifts and a shift roster?', 'Yes. Set up your office shifts, assign them week by week in the roster, and night shifts that end the next morning count as one working day.'],
          ['Can a manager see only their own team?', 'Yes. A manager sees the attendance of their own team only.'],
          ['Can employees ask to correct a punch?', 'Yes. An employee sends a correction request with a reason, and the approver accepts or rejects it.'],
          ['Can I use my fingerprint machine?', 'Yes. Export the log from your fingerprint machine and upload it as a CSV or Excel file in Bulk Attendance. TeamUp checks the rows before they are imported.'],
          ['Does TeamUp track overtime?', 'Yes. The attendance report shows overtime for each employee.'],
          ['Can I download attendance?', 'Yes. The daily and summary lists have Generate Pdf and Download Report buttons.']] },
      cta: { h: ['See how TeamUp', 'simplifies your attendance.'], lede: 'See TeamUp and talk to one of our product experts about how your company tracks attendance.' }
    }
    ,leave: {
      name: 'Leave Management', crumb: 'Leave Management',
      h1: ['Simplify Leave Management with', 'Paperless Leave Software'],
      sub: 'Employees apply from the phone or web, managers and HR approve on screen, and every balance stays current for each leave type. Holidays, leave encashment and approved leave connect straight to attendance and payroll.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'leave-manage', l2: 'leave-view', label: 'TeamUp · Manage Leave', l2label: 'TeamUp · Leave Request' },
      facts: { h: ['Everything leave needs,', 'built into one system.'],
        items: [
          ['sheet', 'Leave requests', 'Every request with type, dates and status, and a View screen to approve or reject.'],
          ['calendar', 'Leave balances', 'Each employee’s balance for every leave type, shown beside the request.'],
          ['clock', 'Leave types', 'Set up each type with its days and whether it is paid or unpaid.'],
          ['bank', 'Leave encashment', 'Unutilized leave valued against basic salary, ready to export.']] },
      why: { k: 'Why TeamUp Leave', h: ['Leave records', 'everyone can trust.'], lede: 'Requests, balances, holidays and encashment live in one system, so HR, managers and employees all see the same numbers.',
        items: [
          ['01', 'No paper forms', 'Employees apply from the phone or web, and the request reaches the approver on screen.'],
          ['02', 'Balance next to the request', 'The approver sees the employee’s balance for every leave type before taking action.'],
          ['03', 'Your own leave types', 'Casual, sick, earned, maternity and more, each with its own days and paid or unpaid setting.'],
          ['04', 'Feeds attendance and payroll', 'Approved leave counts in attendance and in the salary sheet, with no re-entry.']],
        aud: [['For HR and line managers', ['Every leave request on one list, with its status', 'The employee’s balance for every leave type beside each request', 'Leave types set as paid or unpaid, with a holiday calendar']],
              ['For employees', ['Leave requests and their status in the Android app', 'Present, absent, leave, late and holiday counts in one place']]] },
      show: [
        { k: 'Requests and approvals', h: 'Every leave request on one list', main: 'leave-manage', l2: null, cap: 'Manage Leave', link: null,
          t: 'Open Manage Leave to see each request with its type, dates and status, and view or delete it from the row menu.',
          b: ['Pending, approved and cancelled requests together', 'Leave type, from date, to date and time on every row', 'View a request from the row menu'] },
        { k: 'Approve or reject', h: 'Decide with the balance in front of you', main: 'leave-view', l2: null, cap: 'View Request', link: null,
          t: 'The request screen shows the employee, leave type, dates and reason, with their balance for every leave type beside it.',
          b: ['Take Action to approve or reject', 'Balance shown as taken out of the total for each type', 'Reason written by the employee'] },
        { k: 'Mobile', h: 'Employees see their leave on the Android app', main: 'leave-app', l2: null, cap: 'TeamUp Android app', link: null,
          t: 'On the Android app, employees see their attendance summary and their leave requests with each request’s status.',
          b: ['Request type, dates and time on every card', 'Status shown as pending or decided', 'Present, absent, leave, late and holiday counts above'] },
        { k: 'Leave types', h: 'Set up every kind of leave', main: 'leave-types', l2: null, cap: 'Leave Type List', link: null,
          t: 'Add each leave type with its number of days, a note, and whether it is paid or unpaid leave.',
          b: ['Casual, sick, earned, maternity, paternity and more', 'Paid or unpaid for each type', 'Add a note, such as how it can be taken'] },
        { k: 'Sandwich-leave rule', h: 'Count the days in between', main: 'leave-sandwich', l2: null, cap: 'Leave Policy', link: null,
          t: 'Weekly off or holidays that fall between two leave days can be counted as leave, so the balance reflects the real time away.',
          b: ['Switch the rule on or off', 'Choose weekly off, public holidays or both', 'Apply it to the leave types you pick'] },
        { k: 'Entitlements', h: 'Different leave for different people', main: 'leave-entitle', l2: null, cap: 'Leave Entitlement', link: null,
          t: 'Start from the company default for each leave type, and give an individual employee a different number where needed.',
          b: ['Company default for every leave type', 'Per-employee override, marked clearly', 'The balance and approval screen use the override'] },
        { k: 'Year end', h: 'Carry unused leave into the new year', main: 'leave-carry', l2: null, cap: 'Carry Forward', link: null,
          t: 'At year end, unused leave can be carried forward, and each employee starts the new year with an opening balance.',
          b: ['Carry forward on or off for each leave type', 'Last year’s balance, carried days and new entitlement side by side', 'Export the opening balances'] },
        { k: 'Leave encashment', h: 'Turn unused leave into money', main: 'leave-encash', l2: null, cap: 'Manage Leave Encashments', link: ['/final-settlement', 'Final Settlement'],
          t: 'See each employee’s basic salary, per day salary and unutilized leave, with the total leave encashment worked out.',
          b: ['Unutilized leaves up to the set maximum', 'Per day salary taken from basic salary', 'Search an employee or export the data'] },
        { k: 'Holidays', h: 'One holiday calendar for everyone', main: 'leave-holiday', l2: null, cap: 'Holiday List', link: null,
          t: 'Add holidays with a from date and a to date, filter by year, and export the list. Attendance uses the same calendar.',
          b: ['Single-day and multi-day holidays', 'Total days worked out for you', 'Filter by year and export'] },
        { k: 'Notifications', h: 'The right people are told', main: 'leave-notify', l2: null, cap: 'Email and app notifications', link: null,
          t: 'Managers and HR are notified of a new request, and the employee is told when it is approved or rejected.',
          b: ['New request alert for the approver', 'Approved or rejected message for the employee', 'Email and app notifications'] },
        { k: 'Reports', h: 'Leave reports you can download', main: 'leave-report', l2: null, cap: 'Leave Report', link: ['/reports-dashboard', 'Reports & Dashboard'],
          t: 'Pick the columns you want, filter by employee and download the leave report.',
          b: ['Date, employee, from, to, total days and note', 'Email, phone, department, designation and leave type', 'Choose which columns to show'] },
        { k: 'Dashboard', h: 'See who is away today', main: 'leave-dash', l2: null, cap: 'Dashboard', link: ['/reports-dashboard', 'Reports & Dashboard'],
          t: 'The dashboard shows how many leave requests are pending and who is on leave today.',
          b: ['Pending leaves count', 'Today’s leaves with names', 'Attendance split with leave'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Leave works.'], lede: 'A short walkthrough of requests, approvals, balances and leave types.', poster: 'leave-manage',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From request to', 'balance in four steps.'], lede: 'This is the leave flow inside TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set your leave types', 'Add each leave type with its days and whether it is paid or unpaid, and add your holidays.', 'leave-types', 'Leave Type List'],
          ['Employee applies', 'The employee sends a request from the phone or web with the leave type, dates and a reason.', 'leave-app', 'TeamUp Android app'],
          ['Approver decides', 'Open the request, check the balance for every leave type, then take action to approve or reject.', 'leave-view', 'View Request'],
          ['Balance stays current', 'The balance updates for the employee, approved leave is counted in attendance and the salary sheet, and unused leave can be encashed.', 'leave-encash', 'Manage Leave Encashments']] },
      gal: { k: 'Inside the product', h: ['Every screen,', 'one workflow.'], lede: 'Screens from the TeamUp web app and Android app, shown with sample data.',
        items: [
          ['Manage leave', 'leave-manage', 'Every leave request with type, dates and status, and a row menu to view it.'],
          ['Leave request', 'leave-view', 'Employee, leave type, dates, status and reason, with the employee’s balance for every leave type and a Take Action button.'],
          ['Leave types', 'leave-types', 'Each leave type with its days, a note and paid or unpaid.'],
          ['Leave encashment', 'leave-encash', 'Basic salary, per day salary, unutilized leaves and total leave encashment for each employee.'],
          ['Holiday list', 'leave-holiday', 'Holidays with from date, to date and total days, filtered by year.'],
          ['Leave report', 'leave-report', 'A report with the columns you choose, ready to download.'],
          ['Dashboard', 'leave-dash', 'Pending leaves, today’s leaves and the attendance split.'],
          ['Android app', 'leave-app', 'Attendance summary and leave requests with their status on the Android app.'],
          ['Sandwich-leave rule', 'leave-sandwich', 'Count weekly off or holidays between two leave days as leave.'],
          ['Carry forward', 'leave-carry', 'Last year’s balance, days carried forward and the new opening balance.'],
          ['Entitlements', 'leave-entitle', 'Company default for each leave type, with per-employee overrides.'],
          ['Notifications', 'leave-notify', 'Email and app messages for new, approved and rejected requests.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your leave rules, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company manages leave.'],
          ['Agree your rules', 'We set up your leave types, holidays, approvers and payroll rules with you.'],
          ['Bring your data', 'We import your employees from Excel, and their opening leave balances with them.'],
          ['Run it yourself', 'Employees apply, approvers decide, and HR reviews balances and reports.']] },
      inc: { k: 'Everything in leave', h: ['All of leave,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Leave requests', { t: 'A list of every leave request with its status.', b: ['Leave type, from date, to date and time', 'Pending, approved and cancelled', 'View or delete from the row menu'] }, '/leave-management'],
          ['Approval', { t: 'Approvers decide with the balance in front of them.', b: ['Employee data and reason', 'Balance for every leave type', 'Take Action to approve or reject'] }, '/leave-management'],
          ['Leave types', { t: 'Set up the kinds of leave your company gives.', b: ['Days for each type', 'Paid or unpaid leave', 'A note for each type'] }, '/leave-management'],
          ['Sandwich-leave rule', { t: 'Count the days in between two leave days.', b: ['Weekly off and public holidays', 'Applied to the leave types you choose'] }, '/leave-management'],
          ['Entitlements', { t: 'A company default, with different numbers for individual employees.', b: ['Per-employee override', 'Used by the balance and approval screen'] }, '/leave-management'],
          ['Carry forward and opening balance', { t: 'Start the new year with the right balance.', b: ['Carry forward for the types you choose', 'Opening balance for each employee'] }, '/leave-management'],
          ['Leave encashment', { t: 'Unused leave valued against basic salary.', b: ['Per day salary from basic salary', 'Unutilized leaves up to the maximum', 'Export the data'] }, '/final-settlement'],
          ['Holiday calendar', { t: 'One holiday calendar shared with attendance.', b: ['From date, to date and total days', 'Filter by year', 'Export the holiday list'] }, '/leave-management'],
          ['Notifications', { t: 'Approvers and employees are told at each step.', b: ['New request for the approver', 'Approved or rejected for the employee'] }, '/leave-management'],
          ['Leave report', { t: 'A leave report with the columns you choose.', b: ['Filter by employee', 'Show or hide columns', 'Download the report'] }, '/reports-dashboard'],
          ['Mobile app', { t: 'Employees see their leave on the Android app.', b: ['Leave requests with status', 'Attendance summary above'] }, '/leave-management'],
          ['Leave in payroll', { t: 'Approved leave is counted in the salary sheet.', b: ['You review every figure before you store the salary sheet'] }, '/payroll-software']] },
      related: { k: 'Connected modules', h: ['Leave works with', 'the rest of TeamUp.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Holidays and approved leave are shared with attendance.', 'att-daily'],
          ['Payroll Management', '/payroll-software', 'Approved leave is counted in the salary sheet.', 'pay-report'],
          ['Final Settlement', '/final-settlement', 'Unused leave can be encashed at final settlement.', 'leave-encash'],
          ['Employee Management', '/employee-management', 'Employees are set up once, and leave is recorded against each one.', 'employee-list'],
          ['Reports & Dashboard', '/reports-dashboard', 'Leave reports sit with the other TeamUp reports.', 'dashboard-hero']] },
      faq: { h: ['Leave', 'questions.'], lede: 'Short answers, based on how TeamUp leave works today.',
        items: [
          ['How is leave encashment worked out?', 'Leave Encashment shows each employee’s basic salary, per day salary and unutilized leaves. Per day salary is basic salary divided by the working days per month you set, and unused leave is counted up to the maximum you set.'],
          ['Can employees apply for leave from their phone?', 'Yes. Employees apply from the phone or web, and the request reaches the approver on screen.'],
          ['Who approves leave?', 'The approver opens the request, checks the employee’s balance for every leave type, and takes action to approve or reject it. Managers and HR are notified of new requests.'],
          ['Can different employees get different leave?', 'Yes. You set the days for each leave type, and an individual employee can be given a different number.'],
          ['Can I have paid and unpaid leave?', 'Yes. Each leave type is set up as paid or unpaid leave.'],
          ['What happens to unused leave?', 'Unused leave can be carried forward into the new year. Leave that can be encashed is valued against basic salary at final settlement, up to the maximum you set.'],
          ['Does the sandwich-leave rule work?', 'Yes. Weekly off or holidays between two leave days can be counted as leave.'],
          ['Do holidays reach attendance?', 'Yes. The holiday calendar is shared with attendance.'],
          ['Is approved leave counted in payroll?', 'Yes. Leave, attendance and payroll share the same records, so approved leave is counted in the salary sheet. You still review every figure before you store it.'],
          ['Can I see who is on leave today?', 'Yes. The dashboard shows today’s leaves and the number of pending requests.'],
          ['Can I download a leave report?', 'Yes. Choose the columns you want, filter by employee and download the report.']] },
      cta: { h: ['See how TeamUp', 'simplifies your leave.'], lede: 'See TeamUp and talk to one of our product experts about how your company manages leave.' }
    }
    ,employee: {
      name: 'Employee Management', crumb: 'Employee Management',
      h1: ['Keep Every Employee Record in', 'One Employee Management System'],
      sub: 'Follow each employee from joining to day-to-day records: add or import them, keep a complete profile, record transfers, generate letters from templates and handle separation. Branches, departments and roles are set up once and shared with attendance, leave and payroll.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'emp-manage', l2: 'emp-add', label: 'TeamUp · Manage Employees', l2label: 'TeamUp · Add Employee' },
      facts: { h: ['Everything employee records need,', 'built into one system.'],
        items: [
          ['sheet', 'Employee profile', 'Eight tabs for each employee, from basic info and salary to nominee and emergency contact.'],
          ['upload', 'Excel import', 'Download the sample sheet, fill it in and upload a CSV or Excel file with a preview before import.'],
          ['report', 'Letters from templates', 'Generate an offer letter, NOC, confirmation letter, release letter and more for any employee.'],
          ['shift', 'Roles and permissions', 'Super Admin, Line Manager, HR and Employee roles, each with its own permissions.'],
          ['slip', 'Service Book', 'A printable record of each employee: personal, bank, position, salary and deductions.']] },
      why: { k: 'Why TeamUp Employee', h: ['One record for', 'every employee.'], lede: 'The employee is set up once, and attendance, leave and payroll all use the same record.',
        items: [
          ['01', 'No scattered spreadsheets', 'Employee details live in one place, with a list you can search and a status switch for each person.'],
          ['02', 'Start from your Excel file', 'Upload your existing employee list instead of typing every person again, and check it in a preview first.'],
          ['03', 'Your company structure', 'Branches, departments and designations are set up once and chosen from lists when you add an employee.'],
          ['04', 'The right access for each person', 'Roles decide who sees what, and permissions can be set for a role or for an individual user.']],
        aud: [['For HR', ['Import your employees from Excel, with a preview first', 'Eight-tab profile with grade, job contract, shift and supervisor', 'Letters such as offer letter and NOC from templates']],
              ['For owners and management', ['A printable Service Book for each employee', 'Roles and permissions decide who sees what']]] },
      show: [
        { k: 'Employee list', h: 'Every employee on one list', main: 'emp-manage', l2: null, cap: 'Manage Employees', link: null,
          t: 'Open Manage Employees to see each person with their ID, photograph, name, email and mobile, and switch their status on or off.',
          b: ['Search by name or ID', 'Status switch and a row menu for each employee', 'Employee ID is also used for bulk attendance'] },
        { k: 'Employee profile', h: 'A full profile in eight tabs', main: 'emp-add', l2: null, cap: 'Add Employees', link: null,
          t: 'Add an employee with basic info, then move through payment info, salary info, leaves, attachments, reference, nominee and emergency contact.',
          b: ['Photo, name, employee ID, device ID, date of birth, gender and branch', 'Present and permanent address', 'Nominee and emergency contact on the same profile'] },
        { k: 'Bulk import', h: 'Bring your employees in from Excel', main: 'emp-bulk', l2: null, cap: 'Add Employees (Bulk)', link: null,
          t: 'Download the sample Excel sheet, fill in your employees and drop the CSV or Excel file in. Preview the data before it is imported.',
          b: ['Sample Excel sheet to download', 'CSV or Excel file with drag and drop', 'Preview Data before import'] },
        { k: 'Company structure', h: 'Set up your own departments', main: 'emp-structure', l2: null, cap: 'Department List', link: null,
          t: 'Add departments, with a parent department where you need one. Designations, job contracts and office shifts are set up the same way in Settings.',
          b: ['Departments with a parent department', 'Designations and job contracts', 'Office shifts for attendance'] },
        { k: 'Job contract and grade', h: 'Grade, contract and shift on every profile', main: 'emp-form-grade', l2: 'emp-grade', cap: 'Add Employees · Employee Grades', link: ['/payroll-software', 'See payroll'],
          t: 'Each employee profile has an employee grade, a job contract such as part time, full-time contractual or full-time permanent, a pay frequency, an office shift, a role and a supervisor. Grades and job contracts are your own lists, set up once in Settings.',
          b: ['Employee Grade from your own grade list', 'Job Contract: part time, contractual or permanent', 'Pay frequency, office shift and role', 'Supervisor for each employee'] },
        { k: 'Letters', h: 'Generate HR letters from templates', main: 'emp-gen', l2: null, cap: 'Doc Generate', link: null,
          t: 'Choose the document type, pick a template, search for the employee and generate the letter.',
          b: ['Offer Letter, NOC (Non Objection Certificate) and Confirmation Letter', 'Increment, Release, No Dues and Temporary Appointment letters', 'Recommendation and Visa letters, 11 templates in all'] },
        { k: 'Document records', h: 'Every letter you generated, on one list', main: 'emp-docs', l2: null, cap: 'Legal Documents Manage', link: null,
          t: 'Legal Docs keeps a list of the documents you generated, with the employee, document type and date.',
          b: ['Employee ID and name for each document', 'Document type and date', 'A Generate Doc button on the same screen'] },
        { k: 'Service Book', h: 'One printable record for each employee', main: 'emp-service', l2: 'emp-salary', cap: 'Employee Service Book', link: null,
          t: 'Open Service Book from the row menu of any employee. Personal, bank, position and salary details sit on one page, ready to print, with an Attachments button.',
          b: ['Basic, personal and emergency contact details', 'Bank, designation, department, joining date, shift and duty type', 'Salary, allowances and general deduction, with Print and Attachments'] },
        { pending: 1, k: 'Onboarding', h: 'Keep joining tasks on one list', main: 'emp-onboard', l2: null, cap: 'Onboarding Tasks', link: null,
          t: 'Give each new joiner a set of tasks, assign each one to HR, IT or Admin, and see which are still pending.',
          b: ['Tasks assigned to HR, IT or Admin', 'Due date and status for each task', 'Pending and completed tasks on one list'] },
        { k: 'New joiners and celebrations', h: 'See who joined and whose day it is', main: 'emp-joiners', l2: null, cap: 'Dashboard: New Joiners and Celebrations', link: null,
          t: 'The dashboard lists your newest joiners with their role and joining date, and shows upcoming birthdays and work anniversaries so nobody is missed.',
          b: ['New Joiners with name, role and joining date', 'Birthdays and work anniversaries on the Celebrations card', 'Both update from the employee records'] },
        { pending: 1, k: 'Assets', h: 'Know who holds which company asset', main: 'emp-asset', l2: null, cap: 'Asset List', link: null,
          t: 'Record the laptop, access card or SIM issued to an employee, and mark it returned when they hand it back.',
          b: ['Asset tag, issue date and return date', 'Issued or returned status', 'Linked to the employee record'] },
        { pending: 1, k: 'Employment history', h: 'Keep previous jobs on the profile', main: 'emp-history', l2: null, cap: 'Employment History', link: null,
          t: 'Add each earlier employer with the designation, the period and the last salary, so the history stays with the employee.',
          b: ['Previous company and designation', 'From and to dates with duration', 'Last salary at each job'] },
        { k: 'Separation', h: 'Handle resignations and final settlement', main: 'emp-sett-req', l2: 'emp-sett-new', cap: 'Settlement Requests', link: null,
          t: 'A separation request shows its HR status and Line Manager status as Pending, Accept or Reject. Then create the settlement with the separation date, last salary and the amounts to add and deduct.',
          b: ['Request list with application date, effective date and reason', 'HR status and Line Manager status for each request', 'PF, gratuity and leave encashment, with income tax and other deductions'] },
        { k: 'Transfers', h: 'Record every branch transfer', main: 'emp-transfer', l2: null, cap: 'Transfer List', link: null,
          t: 'The Transfer list records which employee moved from which branch to which branch, with a type and a note.',
          b: ['From branch and to branch for every transfer', 'Type and note', 'Search the list and add a new transfer'] },
        { k: 'Roles and permissions', h: 'Control who can see and do what', main: 'emp-roles', l2: null, cap: 'Permission Role List', link: null,
          t: 'Each person works in their own role. Give HR the screens HR needs, give a Line Manager only what they should see, and give employees an Employee role. You set the permissions yourself.',
          b: ['HR: the employee records and letters you choose', 'Line Manager: the access you decide to give', 'Employee: their own role, with its own permissions', 'Role wise or user wise permission'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Employee Management works.'], lede: 'A short walkthrough of the employee list, profile, Excel import and letters.', poster: 'emp-manage',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From Excel sheet to', 'complete record in four steps.'], lede: 'This is the employee flow inside TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set up your structure', 'Add your branches, departments and designations so they can be picked from lists.', 'emp-structure', 'Department List'],
          ['Import your employees', 'Download the sample sheet, fill it in and upload the file. Check the preview before you import.', 'emp-bulk', 'Add Employees (Bulk)'],
          ['Complete each profile', 'Open an employee and fill in salary info, attachments, reference, nominee and emergency contact.', 'emp-add', 'Add Employees'],
          ['Generate letters and set access', 'Create offer letters and certificates from templates, and give each person the right role.', 'emp-gen', 'Doc Generate']] },
      gal: { k: 'Inside the product', h: ['Every screen,', 'one workflow.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Employee list', 'emp-manage', 'ID, photograph, name, email, mobile and a status switch for every employee.'],
          ['Add employee', 'emp-add', 'An employee form with tabs for payment, salary, leaves, attachments, reference, nominee and emergency contact.'],
          ['Bulk import', 'emp-bulk', 'A sample Excel sheet to download and a drop area for your CSV or Excel file.'],
          ['Departments', 'emp-structure', 'Departments with a parent department.'],
          ['Grade and contract on the profile', 'emp-form-grade', 'Employee grade, job contract, pay frequency, office shift, role and supervisor.'],
          ['Employee grades', 'emp-grade', 'Your own list of employee grades.'],
          ['Job contracts', 'emp-jobcontract', 'Part time, full-time contractual and full-time permanent.'],
          ['Generate document', 'emp-gen', 'Document type, template and employee, with one Generate button.'],
          ['Legal documents', 'emp-docs', 'The documents you generated, with employee, type and date.'],
          ['Service Book', 'emp-service', 'Personal, emergency contact, bank and position details on one printable page.'],
          ['Service Book: salary', 'emp-salary', 'Bank, positional, salary and general deduction sections of the Service Book.'],
          ['Onboarding tasks', 'emp-onboard', 'Tasks for each new joiner with owner, due date and status.', 'pending'],
          ['New joiners and celebrations', 'emp-joiners', 'New Joiners with role and joining date, and a Celebrations card for birthdays and work anniversaries.'],
          ['Asset list', 'emp-asset', 'Company assets issued to employees, with issue date, return date and status.', 'pending'],
          ['Employment history', 'emp-history', 'Previous employers with designation, period and last salary.', 'pending'],
          ['Settlement requests', 'emp-sett-req', 'Application date, effective date, reason, HR status and Line Manager status for each request.'],
          ['New settlement', 'emp-sett-new', 'Separation date, last salary, PF, gratuity, leave encashment and deduction fields.'],
          ['Transfers', 'emp-transfer', 'Name, from branch, to branch, type and note for each transfer.'],
          ['Roles', 'emp-roles', 'Super Admin, Line Manager, HR and Employee roles with a Permission button for each.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your structure and moving your data, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company manages employee records.'],
          ['Agree your structure', 'We set up your branches, departments, designations and roles with you.'],
          ['Bring your data', 'We import your employees from Excel, so you do not type every person again.'],
          ['Run it yourself', 'HR adds employees, generates letters and manages access from one place.']] },
      inc: { k: 'Everything in employee management', h: ['All of employee management,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Employee profile', { t: 'A full record for each employee, in eight tabs.', b: ['Basic info, payment info and salary info', 'Leaves and attachments', 'Reference, nominee and emergency contact'] }, '/employee-management'],
          ['Employee list', { t: 'Every employee on one searchable list.', b: ['ID, photograph, name, email and mobile', 'Status switch for each employee', 'Row menu for more actions'] }, '/employee-management'],
          ['Bulk import', { t: 'Move your employees in from Excel.', b: ['Sample Excel sheet to download', 'CSV or Excel upload', 'Preview Data before import'] }, '/employee-management'],
          ['Attendance link', { t: 'The employee record carries what attendance needs.', b: ['Attendance Device ID on the profile', 'Employee ID used for bulk attendance'] }, '/attendance-management'],
          ['Branches', { t: 'Choose a branch for each employee.', b: ['Branch picked from a list on the profile', 'Transfers between branches are recorded'] }, '/employee-management'],
          ['Departments and designations', { t: 'Set up the structure of your company.', b: ['Departments with a parent department', 'Designations and job contracts'] }, '/employee-management'],
          ['Letters from templates', { t: 'Generate HR letters from templates.', b: ['Offer Letter and Confirmation Letter', 'NOC (Non Objection Certificate) and Release Letter', 'Increment, No Dues and Temporary Appointment letters'] }, '/employee-management'],
          ['Legal documents', { t: 'A record of the documents you generated.', b: ['Employee, document type and date'] }, '/employee-management'],
          ['Service Book', { t: 'A printable record for each employee.', b: ['Personal, emergency contact, bank and position details', 'Salary, allowances and general deduction', 'Print and Attachments buttons'] }, '/employee-management'],
          ['Onboarding and assets', { t: 'Track joining tasks and company assets.', b: ['Onboarding tasks with owner, due date and status', 'Assets issued to each employee, with return status'] }, '/employee-management', 'pending'],
          ['Employment history', { t: 'Keep previous jobs on the profile.', b: ['Previous company, designation and period', 'Last salary at each job'] }, '/employee-management', 'pending'],
          ['Separation and settlement', { t: 'Record a resignation and work out the final settlement.', b: ['Request with HR status and Line Manager status', 'Settlement list with separation date, reason and last salary', 'PF, gratuity, leave encashment, income tax and other deductions'] }, '/employee-management'],
          ['Transfers', { t: 'Record each branch transfer.', b: ['From branch and to branch', 'Type and note'] }, '/employee-management'],
          ['Roles and permissions', { t: 'Control access for every role and user.', b: ['Super Admin, Line Manager, HR and Employee', 'Role wise and user wise permission'] }, '/approval-workflows'],
          ['Self-service', { t: 'Employees have their own role in TeamUp.', b: ['Employee role with its own permissions'] }, '/employee-self-service'],
          ['Employee data in payroll', { t: 'Salary details live on the employee record.', b: ['Salary info and payment info tabs', 'Used when the salary sheet is generated'] }, '/payroll-software']] },
      related: { k: 'Connected modules', h: ['Employee works with', 'the rest of TeamUp.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Each employee carries an attendance device ID and an employee ID for bulk attendance.', 'att-daily'],
          ['Leave Management', '/leave-management', 'Leave is recorded against each employee.', 'leave-manage'],
          ['Payroll Management', '/payroll-software', 'Salary and payment details are kept on the employee profile.', 'pay-report'],
          ['Employee Self-Service', '/employee-self-service', 'Employees have their own role in TeamUp.', 'emp-roles'],
          ['Reports & Dashboard', '/reports-dashboard', 'Employee counts and reports sit with the rest of TeamUp.', 'dashboard-hero']] },
      faq: { h: ['Employee management', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Can we record contract type and grade?', 'Yes. Each employee has a job contract, such as part time, full-time contractual or full-time permanent, and an employee grade. You set up both lists yourself in Settings.'],
          ['Can we move our employee list from Excel?', 'Yes. Download the sample Excel sheet, fill in your employees and upload the CSV or Excel file in Add Employees (Bulk). You can preview the data before it is imported.'],
          ['What can we record for each employee?', 'The employee profile has eight tabs: Basic Info, Payment Info, Salary Info, Leaves, Attachments, Reference, Nominee and Emergency Contact.'],
          ['Can we generate appointment or offer letters?', 'Yes. In Legal Docs you choose the document type and a template, search for the employee and generate the letter. Templates include Offer Letter, Confirmation Letter, Increment Letter, Release Letter, No Dues Letter, Temporary Appointment Letter and NOC (Non Objection Certificate).'],
          ['Is there a printable record for each employee?', 'Yes. Open Service Book from the row menu of an employee to see personal, bank, position and salary details on one page, with Print and Attachments buttons.'],
          ['Can we handle resignations and final settlement?', 'Yes. A separation request shows its HR status and Line Manager status, and the New Settlement form takes the separation date, last salary and amounts for PF, gratuity, leave encashment and deductions. Settlements are kept on a list.'],
          ['Can we record a branch transfer?', 'Yes. The Transfer list records the employee, the branch they moved from and to, a type and a note.'],
          ['Who can see what in TeamUp?', 'TeamUp has Super Admin, Line Manager, HR and Employee roles. You set permissions for each role, and you can also set permissions for a single user.'],
          ['Can we use our own departments and designations?', 'Yes. Departments (with a parent department) and designations are set up in Settings and chosen when you add an employee.'],
          ['Can we turn an employee off without deleting them?', 'Yes. Each employee has a status switch in the employee list.'],
          ['Does the employee record work with my fingerprint machine?', 'Yes. Each employee has an Attendance Device ID, and the employee ID is used for bulk attendance upload.'],
          ['Can we attach documents to an employee?', 'Yes. The employee profile has an Attachments tab, next to the reference, nominee and emergency contact tabs.'],
          ['How do we get started?', 'Book a free demo. We set up your structure with you and import your employees from Excel.']] },
      cta: { h: ['See how TeamUp', 'simplifies your employee records.'], lede: 'See TeamUp and talk to one of our product experts about how your company keeps employee records.' }
    }

    ,tax: {
      name: 'Income Tax Management', crumb: 'Income Tax Management',
      h1: ['Manage Salary Income Tax in', 'One Income Tax Management System'],
      sub: 'Set your tax categories and slabs once, record each employee’s E-TIN and investments, and see the net payable income tax on the profile. Record the challan and generate tax certificates from the same system.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'tax-settings', l2: 'tax-calc', label: 'TeamUp · Tax Settings', l2label: 'TeamUp · Tax Calculation' },
      facts: { h: ['Everything salary income tax needs,', 'built into one system.'],
        items: [
          ['sheet', 'Tax categories', 'Add your own tax categories, each with its own tax rules.'],
          ['report', 'Slab-wise tax rules', 'Set the amount and tax percentage for each step.'],
          ['bank', 'Investment rebate', 'Record investments such as DPS, LIP and BSP for each employee.'],
          ['slip', 'Net payable income tax', 'See total taxable income, total rebate and net payable income tax on the profile.'],
          ['calendar', 'Tax certificates', 'Record the challan and generate a certificate for an employee and challan year.']] },
      why: { k: 'Why TeamUp Income Tax', h: ['Tax rules you set once,', 'used for every employee.'], lede: 'Tax is part of the employee record, so you do not keep a separate tax sheet.',
        items: [
          ['01', 'Your own tax rules', 'Add tax categories and set the slab steps, minimum tax and rebate limits yourself.'],
          ['02', 'Tax on each employee’s record', 'The tax category, E-TIN, circle, zone and tax return date sit on the employee profile.'],
          ['03', 'Investments and vehicle rebate', 'Add each investment type and amount, and any vehicle rebate, and see the total investment and total rebate.'],
          ['04', 'Certificates from the same data', 'Tax certificates are generated from a salary sheet, with the challan year, challan number, date, bank and amount.']],
        aud: [['For HR and finance', ['Tax categories, slabs, rebates and investment types in one place', 'Each employee’s taxable income, rebate and net payable tax on the profile', 'Tax certificates from the challan and salary sheet']],
              ['For employees', ['Fiscal year tax certificate for each employee', 'Investment and vehicle rebates recorded on the profile']]] },
      show: [
        { k: 'Tax rules', h: 'Set slabs, minimum tax and rebate limits', main: 'tax-settings', l2: 'tax-setup', cap: 'Tax Settings', link: null,
          t: 'Choose a tax category and set its tax rules: the amount and tax percentage for each step, the minimum tax payable, the rebate percentages and the maximum allowed investment. Tax categories and investment types are set up in Settings.',
          b: ['Step-wise slabs for each tax category', 'Minimum tax payable and maximum allowed investment', 'Rebate on taxable income and on total investment, in percent', 'Your own tax categories and investment types'] },
        { k: 'Employee tax', h: 'Tax details on every employee profile', main: 'tax-calc', l2: 'tax-rebate', cap: 'Salary Info: Tax Calculation', link: null,
          t: 'Choose the tax category on Basic Info. On Salary Info, mark whether tax applies, add the E-TIN, circle, zone and tax return date, then add investments and any vehicle rebate. TeamUp shows the rebate and the net payable income tax.',
          b: ['Tax category on Basic Info', 'Tax applicable, E-TIN, circle, zone and tax return date', 'Investment type and amount, with total investment', 'Vehicle type and yearly amount, with total vehicle', 'Net payable income tax at the bottom of the tab'] },
        { k: 'Tax certificates', h: 'Record the challan, generate the certificate', main: 'tax-gen', l2: 'tax-list', cap: 'Generate Tax Certificate', link: null,
          t: 'Choose the challan year and the salary sheet, enter the challan number, date, bank name, cash amount and payment type, and save. Every challan you record is kept on the Tax Certificate List.',
          b: ['Challan year, salary sheet and payment type', 'Challan number, date, bank name and cash amount', 'Tax Certificate List with date, challan no., year, bank and amount'] },
        { k: 'Fiscal year certificate', h: 'A tax certificate for each employee', main: 'tax-fiscal', l2: null, cap: 'Fiscal Year Tax Certificate', link: null,
          t: 'Select an employee and a challan year, then generate that employee’s fiscal year tax certificate.',
          b: ['Select the employee', 'Select the challan year', 'One Generate button'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Income Tax Management works.'], lede: 'A short walkthrough of tax rules, employee tax details and tax certificates.', poster: 'tax-settings',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From tax rules to', 'certificates in four steps.'], lede: 'This is the income tax flow inside TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set up tax categories', 'Add the tax categories your company needs and the investment types.', 'tax-setup', 'Tax Category and Investment Type'],
          ['Set the tax rules', 'Enter the slab steps, minimum tax and rebate limits for each category.', 'tax-settings', 'Tax Settings'],
          ['Complete each employee’s tax details', 'Choose the tax category, add the E-TIN, investments and any vehicle rebate.', 'tax-calc', 'Salary Info: Tax Calculation'],
          ['Record the challan and generate certificates', 'Save the challan for a salary sheet and generate each employee’s tax certificate.', 'tax-gen', 'Generate Tax Certificate']] },
      gal: { k: 'Inside the product', h: ['Every screen,', 'one workflow.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Tax settings', 'tax-settings', 'Tax rules by step, minimum tax payable, rebate percentages and maximum allowed investment.'],
          ['Categories and investment types', 'tax-setup', 'Your tax categories and the investment types employees can choose from.'],
          ['Tax calculation', 'tax-calc', 'Tax applicable, E-TIN, circle, zone, tax return date and investment allowance on the employee profile.'],
          ['Rebate and net tax', 'tax-rebate', 'Vehicle rebate, rebate percentages, maximum allowed investment and net payable income tax.'],
          ['Generate tax certificate', 'tax-gen', 'Challan year, salary sheet, challan number, date, bank, cash amount and payment type.'],
          ['Tax certificate list', 'tax-list', 'Each recorded challan with date, challan number, year, bank and amount.'],
          ['Fiscal year certificate', 'tax-fiscal', 'Select an employee and a challan year and generate the certificate.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your tax rules and checking each employee’s details, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company handles salary income tax.'],
          ['Agree your tax rules', 'We set up your tax categories, slabs and investment types with you.'],
          ['Check employee details', 'We check the tax category and E-TIN on each employee profile.'],
          ['Run it yourself', 'HR records the tax details and generates certificates from one place.']] },
      inc: { k: 'Everything in income tax management', h: ['All of income tax management,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Tax categories', { t: 'Group employees under the tax rules that apply to them.', b: ['Add your own categories', 'Each category has its own tax rules', 'Category chosen on the employee profile'] }, '/income-tax-management'],
          ['Tax slabs', { t: 'Set the tax steps for each category.', b: ['Amount for each step', 'Tax percentage for each step'] }, '/income-tax-management'],
          ['Minimum tax and rebate', { t: 'The limits that shape the final tax.', b: ['Minimum tax payable', 'Rebate on taxable income and on total investment', 'Maximum allowed investment'] }, '/income-tax-management'],
          ['Investment types', { t: 'The investments an employee can claim.', b: ['DPS, LIP, BSP and Others are available', 'Add your own investment types'] }, '/income-tax-management'],
          ['Employee tax details', { t: 'Tax information on the employee profile.', b: ['Tax applicable, E-TIN, circle and zone', 'Tax return date', 'Investment type and amount'] }, '/employee-management'],
          ['Vehicle rebate', { t: 'Record a vehicle rebate for an employee.', b: ['Vehicle type and yearly amount', 'Total vehicle amount'] }, '/income-tax-management'],
          ['Net payable income tax', { t: 'The result shown on the employee profile.', b: ['Total taxable income and total rebate', 'Net payable income tax'] }, '/income-tax-management'],
          ['Tax certificates', { t: 'Record the challan and keep the list.', b: ['Challan year and salary sheet', 'Challan number, date, bank and amount', 'Tax Certificate List'] }, '/income-tax-management'],
          ['Fiscal year certificate', { t: 'A certificate for each employee.', b: ['Select an employee and a challan year', 'Generate button'] }, '/income-tax-management'],
          ['Income tax in payroll', { t: 'Income tax is a deduction on the salary side.', b: ['Income Tax field under Deductions on Salary Info', 'Tax certificates use a salary sheet'] }, '/payroll-software']] },
      related: { k: 'Connected modules', h: ['Income tax works with', 'the rest of TeamUp.'],
        items: [
          ['Payroll Management', '/payroll-software', 'Income Tax is a deduction on the employee’s salary, and tax certificates use a salary sheet.', 'pay-report'],
          ['Employee Management', '/employee-management', 'The tax category and tax details are kept on the employee profile.', 'emp-add'],
          ['Final Settlement', '/final-settlement', 'The settlement form has an Income Tax deduction field.', 'emp-sett-new'],
          ['Reports & Dashboard', '/reports-dashboard', 'Payroll and employee reports sit with the rest of TeamUp.', 'dashboard-hero']] },
      faq: { h: ['Income tax management', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Can we set the tax certificate details?', 'Yes. General Configuration has a Tax Certificate section for the under-section number and the Income Tax Act year and name, and HR information with the HR name, position and signature. A tax certificate banner is set in the Banner settings.'],
          ['What tax rules can we set?', 'You choose a tax category and set the tax rules for it: the amount and tax percentage for each step, the minimum tax payable, the rebate percentages and the maximum allowed investment.'],
          ['Can different employees follow different tax rules?', 'Yes. You can add your own tax categories, each with its own rules, and choose the category for each employee on the Basic Info tab.'],
          ['Where do we record an employee’s E-TIN?', 'On the Salary Info tab of the employee, in the Tax Calculation section, next to circle, zone and tax return date.'],
          ['Can we record investments for the tax rebate?', 'Yes. Each employee can have investments by type and amount. DPS, LIP, BSP and Others are available, and you can add your own types.'],
          ['Is there a vehicle rebate?', 'Yes. The Salary Info tab has a Vehicle Tax Rebate section with the vehicle type and a yearly amount.'],
          ['Can we see how much tax an employee has to pay?', 'Yes. The Tax Calculation section shows the total taxable income, the total rebate and the net payable income tax.'],
          ['Can we generate tax certificates?', 'Yes. In Generate Tax Certificate you choose the challan year and salary sheet and record the challan details. Fiscal Year Tax Certificate generates a certificate for an employee and a challan year.'],
          ['Does income tax reach payroll?', 'Income Tax is a deduction on the employee’s Salary Info, and tax certificates are generated from a salary sheet.'],
          ['How do we get started?', 'Book a free demo. We set up your tax categories and rules with you and check each employee’s tax details.']] },
      cta: { h: ['See how TeamUp', 'handles your income tax.'], lede: 'See TeamUp and talk to one of our product experts about how your company manages salary income tax.' }
    }

    ,pf: {
      name: 'Provident Fund, Loan & Gratuity', crumb: 'Provident Fund, Loans & Gratuity',
      h1: ['Manage Provident Fund, Loans and', 'Gratuity in One HR System'],
      sub: 'Set your provident fund rules, record employee loans with loan types and an approval list, and keep gratuity ready for every employee. All of it uses the same employee records as payroll and final settlement.',
      cta2: ['Explore what is included', '#tm-inc'],
      hero: { main: 'pf-manage', l2: 'loan-list', label: 'TeamUp · Manage Provident Funds', l2label: 'TeamUp · Loan Manage' },
      facts: { h: ['Provident fund, loans and gratuity,', 'built into one system.'],
        items: [
          ['bank', 'Provident fund ledger', 'See the employee contribution, company contribution and total fund for every employee.'],
          ['sheet', 'Printable PF statement', 'Open a month-wise statement for each employee, with Print and Download.'],
          ['calendar', 'Loan requests', 'Record a loan with its type, amount, number of installments and reason.'],
          ['people', 'Loan approval list', 'Add employees to the loan approval list, each with a rank.'],
          ['report', 'Gratuity for each employee', 'See join date, basic salary, working years and the gratuity amount.']] },
      why: { k: 'Why TeamUp Provident Fund & Gratuity', h: ['Provident fund, loans and gratuity', 'on the same employee records.'], lede: 'These balances belong to each employee, so you do not keep them in separate sheets.',
        items: [
          ['01', 'Your PF rules, set once', 'Set the employee and organization contribution in percent, the calculation base and the minimum job age for the organization benefit.'],
          ['02', 'Interest in settings', 'PF investment interest is a setting, with a PF type and an interest percentage.'],
          ['03', 'Loans with types and approval', 'Add loan types with their own interest, record every loan request and keep a loan approval list with ranks.'],
          ['04', 'Gratuity from your own rules', 'Set the gratuity benefit as a percent of basic and the eligibility rules. The list shows each employee’s working years and gratuity amount.']],
        aud: [['For HR and finance', ['Employee and organization PF contributions in one ledger', 'Loan types, ranked approvers and a PF loan limit', 'Gratuity worked out from your own gratuity settings']],
              ['For employees', ['A month-wise provident fund statement', 'Loan requests with amount, installments and an attachment']]] },
      show: [
        { k: 'Provident fund', h: 'A fund ledger for every employee', main: 'pf-manage', l2: 'pf-details', cap: 'Manage Provident Funds', link: null,
          t: 'Manage Provident Funds lists each employee’s contribution, the company contribution and the total fund amount. Open Details for a month-wise statement with the employee contribution, organization contribution, total amount and the date it was paid.',
          b: ['Employee contribution, company contribution and total fund', 'Search an employee and export the data', 'Month-wise statement with Print and Download buttons'] },
        { k: 'PF rules', h: 'Set contributions, eligibility and interest', main: 'pf-setup', l2: null, cap: 'PF Settings', link: null,
          t: 'Set the employee’s and the organization’s contribution in percent, choose what the calculation is based on, and set the minimum job age to receive the organization benefit. PF investment interest has its own setting, with a PF type and an interest percentage.',
          b: ['Employee and organization contribution in percent', 'Calculation on basic salary', 'Minimum job age to receive the organization benefit', 'PF type and PF investment interest percentage'] },
        { k: 'Loans', h: 'Record loans and follow their status', main: 'loan-list', l2: 'loan-request', cap: 'Loan Manage', link: null,
          t: 'Loan Manage lists each request with the employee, designation, installment amount, loan amount, loan status and approval status. Add a request with the loan type, amount, number of installments and a reason, and attach a file.',
          b: ['Loan status: Opening, Running or Closed', 'Request status: Pending, Approved or Canceled', 'Amount per installment and total amount with interest', 'Reason and attachment on every request'] },
        { k: 'Loan setup', h: 'Loan types, approval list and PF loan limit', main: 'loan-setup', l2: 'pf-maxloan', cap: 'Loan Type and Loan Approval · Max Loan Amount PF Settings', link: ['/approval-workflows', 'See approval workflows'],
          t: 'Add the loan types you offer, each with its own interest percent. The Loan Approval List adds employees with a rank. In Max Loan Amount PF Settings, set the maximum loan as a percent of provident fund.',
          b: ['Loan types with interest percent', 'Add Loan Type and Add Loan Rank buttons', 'Approval list with employee and rank', 'Max Loan PF (%) setting'] },
        { k: 'Gratuity', h: 'Gratuity ready for every employee', main: 'grat-manage', l2: 'grat-settings', cap: 'Manage Gratuities', link: null,
          t: 'Manage Gratuities shows each employee’s join date, basic salary, the part of basic salary you set, total working years and the gratuity amount. Gratuity Settings holds the benefit percent of basic, the eligibility years and an optional maximum.',
          b: ['Join date, basic salary and total working years', 'Gratuity amount for each employee', 'Benefit percent, eligibility years and quantity base', 'Optional maximum gratuity allowance'] }
      ],
      video: { k: 'See it in action', h: ['See how TeamUp', 'Provident Fund, Loan & Gratuity work.'], lede: 'A short walkthrough of the PF ledger, loans and gratuity.', poster: 'pf-manage',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From setup to', 'records in four steps.'], lede: 'This is the provident fund, loan and gratuity flow inside TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set your PF rules', 'Enter the contribution percentages, the calculation base, eligibility and interest.', 'pf-setup', 'PF Settings'],
          ['Follow every employee’s fund', 'See contributions and the total fund, and open a statement for each employee.', 'pf-manage', 'Manage Provident Funds'],
          ['Record loans and set approval', 'Add loan types, record requests and keep the loan approval list.', 'loan-setup', 'Loan Type and Loan Approval'],
          ['Check gratuity', 'Set the gratuity rules and see the amount for each employee.', 'grat-manage', 'Manage Gratuities']] },
      gal: { k: 'Inside the product', h: ['Every screen,', 'one workflow.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Provident fund list', 'pf-manage', 'Employee contribution, company contribution and total fund amount for each employee.'],
          ['PF statement', 'pf-details', 'Month-wise contributions and the date paid, with Print and Download.'],
          ['PF settings', 'pf-setup', 'Contribution percentages, eligibility and PF investment interest.'],
          ['Loan list', 'loan-list', 'Each loan with employee, installment, loan amount, loan status and approval status.'],
          ['New loan request', 'loan-request', 'Employee, loan type, amount, installments, reason and attachment.'],
          ['Loan types and approval', 'loan-setup', 'Loan types with interest percent, and the loan approval list with ranks.'],
          ['Max loan against PF', 'pf-maxloan', 'Max Loan PF (%) in Max Loan Amount PF Settings.'],
          ['Gratuity list', 'grat-manage', 'Join date, basic salary, working years and gratuity amount.'],
          ['Gratuity settings', 'grat-settings', 'Benefit percent of basic, eligibility years and quantity base.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your PF, loan and gratuity rules, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See TeamUp and talk to one of our product experts about how your company handles provident fund, loans and gratuity.'],
          ['Agree your rules', 'We set up your PF percentages, loan types and gratuity settings with you.'],
          ['Check employee records', 'We check the join dates and salary details these calculations depend on.'],
          ['Run it yourself', 'HR follows funds, loans and gratuity from one place.']] },
      inc: { k: 'Everything in provident fund, loans and gratuity', h: ['All of it,', 'in one place.'], lede: 'What is included, and where to read more.',
        groups: [
          ['Provident fund ledger', { t: 'One list of every employee’s fund.', b: ['Employee contribution, company contribution and total fund', 'Search an employee', 'Export data'] }, '/provident-fund-loans-gratuity'],
          ['PF statement', { t: 'A month-wise record for each employee.', b: ['Employee and organization contribution for each month', 'Total amount and the date paid', 'Print and Download'] }, '/provident-fund-loans-gratuity'],
          ['PF settings', { t: 'Your provident fund rules.', b: ['Employee and organization contribution in percent', 'Calculation on basic salary', 'Minimum job age for the organization benefit'] }, '/provident-fund-loans-gratuity'],
          ['PF investment interest', { t: 'Interest as a setting.', b: ['PF type', 'PF investment interest percentage'] }, '/provident-fund-loans-gratuity'],
          ['Loan requests', { t: 'Record every employee loan.', b: ['Loan type, amount and number of installments', 'Amount per installment and total with interest', 'Reason and attachment'] }, '/provident-fund-loans-gratuity'],
          ['Loan types', { t: 'Define the loans you offer.', b: ['Name and interest percent', 'Add Loan Type button'] }, '/provident-fund-loans-gratuity'],
          ['Loan approval list', { t: 'Choose who is on the approval list.', b: ['Employee and rank', 'Add Loan Rank button'] }, '/provident-fund-loans-gratuity'],
          ['Gratuity list', { t: 'Gratuity for every employee.', b: ['Join date, basic salary and working years', 'Gratuity amount', 'Search and export'] }, '/provident-fund-loans-gratuity'],
          ['Gratuity settings', { t: 'Your gratuity rules.', b: ['Benefit percent of basic', 'Eligibility years', 'Optional maximum gratuity allowance'] }, '/provident-fund-loans-gratuity'],
          ['Provident fund in payroll', { t: 'PF is a deduction on the salary side.', b: ['Provident Fund deduction on Salary Info, as a percent of basic'] }, '/payroll-software'],
          ['Final settlement', { t: 'Dues are gathered when someone leaves.', b: ['PF contributions and gratuity fields in New Settlement'] }, '/final-settlement']] },
      related: { k: 'Connected modules', h: ['Provident fund works with', 'the rest of TeamUp.'],
        items: [
          ['Payroll Management', '/payroll-software', 'Salary Info shows a Provident Fund deduction calculated on basic salary.', 'pay-report'],
          ['Final Settlement', '/final-settlement', 'New Settlement has fields for PF contributions and gratuity.', 'emp-sett-new'],
          ['Employee Management', '/employee-management', 'Join date and salary details on the employee profile feed these calculations.', 'emp-add'],
          ['Income Tax Management', '/income-tax-management', 'Tax rules, investments and tax certificates for every employee.', 'tax-settings']] },
      faq: { h: ['PF, loan and gratuity', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['What provident fund rules can we set?', 'You set the employee’s and the organization’s contribution in percent, what the calculation is based on, and the minimum job age to receive the organization benefit.'],
          ['Does the PF deduction reach the employee’s salary?', 'Yes. The employee’s Salary Info shows a Provident Fund deduction calculated as a percent of basic salary.'],
          ['Can we set PF interest?', 'Yes. PF Investment Interest Settings has a PF type and a PF investment interest percentage.'],
          ['Can we print a provident fund statement?', 'Yes. Open Details for an employee to see a month-wise statement with the employee contribution, organization contribution, total amount and date paid, with Print and Download buttons.'],
          ['Can we record employee loans?', 'Yes. Add a loan request with the employee, loan type, amount, number of installments and a reason, and attach a file if you need to. The loan list shows the loan status and the approval status.'],
          ['Can we have different kinds of loans?', 'Yes. Add loan types such as a home loan, salary advance or car loan, each with its own interest percent.'],
          ['Can we limit loans against PF?', 'Yes. Max Loan Amount PF Settings has a Max Loan PF (%) value for the maximum loan as a percent of provident fund.'],
          ['How does loan approval work?', 'You add employees to the Loan Approval List and give each one a rank.'],
          ['How is gratuity worked out?', 'You set the gratuity benefit as a percent of basic salary and the eligibility rules in Gratuity Settings. Manage Gratuities then shows each employee’s total working years and gratuity amount.'],
          ['Do PF and gratuity reach the final settlement?', 'The New Settlement form has fields for PF contributions and gratuity, together with leave encashment and deductions.'],
          ['How do we get started?', 'Book a free demo. We set up your PF, loan and gratuity rules with you.']] },
      cta: { h: ['See how TeamUp', 'handles your provident fund.'], lede: 'See TeamUp and talk to one of our product experts about provident fund, loans and gratuity.' }
    }

    ,mob: {
      name: 'Mobile App', crumb: 'Mobile App',
      note: 'Screens are from the TeamUp Android app and use sample data.',
      h1: ['TeamUp Mobile App:', 'Your HR Office in Every Pocket'],
      sub: 'Employees check in with GPS, see their attendance and leave, read messages from HR and reach their payslips, tax certificates and documents from an Android phone. HR creates every account in TeamUp.',
      cta2: ['See what is in the app', '#tm-inc'],
      hero: { main: 'mob-trio', l2: 'mob-p2', label: 'TeamUp Android app · Home, Attendance and Dashboard', l2label: 'Android app · Check out with map' },
      facts: { h: ['Everything an employee asks HR for,', 'on their phone.'],
        items: [
          ['clock', 'GPS check-in and check-out', 'Check in from the home screen and confirm the position on a map.'],
          ['calendar', 'Hours worked today', 'A dial on the home screen shows today’s worked time.'],
          ['report', 'Attendance and leave', 'See present, absent, late and leave counts, and the status of each leave request.'],
          ['slip', 'Payslips and tax certificates', 'Open a month’s payslip and download the tax certificate for an income year.'],
          ['people', 'Profile and messages', 'See your profile and documents, the holiday list and messages from HR.']] },
      why: { k: 'Why the TeamUp app', h: ['Fewer questions for HR,', 'faster answers for staff.'], lede: 'The app shows employees the same records HR keeps in TeamUp, so they can check things themselves.',
        items: [
          ['01', 'Check-in with a map', 'Employees confirm their position on a map when they check in or out.'],
          ['02', 'Attendance at a glance', 'Present, absent, leave, late, holiday and week-off counts for the month, with the in and out time for each date.'],
          ['03', 'Leave status on the phone', 'Each leave request shows its leave type, its dates and its status, for example Pending.'],
          ['04', 'Accounts managed by HR', 'HR creates each employee’s account in TeamUp. Employees cannot sign up on their own.']],
        aud: [['For employees', ['Check in and out with a map of where you are', 'Attendance, leave requests and messages on the phone', 'My Profile, My Legal Documents and the holiday list']],
              ['For HR', ['Field staff check in without a fingerprint machine', 'The same records as the web app, so nothing is entered twice']]] },
      show: [
        { k: 'Check in', h: 'Check in and out from the home screen', main: 'mob-home', l2: null, cap: 'Android app · Home', link: ['https://play.google.com/store/apps/details?id=com.teamup.hrm', 'Get it on Google Play'],
          t: 'The home screen shows the date and time, a dial with the hours worked today and the employee’s location. Tap the check-in or check-out button, see the position on a map and confirm.',
          b: ['Date, time and hours worked today on one screen', 'Location shown as an address', 'Map to confirm the position', 'Attendance summary for the month below the dial'] },
        { k: 'Attendance and leave', h: 'The month at a glance', main: 'mob-month', l2: null, cap: 'Android app · Attendance and Leave Request', link: null,
          t: 'The Attendance tab shows the month’s counts and the in and out time for each date. Leave requests are listed with their leave type, their dates and their status.',
          b: ['Present, Absent, Leave, Late, Holiday and Week Off counts', 'A month filter on the summary', 'In time and out time for every date', 'Leave requests with type, dates and status such as Pending'] },
        { k: 'Messages and profile', h: 'Messages from HR and a personal menu', main: 'mob-msg', l2: null, cap: 'Android app · Message and Dashboard', link: null,
          t: 'The Message tab lists messages with the sender and the time. The Dashboard tab opens the employee’s own pages, from the profile to the holiday list.',
          b: ['Messages with sender, text and time', 'My Profile and My Summary', 'My Legal Documents', 'My Leave and Holiday List'] }
      ],
      video: { k: 'See it in action', h: ['See the TeamUp', 'mobile app in use.'], lede: 'A short walkthrough of checking in, attendance and leave in the Android app.', poster: 'mob-trio',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['An employee’s day', 'in four steps.'], lede: 'This is how an employee uses the TeamUp app. Choose a step to see its screen.',
        steps: [
          ['Check in from Home', 'The home screen shows the hours worked today and the check-in button.', 'mob-p1', 'Home'],
          ['Confirm the location', 'The map shows the position. The employee confirms and the check-in or check-out is done.', 'mob-p2', 'Check out with map'],
          ['See the month', 'The Attendance tab shows the counts for the month and the in and out time for each date.', 'mob-p5', 'Attendance'],
          ['Follow leave and messages', 'Leave requests show their status, and messages from HR arrive in the Message tab.', 'mob-p3', 'Attendance Summary and Leave Request']] },
      gal: { k: 'Inside the app', h: ['Every screen,', 'one app.'], lede: 'Screens from the TeamUp Android app, shown with sample data.',
        items: [
          ['Home', 'mob-p1', 'Date and time, a dial with the hours worked today, the location, the check-in or check-out button and the attendance summary.'],
          ['Check out with map', 'mob-p2', 'The map shows the employee’s position before the check-out is confirmed.'],
          ['Attendance and leave', 'mob-p3', 'The month’s counts and a list of leave requests with leave type, dates and status.'],
          ['Messages', 'mob-p4', 'All messages with the sender, the text and the time.'],
          ['Attendance', 'mob-p5', 'The month’s counts and the in time and out time for each date.'],
          ['Dashboard menu', 'mob-p6', 'My Profile, My Summary, My Legal Documents, My Leave and Holiday List.']] },
      setup: { k: 'Rollout & support', h: ['Get your team', 'on the app.'], lede: 'HR creates each account in TeamUp, and employees sign in on their Android phone. We help you plan the rollout.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See the app and the web system HR uses behind it, and talk to one of our product experts.'],
          ['Set up your employees', 'We help you add your employees to TeamUp.'],
          ['Create the accounts', 'HR creates each employee’s account in TeamUp.'],
          ['Install and sign in', 'Employees install TeamUp from Google Play and sign in.']] },
      inc: { k: 'Everything in the app', h: ['All of the TeamUp app,', 'in one place.'], lede: 'What employees can do on their phone, and where to read more.',
        groups: [
          ['GPS check-in and check-out', { t: 'Check in and out from the home screen.', b: ['Location shown as an address', 'Map to confirm the position'] }, '/attendance-management'],
          ['Hours worked today', { t: 'A dial on the home screen.', b: ['Today’s worked time', 'Check-out button on the same screen'] }, '/attendance-management'],
          ['Monthly attendance', { t: 'The month’s counts and each day.', b: ['Present, absent, leave, late, holiday and week-off counts', 'In time and out time for every date', 'Month filter'] }, '/attendance-management'],
          ['Leave', { t: 'Apply for leave and follow it.', b: ['Leave type and dates', 'Status such as Pending', 'Balance for each leave type'] }, '/leave-management'],
          ['Loans', { t: 'Request a loan and follow it.', b: ['Amount and installments', 'An attachment', 'Status of the request'] }, '/provident-fund-loans-gratuity'],
          ['Settlement and expenses', { t: 'Send requests from the phone.', b: ['Settlement requests', 'Market expense claims with attachments'] }, '/final-settlement'],
          ['Payslips', { t: 'Open a payslip on the phone.', b: ['Any month’s payslip', 'Saved as a PDF on the phone'] }, '/payroll-software'],
          ['Tax certificates', { t: 'Download the certificate.', b: ['Pick an income year', 'Download the tax certificate'] }, '/income-tax-management'],
          ['Documents and holidays', { t: 'Personal documents and the holiday list.', b: ['My Legal Documents', 'Company holiday list for any year'] }, '/employee-management'],
          ['My profile', { t: 'Personal details in one place.', b: ['Basic, personal and emergency contact details', 'Bank, position and salary details'] }, '/employee-management'],
          ['Messages and announcements', { t: 'Read what HR sends.', b: ['Messages with sender and time', 'Company announcements'] }, '/notice-board-announcements'],
          ['Secure sign-in', { t: 'Accounts are created by HR.', b: ['Login details kept in the phone’s secure storage', 'No self sign-up'] }, '/employee-self-service']] },
      related: { k: 'Connected modules', h: ['The app works with', 'the rest of TeamUp.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Attendance records, daily reports and the tracking map are managed in the web app.', 'att-daily'],
          ['Leave Management', '/leave-management', 'HR manages leave requests, types and balances in the web app.', 'leave-manage'],
          ['Payroll Management', '/payroll-software', 'Payslips are generated in payroll.', 'pay-slip-top'],
          ['Employee Management', '/employee-management', 'The employee profile and documents live in the web app.', 'emp-add']] },
      faq: { h: ['Mobile app', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Is there an iPhone app?', 'Not yet. The Android app is available on Google Play, and an iPhone version is coming soon.'],
          ['Where do I get the app?', 'On Google Play. Search for “Team Up” by Golden Infotech.'],
          ['How do employees get a login?', 'HR creates each employee’s account in TeamUp. Employees cannot sign up on their own.'],
          ['What can employees do in the app?', 'They can check in and out with GPS, see today’s worked hours, view their monthly attendance, apply for leave and follow its status, read messages, and open their profile, documents and holiday list.'],
          ['Does check-in show a map?', 'Yes. The app shows the employee’s position on a map and the employee confirms it.'],
          ['Does the app work without internet?', 'The app needs an internet connection. It tells employees clearly whether the problem is their network, their internet or the server.'],
          ['Can managers approve requests in the app?', 'Approvals are done in the web app today. The mobile app is for employees.'],
          ['How do we get started?', 'Book a free demo. We show you the app and the web system HR uses behind it.']] },
      cta: { h: ['See the TeamUp app', 'with your own team.'], lede: 'See TeamUp and talk to one of our product experts about how the app fits your employees.' }
    }

    ,gps: {
      name: 'GPS Attendance & Tracking', crumb: 'GPS Attendance & Tracking',
      note: 'Screens are from the TeamUp web and Android apps and use sample data.',
      h1: ['GPS Attendance and Tracking', 'for Your Field Teams'],
      sub: 'Field staff check in from the TeamUp Android app and confirm their position on a map. HR sees recorded locations on a tracking map, and field expense claims show the line manager and HR status.',
      cta2: ['See how tracking works', '#tm-how'],
      hero: { main: 'gps-map', l2: 'mob-p2', label: 'TeamUp · Employee Tracking', l2label: 'Android app · Check out with map' },
      facts: { h: ['Know where the workday started,', 'even when it starts in the field.'],
        items: [
          ['clock', 'Map-confirmed check-in', 'The app shows the position on a map and the employee confirms.'],
          ['report', 'Tracking map', 'See recorded locations by employee and by date.'],
          ['calendar', 'Daily activity report', 'Punch times and tracked locations side by side.'],
          ['slip', 'Field expense claims', 'Month, amount, a note and an attached PDF or image.'],
          ['people', 'Manager and HR status', 'Every claim shows a line manager status and an HR status.']] },
      why: { k: 'Why GPS attendance', h: ['Built for teams', 'that rarely start at the office.'], lede: 'Medical reps, sales officers and service teams check in where the work happens, and HR still sees one record.',
        items: [
          ['01', 'A location with every punch', 'The home screen shows the employee’s location as an address, and the map confirms it before check-in or check-out.'],
          ['02', 'One map for HR', 'Filter the tracking map by employee and date, refresh it, or open it full screen.'],
          ['03', 'Attendance in the same record', 'The daily activity report shows punch times next to the tracked locations for that day.'],
          ['04', 'Expenses in the same system', 'Field expense claims sit in TeamUp with their amount, note, attachment and approval status.']],
        aud: [['For HR and field managers', ['Field employees on a live tracking map', 'Daily activity report with tracked locations', 'Market expense claims from the same team']],
              ['For field employees', ['Check in from the TeamUp Android app', 'Expense claims sent from the field']]] },
      show: [
        { k: 'Check in', h: 'Check in from the field with a map', main: 'mob-home', l2: null, cap: 'Android app · Home and check out with map', link: ['https://play.google.com/store/apps/details?id=com.teamup.hrm', 'Get it on Google Play'],
          t: 'The home screen shows the date and time, the hours worked today and the employee’s location as an address. Tap the check-in or check-out button, see the position on a map and confirm.',
          b: ['Location shown as an address', 'Map to confirm the position', 'Check-in and check-out the same way', 'Hours worked today on the same screen'] },
        { k: 'Tracking map', h: 'See where your field team checked in', main: 'gps-map', l2: null, cap: 'Employee Tracking', link: null,
          t: 'The Employee Tracking page shows recorded locations as pins on a map. Choose all employees or one, pick a date, and click a pin to see the details.',
          b: ['Filter by employee', 'Pick any date', 'Pin details: employee ID, accuracy, device and time', 'Refresh and full-screen view'] },
        { k: 'Field expenses', h: 'Field expense claims with a clear status', main: 'gps-expense', l2: null, cap: 'MR Expense Requests', link: ['/expense-management', 'See expense management'],
          t: 'MR Expense Requests lists each claim with the employee, application date, expense month, note and amount. Each claim shows a line manager status and an HR status, and can carry a PDF or image.',
          b: ['Expense month and amount', 'Note with an attached PDF or image', 'Line manager status and HR status', 'Search across claims'] }
      ],
      video: { k: 'See it in action', h: ['See GPS attendance', 'in a real workday.'], lede: 'A short walkthrough of field check-in and the tracking map.', poster: 'gps-map',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['A field day', 'in four steps.'], lede: 'This is how field check-in and tracking work in TeamUp. Choose a step to see its screen.',
        steps: [
          ['Check in from the app', 'The home screen shows the location and the check-in button.', 'mob-p1', 'Android app · Home'],
          ['Confirm on the map', 'The map shows the position. The employee confirms and the punch is saved.', 'mob-p2', 'Android app · Map'],
          ['HR checks the map', 'HR opens the tracking map, picks a date and an employee, and clicks a pin for details.', 'gps-map', 'Employee Tracking'],
          ['Claims reach the manager and HR', 'Field expense claims appear in MR Expense Requests with a line manager status and an HR status.', 'gps-expense', 'MR Expense Requests']] },
      gal: { k: 'Inside GPS attendance', h: ['Every screen,', 'web and app.'], lede: 'Screens from the TeamUp web app and Android app, shown with sample data.',
        items: [
          ['Tracking map', 'gps-map', 'Recorded locations as pins, with an employee filter, a date picker and pin details.'],
          ['App home', 'mob-p1', 'Hours worked today, the location as an address and the check-in or check-out button.'],
          ['Map confirmation', 'mob-p2', 'The map shows the position before the punch is confirmed.'],
          ['Monthly attendance', 'mob-p5', 'The month’s counts and the in time and out time for each date.'],
          ['MR expense requests', 'gps-expense', 'Claims with expense month, note, amount, HR status and line manager status.']] },
      setup: { k: 'Rollout & support', h: ['Get your field team', 'checking in.'], lede: 'HR creates each account in TeamUp, and field staff sign in on their Android phone. We help you plan the rollout.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See the app, the tracking map and expense claims with one of our product experts.'],
          ['Set up your employees', 'We help you add your employees and line managers to TeamUp.'],
          ['Create the accounts', 'HR creates each employee’s account in TeamUp.'],
          ['Install and check in', 'Field staff install TeamUp from Google Play and check in from the field.']] },
      inc: { k: 'Everything included', h: ['All of GPS attendance,', 'in one place.'], lede: 'What field check-in, tracking and field expenses include.',
        groups: [
          ['GPS check-in and check-out', { t: 'From the Android app home screen.', b: ['Location shown as an address', 'Map to confirm the position'] }, '/mobile-app'],
          ['Tracking map', { t: 'Recorded locations on a map.', b: ['Filter by employee', 'Pick a date', 'Refresh and full screen'] }, null],
          ['Pin details', { t: 'Click a pin.', b: ['Employee ID', 'Accuracy', 'Device and time'] }, null],
          ['Daily activity report', { t: 'One employee, one day.', b: ['Attendance time list', 'Tracked locations map'] }, '/attendance-management'],
          ['Field expense claims', { t: 'MR Expense Requests.', b: ['Expense month and amount', 'Note with a PDF or image', 'Search'] }, '/expense-management'],
          ['Approval status', { t: 'On every claim.', b: ['Line manager status', 'HR status'] }, '/approval-workflows'],
          ['Android app', { t: 'For your field staff.', b: ['On Google Play', 'iPhone version coming soon'] }, '/mobile-app'],
          ['Accounts by HR', { t: 'No self sign-up.', b: ['HR creates each account', 'Employees sign in on their phone'] }, '/employee-management']] },
      related: { k: 'Connected modules', h: ['Tracking works with', 'the rest of TeamUp.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Field punches sit with daily attendance, summaries and reports.', 'att-daily'],
          ['Mobile App', '/mobile-app', 'The Android app your field staff use to check in.', 'mob-trio'],
          ['Expense Management', '/expense-management', 'Field expense claims with manager and HR status.', 'gps-expense'],
          ['Employee Management', '/employee-management', 'Employee records, line managers and accounts.', 'emp-add']] },
      faq: { h: ['GPS tracking', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Which phones are supported?', 'Android phones today, through the TeamUp app on Google Play. An iPhone version is coming soon.'],
          ['Does the employee confirm the location?', 'Yes. The app shows the position on a map and the employee confirms before check-in or check-out.'],
          ['Can HR see a past day?', 'Yes. Pick a date on the tracking map to see the locations recorded that day.'],
          ['Can HR look at one employee?', 'Yes. The tracking map has an employee filter, or you can show all employees.'],
          ['What does a pin on the map show?', 'The employee’s name and ID, the location accuracy, the device and the time it was recorded.'],
          ['Where do field expense claims go?', 'They appear in MR Expense Requests with the expense month, note, amount, a line manager status and an HR status.'],
          ['How do we get started?', 'Book a free demo. We show you the app, the tracking map and expense claims.']] },
      cta: { h: ['See GPS attendance', 'with your own field team.'], lede: 'See TeamUp and talk to one of our product experts about how field check-in fits your teams.' }
    }

    ,rep: {
      name: 'Reports & Dashboard', crumb: 'Reports & Dashboard',
      h1: ['HR Dashboard and Reports', 'for Your Whole Company'],
      sub: 'See employees, attendance, leave and pending approvals on one dashboard, then open employee, attendance, leave, payroll and settlement reports and download them.',
      cta2: ['See the reports', '#tm-how'],
      hero: { main: 'rep-dash', l2: 'rep-att-sum', label: 'TeamUp · Dashboard Overview', l2label: 'Monthly Attendance Report' },
      facts: { h: ['The numbers management asks for,', 'ready when they ask.'],
        items: [
          ['report', 'Dashboard overview', 'Active employees, attendance rate, pending leaves and departments.'],
          ['calendar', 'Today, week, month, quarter', 'Switch the dashboard period with one filter.'],
          ['people', 'Pending work in one place', 'Pending approvals and pending leave requests on the dashboard.'],
          ['sheet', 'Six HR reports', 'Employee, attendance daily and summary, leave, payroll and settlement.'],
          ['upload', 'Download and PDF', 'Download Report on every report, and Generate Pdf on monthly attendance.']] },
      why: { k: 'Why the TeamUp dashboard', h: ['One screen for HR,', 'six reports behind it.'], lede: 'The dashboard and reports read the same employee, attendance, leave, payroll and settlement records HR keeps in TeamUp.',
        items: [
          ['01', 'The day at a glance', 'Attendance split, today’s leaves and the attendance count sit next to the headline numbers.'],
          ['02', 'What needs a decision', 'Pending approvals and pending leave requests are listed on the dashboard, each with a link to view it.'],
          ['03', 'Reports you can shape', 'Choose which columns to show on the employee, attendance daily and leave reports before you download.'],
          ['04', 'People moments too', 'Celebrations, new joiners, upcoming holidays and headcount by department are part of the same dashboard.']],
        aud: [['For owners and management', ['Headcount, attendance rate and pending leaves on the dashboard', 'Today’s leaves and the most late logins at a glance', 'Headcount by department']],
              ['For HR', ['Employee, attendance, leave, payroll and settlement reports', 'Choose columns and download each report']]] },
      show: [
        { k: 'Dashboard', h: 'Your company at a glance', main: 'rep-dash', l2: null, cap: 'Dashboard Overview', link: null,
          t: 'The Dashboard Overview shows active employees, attendance rate, pending leaves and departments at the top. Below them sit the attendance split, today’s leaves, the attendance count, celebrations, new joiners and upcoming holidays.',
          b: ['Period filter: Today, This Week, This Month, This Quarter', 'Quick Action button', 'Attendance split: present, absent and leave', 'Celebrations, new joiners and upcoming holidays'] },
        { k: 'Approvals and headcount', h: 'See what is waiting for you', main: 'rep-dash-lists', l2: null, cap: 'Dashboard · Headcount, approvals and leave requests', link: ['/approval-workflows', 'See approval workflows'],
          t: 'The dashboard lists pending approvals and pending leave requests, each with a View link. A chart shows headcount by department, and Most Late Logins ranks late arrivals.',
          b: ['Headcount by department', 'Pending approvals with a task count', 'Pending leave requests with View All', 'Most late logins'] },
        { k: 'Employee report', h: 'Your workforce, your columns', main: 'rep-emp', l2: null, cap: 'Employee Report', link: ['/employee-management', 'See employee management'],
          t: 'The Employee Report shows the total employee count and lets you choose which of 21 columns to show, from contact details and department to joining date, salary, pay medium and blood group. Then download the report.',
          b: ['Show or hide 21 columns', 'Department and designation', 'Joining and separation dates', 'Download Report'] },
        { k: 'Attendance reports', h: 'Daily and monthly attendance reports', main: 'rep-att-sum', l2: null, cap: 'Monthly Attendance Report', link: ['/attendance-management', 'See attendance management'],
          t: 'The Monthly Attendance Report shows present, absence, holiday, leave and total work days for each employee, filtered by year and month. The Attendance Daily Report filters by date and shows status, start and end time, overtime and total break.',
          b: ['Year and month filter', 'Present, absence, holiday and leave', 'Daily report with overtime and breaks', 'Generate Pdf and Download Report'] },
        { k: 'Leave, payroll and settlement', h: 'Leave, payroll and leavers in their own reports', main: 'rep-leave', l2: 'rep-settle', cap: 'Leave Report · Settlement Report', link: null,
          t: 'The Leave Report lists each leave with its dates, total days, note and leave type, with an employee filter. The Payroll Report lists each payroll month, and the Settlement Report shows separation and effective dates, the reason, last salary and last basic.',
          b: ['Leave report with column choices', 'Payroll report by month and year', 'Settlement report with search', 'Download Report on each'] }
      ],
      video: { k: 'See it in action', h: ['See the dashboard', 'and reports in use.'], lede: 'A short walkthrough of the dashboard and the six HR reports.', poster: 'rep-dash',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From overview', 'to a downloaded report.'], lede: 'This is how HR uses the dashboard and reports. Choose a step to see its screen.',
        steps: [
          ['Open the dashboard', 'Pick a period and read the headline numbers and the attendance split.', 'rep-dash', 'Dashboard Overview'],
          ['Act on pending work', 'Open pending approvals and leave requests from the dashboard lists.', 'rep-dash-lists', 'Pending approvals'],
          ['Open a report', 'Choose a report from the Reports menu and set its filters or columns.', 'rep-emp', 'Employee Report'],
          ['Download it', 'Use Download Report, or Generate Pdf on the monthly attendance report.', 'rep-att-sum', 'Monthly Attendance Report']] },
      gal: { k: 'Inside reports', h: ['Every report,', 'one menu.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Dashboard', 'rep-dash', 'Headline numbers, attendance split, today’s leaves, attendance count and people moments.'],
          ['Approvals and headcount', 'rep-dash-lists', 'Headcount by department, pending approvals, pending leave requests and late logins.'],
          ['Employee report', 'rep-emp', 'Total employees, 21 column choices and Download Report.'],
          ['Monthly attendance', 'rep-att-sum', 'Present, absence, holiday, leave and work days per employee, with PDF and download.'],
          ['Leave report', 'rep-leave', 'Leaves with dates, total days, note and leave type.'],
          ['Payroll report', 'pay-report-months', 'Each payroll month with its year and who created it.'],
          ['Settlement report', 'rep-settle', 'Leavers with separation date, reason, last salary and last basic.']] },
      setup: { k: 'Rollout & support', h: ['Reports from', 'day one.'], lede: 'Reports read the records you keep in TeamUp, so they fill in as you use attendance, leave and payroll. We help you set it up.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See the dashboard and reports with one of our product experts.'],
          ['Set up your company', 'We set up departments, designations, shifts and leave types with you.'],
          ['Import your employees', 'We import your employees and attendance from Excel.'],
          ['Use the reports', 'Open the dashboard and reports as your team works in TeamUp.']] },
      inc: { k: 'Everything included', h: ['All of reports and dashboard,', 'in one place.'], lede: 'What the dashboard and each report include.',
        groups: [
          ['Dashboard overview', { t: 'The headline numbers.', b: ['Active employees and departments', 'Attendance rate and pending leaves', 'Today, week, month or quarter'] }, null],
          ['Attendance on the dashboard', { t: 'Today in one look.', b: ['Attendance split', 'Today’s leaves', 'Attendance count'] }, '/attendance-management'],
          ['People on the dashboard', { t: 'Moments and headcount.', b: ['Celebrations and new joiners', 'Upcoming holidays', 'Headcount by department'] }, '/employee-management'],
          ['Pending work', { t: 'What needs a decision.', b: ['Pending approvals', 'Pending leave requests', 'Most late logins'] }, '/approval-workflows'],
          ['Employee report', { t: 'Your workforce list.', b: ['21 column choices', 'Total employee count', 'Download Report'] }, '/employee-management'],
          ['Attendance daily report', { t: 'One day for everyone.', b: ['Date filter', 'Status, start and end time', 'Overtime and total break'] }, '/attendance-management'],
          ['Monthly attendance report', { t: 'A month per employee.', b: ['Year and month filter', 'Present, absence, holiday, leave', 'Generate Pdf'] }, '/attendance-management'],
          ['Leave report', { t: 'Every leave taken.', b: ['Employee filter', 'Dates, total days and leave type', 'Column choices'] }, '/leave-management'],
          ['Payroll report', { t: 'By payroll month.', b: ['Month and year', 'Who created it'] }, '/payroll-software'],
          ['Settlement report', { t: 'For leavers.', b: ['Separation and effective date', 'Reason, last salary and last basic', 'Search'] }, '/final-settlement']] },
      related: { k: 'Connected modules', h: ['Reports read from', 'every TeamUp module.'],
        items: [
          ['Attendance Management', '/attendance-management', 'Daily and monthly attendance feed the attendance reports and the dashboard.', 'att-daily'],
          ['Leave Management', '/leave-management', 'Leave requests and balances feed the leave report.', 'leave-manage'],
          ['Payroll Management', '/payroll-software', 'Each payroll run appears in the payroll report.', 'pay-report'],
          ['Final Settlement', '/final-settlement', 'Settled leavers appear in the settlement report.', 'emp-sett-new']] },
      faq: { h: ['Reports and dashboard', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Which reports are included?', 'Employee, Attendance Daily, Attendance Summary (monthly), Leave, Payroll and Settlement reports.'],
          ['Can we download the reports?', 'Yes. Each report has a Download Report button, and the monthly attendance report also has Generate Pdf.'],
          ['Can we choose which columns appear?', 'Yes, on the employee, attendance daily and leave reports. The employee report has 21 columns to choose from.'],
          ['Can the dashboard show a longer period?', 'Yes. Switch the dashboard between Today, This Week, This Month and This Quarter.'],
          ['Does the dashboard show pending approvals?', 'Yes. Pending approvals and pending leave requests are listed on the dashboard with a link to view each one.'],
          ['Do we need to enter data twice for reports?', 'No. Reports read the records HR already keeps in TeamUp for employees, attendance, leave, payroll and settlement.'],
          ['How do we get started?', 'Book a free demo. We show you the dashboard and reports with sample data.']] },
      cta: { h: ['See the TeamUp dashboard', 'with your own numbers.'], lede: 'See TeamUp and talk to one of our product experts about the reports your management needs.' }
    }
    ,set: {
      name: 'Final Settlement', crumb: 'Final Settlement',
      h1: ['Final Settlement Software', 'for Every Employee Who Leaves'],
      sub: 'Take the settlement request, get line manager and HR approval, then build the final settlement with salary, PF, gratuity and leave encashment taken from TeamUp records, and print the settlement document.',
      cta2: ['See how it works', '#tm-how'],
      hero: { main: 'set-new', l2: 'set-doc', label: 'TeamUp · New Settlement', l2label: 'Final settlement document' },
      facts: { h: ['One place for every leaver,', 'from request to payment.'],
        items: [
          ['people', 'Settlement requests', 'With the reason and three document attachments.'],
          ['clock', 'Line manager and HR', 'Each request shows a line manager status and an HR status.'],
          ['bank', 'Filled in from records', 'Salary, PF, gratuity and leave encashment come in when you pick the employee.'],
          ['slip', 'Settlement document', 'Earnings, deductions and net payment, ready to print.'],
          ['sheet', 'Settled list and report', 'Every settlement kept, searchable and in the settlement report.']] },
      why: { k: 'Why TeamUp for final settlement', h: ['The numbers are already', 'in TeamUp.'], lede: 'Final settlement reads the same salary, provident fund, gratuity and leave records HR keeps in TeamUp, so HR adds only what is left.',
        items: [
          ['01', 'No hunting for figures', 'Last drawing salary, last basic, PF contributions, gratuity and leave encashment fill in from the employee’s records.'],
          ['02', 'Clear approvals', 'The line manager and HR each approve or reject the request, and both statuses show on the list.'],
          ['03', 'Every amount in one place', 'Additions such as overtime and advance, and deductions such as income tax and employee purchase, sit on one form.'],
          ['04', 'A document for the file', 'Generate the final settlement document with net payment, a declaration and signature lines, then print it.']],
        aud: [['For HR', ['Salary, PF, gratuity and leave encashment filled in from records', 'Additions and deductions on one form', 'A final settlement document ready to print']],
              ['For line managers', ['Each settlement request with its reason and attachments', 'LM Approve or LM Reject from the request list']]] },
      show: [
        { k: 'Settlement requests', h: 'Every request, with its approvals', main: 'set-requests', l2: 'set-req-view', cap: 'Settlement Requests · Request view', link: ['/approval-workflows', 'See approval workflows'],
          t: 'Each settlement request shows the application date, effective date and reason. Open it to see the employee’s details and three attachments: the formal application, market clearance and one other document.',
          b: ['Line manager status and HR status', 'LM Approve, HR Approve, LM Reject and HR Reject', 'Formal application and market clearance attached', 'Search the request list'] },
        { k: 'New settlement', h: 'Pick the employee, the figures follow', main: 'set-new', l2: null, cap: 'New Settlement', link: ['/provident-fund-loans-gratuity', 'See PF, loans and gratuity'],
          t: 'Choose the employee and enter the separation date, effective date and reason. TeamUp fills in the last drawing salary, last basic salary, PF employee and organization contributions, total PF, PF investment earning, gratuity and leave encashment from the employee’s records.',
          b: ['Last drawing salary and last basic', 'PF contributions and investment earning', 'Gratuity from your gratuity settings', 'Leave encashment from unused leave'] },
        { k: 'Additions and deductions', h: 'Add what is left, then generate', main: 'set-new-ded', l2: null, cap: 'New Settlement · Additions and deductions', link: null,
          t: 'HR enters the remaining amounts: overtime, lunch, other payable from the company and total advance, and the deductions for income tax, salary for the rest of the month, DA, other receivables and employee purchases. Then Generate Settlement.',
          b: ['Overtime, lunch and other payable', 'Total advance', 'Income tax and salary deduction', 'Other receivable and employee purchase'] },
        { k: 'Settlement document', h: 'A printed final settlement', main: 'set-doc', l2: null, cap: 'Final settlement document', link: null,
          t: 'The final settlement document lists every earning and deduction with totals and the net payment. It also carries a declaration with lines for the employee’s name, address, signature and date, and a Print button.',
          b: ['Earnings and deductions side by side', 'Total earning, total deduction, net payment', 'Declaration and signature lines', 'Print'] },
        { k: 'Settled list', h: 'Every settlement on record', main: 'set-list', l2: 'rep-settle', cap: 'Settlement List · Settlement Report', link: ['/reports-dashboard', 'See reports'],
          t: 'Settled employees stay in the Settlement List with their separation date, effective date, reason, last salary and last basic. Open, edit or search them, and download the Settlement Report.',
          b: ['Separation and effective dates', 'Last salary and last basic', 'View and edit each settlement', 'Settlement Report download'] }
      ],
      video: { k: 'See it in action', h: ['See a final settlement', 'from request to print.'], lede: 'A short walkthrough of a settlement in TeamUp.', poster: 'set-new',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From request', 'to net payment.'], lede: 'This is how a final settlement moves through TeamUp. Choose a step to see its screen.',
        steps: [
          ['Request', 'The employee’s settlement request comes in with the reason and attachments.', 'set-req-view', 'Settlement request'],
          ['Approve', 'The line manager and HR approve or reject the request.', 'set-requests', 'Settlement Requests'],
          ['Build the settlement', 'Pick the employee. Salary, PF, gratuity and leave encashment fill in, and HR adds the rest.', 'set-new', 'New Settlement'],
          ['Generate and print', 'Generate the settlement and print the final settlement document.', 'set-doc', 'Settlement document']] },
      gal: { k: 'Inside final settlement', h: ['Every settlement screen,', 'one menu.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Settlement requests', 'set-requests', 'Requests with line manager and HR status.'],
          ['Request view', 'set-req-view', 'Employee details, reason and three attachments.'],
          ['New settlement', 'set-new', 'Salary, PF, gratuity and leave encashment filled in.'],
          ['Additions and deductions', 'set-new-ded', 'Overtime, advance, tax and other amounts.'],
          ['Settlement document', 'set-doc', 'Earnings, deductions and net payment.'],
          ['Settled list', 'set-list', 'Every settlement, searchable.'],
          ['Gratuity settings', 'grat-settings', 'Benefit as a percent of basic and the eligibility years.'],
          ['Leave encashment', 'leave-encash', 'Per day salary, unused leave and total encashment.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing your gratuity, leave encashment and settlement rules, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See a final settlement in TeamUp with one of our product experts.'],
          ['Agree your rules', 'We set up gratuity and leave encashment with you, based on your policy.'],
          ['Import your employees', 'We import your employees, salaries and PF from Excel.'],
          ['Settle your first leaver', 'Run your first settlement with our team beside you.']] },
      inc: { k: 'Everything included', h: ['All of final settlement,', 'in one place.'], lede: 'What each part of final settlement includes.',
        groups: [
          ['Settlement requests', { t: 'From the employee.', b: ['Reason and effective date', 'Formal application and market clearance', 'One more document'] }, null],
          ['Approvals', { t: 'Two sign-offs.', b: ['Line manager status', 'HR status', 'Approve or reject'] }, '/approval-workflows'],
          ['Filled-in figures', { t: 'From TeamUp records.', b: ['Last drawing salary and basic', 'PF contributions and earning', 'Gratuity and leave encashment'] }, '/provident-fund-loans-gratuity'],
          ['Additions', { t: 'What the company still owes.', b: ['Overtime and lunch', 'Other payable from company', 'Total advance'] }, null],
          ['Deductions', { t: 'What the employee still owes.', b: ['Income tax', 'Salary for the rest of the month', 'DA, receivables and purchases'] }, '/income-tax-management'],
          ['Settlement document', { t: 'For the employee file.', b: ['Earnings and deductions', 'Net payment', 'Declaration and Print'] }, null],
          ['Gratuity settings', { t: 'Your policy.', b: ['Benefit as % of basic', 'Eligibility years', 'Maximum gratuity option'] }, '/provident-fund-loans-gratuity'],
          ['Leave encashment', { t: 'Unused leave, valued.', b: ['Basic and per day salary', 'Unutilized leaves', 'Export Data'] }, '/leave-management'],
          ['Settled list and report', { t: 'Kept on record.', b: ['Search, view and edit', 'Last salary and last basic', 'Settlement Report'] }, '/reports-dashboard']] },
      related: { k: 'Connected modules', h: ['Final settlement reads from', 'the rest of TeamUp.'],
        items: [
          ['PF, Loans & Gratuity', '/provident-fund-loans-gratuity', 'PF contributions and gratuity feed the settlement.', 'pf-details'],
          ['Leave Management', '/leave-management', 'Unused leave becomes the leave encashment amount.', 'leave-encash'],
          ['Payroll Management', '/payroll-software', 'Last drawing salary and basic come from payroll records.', 'pay-report'],
          ['Reports & Dashboard', '/reports-dashboard', 'Settled leavers appear in the settlement report.', 'rep-settle']] },
      faq: { h: ['Final settlement', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Who approves a settlement request?', 'The employee’s line manager and HR. Each has an approve and reject action, and both statuses show on the request list.'],
          ['What can be attached to a request?', 'A formal application, a market clearance and one other document.'],
          ['Which figures fill in on their own?', 'Last drawing salary, last basic salary, PF employee and organization contributions, total PF, PF investment earning, gratuity and leave encashment.'],
          ['Can we add other amounts?', 'Yes. HR can add overtime, lunch, other payable and total advance, and deduct income tax, salary for the rest of the month, DA, other receivables and employee purchases.'],
          ['Can we set our own gratuity rules?', 'Yes. Gratuity Settings hold the benefit as a percent of basic, the eligibility years and an optional maximum. Check your policy with your legal adviser.'],
          ['Can we print the settlement?', 'Yes. The final settlement document shows earnings, deductions and net payment with a declaration and signature lines, and has a Print button.'],
          ['How do we get started?', 'Book a free demo. We show you a final settlement in TeamUp with sample data.']] },
      cta: { h: ['Settle every leaver', 'without the spreadsheet.'], lede: 'See TeamUp and talk to one of our product experts about your gratuity, leave encashment and settlement rules.' }
    }
    ,exp: {
      name: 'Expense Management', crumb: 'Expense Management',
      h1: ['Expense Claim Management', 'for Your Field and Market Teams'],
      sub: 'Medical reps, sales officers and other field staff claim their monthly market expenses with the amount, a note and a receipt. The line manager and HR approve, and every claim stays on record.',
      cta2: ['See how it works', '#tm-how'],
      hero: { main: 'exp-list', l2: 'exp-form', label: 'TeamUp · MR Expense Requests', l2label: 'MR Expense request' },
      facts: { h: ['Market expenses claimed,', 'approved and on record.'],
        items: [
          ['calendar', 'Claim by month', 'Each claim is for an expense month, with the amount.'],
          ['upload', 'Receipt attached', 'Every claim carries an attachment, such as a receipt photo or PDF.'],
          ['people', 'Line manager and HR', 'Each claim shows a line manager status and an HR status.'],
          ['sheet', 'One list for HR', 'All claims with their amount, note and both statuses.'],
          ['clock', 'From the phone', 'Field staff claim from the TeamUp Android app.']] },
      why: { k: 'Why TeamUp for expenses', h: ['No paper,', 'no chasing receipts.'], lede: 'Built for medical reps, sales officers and anyone who spends money on the road for the company.',
        items: [
          ['01', 'Receipt with every claim', 'A claim needs an attachment, so the receipt is always there when HR checks it.'],
          ['02', 'Two clear sign-offs', 'The line manager and HR each approve or reject, and both statuses show on the list.'],
          ['03', 'Monthly by design', 'Claims are made for an expense month, which suits monthly market allowances.'],
          ['04', 'Next to attendance and tracking', 'Expenses sit in the same TeamUp as attendance and GPS tracking for your field team.']],
        aud: [['For HR', ['Every claim with month, amount, note and both statuses', 'A receipt attached to every claim', 'HR Approve or HR Reject from the list']],
              ['For line managers', ['Claims from the field in one list', 'LM Approve or LM Reject from each row']]] },
      show: [
        { k: 'Claims', h: 'A claim in four fields', main: 'exp-form', l2: null, cap: 'MR Expense request', link: ['/mobile-app', 'See the mobile app'],
          t: 'A claim has the expense month, the amount, an attachment and a note about what the money was spent on. Field staff send it from the TeamUp app.',
          b: ['Expense month', 'Amount', 'Attachment such as a receipt photo or PDF', 'Note'] },
        { k: 'Approvals', h: 'Line manager and HR decide', main: 'exp-list', l2: null, cap: 'MR Expense Requests', link: ['/approval-workflows', 'See approval workflows'],
          t: 'The MR Expense Requests list shows each claim with the application date, expense month, note and amount, plus a line manager status and an HR status. From each row, approve or reject as line manager or as HR.',
          b: ['LM Approve and LM Reject', 'HR Approve and HR Reject', 'Line manager and HR status per claim', 'Search the list'] },
        { k: 'Records', h: 'Every claim, with its receipt', main: 'exp-view', l2: null, cap: 'Market Expense Request', link: null,
          t: 'Open a claim to see who made it, with their designation and department, the request date, the expense month, the note and the attachment. The receipt stays with the claim for questions later.',
          b: ['Employee details', 'Request date and expense month', 'Note', 'Attachment kept with the claim'] }
      ],
      video: { k: 'See it in action', h: ['See an expense claim', 'from phone to approval.'], lede: 'A short walkthrough of expense claims in TeamUp.', poster: 'exp-list',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From receipt', 'to approved claim.'], lede: 'This is how an expense claim moves through TeamUp. Choose a step to see its screen.',
        steps: [
          ['Claim', 'The employee picks the month, enters the amount and a note, and attaches the receipt.', 'exp-form', 'MR Expense request'],
          ['Line manager', 'The line manager approves or rejects the claim.', 'exp-list', 'MR Expense Requests'],
          ['HR', 'HR approves or rejects the claim.', 'exp-list', 'MR Expense Requests'],
          ['On record', 'The claim and its receipt stay in TeamUp.', 'exp-view', 'Market Expense Request']] },
      gal: { k: 'Inside expense management', h: ['Expense claims,', 'screen by screen.'], lede: 'Screens from the TeamUp web and Android apps, shown with sample data.',
        items: [
          ['Expense requests', 'exp-list', 'Claims with month, note, amount and both statuses.'],
          ['Claim details', 'exp-view', 'Employee, dates, note and the attachment.'],
          ['Claim form', 'exp-form', 'Month, amount, attachment and note.'],
          ['Field tracking', 'gps-map', 'GPS tracking for the same field team.'],
          ['Android app', 'mob-trio', 'The TeamUp app your field staff already use.']] },
      setup: { k: 'Rollout & support', h: ['Get your field team', 'claiming.'], lede: 'HR creates each account in TeamUp and sets each employee’s line manager. We help you plan the rollout.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See expense claims in TeamUp with one of our product experts.'],
          ['Set up your team', 'We set up your employees and their line managers with you.'],
          ['Install the app', 'Field staff install TeamUp from Google Play and sign in.'],
          ['Start claiming', 'Staff send their first monthly claims, and managers and HR approve them.']] },
      inc: { k: 'Everything included', h: ['All of expense management,', 'in one place.'], lede: 'What each part of expense management includes.',
        groups: [
          ['Claims', { t: 'From the employee.', b: ['Expense month', 'Amount and note', 'Attachment required'] }, '/mobile-app'],
          ['Approvals', { t: 'Two sign-offs.', b: ['Line manager approve or reject', 'HR approve or reject', 'Both statuses on the list'] }, '/approval-workflows'],
          ['Expense list', { t: 'For HR.', b: ['Application date and month', 'Note and amount', 'Search'] }, null],
          ['Claim records', { t: 'Kept with the receipt.', b: ['Employee details', 'Request date', 'Attachment view'] }, null],
          ['Field team tools', { t: 'Alongside expenses.', b: ['GPS tracking', 'Mobile attendance', 'Android app'] }, '/gps-employee-tracking']] },
      related: { k: 'Connected modules', h: ['Expenses work with', 'the rest of TeamUp.'],
        items: [
          ['GPS Attendance & Tracking', '/gps-employee-tracking', 'Track the same field team that claims expenses.', 'gps-map'],
          ['Mobile App', '/mobile-app', 'Field staff use the TeamUp Android app.', 'mob-trio'],
          ['Final Settlement', '/final-settlement', 'Advances and other dues come together when someone leaves.', 'set-new'],
          ['Payroll Management', '/payroll-software', 'Monthly salary for the same employees.', 'pay-report']] },
      faq: { h: ['Expense', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Who approves expense claims?', 'The employee’s line manager and HR. Each can approve or reject, and both statuses show on the list.'],
          ['What does a claim include?', 'The expense month, the amount, an attachment and a note.'],
          ['Is a receipt required?', 'Yes. A claim needs an attachment, such as a photo of the receipt or a PDF.'],
          ['Can staff claim from their phone?', 'Yes. Field staff use the TeamUp Android app.'],
          ['Can HR see all claims?', 'Yes. The MR Expense Requests list shows every claim with its amount, note, line manager status and HR status.'],
          ['How do we get started?', 'Book a free demo. We show you expense claims in TeamUp with sample data.']] },
      cta: { h: ['Take expense claims', 'off paper.'], lede: 'See TeamUp and talk to one of our product experts about how your field team claims expenses.' }
    }
    ,ess: {
      name: 'Employee Self-Service', crumb: 'Employee Self-Service', note: 'Screens are from the TeamUp Android and web apps and use sample data.',
      h1: ['Employee Self-Service', 'on Web and Mobile'],
      sub: 'Employees check in, see their attendance, apply for leave, see payslips, tax certificates and PF, and send loan, expense and settlement requests themselves. You decide what each role can see.',
      cta2: ['See what employees get', '#tm-how'],
      hero: { main: 'mob-trio', l2: 'ess-profile', label: 'TeamUp · Android app', l2label: 'Account Settings' },
      facts: { h: ['Fewer questions for HR,', 'answers for every employee.'],
        items: [
          ['clock', 'Check in and out', 'On the Android app, with a map of where they are.'],
          ['calendar', 'Attendance and leave', 'Their own attendance summary and leave requests.'],
          ['slip', 'Pay, tax and PF', 'Their own payslips, tax certificates and provident fund.'],
          ['upload', 'Requests', 'Loan, expense and settlement requests from the employee.'],
          ['people', 'Roles decide', 'Turn each self-service screen on or off for each role.']] },
      why: { k: 'Why TeamUp self-service', h: ['Employees help themselves,', 'HR stays in control.'], lede: 'Self-service runs on the same records HR keeps in TeamUp, and roles and permissions decide what each person can open.',
        items: [
          ['01', 'Their own data only', 'The Employee role works with “self” permissions, so staff see their own leave, attendance, pay and documents.'],
          ['02', 'Requests reach the right people', 'Leave, loan, expense and settlement requests go to line managers and HR for approval.'],
          ['03', 'On the phone', 'The TeamUp Android app covers check-in, attendance, leave, messages and the employee’s own documents.'],
          ['04', 'Roll out step by step', 'Switch screens on per role, or per user, when your team is ready.']],
        aud: [['For HR', ['Fewer questions about payslips, leave and PF', 'Role Wise and User Wise Permission for every screen', 'Salary and bank details stay with HR']],
              ['For employees', ['Own attendance, leave, payslips, tax certificates and PF', 'Loan, expense and settlement requests sent by the employee', 'Photo, contact details and password updated by the employee']]] },
      show: [
        { k: 'On the phone', h: 'Check in, attendance and leave in the app', main: 'mob-trio', l2: null, cap: 'TeamUp Android app', link: ['/mobile-app', 'See the mobile app'],
          t: 'Employees check in and out on the TeamUp Android app, with a map of their position. They see hours worked today, their monthly attendance with in and out times, and their leave requests with status.',
          b: ['Check in and out with a map', 'Monthly attendance summary', 'Leave requests and status', 'Holiday list and messages'] },
        { k: 'Pay and benefits', h: 'Payslips, tax and PF without asking HR', main: 'tax-list', l2: 'pf-details', cap: 'Tax Certificate List · Provident Fund Details', link: ['/payroll-software', 'See payroll'],
          t: 'With self permissions switched on, employees see their own payslips, their tax certificates and their provident fund details, built from the payroll, tax and PF records HR already keeps.',
          b: ['Own payslips', 'Own tax certificates', 'Own provident fund details', 'Loan status'] },
        { k: 'Requests', h: 'Loans, expenses and settlement', main: 'loan-request', l2: 'exp-form', cap: 'Loan Request · MR Expense request', link: ['/approval-workflows', 'See approval workflows'],
          t: 'Employees send loan requests with the amount, instalments and an attachment, monthly expense claims with a receipt, and a final settlement request with their documents. Line managers and HR approve them.',
          b: ['Loan request with attachment', 'Expense claim with receipt', 'Settlement request with documents', 'Approval by line manager and HR'] },
        { k: 'Profile', h: 'Employees keep their own contact details', main: 'ess-profile', l2: null, cap: 'Account Settings', link: null,
          t: 'In Account Settings, employees update their photo, full name, email, phone and address, and change their password. Salary, bank and position details stay with HR.',
          b: ['Photo and full name', 'Email, phone and address', 'Change password', 'HR keeps salary and bank details'] },
        { k: 'Roles and permissions', h: 'You decide what each role sees', main: 'emp-roles', l2: 'ess-perm-leave', cap: 'Permission Role List · Employee role permissions', link: ['/employee-management', 'See employee management'],
          t: 'TeamUp comes with Super Admin, Line Manager, HR and Employee roles. For each role, switch each screen on or off, for example own leave on and all-employee leave off. User Wise Permission sets exceptions for one person.',
          b: ['Super Admin, Line Manager, HR and Employee', 'Role Wise Permission', 'User Wise Permission', 'Own data or everyone’s, screen by screen'] }
      ],
      video: { k: 'See it in action', h: ['See self-service', 'from the employee’s side.'], lede: 'A short walkthrough of employee self-service in TeamUp.', poster: 'mob-trio',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From setup', 'to self-service.'], lede: 'This is how self-service is rolled out in TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set roles', 'Choose which screens the Employee and Line Manager roles can open.', 'emp-roles', 'Permission Role List'],
          ['Fine-tune', 'Switch individual permissions, such as own leave on and all leave off.', 'ess-perm-leave', 'Employee role permissions'],
          ['Employees sign in', 'Staff sign in on the web or the Android app and update their profile.', 'ess-profile', 'Account Settings'],
          ['They help themselves', 'Check in, see attendance, apply for leave and send requests.', 'mob-trio', 'TeamUp Android app']] },
      gal: { k: 'Inside self-service', h: ['What employees see,', 'screen by screen.'], lede: 'Screens from the TeamUp web and Android apps, shown with sample data.',
        items: [
          ['Android app', 'mob-trio', 'Home, attendance and the dashboard menu.'],
          ['Check in', 'mob-p1', 'Hours worked today, location and Check Out.'],
          ['Attendance', 'mob-p5', 'Monthly summary with in and out times.'],
          ['Leave requests', 'mob-p3', 'Attendance counts and leave requests with status.'],
          ['App menu', 'mob-p6', 'My Profile, My Summary, My Legal Documents, My Leave and Holiday List.'],
          ['Loan request', 'loan-request', 'Amount, instalments, reason and attachment.'],
          ['Expense claim', 'exp-form', 'Month, amount, attachment and note.'],
          ['Profile', 'ess-profile', 'Photo, contact details and password.']] },
      setup: { k: 'Rollout & support', h: ['Roll out', 'step by step.'], lede: 'Most teams start with attendance and leave, then add pay, tax and requests. We help you plan it.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See self-service with one of our product experts.'],
          ['Set up roles', 'We agree with you what each role can see.'],
          ['Import your employees', 'We import your employees from Excel and create their accounts.'],
          ['Invite your team', 'Employees sign in on the web and install the Android app.']] },
      inc: { k: 'Everything included', h: ['All of self-service,', 'in one place.'], lede: 'What employees can do themselves, when the role allows it.',
        groups: [
          ['Attendance', { t: 'Their own days.', b: ['Check in and out on the app', 'Monthly attendance', 'Leave summary'] }, '/attendance-management'],
          ['Leave', { t: 'Their own leave.', b: ['Apply for leave', 'Edit or cancel a request', 'See status'] }, '/leave-management'],
          ['Pay and tax', { t: 'Their own pay.', b: ['Payslips', 'Tax certificates', 'Salary details view'] }, '/payroll-software'],
          ['PF and loans', { t: 'Their own funds.', b: ['Provident fund', 'Loan requests', 'Loan status'] }, '/provident-fund-loans-gratuity'],
          ['Expenses', { t: 'Field costs.', b: ['Monthly claims', 'Receipt attachment', 'Edit or delete own claims'] }, '/expense-management'],
          ['Settlement', { t: 'When they leave.', b: ['Settlement request', 'Documents attached'] }, '/final-settlement'],
          ['Documents and news', { t: 'Company to employee.', b: ['Own documents', 'Announcements', 'Messages'] }, null],
          ['Profile', { t: 'Their own details.', b: ['Photo and contact details', 'Change password'] }, null],
          ['Roles and permissions', { t: 'HR decides.', b: ['Role Wise Permission', 'User Wise Permission', 'Four ready roles'] }, '/employee-management']] },
      related: { k: 'Connected modules', h: ['Self-service reads from', 'the rest of TeamUp.'],
        items: [
          ['Mobile App', '/mobile-app', 'The Android app employees use every day.', 'mob-trio'],
          ['Leave Management', '/leave-management', 'Leave requests and approvals.', 'leave-manage'],
          ['PF, Loans & Gratuity', '/provident-fund-loans-gratuity', 'Provident fund and loan requests.', 'loan-request'],
          ['Expense Management', '/expense-management', 'Monthly expense claims with receipts.', 'exp-list']] },
      faq: { h: ['Self-service', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Do all employees see every self-service screen?', 'You decide. Each screen is switched on or off for each role in Role Wise Permission, and User Wise Permission sets exceptions for one person.'],
          ['Can employees see other people’s data?', 'Not with the Employee role as it comes. It uses “self” permissions, so staff see their own leave, attendance, pay and documents.'],
          ['Can employees change their salary or bank details?', 'No. In Account Settings they update their photo, name, email, phone and address and change their password. HR manages the rest.'],
          ['Is self-service available on the phone?', 'Yes, on the TeamUp Android app. An iPhone version is coming soon.'],
          ['Which requests can employees send?', 'Leave, loan, expense and final settlement requests. Line managers and HR approve them.'],
          ['How do we get started?', 'Book a free demo. We show you self-service with sample data.']] },
      cta: { h: ['Give every employee', 'their own HR answers.'], lede: 'See TeamUp and talk to one of our product experts about rolling out self-service to your team.' }
    }
    ,apr: {
      name: 'Approval Workflows', crumb: 'Approval Workflows',
      h1: ['HR Approval Workflows', 'for Leave, Loans and Expenses'],
      sub: 'Leave requests, loans, expense claims and final settlements each have an approval step in TeamUp. See what is pending, approve or reject it, and keep the status on record.',
      cta2: ['See how approvals work', '#tm-how'],
      hero: { main: 'apr-chain', l2: 'set-requests', label: 'TeamUp · Loan View Details', l2label: 'Settlement Requests' },
      facts: { h: ['Every request has a clear', 'approval step.'],
        items: [
          ['calendar', 'Leave', 'Take Action on each request, with the leave balance beside it.'],
          ['bank', 'Loans by rank', 'Set approvers by rank and see each one’s status.'],
          ['people', 'Line manager and HR', 'Expenses and settlements carry both statuses.'],
          ['report', 'Pending on the dashboard', 'Pending approvals and leave requests in one place.'],
          ['sheet', 'Roles decide', 'Choose who can approve through roles and permissions.']] },
      why: { k: 'Why TeamUp approvals', h: ['No requests lost', 'in email or on paper.'], lede: 'Requests and approvals live in the same TeamUp records, so the status is always visible to HR.',
        items: [
          ['01', 'Status you can see', 'Every request shows Pending, approved, rejected or cancelled on its list.'],
          ['02', 'Approvers in order', 'Loan approvers have a rank, and each loan shows its approvers in that order.'],
          ['03', 'Two sign-offs where it matters', 'Expense claims and settlements each have a line manager status and an HR status.'],
          ['04', 'Decide with the facts', 'The leave request view shows the employee’s balance for every leave type.']],
        aud: [['For HR', ['Pending approvals and leave requests on the dashboard', 'HR status on every expense claim and settlement request', 'Ranked approvers for loans']],
              ['For line managers', ['Leave requests with the employee’s balance in view', 'LM Approve and LM Reject on claims and settlement requests']]] },
      show: [
        { k: 'Leave', h: 'Leave requests with the balance beside them', main: 'leave-view', l2: 'leave-manage', cap: 'View Request · Manage Leave', link: ['/leave-management', 'See leave management'],
          t: 'Each leave request opens with the employee, leave type, dates, status and reason, and the employee’s leave balance for every leave type. Take Action to decide. Manage Leave lists every request with its status.',
          b: ['Take Action on each request', 'Leave balance beside the request', 'Pending, Approve and Cancel status', 'Search all requests'] },
        { k: 'Loans', h: 'Loan approvers by rank', main: 'apr-chain', l2: 'apr-ranks', cap: 'Loan View Details · Loan Approval List', link: ['/provident-fund-loans-gratuity', 'See PF, loans and gratuity'],
          t: 'In Loan Approval Settings, add the people who approve loans and give each a rank. Each loan request then shows its approvers in rank order with their status, next to the amount, instalments and approval status.',
          b: ['Add Loan Rank', 'Approvers listed in rank order', 'Status per approver', 'Approval status on the loan list'] },
        { k: 'Settlement and expenses', h: 'Line manager and HR, side by side', main: 'set-requests', l2: 'exp-list', cap: 'Settlement Requests · MR Expense Requests', link: ['/final-settlement', 'See final settlement'],
          t: 'Settlement requests and expense claims each show a line manager status and an HR status. From each row, approve or reject as line manager or as HR.',
          b: ['LM Approve and LM Reject', 'HR Approve and HR Reject', 'Both statuses on the list', 'Search each list'] },
        { k: 'Dashboard', h: 'What is waiting, on the dashboard', main: 'rep-dash-lists', l2: null, cap: 'Dashboard · Pending approvals', link: ['/reports-dashboard', 'See the dashboard'],
          t: 'The TeamUp dashboard lists pending approvals with a task count and pending leave requests, each with a link to view it.',
          b: ['Pending approvals with a count', 'Pending leave requests', 'View links', 'Headcount by department'] },
        { k: 'Who approves', h: 'Roles decide who can approve', main: 'emp-roles', l2: null, cap: 'Permission Role List', link: ['/employee-self-service', 'See employee self-service'],
          t: 'TeamUp comes with Super Admin, Line Manager, HR and Employee roles. Role Wise and User Wise Permission decide who can see and approve each kind of request.',
          b: ['Super Admin, Line Manager, HR, Employee', 'Role Wise Permission', 'User Wise Permission', 'Approval lists per role'] }
      ],
      video: { k: 'See it in action', h: ['See approvals', 'from request to decision.'], lede: 'A short walkthrough of approvals in TeamUp.', poster: 'apr-chain',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From request', 'to decision.'], lede: 'This is how a request is approved in TeamUp. Choose a step to see its screen.',
        steps: [
          ['Set the approvers', 'Give the line manager and HR roles their permissions, and rank your loan approvers.', 'apr-ranks', 'Loan Approval List'],
          ['A request comes in', 'It appears on its list and on the dashboard as pending.', 'rep-dash-lists', 'Pending approvals'],
          ['Review it', 'Open the request to see its details, attachments or leave balance.', 'leave-view', 'View Request'],
          ['Decide', 'Approve or reject, and the status updates on the list.', 'set-requests', 'Settlement Requests']] },
      gal: { k: 'Inside approvals', h: ['Every approval screen,', 'one place.'], lede: 'Screens from the TeamUp web app, shown with sample data.',
        items: [
          ['Loan approvers', 'apr-chain', 'Approvers in rank order with their status.'],
          ['Loan ranks', 'apr-ranks', 'Who approves loans, and in which rank.'],
          ['Leave request', 'leave-view', 'Take Action with the leave balance.'],
          ['Leave list', 'leave-manage', 'Every leave request with its status.'],
          ['Settlement requests', 'set-requests', 'Line manager and HR status.'],
          ['Expense claims', 'exp-list', 'Line manager and HR status.'],
          ['Dashboard', 'rep-dash-lists', 'Pending approvals and leave requests.']] },
      setup: { k: 'Implementation & support', h: ['Set up with', 'our team.'], lede: 'Most of the time goes into agreeing who approves what, and we help with that.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See approvals in TeamUp with one of our product experts.'],
          ['Agree your approvers', 'We set up line managers, HR and loan ranks with you.'],
          ['Set permissions', 'We switch on the approval screens for each role.'],
          ['Go live', 'Requests start flowing to the right people.']] },
      inc: { k: 'Everything included', h: ['All of approvals,', 'in one place.'], lede: 'What each approval area includes.',
        groups: [
          ['Leave', { t: 'Every leave request.', b: ['Take Action', 'Leave balance in view', 'Pending, Approve, Cancel'] }, '/leave-management'],
          ['Loans', { t: 'Ranked approvers.', b: ['Loan Approval Settings', 'Approvers per loan', 'Approval status'] }, '/provident-fund-loans-gratuity'],
          ['Expense claims', { t: 'Two sign-offs.', b: ['Line manager status', 'HR status', 'Approve or reject'] }, '/expense-management'],
          ['Final settlement', { t: 'Two sign-offs.', b: ['Line manager status', 'HR status', 'Approve or reject'] }, '/final-settlement'],
          ['Dashboard', { t: 'What is waiting.', b: ['Pending approvals', 'Pending leave requests'] }, '/reports-dashboard'],
          ['Roles', { t: 'Who can approve.', b: ['Role Wise Permission', 'User Wise Permission'] }, '/employee-self-service']] },
      related: { k: 'Connected modules', h: ['Approvals run through', 'the rest of TeamUp.'],
        items: [
          ['Leave Management', '/leave-management', 'Leave requests and their approval.', 'leave-manage'],
          ['PF, Loans & Gratuity', '/provident-fund-loans-gratuity', 'Loan requests and ranked approvers.', 'loan-list'],
          ['Expense Management', '/expense-management', 'Expense claims with line manager and HR status.', 'exp-list'],
          ['Final Settlement', '/final-settlement', 'Settlement requests with two sign-offs.', 'set-requests']] },
      faq: { h: ['Approval', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Which requests have an approval step?', 'Leave requests, loan requests, expense claims and final settlement requests.'],
          ['Can we set more than one approver for loans?', 'Yes. In Loan Approval Settings you add approvers with a rank, and each loan shows its approvers in rank order with their status.'],
          ['Who approves expenses and settlements?', 'The line manager and HR. Each has an approve and reject action, and both statuses show on the list.'],
          ['Where do approvers see pending requests?', 'On each request list, and on the dashboard under pending approvals and pending leave requests.'],
          ['Can we choose who is allowed to approve?', 'Yes. Role Wise and User Wise Permission decide who can see and act on each kind of request.'],
          ['How do we get started?', 'Book a free demo. We show you approvals in TeamUp with sample data.']] },
      cta: { h: ['Get every request', 'to the right approver.'], lede: 'See TeamUp and talk to one of our product experts about how approvals work in your company.' }
    }
    ,nb: {
      name: 'Notice Board & Announcements', crumb: 'Notice Board', note: 'Screens are from the TeamUp web and Android apps and use sample data.',
      h1: ['Notice Board and Announcements', 'for Your Whole Team'],
      sub: 'Post announcements to the roles you choose, let staff see what is meant for them, notify them inside TeamUp, and let colleagues message each other on the web and the Android app.',
      cta2: ['See how it works', '#tm-how'],
      hero: { main: 'nb-list', l2: 'nb-self', label: 'TeamUp · Announcement List', l2label: 'My Announcement · Notifications' },
      facts: { h: ['Company news where your staff', 'already work.'],
        items: [
          ['people', 'Choose the audience', 'Line Manager, HR, Employee or Super Admin.'],
          ['report', 'My Announcement', 'Each person sees the announcements meant for their role.'],
          ['clock', 'In-app notifications', 'A notification when an announcement is published.'],
          ['sheet', 'Internal messages', 'Compose, inbox, sent and all messages.'],
          ['upload', 'On the phone', 'Messages in the TeamUp Android app.']] },
      why: { k: 'Why TeamUp for announcements', h: ['One place for notices,', 'not five WhatsApp groups.'], lede: 'Announcements and messages sit in the same TeamUp staff use for attendance, leave and payslips.',
        items: [
          ['01', 'The right people only', 'Pick the role an announcement is for, and only that role sees it in My Announcement.'],
          ['02', 'Nobody misses it', 'Publishing an announcement creates an in-app notification under the bell.'],
          ['03', 'A record of every notice', 'The Announcement List keeps each title, date and description, with search.'],
          ['04', 'Talk inside TeamUp', 'Staff message each other with a subject, and keep an inbox and sent folder.']],
        aud: [['For HR', ['Announcements for the roles you choose', 'Every notice kept with its date, with search', 'A notification when an announcement is published']],
              ['For employees', ['My Announcement shows the notices for your role', 'Messages to colleagues, with an inbox and sent folder']]] },
      show: [
        { k: 'Announcements', h: 'Post a notice to the roles you choose', main: 'nb-form', l2: 'nb-list', cap: 'Add New Announcement · Announcement List', link: ['/employee-self-service', 'See employee self-service'],
          t: 'Add an announcement with a title, a date and a description, and choose who it is for: Line Manager, HR, Employee or Super Admin. Every announcement stays in the Announcement List, with search.',
          b: ['Choose the role it is for', 'Title, date and description', 'Announcement List with search', 'A date on every notice'] },
        { k: 'My Announcement', h: 'Staff see what is meant for them', main: 'nb-self', l2: null, cap: 'My Announcement · Notifications', link: null,
          t: 'My Announcement shows each person only the announcements for their role. When an announcement is published, an “Announcement Published” notification appears under the bell.',
          b: ['Announcements for your role', 'Notification bell', 'Announcement Published notice', 'Leave request notices too'] },
        { k: 'Messages', h: 'Message colleagues inside TeamUp', main: 'nb-inbox', l2: 'nb-compose', cap: 'All Message List · Compose Message', link: ['/mobile-app', 'See the mobile app'],
          t: 'Pick a colleague, add a subject and write the message. The Message menu has Inbox, All Messages, Sent and Compose, with new messages marked New.',
          b: ['Select the user', 'Subject and message', 'Inbox, Sent and All Messages', 'New label and search'] },
        { k: 'On the phone', h: 'Messages in the Android app', main: 'mob-p4', l2: null, cap: 'TeamUp Android app · All Message', link: ['/mobile-app', 'See the mobile app'],
          t: 'In the TeamUp Android app, staff see their messages with the sender, the message and the time.',
          b: ['All Message list', 'Sender and time', 'Android app on Google Play', 'iPhone version coming soon'] }
      ],
      video: { k: 'See it in action', h: ['See a notice go out', 'to your team.'], lede: 'A short walkthrough of announcements and messages in TeamUp.', poster: 'nb-list',
        youtube: '', mp4: '', soon: 'Walkthrough video coming soon' },
      how: { k: 'How it works', h: ['From notice', 'to read.'], lede: 'This is how an announcement reaches your team. Choose a step to see its screen.',
        steps: [
          ['Write it', 'Add a title, date and description.', 'nb-form', 'Add New Announcement'],
          ['Choose who sees it', 'Pick the role it is for.', 'nb-form', 'Select Permission'],
          ['They are notified', 'A notification appears under the bell.', 'nb-self', 'Notifications'],
          ['They read and reply', 'Staff read it in My Announcement and can message HR.', 'nb-inbox', 'All Message List']] },
      gal: { k: 'Inside notice board', h: ['Notices and messages,', 'screen by screen.'], lede: 'Screens from the TeamUp web and Android apps, shown with sample data.',
        items: [
          ['Announcement list', 'nb-list', 'Every notice with title, date and description.'],
          ['New announcement', 'nb-form', 'Choose the role, then title, date and description.'],
          ['My Announcement', 'nb-self', 'What your role sees, with the notification bell.'],
          ['Inbox', 'nb-inbox', 'Messages with sender, subject and date.'],
          ['Compose', 'nb-compose', 'Select user, subject and message.'],
          ['Android app', 'mob-p4', 'Messages on the phone.']] },
      setup: { k: 'Rollout & support', h: ['Your notice board', 'in a day.'], lede: 'Announcements use the roles you already have in TeamUp. We help you set them up.', photo: 'photo-implementation',
        steps: [
          ['Book a free demo', 'See announcements and messages with one of our product experts.'],
          ['Set up roles', 'We agree which roles you need for your announcements.'],
          ['Add your team', 'We import your employees and create their accounts.'],
          ['Post your first notice', 'Publish an announcement and watch it reach your team.']] },
      inc: { k: 'Everything included', h: ['All of notice board,', 'in one place.'], lede: 'What announcements and messages include.',
        groups: [
          ['Announcements', { t: 'For the roles you pick.', b: ['Line Manager, HR, Employee, Super Admin', 'Title, date and description', 'Search the list'] }, null],
          ['My Announcement', { t: 'For each person.', b: ['Only their role’s notices', 'On the web app'] }, '/employee-self-service'],
          ['Notifications', { t: 'Under the bell.', b: ['Announcement Published', 'Leave request notices'] }, '/leave-management'],
          ['Messages', { t: 'Between colleagues.', b: ['Compose with subject', 'Inbox, Sent, All Messages', 'New label and search'] }, null],
          ['Mobile', { t: 'On Android.', b: ['All Message list', 'Sender and time'] }, '/mobile-app']] },
      related: { k: 'Connected modules', h: ['Announcements work with', 'the rest of TeamUp.'],
        items: [
          ['Employee Self-Service', '/employee-self-service', 'Staff read notices next to their own HR data.', 'ess-profile'],
          ['Mobile App', '/mobile-app', 'Messages on the TeamUp Android app.', 'mob-trio'],
          ['Leave Management', '/leave-management', 'Leave requests also create notifications.', 'leave-manage'],
          ['Approval Workflows', '/approval-workflows', 'Requests and approvals in one place.', 'apr-chain']] },
      faq: { h: ['Notice board', 'questions.'], lede: 'Short answers, based on how TeamUp works today.',
        items: [
          ['Can we send an announcement to one group only?', 'Yes, by role. Choose Line Manager, HR, Employee or Super Admin when you add it. Set up roles that match the groups you want to reach.'],
          ['Where do employees see announcements?', 'In My Announcement in TeamUp, which shows only the announcements for their role.'],
          ['Are staff notified?', 'Yes. Publishing an announcement creates an in-app notification under the bell.'],
          ['Can staff message each other?', 'Yes. Compose a message to a colleague with a subject. The Message menu has Inbox, Sent and All Messages.'],
          ['Is it on the phone?', 'Messages are in the TeamUp Android app. An iPhone version is coming soon.'],
          ['How do we get started?', 'Book a free demo. We show you announcements and messages with sample data.']] },
      cta: { h: ['Put your notice board', 'inside TeamUp.'], lede: 'See TeamUp and talk to one of our product experts about keeping your team informed.' }
    }
  };  var SHOW_PENDING = true;
  (function(){ if (SHOW_PENDING) return; var e = MODULES.employee;
    e.show = e.show.filter(function(r){ return !r.pending; });
    e.gal.items = e.gal.items.filter(function(r){ return r[r.length-1] !== 'pending'; });
    e.inc.groups = e.inc.groups.filter(function(r){ return r[r.length-1] !== 'pending'; }); })();

  /* ===================== TEMPLATE (shared by every module page) ===================== */
  var M = MODULES[KEY];
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  function frame(slot, label, crop, cls, eager) {
    return '<div class="bf' + (cls ? ' ' + cls : '') + '"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>' + esc(label) + '</span></div><div class="shot"' + (crop ? ' style="aspect-ratio:' + crop + '"' : '') + '>' + img(slot, eager ? 'eager' : '') + '</div></div>';
  }
  function stack(main, l2, label, crop, eager, l2label) {
    return '<div class="stack">' + frame(main, label, crop, '', eager) + (l2 ? frame(l2, l2label || 'TeamUp', '', 'l2', false) : '') + '</div>';
  }
  function kick(t) { return '<p class="kick"><span class="sq" aria-hidden="true"></span>' + esc(t) + '</p>'; }
  function crumb() {
    return '<nav class="crumb" aria-label="Breadcrumb"><div class="w"><ol><li><a href="/">Home</a></li><li><a href="/features">Features</a></li><li aria-current="page">' + esc(M.crumb) + '</li></ol></div></nav>';
  }
  function hero() {
    var h = M.hero;
    return '<header class="hero"><div class="w">' + '<div class="rv">' + kick(M.name) + '</div>' +
      '<h1 class="rv"><span class="ln"><span>' + esc(M.h1[0]) + '</span></span><span class="ln g"><span>' + esc(M.h1[1]) + '</span></span></h1>' +
      '<p class="lede rv">' + esc(M.sub) + '</p>' +
      '<div class="acts rv"><a class="btn" href="' + CAL + '" target="_blank" rel="noopener">Book a Free Demo</a><a class="btn o" href="' + M.cta2[1] + '">' + esc(M.cta2[0]) + '</a></div>' +
      '<div class="stage rv">' + stack(h.main, h.l2, h.label, '', true, h.l2label || 'TeamUp · Payroll Generation') + '</div>' +
      '<p class="note">' + esc(M.note || 'Screens are from the TeamUp web app and use sample data.') + '</p></div></header>';
  }
  var FI = {
    sheet: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
    slip: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    report: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    shift: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 3v9l6 3"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 2.8 3.5 6"/>'
  };
  function facts() {
    var f = M.facts;
    return '<section class="facts" id="tm-facts"><div class="w"><h2 class="rv">' + esc(f.h[0]) + ' <i>' + esc(f.h[1]) + '</i></h2><div class="fc rv">' +
      f.items.map(function (i) { return '<div><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">' + FI[i[0]] + '</svg></span><b>' + esc(i[1]) + '</b><span class="fd">' + esc(i[2]) + '</span></div>'; }).join('') + '</div></div></section>';
  }
  function intro(k, h, id, lede) {
    return '<div class="intro rv"><div>' + kick(k) + h2(id, esc(h[0]), esc(h[1])) + '</div>' + (lede ? '<p class="lede">' + esc(lede) + '</p>' : '') + '</div>';
  }
  function why() {
    var w = M.why;
    return '<section class="sec" id="tm-why"><div class="w">' + intro(w.k, w.h, 'tm-why-h', w.lede) +
      '<div class="why rv">' + w.items.map(function (i) { return '<div><b>' + i[0] + '</b><h3>' + esc(i[1]) + '</h3><p>' + esc(i[2]) + '</p></div>'; }).join('') + '</div>' +
      (w.aud ? '<div class="aud rv">' + w.aud.map(function (a) { return '<div><h3>' + esc(a[0]) + '</h3><ul class="dots">' + a[1].map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' : '') + '</div></section>';
  }
  function show() {
    return '<section class="sec" style="padding-top:0" id="tm-show"><div class="w"><div class="sc">' + M.show.map(function (s, i) {
      return '<div class="row' + (i % 2 ? ' rev' : '') + ' rv"><div class="tx">' + kick(s.k) + '<h3>' + esc(s.h) + '</h3><p>' + esc(s.t) + '</p>' +
        '<ul class="dots">' + s.b.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' + (s.link ? more(s.link[0], s.link[1]) : more('#tm-inc', 'See everything included')) + '</div>' +
        '<div class="vis">' + stack(s.main, s.l2, 'TeamUp · ' + s.cap, s.crop || '', false, '') + '</div></div>';
    }).join('') + '</div></div></section>';
  }
  var PLAY = '<span class="pl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg></span>';
  function video() {
    var v = M.video, live = v.youtube || v.mp4;
    return '<section class="sec" style="padding-top:0" id="tm-video"><div class="w">' + intro(v.k, v.h, 'tm-video-h', v.lede) +
      '<div class="vid rv" id="tm-vid">' + img(v.poster) + (live ? '<button type="button" id="tm-play" aria-label="Play the Payroll walkthrough video">' + PLAY + '<span>Watch the walkthrough</span></button>' : '<div class="soon">' + PLAY + '<span>' + esc(v.soon) + '</span><small>Screens above are real TeamUp screens</small></div>') + '</div></div></section>';
  }
  function how() {
    var h = M.how, f = h.flow;
    return '<section class="sec dk" id="tm-how"><div class="w">' + intro(h.k, h.h, 'tm-how-h', h.lede) +
      '<div class="how2 rv"><div class="hs" role="tablist" aria-label="' + esc(M.name) + ' steps">' + h.steps.map(function (s, i) {
        return '<button type="button" role="tab" id="tm-hs' + i + '" aria-controls="tm-hp' + i + '" aria-selected="' + (i === 0) + '"><span class="n">0' + (i + 1) + '</span><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></button>';
      }).join('') + '</div><div class="hshot">' + h.steps.map(function (s, i) {
        return '<div class="pane' + (i === 0 ? ' on' : '') + '" role="tabpanel" id="tm-hp' + i + '" aria-labelledby="tm-hs' + i + '">' + frame(s[2], 'TeamUp · ' + s[3], '') + '</div>';
      }).join('') + '</div></div>' +
      (f ? '<div class="flow rv" role="img" aria-label="' + esc(f[0]) + ': ' + esc(f[1]) + ', then ' + esc(f[2]) + ' or ' + esc(f[3]) + '"><span>' + esc(f[0]) + '</span><b class="chip">' + esc(f[1]) + '</b><span class="arr" aria-hidden="true">→</span><b class="chip ok">' + esc(f[2]) + '</b><span class="arr" aria-hidden="true">or</span><b class="chip no">' + esc(f[3]) + '</b></div>' : '') + '</div></section>';
  }
  function gal() {
    var g = M.gal;
    return '<section class="sec" id="tm-gal"><div class="w">' + intro(g.k, g.h, 'tm-gal-h', g.lede) +
      '<div class="gal rv"><div class="tabs" role="tablist" aria-label="' + esc(M.name) + ' screens">' + g.items.map(function (x, i) {
        return '<button type="button" role="tab" id="tm-gt' + i + '" aria-controls="tm-gp' + i + '" aria-selected="' + (i === 0) + '">' + esc(x[0]) + '</button>';
      }).join('') + '</div>' + g.items.map(function (x, i) {
        return '<div class="gp' + (i === 0 ? ' on' : '') + '" role="tabpanel" id="tm-gp' + i + '" aria-labelledby="tm-gt' + i + '"><div><h3>' + esc(x[0]) + '</h3><p>' + esc(x[2]) + '</p></div><div class="frame">' + frame(x[1], 'TeamUp · ' + x[0], '') + '</div></div>';
      }).join('') + '</div></div></section>';
  }
  function setup() {
    var s = M.setup;
    return '<section class="sec" style="padding-top:0" id="tm-setup"><div class="w"><div class="setup rv"><div>' + kick(s.k) + h2('tm-setup-h', esc(s.h[0]), esc(s.h[1])) + '<p class="lede" style="margin-top:22px">' + esc(s.lede) + '</p>' +
      '<div class="acts" style="justify-content:flex-start"><a class="btn" href="' + CAL + '" target="_blank" rel="noopener">Book a Free Demo</a><a class="btn o" href="/pricing">See pricing</a></div></div>' +
      photo(s.photo, 4 / 3, '(max-width:820px) 100vw, 600px', '50% 40%') + '</div>' +
      '<ol class="tl rv">' + s.steps.map(function (x, i) { return '<li><i>Step ' + (i + 1) + '</i><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></li>'; }).join('') + '</ol></div></section>';
  }
  function inc() {
    var g = M.inc;
    return '<section class="sec" id="tm-inc"><div class="w">' + intro(g.k, g.h, 'tm-inc-h', g.lede) +
      '<div class="inc rv">' + g.groups.map(function (x, i) { var p = typeof x[1] === 'object' ? x[1] : PAY[x[1]]; return '<div class="ig"><h3>' + esc(x[0]) + '<i>' + (i < 9 ? '0' : '') + (i + 1) + '</i></h3><p>' + esc(p.t) + '</p><ul class="dots">' + p.b.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' + (x[2] ? more(x[2], 'Read more') : '') + '</div>'; }).join('') + '</div></div></section>';
  }
  function related() {
    var r = M.related;
    return '<section class="sec" style="padding-top:0" id="tm-rel"><div class="w">' + intro(r.k, r.h, 'tm-rel-h', '') +
      '<div class="rel rv">' + r.items.map(function (i) { return '<a class="rl" href="' + i[1] + '"><span class="th">' + img(i[3]) + '</span><b>' + esc(i[0]) + ARROW + '</b><span>' + esc(i[2]) + '</span></a>'; }).join('') + '</div></div></section>';
  }
  function faq() {
    var f = M.faq;
    return '<section class="sec" style="padding-top:0" id="tm-faq"><div class="w"><div class="faq"><div class="rv">' + kick('FAQ') + h2('tm-faq-h', esc(f.h[0]), esc(f.h[1])) + '<p class="lede" style="margin-top:22px">' + esc(f.lede) + '</p></div>' +
      '<div class="rv">' + f.items.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '</div></div></div></section>';
  }
  function cta() {
    var c = M.cta;
    return '<section class="sec dk cta" id="tm-cta"><div class="w"><div class="rv">' + kick('Book a Free Demo') + '</div>' + h2('tm-cta-h', esc(c.h[0]), esc(c.h[1])) + '<p class="lede rv">' + esc(c.lede) + '</p>' +
      '<div class="acts rv"><a class="btn t" href="' + CAL + '" target="_blank" rel="noopener">Book a Free Demo</a><a class="btn ow" href="/contact-us">Contact us</a></div></div></section>';
  }
  function schema() {
    var ld = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hrmbangladesh.com/' }, { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://hrmbangladesh.com/features' }, { '@type': 'ListItem', position: 3, name: M.crumb }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: M.faq.items.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) }];
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'tm-ld'; s.textContent = JSON.stringify(ld).replace(/</g, '\\u003c'); document.head.appendChild(s);
  }

  var st = document.createElement('style'); st.id = 'tm-css'; st.textContent = css; document.head.appendChild(st);
  var root = document.createElement('div'); root.id = 'tm';
  root.innerHTML = crumb() + hero() + facts() + why() + show() + video() + how() + gal() + setup() + inc() + related() + faq() + cta();
  main.appendChild(root);
  schema();
  if (window.__TM_ASSETS || /[#&]assets\b/.test(location.hash)) {
    [].forEach.call(root.querySelectorAll('[data-asset]'), function (e) { var b = e.closest('.shot') || e.parentNode; b.style.position = 'relative'; var l = document.createElement('span'); l.textContent = e.getAttribute('data-asset'); l.style.cssText = 'position:absolute;left:6px;top:6px;z-index:5;background:#ffe14d;color:#000;font:600 12px/1 monospace;padding:4px 6px'; b.appendChild(l); });
  }
  /* tabs (how it works steps, screens gallery) */
  function tabs(listSel, btnSel, panelSel, onCls) {
    var bs = [].slice.call(root.querySelectorAll(btnSel)), ps = [].slice.call(root.querySelectorAll(panelSel));
    function sel(i, focus) { bs.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; }); ps.forEach(function (p, j) { p.classList.toggle(onCls, j === i); }); if (focus) bs[i].focus(); }
    bs.forEach(function (b, i) { b.tabIndex = i === 0 ? 0 : -1; b.addEventListener('click', function () { sel(i); }); b.addEventListener('keydown', function (e) { var k = e.key, n = bs.length; if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); sel((i + 1) % n, true); } else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); sel((i + n - 1) % n, true); } else if (k === 'Home') { e.preventDefault(); sel(0, true); } else if (k === 'End') { e.preventDefault(); sel(n - 1, true); } }); });
  }
  tabs('.hs', '.hs button', '.hshot .pane', 'on');
  tabs('.tabs', '.tabs button', '.gal .gp', 'on');
  var pb = root.querySelector('#tm-play');
  if (pb) pb.addEventListener('click', function () {
    var v = M.video, box = root.querySelector('#tm-vid'), el;
    if (v.youtube) { el = document.createElement('iframe'); el.src = 'https://www.youtube-nocookie.com/embed/' + v.youtube + '?autoplay=1&rel=0'; el.allow = 'autoplay; encrypted-media; picture-in-picture'; el.allowFullscreen = true; el.title = 'TeamUp ' + M.name + ' walkthrough'; }
    else { el = document.createElement('video'); el.src = v.mp4; el.controls = true; el.autoplay = true; el.playsInline = true; }
    box.innerHTML = ''; box.appendChild(el);
  });
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = [].slice.call(root.querySelectorAll('.rv,.h2'));
  if (RM || !('IntersectionObserver' in window)) { targets.forEach(function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (e) { io.observe(e); });
  }
})();
