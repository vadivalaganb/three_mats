/*
  main.js - every feature is one small function.
  They all start at the bottom of this file.
*/

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rupees = amount => '₹' + amount.toLocaleString('en-IN');

// Creates one element with a class and text
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Marks one button in a group as chosen
function choose(buttons, chosen) {
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button === chosen)));
}

// "Kung fu" becomes "kungfu". Used for colours and filters.
const artKey = art => art.toLowerCase().replace(' ', '');

// 1. Header: shadow on scroll, phone menu, Classes list
function startHeader() {
  const header = document.querySelector('.site-header');
  const menuButton = header.querySelector('.menu-button');
  const menu = header.querySelector('.menu');
  const group = header.querySelector('.menu-group');
  const groupButton = group.querySelector('button');

  function setMenu(isOpen) {
    menu.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  }
  function setGroup(isOpen) {
    group.classList.toggle('is-open', isOpen);
    groupButton.setAttribute('aria-expanded', String(isOpen));
  }

  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  groupButton.addEventListener('click', () => setGroup(!group.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (!group.contains(event.target)) setGroup(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (group.classList.contains('is-open')) {
      setGroup(false);
      groupButton.focus();
    } else if (menu.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });

  const addShadow = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', addShadow, { passive: true });
  addShadow();
}

// Runs "action" once, the first time an element is scrolled into view
function whenSeen(elements, action) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      action(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  elements.forEach(element => observer.observe(element));
}

// 2. Cards slide up when they are scrolled into view
function startReveal() {
  if (calm) return;
  const hidden = [...document.querySelectorAll('.reveal')]
    .filter(element => element.getBoundingClientRect().top > window.innerHeight);
  hidden.forEach(element => element.classList.add('is-hidden'));
  whenSeen(hidden, element => element.classList.remove('is-hidden'));
}

// 3. Numbers count up
function startCounters() {
  if (calm) return;
  whenSeen(document.querySelectorAll('[data-count]'), element => {
    const end = Number(element.dataset.count);
    const startTime = performance.now();
    function frame(now) {
      const progress = Math.min(1, Math.max(0, now - startTime) / 1100);
      element.textContent = Math.round(end * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}

// 4. Timetable with one button for each day
function startTimetable(section) {
  const dayButtons = section.querySelector('.days');
  const list = section.querySelector('.classes');
  const onlyArt = section.dataset.only;           // "Karate" on the karate page
  const onlyGroup = section.dataset.group;        // "Children" on the kids page
  const isWanted = ([, art, group]) => (!onlyArt || art === onlyArt) && (!onlyGroup || group === onlyGroup);
  const days = Object.keys(SETTINGS.timetable).filter(day => SETTINGS.timetable[day].some(isWanted));

  function showDay(day, button) {
    choose(dayButtons.querySelectorAll('button'), button);
    list.replaceChildren();
    SETTINGS.timetable[day].filter(isWanted).forEach(([time, art, group]) => {
      const row = make('li', 'class-row');
      const link = make('a', 'text-link', 'Book');
      link.href = 'contact.html';
      link.setAttribute('aria-label', `Book ${art}, ${day} ${time}`);
      row.append(make('span', 'class-time', time), make('strong', '', art), make('span', '', group), link);
      list.append(row);
    });
  }

  days.forEach(day => {
    const button = make('button', '', day);
    button.type = 'button';
    button.addEventListener('click', () => showDay(day, button));
    dayButtons.append(button);
  });

  // Open today first. If there is no class today, open the first day.
  const today = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];
  const index = Math.max(0, days.indexOf(today));
  showDay(days[index], dayButtons.children[index]);
}

// 5. The whole week, with a filter (timetable.html)
function startWeek(section) {
  const week = section.querySelector('.week');
  const buttons = section.querySelectorAll('[data-filter]');

  for (const [day, classes] of Object.entries(SETTINGS.timetable)) {
    const column = make('div');
    const list = make('ul');
    classes.forEach(([time, art, group]) => {
      const item = make('li');
      item.dataset.art = artKey(art);
      item.dataset.group = group;
      item.append(make('span', '', time), make('strong', '', art), make('span', '', group));
      list.append(item);
    });
    column.append(make('h3', '', day), list);
    week.append(column);
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    choose(buttons, button);
    week.querySelectorAll('li').forEach(item => {
      const matches = filter === 'all' || item.dataset.art === filter || item.dataset.group === filter;
      item.classList.toggle('is-faded', !matches);
    });
  }));
}

// 6. Fees: monthly, quarterly or yearly
function startFees(section) {
  const buttons = section.querySelectorAll('[data-period]');
  const months = { monthly: 1, quarterly: 3, yearly: 12 };
  const words = { monthly: 'per month', quarterly: 'for 3 months', yearly: 'for 12 months' };

  function show(period) {
    section.querySelectorAll('[data-plan]').forEach(card => {
      const fees = SETTINGS.fees[card.dataset.plan];
      const saving = fees.monthly * months[period] - fees[period];
      card.querySelector('.price').textContent = rupees(fees[period]);
      card.querySelector('.price-time').textContent = words[period];
      card.querySelector('.saving').textContent = saving > 0 ? `You save ${rupees(saving)}` : 'Pay for longer and save';
    });
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    choose(buttons, button);
    show(button.dataset.period);
  }));
  show('monthly');
}

// 7. Gallery: click a photo to see it large
function startGallery(gallery) {
  const photos = [...gallery.querySelectorAll('img')];
  const viewer = document.querySelector('.viewer');
  const large = viewer.querySelector('img');
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    large.src = photos[current].dataset.large;
    large.alt = photos[current].alt;
  }

  photos.forEach((photo, index) => photo.parentElement.addEventListener('click', () => {
    show(index);
    viewer.showModal();
  }));
  viewer.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  viewer.querySelector('[data-back]').addEventListener('click', () => show(current - 1));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
}

