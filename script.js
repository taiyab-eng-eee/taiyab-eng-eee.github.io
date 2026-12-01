const projects = {
  motion: {
    category: 'SENSING · DISPLAY', title: 'Motion, made visible.',
    text: 'A breadboard prototype that connects a motion sensor to an LCD. In the recorded demonstration, the display changes between “Motion Detected! LED Blinking” and “No Motion”. The photographs show the wiring, controller, sensor and display at the bench.',
    tags: ['Motion sensing', 'LCD feedback', 'Breadboard assembly'],
    media: [
      { type: 'video', file: 'motion-demo.mp4', poster: 'motion-demo-poster.webp', caption: 'Motion detection and LCD demonstration.' },
      { type: 'image', file: 'lcd-prototype.webp', caption: 'The sensor, controller and LCD connected on the workbench.' },
      { type: 'video', file: 'motion-demo-alternate.mp4', poster: 'motion-demo-alternate-poster.webp', caption: 'An alternate version of the supplied motion detection clip.' }
    ]
  },
  robot: {
    category: 'ROBOTICS · HARDWARE', title: 'Built to get moving.',
    text: 'A wheeled robot platform assembled with a chassis, DC gear motors, circuit boards and a breadboard. The photograph gives a close-up view of the component layout and interconnections while the build is being put together.',
    tags: ['Wheeled platform', 'DC motors', 'Hardware assembly'],
    media: [{ type: 'image', file: 'robot-car.webp', caption: 'Wheeled robot prototype and its wired electronics.' }]
  },
  ultrasonic: {
    category: 'SENSING · PROTOTYPING', title: 'A sense of distance.',
    text: 'An ultrasonic sensing assembly with the sensor mounted on a small servo. Two views show the front-facing sensor and the breadboard connections to the controller. This is a look at the physical build and component arrangement.',
    tags: ['Ultrasonic sensor', 'Micro servo', 'Sensor interfacing'],
    media: [
      { type: 'image', file: 'ultrasonic-front.webp', caption: 'The ultrasonic transducers mounted above a blue micro servo.' },
      { type: 'image', file: 'ultrasonic-bench.webp', caption: 'A wider view of the controller, wiring and breadboard.' }
    ]
  },
  oled: {
    category: 'ELECTRONICS · DISPLAY', title: 'Small screen. Real circuits.',
    text: 'A compact breadboard assembly with a small illuminated OLED display and a microcontroller. The close-up captures the real wiring behind the interface, with the display powered on alongside the surrounding components.',
    tags: ['OLED display', 'Microcontroller', 'Breadboard wiring'],
    media: [{ type: 'image', file: 'oled-prototype.webp', caption: 'The illuminated display and densely wired breadboard prototype.' }]
  },
  relay: {
    category: 'ELECTRONICS · INTERFACING', title: 'Making the connections.',
    text: 'A prototype combining a sensor module, relay, controller and two-cell battery holder. This photograph documents how the modules and power supply come together during assembly.',
    tags: ['Sensor module', 'Relay module', 'Battery supply'],
    media: [{ type: 'image', file: 'relay-prototype.webp', caption: 'Sensor and relay modules connected alongside the battery holder.' }]
  },
  fan: {
    category: 'ELECTRONICS · ASSEMBLY', title: 'Beyond the breadboard.',
    text: 'A fan-based prototype with electronic modules and tubing mounted on a green base. The walkthrough shows the assembly up close, while the photos capture a shared moment around the build.',
    tags: ['Fan assembly', 'Mounted electronics', 'Project walkthrough'],
    media: [
      { type: 'video', file: 'fan-build-demo.mp4', poster: 'fan-build-demo-poster.webp', caption: 'A walkthrough of the fan, mounted electronics and tubing.' },
      { type: 'image', file: 'build-together.webp', caption: 'Working together around the assembled prototype.' },
      { type: 'image', file: 'workbench-team.webp', caption: 'Another moment from the same build session.' }
    ]
  }
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }
menuButton.addEventListener('click', () => { const open = !navigation.classList.contains('open'); navigation.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.nav-wrap')) closeMenu(); });
window.matchMedia('(min-width: 651px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  const selection = button.dataset.filter;
  filters.forEach(filter => { const active = filter === button; filter.classList.toggle('active', active); filter.setAttribute('aria-pressed', String(active)); });
  let count = 0;
  cards.forEach(card => { card.hidden = selection !== 'all' && card.dataset.category !== selection; if (!card.hidden) count++; });
  document.querySelector('#filter-status').textContent = `Showing ${count} ${selection === 'all' ? '' : selection + ' '}project${count === 1 ? '' : 's'}.`;
}));

const dialog = document.querySelector('#project-dialog');
const content = document.querySelector('#dialog-content');
let previousFocus;
function el(tag, className, text) { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node; }
function openProject(key) {
  const project = projects[key]; if (!project) return;
  previousFocus = document.activeElement;
  document.querySelectorAll('video').forEach(video => video.pause());
  content.replaceChildren();
  content.append(el('p', 'eyebrow', project.category));
  const title = el('h2', '', project.title); title.id = 'dialog-title'; content.append(title, el('p', '', project.text));
  const tags = el('div', 'detail-tags'); project.tags.forEach(tag => tags.append(el('span', '', tag))); content.append(tags);
  project.media.forEach(item => {
    const figure = el('figure', 'detail-media');
    if (item.type === 'image') {
      const image = el('img'); image.src = `assets/${item.file}`; image.alt = item.caption; image.loading = 'lazy'; figure.append(image);
    } else {
      const video = el('video'); video.controls = true; video.playsInline = true; video.preload = 'none'; video.poster = `assets/${item.poster}`; video.setAttribute('aria-label', item.caption);
      const source = el('source'); source.src = `assets/${item.file}`; source.type = 'video/mp4'; video.append(source); figure.append(video);
    }
    const caption = el('figcaption', '', item.caption + ' ');
    const link = el('a', '', item.type === 'image' ? 'Open photo' : 'Open video'); link.href = `assets/${item.file}`; link.target = '_blank'; link.rel = 'noopener noreferrer'; caption.append(link); figure.append(caption); content.append(figure);
  });
  dialog.showModal(); dialog.scrollTop = 0; document.body.classList.add('modal-open');
}
cards.forEach(card => card.addEventListener('click', () => openProject(card.dataset.project)));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { const bounds = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close(); });
dialog.addEventListener('close', () => { dialog.querySelectorAll('video').forEach(video => video.pause()); document.body.classList.remove('modal-open'); previousFocus?.focus({ preventScroll: true }); });
document.addEventListener('play', event => { if (event.target.tagName === 'VIDEO') document.querySelectorAll('video').forEach(video => { if (video !== event.target) video.pause(); }); }, true);
