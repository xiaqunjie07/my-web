const track = document.querySelector('.photo-track');
const left = document.querySelector('.photo-arrow--left');
const right = document.querySelector('.photo-arrow--right');
const step = () => Math.min(track.clientWidth * .8, 680);
left.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
right.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

let dragging = false;
let startX = 0;
let startScroll = 0;
track.addEventListener('pointerdown', (event) => {
  dragging = true;
  startX = event.clientX;
  startScroll = track.scrollLeft;
  track.setPointerCapture(event.pointerId);
  track.classList.add('is-dragging');
});
track.addEventListener('pointermove', (event) => {
  if (dragging) track.scrollLeft = startScroll - (event.clientX - startX);
});
track.addEventListener('pointerup', () => { dragging = false; track.classList.remove('is-dragging'); });
track.addEventListener('pointercancel', () => { dragging = false; track.classList.remove('is-dragging'); });

const revealItems = document.querySelectorAll('.spread-intro, .photo-card, blockquote, .about');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach((item) => observer.observe(item));

const flowerScene = document.querySelector('.flower-scene');
flowerScene.addEventListener('click', () => {
  const isOpen = flowerScene.classList.toggle('is-open');
  flowerScene.setAttribute('aria-expanded', String(isOpen));
});
flowerScene.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') flowerScene.click();
});

document.querySelector('.page-turn--next').addEventListener('click', (event) => {
  event.stopPropagation();
  document.querySelector('#group-three').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.page-turn--back').addEventListener('click', (event) => {
  event.stopPropagation();
  document.querySelector('#group-two').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.group-three-next').addEventListener('click', () => {
  document.querySelector('#group-four').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.page-four-back').addEventListener('click', () => {
  document.querySelector('#group-three').scrollIntoView({ behavior: 'smooth' });
});

const motionControl = document.querySelector('.motion-layer--two');
const motionNoteOne = document.querySelector('.motion-layer--one .motion-note');
const motionNoteTwo = document.querySelector('.motion-layer--two .motion-note');
const motionNoteThree = document.querySelector('.motion-note--third');
let motionStep = 0;
motionControl.addEventListener('click', () => {
  motionStep = (motionStep + 1) % 4;
  motionNoteOne.classList.toggle('is-visible', motionStep === 1);
  motionNoteTwo.classList.toggle('is-visible', motionStep === 2);
  motionNoteThree.classList.toggle('is-visible', motionStep === 3);
  motionControl.setAttribute('aria-expanded', String(motionStep !== 0));
});

document.querySelectorAll('.pair-toggle').forEach((pair) => {
  let pairStep = 0;
  pair.addEventListener('click', () => {
    pairStep = (pairStep + 1) % 3;
    pair.classList.toggle('photo-visible', pairStep >= 1);
    pair.classList.toggle('note-visible', pairStep === 2);
    pair.classList.toggle('is-open', pairStep > 0);
    pair.setAttribute('aria-expanded', String(pairStep > 0));
  });
});
