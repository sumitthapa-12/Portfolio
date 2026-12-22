'use strict';

/* ===== EDIT YOUR CONTENT HERE ===== */
const DATA = {
  // Replace the [placeholders]. Leave links as '' until you have them.
  profile: {
    name: '[Your Full Name]',
    title: 'International Education Consultancy Professional',
    email: '',      // 'you@example.com'
    phone: '',      // '+97798XXXXXXXX'
    whatsapp: '',   // digits only with country code: '97798XXXXXXXX'
    linkedin: '',   // full https:// profile address
    facebook: '',
    location: 'Nepal'
  },
  // Company website: add once you have confirmed it
  companyUrl: '',
  nav: ['home:Home', 'about:About Me', 'experience:Experience', 'expertise:Expertise', 'achievements:Achievements',
    'institutions:Institutions', 'education:Education', 'skills:Skills', 'contact:Contact'],
  positions: ['Documentation Officer', 'Administration Officer', 'GS Officer', 'IT Support'],
  duties: ['Student counselling', 'University and college applications', 'Complete student documentation', 'GS statement preparation',
    'Australian student admission process', 'Offer acceptance and CoE processing', 'Student visa documentation and lodgement',
    'New Zealand admission procedures', 'AIP application process', 'FTS account preparation',
    'IT support and office technology management', 'Documentation workflow optimisation'],
  stats: [
    { value: 4000, suffix: '+', label: 'Students handled' },
    { value: 2800, prefix: '~', label: 'Visa grants (approximate)' },
  ],
  // [icon, title, points separated by ';']
  expertise: [
    ['chat', 'Student Counselling', 'Student profile assessment;Course and university guidance;Understanding student requirements;Admission pathway guidance;Application preparation'],
    ['send', 'University and College Applications', 'University application submissions;College application submissions;Application form preparation;Document checking;Offer letter follow-ups;Offer acceptance procedures'],
    ['cap', 'Australian Student Applications', 'Student counselling;University and college applications;Complete documentation;Genuine Student (GS) applications;Offer acceptance;Confirmation of Enrolment (CoE) processes;Visa application preparation'],
    ['globe', 'New Zealand Student Applications', 'Admission application procedures;Documentation preparation;Approval in Principle (AIP) process;Funds Transfer Scheme (FTS) account preparation;Supporting financial documentation'],
    ['file', 'Complete Student Documentation', 'Passport documentation;Academic documentation;Financial documentation;Source-of-funds documentation;Police report;No Objection Certificate (NOC);Education loan documentation;Medical examination procedures;Biometrics procedures;Raw documents through to visa file preparation'],
    ['screen', 'IT Support and Office Workflow Optimisation', 'Identifying useful office software;Finding suitable websites and online tools;Digital documentation workflows;File management and organisation;Improving office productivity;Reducing repetitive manual work;Selecting tools that save documentation time']
  ],
  majorSkills: [
    ['chat', 'Communication Skills', 'Effective communication with students, parents, institutions, and colleagues.'],
    ['cap', 'Student Conversion and Counselling', 'Understanding student requirements, explaining suitable study pathways, and guiding prospective students through the admission process.'],
    ['gauge', 'Pressure Handling', 'Ability to manage multiple student applications, deadlines, and documentation responsibilities under pressure.'],
    ['clock', 'Overtime Flexibility', 'Willingness to work additional hours when necessary to meet important deadlines and operational requirements.']
  ],
  extraSkills: [['camera', 'Cinematic Videography'], ['send', 'Digital Marketing'], ['chat', 'Social Media Marketing'], ['file', 'Content Strategy'], ['screen', 'Video Editing'], ['drop', 'Color Grading'], ['camera', 'Video Marketing']],
  languages: [['Nepali', 'Native / Fluent'], ['German', 'A1 (Beginner)']],
  // [name, website, logo file name in assets/universities/]
  universities: {
    Australia: [
      ['University of Notre Dame Australia', 'https://www.notredame.edu.au/', 'notre-dame'],
      ['Victoria University', 'https://www.vu.edu.au/', 'victoria-university'],
      ['University of Newcastle', 'https://www.newcastle.edu.au/', 'newcastle'],
      ['University of Tasmania', 'https://www.utas.edu.au/', 'tasmania'],
      ['University of Wollongong', 'https://www.uow.edu.au/', 'wollongong'],
      ['University of New England', 'https://www.une.edu.au/', 'new-england'],
      ['University of the Sunshine Coast', 'https://www.usc.edu.au/', 'sunshine-coast']
    ],
    'New Zealand': [
      ['Future Skills Academy', 'https://www.futureskills.co.nz/', 'future-skills'],
      ['Ara Institute of Canterbury', 'https://www.ara.ac.nz/', 'ara'],
      ['Lincoln University', 'https://www.lincoln.ac.nz/', 'lincoln'],
      ['Massey University', 'https://www.massey.ac.nz/', 'massey'],
      ['University of Canterbury', 'https://www.canterbury.ac.nz/', 'canterbury'],
      ['Unitec', 'https://www.unitec.ac.nz/', 'unitec'],
      ['Southern Institute of Technology', 'https://www.sit.ac.nz/', 'sit'],
      ['Eastern Institute of Technology', 'https://www.eit.ac.nz/', 'eit']
    ]
  },
  schools: [
    // Add each official website after confirming it
    { name: 'Vidhya Sanskar Secondary School', url: '', years: '2017–2019', award: 'Grade XII / Plus Two' },
    { name: 'SchEMS', url: '', years: '2019–2025', award: 'Bachelor of Computer Application (BCA)' }
  ]
};

