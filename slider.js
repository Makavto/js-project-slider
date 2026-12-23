const projects = [
  {
    name: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don\nLCD admiral',
    area: '81 m²',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'images/admiral.png',
    alt: 'Two armchairs beside a floor-to-ceiling window with dark curtains'
  },
  {
    name: 'Sochi Thieves',
    city: 'Sochi\nThieves',
    area: '105 m²',
    time: '4 months',
    cost: 'Upon request',
    image: 'images/thieves.png',
    alt: 'Dining area with blue chairs and a geometric accent wall'
  },
  {
    name: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don\nPatriotic',
    area: '93 m²',
    time: '3 months',
    cost: 'Upon request',
    image: 'images/patriotic.png',
    alt: 'Open-plan living room with floating shelves and a white media cabinet'
  }
];

const slider = document.querySelector('.projects');
const photo = slider.querySelector('.photo');
const links = slider.querySelector('.links');
const dots = slider.querySelector('.dots');
let current = 0;

function showSlide(index) {
  current = (index + projects.length) % projects.length;
  const project = projects[current];
  photo.src = project.image;
  photo.alt = project.alt;
  for (const field of ['city', 'area', 'time', 'cost']) {
    slider.querySelector('.' + field).textContent = project[field];
  }

  for (const group of [links, dots]) {
    Array.from(group.children).forEach((control, i) => {
      control.setAttribute('aria-current', String(i === current));
    });
  }
}

projects.forEach((project, index) => {
  const link = document.createElement('a');
  link.href = project.image;
  link.textContent = project.name;
  link.addEventListener('click', event => {
    event.preventDefault();
    showSlide(index);
  });
  links.append(link);

  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Show ' + project.name);
  dot.addEventListener('click', () => showSlide(index));
  dots.append(dot);
});

slider.querySelector('.prev').addEventListener('click', () => showSlide(current - 1));
slider.querySelector('.next').addEventListener('click', () => showSlide(current + 1));
slider.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
});

showSlide(0);