// 8. Contact form: opens WhatsApp with the message already written
function startForm(form) {
  const note = form.querySelector('.form-note');
  const { name, phone, art, plan, message } = form.elements;

  // contact.html#one opens the form with that plan chosen
  const planFromLink = window.location.hash.slice(1);
  if (SETTINGS.fees[planFromLink]) plan.value = planFromLink;

  function check(field, isFine) {
    field.setAttribute('aria-invalid', String(!isFine));
    document.getElementById(field.getAttribute('aria-describedby')).hidden = isFine;
    return isFine;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const results = [
      check(name, name.value.trim().length >= 2),
      check(phone, /^\+?[0-9 ]{10,16}$/.test(phone.value.trim())),
      check(art, art.value !== '')
    ];
    if (results.includes(false)) {
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    note.hidden = false;
    if (!SETTINGS.whatsapp) {
      note.textContent = 'Demo site: nothing was sent. Add your WhatsApp number in js/settings.js to switch this on.';
      return;
    }
    const text = [
      'Hello, I would like to book a free class.',
      `Name: ${name.value.trim()}`,
      `Phone: ${phone.value.trim()}`,
      `Class: ${art.value}`,
      `Plan: ${plan.selectedOptions[0].textContent}`,
      message.value.trim()
    ].filter(Boolean).join('\n');
    note.textContent = 'Opening WhatsApp. Press send there to finish.';
    window.location.href = `https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(text)}`;
  });
}

// 9. WhatsApp button in the corner. It opens the contact page until a number is set.
function startWhatsapp() {
  const button = document.querySelector('.whatsapp');
  if (button && SETTINGS.whatsapp) button.href = `https://wa.me/${SETTINGS.whatsapp}`;
}

// Start everything that exists on this page
startHeader();
startReveal();
startCounters();
startWhatsapp();
document.querySelectorAll('.timetable').forEach(startTimetable);
document.querySelectorAll('.full-week').forEach(startWeek);
document.querySelectorAll('.fees').forEach(startFees);
document.querySelectorAll('.gallery').forEach(startGallery);
document.querySelectorAll('.contact-form').forEach(startForm);
