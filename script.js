const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project-card');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');

    const category = filter.dataset.filter;
    projects.forEach((project) => {
      const isVisible = category === 'all' || project.dataset.category === category;
      project.classList.toggle('hidden', !isVisible);
    });
  });
});

const revealTargets = document.querySelectorAll(
  '.section-heading, .about-grid, .skills-rail, .timeline-item, .project-card, .education-grid article'
);

revealTargets.forEach((target) => target.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((target) => observer.observe(target));

const galleryModal = document.querySelector('.image-modal');
const galleryImage = galleryModal?.querySelector('figure img');
const galleryCaption = galleryModal?.querySelector('figcaption');
const flowevenItems = Array.from(document.querySelectorAll('.floweven-gallery-thumb'));
const teraflowItems = Array.from(document.querySelectorAll('.teraflow-gallery-thumb'));
const femmicItems = Array.from(document.querySelectorAll('.femmic-gallery-thumb'));
const mtekItems = Array.from(document.querySelectorAll('.mtek-gallery-thumb'));
const researchItems = Array.from(document.querySelectorAll('.research-gallery-thumb')); 
const rovItems = Array.from(document.querySelectorAll('.rov-gallery-thumb'));
const obrItems = Array.from(document.querySelectorAll('.obr-gallery-thumb')); 
let galleryItems = flowevenItems;
let galleryIndex = 0;

function openGallery(index = 0) {
  if (!galleryModal || galleryItems.length === 0) return;
  galleryIndex = index;
  const item = galleryItems[galleryIndex];
  galleryImage.src = item.dataset.src;
  galleryImage.alt = item.querySelector('img').alt;
  galleryCaption.textContent = item.dataset.gallery;
  galleryModal.hidden = false;
  document.body.style.overflow = 'hidden';
  galleryModal.querySelector('.modal-close').focus();
}

function closeGallery() {
  if (!galleryModal) return;
  galleryModal.hidden = true;
  document.body.style.overflow = '';
}

function moveGallery(direction) {
  galleryIndex = (galleryIndex + direction + galleryItems.length) % galleryItems.length;
  openGallery(galleryIndex);
}

function openNamedGallery(items, index = 0) {
  galleryItems = items;
  openGallery(index);
}

flowevenItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(flowevenItems, index)));
document.querySelector('.gallery-expand')?.addEventListener('click', () => openNamedGallery(flowevenItems, 0));
teraflowItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(teraflowItems, index)));
document.querySelector('.teraflow-expand')?.addEventListener('click', () => openNamedGallery(teraflowItems, 0));
femmicItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(femmicItems, index)));
document.querySelector('.femmic-expand')?.addEventListener('click', () => openNamedGallery(femmicItems, 0));
mtekItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(mtekItems, index)));
document.querySelector('.mtek-expand')?.addEventListener('click', () => openNamedGallery(mtekItems, 0));
researchItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(researchItems, index)));
document.querySelector('.research-expand')?.addEventListener('click', () => openNamedGallery(researchItems, 0));
const robodelasItems = Array.from(document.querySelectorAll('.robodelas-gallery-thumb'));
robodelasItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(robodelasItems, index)));
document.querySelector('.robodelas-expand')?.addEventListener('click', () => openNamedGallery(robodelasItems, 0));
rovItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(rovItems, index)));
document.querySelector('.rov-expand')?.addEventListener('click', () => openNamedGallery(rovItems, 0));
obrItems.forEach((item, index) => item.addEventListener('click', () => openNamedGallery(obrItems, index)));
document.querySelector('.obr-expand')?.addEventListener('click', () => openNamedGallery(obrItems, 0));
document.querySelector('.modal-close')?.addEventListener('click', closeGallery);
document.querySelector('.modal-prev')?.addEventListener('click', () => moveGallery(-1));
document.querySelector('.modal-next')?.addEventListener('click', () => moveGallery(1));

galleryModal?.addEventListener('click', (event) => {
  if (event.target === galleryModal) closeGallery();
});

document.addEventListener('keydown', (event) => {
  if (!galleryModal || galleryModal.hidden) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') moveGallery(-1);
  if (event.key === 'ArrowRight') moveGallery(1);
});