/* 24x24 line icons */
const ICONS = {
  chat: 'M4 5h16v11H9l-5 4z', send: 'M3 11l18-8-8 18-2-8z', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18', file: 'M6 3h8l4 4v14H6zM9 12h6M9 16h6',
  screen: 'M3 4h18v12H3zM8 20h8M12 16v4', gauge: 'M4 18a9 9 0 1116 0M12 14l4-5', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  camera: 'M3 7h12v10H3zM15 11l6-4v10l-6-4', drop: 'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', phone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c-9 2-18-7-16-16', pin: 'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 7a2 2 0 100 4 2 2 0 000-4'
};
const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

/* ===== Helpers ===== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const render = (selector, items, template) => { $(selector).innerHTML = items.map(template).join(''); };
const external = 'target="_blank" rel="noopener noreferrer"';
const isSet = (v) => Boolean(v) && !v.startsWith('[');
const initials = (name) => name.split(' ').filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join('').slice(0, 4);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ===== Render content ===== */
const links = (item) => { const [id, label] = item.split(':'); return `<a href="#${id}">${label}</a>`; };
render('#nav', DATA.nav, links);
render('#footerNav', DATA.nav, links);
$$('[data-bind]').forEach((el) => { el.textContent = DATA.profile[el.dataset.bind]; });
$('#year').textContent = new Date().getFullYear();

const listItem = (text) => `<li>${text}</li>`;
render('#positions', DATA.positions, listItem);
render('#duties', DATA.duties, listItem);
render('#expertCards', DATA.expertise, ([i, t, list]) => `<article class="card">${icon(i)}<h3>${t}</h3><ul>${list.split(';').map(listItem).join('')}</ul></article>`);
render('#majorSkills', DATA.majorSkills, ([i, t, d]) => `<article class="card">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`);
render('#extraSkills', DATA.extraSkills, ([i, t]) => `<li>${icon(i)}${t}</li>`);
render('#langs', DATA.languages, ([n, l]) => `<article class="card"><h3>${n}</h3><p>${l}</p></article>`);
render('#stats', DATA.stats, (s) => `<div><strong data-count="${s.value}" data-prefix="${s.prefix || ''}" data-suffix="${s.suffix || ''}">${s.prefix || ''}${s.value.toLocaleString('en-US')}${s.suffix || ''}</strong>${s.label}</div>`);
render('#uniGroups', Object.entries(DATA.universities), ([country, list]) => `<h3>${country}</h3><div class="grid">${list.map(([name, url, file]) =>
  `<a class="card reveal" href="${url}" ${external} aria-label="${name}, ${country} (opens in a new tab)">
     <span class="logo" data-fallback="${initials(name)}"><img src="assets/universities/${file}.png" alt="${name} logo" width="180" height="70" loading="lazy"></span>
     <h3>${name}</h3><p>${country}</p><small>Visit official website</small></a>`).join('')}<div class="card"><h3>And Many More</h3><p>${country}</p></div></div>`);
