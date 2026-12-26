const opening = document.getElementById('opening');
const profiles = document.getElementById('profiles');
const main = document.querySelector('main');
const header = document.querySelector('.topbar');
const nav = header.querySelector('nav');
const menu = header.querySelector('.menu');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let introTimer;
let profileOpen = true;
function setBackgroundInert(value) {
  main.inert = value;
  header.inert = value;
}
function finishIntro() {
  clearTimeout(introTimer);
  opening.classList.add('done');
  document.body.classList.add('profile-ready');
}
function showProfiles() {
  finishIntro();
  profileOpen = true;
  document.body.classList.remove('entered');
  document.body.classList.add('locked');
  profiles.classList.remove('dismissed');
  profiles.inert = false;
  setBackgroundInert(true);
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
const views = {
  personal: ['▶  Explore projects','#projects','View résumé ↗','#resume',['about','journey','skills','projects','resume']],
  recruiter: ['▶  View résumé','#resume','Explore projects ↗','#projects',['resume','journey','about','projects','skills']],
  developer: ['▶  Explore skills','#skills','View projects ↗','#projects',['skills','projects','about','journey','resume']],
  creative: ['▶  View showcase','#projects','About me ↗','#about',['projects','about','skills','journey','resume']]
};
function enterPortfolio(view = 'personal') {
  const config = views[view] || views.personal;
  const actions = document.querySelectorAll('.hero-actions a');
  actions[0].textContent = config[0]; actions[0].href = config[1];
  actions[1].textContent = config[2]; actions[1].href = config[3];
  document.querySelectorAll('[data-chapter]').forEach(card => {
    card.style.order = config[4].indexOf(card.dataset.chapter);
  });
  document.querySelector('.shelf-track').scrollLeft = 0;
  finishIntro();
  profileOpen = false;
  profiles.classList.add('dismissed');
  profiles.inert = true;
  document.body.classList.remove('locked');
  setBackgroundInert(false);
  window.scrollTo({top:0,behavior:'instant'});
  document.body.classList.remove('entered');
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('entered')));
  try { sessionStorage.setItem('portfolio-view',view); } catch {}
  history.replaceState(null,'',location.href.split('#')[0]);
}
document.querySelectorAll('[data-enter]').forEach(button => button.addEventListener('click', () => enterPortfolio(button.dataset.view)));
document.querySelector('.opening-skip').addEventListener('click',finishIntro);
document.querySelector('.switch-profile').addEventListener('click',showProfiles);
const mobileSwitch = document.createElement('button');
mobileSwitch.className = 'mobile-switch';
mobileSwitch.textContent = 'Switch profile';
mobileSwitch.addEventListener('click',showProfiles);
nav.append(mobileSwitch);
document.body.classList.add('locked');
setBackgroundInert(true);
if (location.hash && location.hash !== '#home' && document.getElementById(location.hash.slice(1))) {
  finishIntro();
  profiles.classList.add('dismissed');
  profiles.inert = true;
  profileOpen = false;
  document.body.classList.remove('locked');
  setBackgroundInert(false);
  document.body.classList.add('entered');
} else if (reduceMotion) {
  finishIntro();
} else {
  introTimer = setTimeout(finishIntro,3600);
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}));
document.querySelectorAll('[data-skill]').forEach((button,i) => {
  button.setAttribute('aria-pressed',String(i === 0));
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-skill]').forEach(b => {
      b.classList.toggle('active',b === button);
      b.setAttribute('aria-pressed',String(b === button));
    });
    document.querySelectorAll('[data-panel]').forEach(panel => { panel.hidden = panel.dataset.panel !== button.dataset.skill; });
  });
});
const dialog = document.getElementById('project-dialog');
document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => {
  const template = document.getElementById('project-' + card.dataset.project);
  dialog.querySelector('.dialog-content').replaceChildren(template.content.cloneNode(true));
  dialog.showModal();
}));
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-chapter]').forEach((card,i) => card.dataset.number = '0' + (i+1));
if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),{threshold:.08});
  document.querySelectorAll('.section > h2, .about-grid, .skills-layout, .timeline, .credentials, .project-grid, .shelf-heading, .shelf-track').forEach(el => {
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });
}
const progress = document.createElement('div');
progress.className = 'reading-progress';
document.body.append(progress);
const sections = [...document.querySelectorAll('main > section[id]')];
let ticking = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  header.classList.toggle('scrolled',scrollY > 30);
  if (!reduceMotion && scrollY < innerHeight) {
    document.querySelector('.hero-image').style.setProperty('--portrait-shift',Math.min(scrollY * .15,70) + 'px');
  }
  let current = 'home';
  sections.forEach(section => { if (section.getBoundingClientRect().top < innerHeight * .36) current = section.id; });
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('current',a.hash === '#' + current));
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
},{passive:true});
updateScroll();
