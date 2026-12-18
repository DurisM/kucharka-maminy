// Zvýraznenie neistých miest [?] a galéria fotiek (PhotoSwipe: zväčšovanie prstami, posúvanie).
import PhotoSwipeLightbox from '../vendor/photoswipe/photoswipe-lightbox.esm.min.js';

const text = document.querySelector('.recept .text');
if (text) {
  text.innerHTML = text.innerHTML.replace(/\[\?\]/g,
    '<mark class="neiste" title="Neisté, porovnaj s fotkou">[?]</mark>');
}

const lightbox = new PhotoSwipeLightbox({
  gallery: '#galeria',
  children: 'a.foto',
  pswpModule: () => import('../vendor/photoswipe/photoswipe.esm.min.js'),
  initialZoomLevel: 'fit',
  secondaryZoomLevel: 1,   // dvojklik / ťuknutie = plná veľkosť
  maxZoomLevel: 3,
  bgOpacity: 1,
  closeTitle: 'Zavrieť',
  zoomTitle: 'Priblížiť',
  arrowPrevTitle: 'Predchádzajúca',
  arrowNextTitle: 'Ďalšia',
  errorMsg: 'Fotku sa nepodarilo načítať.'
});
lightbox.init();