render('#schools', DATA.schools, (s) => `<li><h3>${s.url ? `<a href="${s.url}" ${external}>${s.name}</a>` : s.name}</h3><p>${s.award}<br>${s.years}</p></li>`);

/* Show fallback text when a photo or logo file is missing */
$$('[data-fallback] img').forEach((img) => {
  const fail = () => img.parentElement.classList.add('missing');
  img.addEventListener('error', fail);
  if (img.complete && !img.naturalWidth && img.loading !== 'lazy') fail();
});

/* Company link and contact options (only filled values become links) */
if (DATA.companyUrl) Object.assign($('[data-company]'), { href: DATA.companyUrl, target: '_blank', rel: 'noopener noreferrer' });
const { email, phone, whatsapp, linkedin, facebook, location: place } = DATA.profile;
render('#details', [
  ['mail', 'Email', email, `mailto:${email}`],
  ['phone', 'Phone', phone, `tel:${phone.replace(/\s/g, '')}`],
  ['chat', 'WhatsApp', whatsapp && `+${whatsapp}`, `https://wa.me/${whatsapp}`],
  ['send', 'LinkedIn', linkedin && 'View profile', linkedin],
  ['pin', 'Location', place, '']
], ([i, label, value, url]) => {
  const inner = `${icon(i)}<h3>${label}</h3><p>${value || `[Add your ${label}]`}</p>`;
  return value && url ? `<a class="card" href="${url}" ${url.startsWith('http') ? external : ''}>${inner}</a>` : `<div class="card">${inner}</div>`;
});
render('#social', [['LinkedIn', linkedin], ['Facebook', facebook]].filter(([, u]) => u), ([n, u]) => `<a href="${u}" ${external}>${n}</a>`);

/* CV buttons: explain instead of downloading an error page if the PDF is missing */
fetch('assets/cv/my-cv.pdf', { method: 'HEAD' }).then((res) => {
  if (res.ok) return;
  $$('a.cv').forEach((a) => {
    a.removeAttribute('download');
    a.addEventListener('click', (e) => { e.preventDefault(); a.textContent = 'CV not available yet'; });
  });
}).catch(() => {}); // Opened as a local file: keep the normal link

/* ===== Mobile menu ===== */
const menu = $('.menu');
const nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

/* ===== Observers: active link, reveal, counters ===== */
function observe(elements, callback, options, once = true) {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    callback(e.target);
    if (once) io.unobserve(e.target);
  }), options);
  elements.forEach((el) => io.observe(el));
}

observe($$('main section'), (section) => {
  const link = $(`#nav a[href="#${section.id}"]`);
  if (!link) return;
  $$('#nav a').forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
  link.classList.add('active');
  link.setAttribute('aria-current', 'true');
}, { rootMargin: '-40% 0px -55% 0px' }, false);

if ('IntersectionObserver' in window && !reducedMotion) {
  $$('.card').forEach((el) => el.classList.add('reveal'));
  observe($$('.reveal'), (el) => {
    el.classList.add('show');
    // Remove reveal classes afterwards so hover effects work normally
    setTimeout(() => el.classList.remove('reveal', 'show'), 700);
  }, { threshold: 0.1 });

  observe($$('[data-count]'), (el) => {
    const { count, prefix, suffix } = el.dataset;
    let start;
    const tick = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / 1400, 1);
      el.textContent = prefix + Math.round(count * progress).toLocaleString('en-US') + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
} else {
  $$('.reveal').forEach((el) => el.classList.remove('reveal'));
}

/* ===== Back to top ===== */
addEventListener('scroll', () => { $('.top').hidden = scrollY < 600; }, { passive: true });

