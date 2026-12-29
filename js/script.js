/* =====================================================
   FATMATTA PORTFOLIO - JAVASCRIPT
   1. Your content (edit this part)
   2. Build the cards on the page
   3. Hamburger menu
   4. Scroll animations
   5. Active menu link
   ===================================================== */


/* =====================================================
   1. YOUR CONTENT - EDIT HERE
   ===================================================== */

// Skills: [icon, name]
const skills = [
  ['💻', 'Front-End Development'],
  ['🛡', 'Cybersecurity'],
  ['🕸', 'Networking'],
  ['📊', 'Data Analysis (Basic)']
];

// Projects: [title, description, GitHub link, Live Demo link]
// Replace each '#' with your real link.
// Screenshots go in assets/images/projects/project-1.jpg ... project-6.jpg
const projects = [
  ['Blog Post',              'A simple blog website.',          'https://github.com/phiaahgai/Blog-Post', 'https://blog-post1-gamma.vercel.app/'],

  ['Product Card',           'A product showcase card.',        'https://github.com/phiaahgai/ProjectTracker/tree/main/Task2%20-%20Product%20Card', 'https://product-card2-blush.vercel.app/'],

  ['Responsive Web Layout',  'A responsive website layout.',    'https://github.com/phiaahgai/ProjectTracker/tree/main/Task3%20-%20Responsive%20Webpage%20Layout', 'https://vercel.com/phiaah/responsive-webpage-layout3'],

  ['Quiz Application',       'A fun quiz web app.',             'https://github.com/phiaahgai/ProjectTracker/tree/main/Task4%20-%20Quiz%20Application', 'https://quiz-application4.vercel.app/'],

  ['To-Do List App',         'A simple task manager.',          'https://github.com/phiaahgai/ProjectTracker/tree/main/Task5%20-%20To-Do%20List%20App', 'https://to-do-list-app5.vercel.app/'],

  ['Company Landing Page',   'A modern company landing page.',  'https://github.com/phiaahgai/ProjectTracker/tree/main/Task6%20-%20Company%20Landing%20Page', 'https://company-landing-page6.vercel.app/']
];

// Certificates (images go in assets/images/certificates/certificate-1.jpg ... certificate-5.jpg)
const certs = [
  'Cisco Networking Essentials via Women in STEM',
  'Cisco Cybersecurity Essentials via Women in STEM',
  'AI for Web Development Workshop',
  'Women in Cloud and AI Bootcamp',
  'Digital Literacy and AI Usages' 
];


/* =====================================================
   2. BUILD THE CARDS ON THE PAGE
   ===================================================== */

// Short helper: finds one element on the page
const $ = (selector) => document.querySelector(selector);

// Helper: returns an <img> tag. If the file does not exist yet, the image removes itself
// and the coloured placeholder behind it stays visible.
function makeImage(src, alt) {
  return `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
}

// Skill boxes
$('#skillGrid').innerHTML = skills.map((skill, i) => `
  <div class="sk rv" style="--d:${i * 0.12}s">
    <i>${skill[0]}</i>${skill[1]}
  </div>
`).join('');

// Project cards (each one appears slightly after the previous one in its row)
$('#projectGrid').innerHTML = projects.map((project, i) => `
  <article class="pc rv" style="--d:${(i % 3) * 0.15}s">
    <div class="shot">
      ${project[0]} screenshot
      ${makeImage(`assets/images/projects/project-${i + 1}.jpg`, project[0] + ' screenshot')}
    </div>
    <div class="in">
      <b>${project[0]}</b>
      <p>${project[1]}</p>
      <div class="lk">
        <a href="${project[2]}" target="_blank" rel="noopener">⌥ View on GitHub</a>
        <a href="${project[3]}" target="_blank" rel="noopener">↗ Live Demo</a>
      </div>
    </div>
  </article>
`).join('');

// Certificate cards
$('#certGrid').innerHTML = certs.map((title, i) => `
  <figure class="cert rv" style="--d:${i * 0.12}s">
    <div class="shot">
      Certificate ${i + 1}
      ${makeImage(`assets/images/certificates/certificate-${i + 1}.jpg`, title)}
    </div>
    ${title}
  </figure>
`).join('');


/* =====================================================
   3. HAMBURGER MENU (tablet and mobile)
   ===================================================== */

const burger = $('#burger');
const menu = $('#menu');

// Opens (true) or closes (false) the menu
function setMenu(isOpen) {
  menu.classList.toggle('open', isOpen);                 // show/hide the menu
  burger.classList.toggle('open', isOpen);               // turns the icon into an X
  burger.setAttribute('aria-expanded', String(isOpen));  // tells screen readers the state
  document.body.style.overflow = isOpen ? 'hidden' : ''; // stops page scrolling behind the menu
}

// Click the hamburger: open if closed, close if open
burger.addEventListener('click', (event) => {
  event.stopPropagation(); // stops the "click outside" code below from closing it straight away
  setMenu(!menu.classList.contains('open'));
});

// Close the menu when any link inside it is clicked
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Close the menu when clicking anywhere outside it
document.addEventListener('click', (event) => {
  const clickedInside = menu.contains(event.target) || burger.contains(event.target);
  if (!clickedInside) {
    setMenu(false);
  }
});

// Close the menu with the Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
  }
});

// Close the menu if the screen becomes desktop-sized
window.addEventListener('resize', () => {
  if (window.innerWidth > 991) {
    setMenu(false);
  }
});


/* =====================================================
   4. SCROLL ANIMATIONS
   Every element with the class "rv" fades in
   when it enters the screen.
   ===================================================== */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');       // starts the animation
      revealObserver.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.rv').forEach((element) => {
  revealObserver.observe(element);
});


/* =====================================================
   5. ACTIVE MENU LINK
   Highlights the menu link of the section currently on screen.
   ===================================================== */

// All normal menu links (the "Let's Talk" button is excluded)
const navLinks = [...menu.querySelectorAll('a[href^="#"]:not(.talk)')];

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' }); // a section counts when it crosses the middle of the screen

navLinks.forEach((link) => {
  const section = $(link.getAttribute('href'));
  if (section) {
    sectionObserver.observe(section);
  }
});
