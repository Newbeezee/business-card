const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

burger.addEventListener('click', function (event) {
  event.stopPropagation();
  menu.classList.toggle('open');
});

menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('open');
  });
});

document.addEventListener('click', function (event) {
  if (!menu.contains(event.target) && !burger.contains(event.target)) {
    menu.classList.remove('open');
  }
});

window.addEventListener('resize', function () {
  if (window.innerWidth > 768) {
    menu.classList.remove('open');
  }
});


const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML =
  '<div class="lightbox-inner">' +
    '<button class="lightbox-close" aria-label="Закрыть">&times;</button>' +
    '<img class="lightbox-img" src="" alt="Просмотр работы">' +
  '</div>';
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('.lightbox-img');
const closeBtn = lightbox.querySelector('.lightbox-close');

function openImage(container) {
  const img = container.querySelector('img');
  if (!img) return;
  lightboxImg.src = img.src;
  lightbox.classList.add('open');
}

document.querySelectorAll('.works-grid .work, .portrait').forEach(function (item) {
  item.style.cursor = 'pointer';
  item.addEventListener('click', function () {
    openImage(item);
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
}

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', function (event) {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') closeLightbox();
});
