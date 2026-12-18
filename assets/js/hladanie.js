// Vyhľadávanie cez Fuse.js: ignoruje diakritiku, znesie preklepy ("kolac", "tvarohvé").
// Viac slov = recept musí obsahovať všetky (rozšírené vyhľadávanie Fuse).
import Fuse from '../vendor/fuse/fuse.min.mjs';

const vstup = document.getElementById('q');
const vysledky = document.getElementById('vysledky');
const prehlad = document.getElementById('prehlad');
const pocet = document.getElementById('pocet');
const povodnyPocet = pocet.textContent;
let fuse = null;

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

fetch(window.SEARCH_URL)
  .then((r) => r.json())
  .then((recepty) => {
    fuse = new Fuse(recepty, {
      keys: [
        { name: 'nazov', weight: 3 },
        { name: 'tagy', weight: 2 },
        { name: 'kategoria', weight: 1 },
        { name: 'text', weight: 1 }
      ],
      ignoreDiacritics: true,
      ignoreLocation: true,
      useExtendedSearch: true,
      threshold: 0.3,
      minMatchCharLength: 2
    });
    const q = new URLSearchParams(location.search).get('q');
    if (q) vstup.value = q;
    hladaj();
  });

function hladaj() {
  const q = vstup.value.trim();
  if (!q || !fuse) {
    vysledky.hidden = true; prehlad.hidden = false; pocet.textContent = povodnyPocet;
    return;
  }
  const najdene = fuse.search(q);
  vysledky.innerHTML = najdene.map(({ item }) =>
    `<li><a href="${escape(item.url)}">${escape(item.nazov)}</a> <small>${escape(item.kategoria)}</small></li>`
  ).join('');
  pocet.textContent = najdene.length ? `Nájdené: ${najdene.length}` : 'Nič sa nenašlo';
  vysledky.hidden = false; prehlad.hidden = true;
}

vstup.addEventListener('input', hladaj);
