// Vyhľadávanie cez Fuse.js: ignoruje diakritiku, znesie preklepy ("kolac", "tvarohvé").
// Viac slov = recept musí obsahovať všetky (rozšírené vyhľadávanie Fuse).
// Výsledky sa ukazujú ako rozbaľovací zoznam pod poľom; šípky, Enter a Esc fungujú.
import Fuse from '../vendor/fuse/fuse.min.mjs';

const vstup = document.getElementById('q');
const rozbal = document.getElementById('rozbal');
const vysledky = document.getElementById('vysledky');
const pocet = document.getElementById('pocet-vysledkov');
let fuse = null;
let aktivny = -1;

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
    if (vstup.value.trim()) hladaj();
  });

function zavri() {
  rozbal.hidden = true;
  vstup.setAttribute('aria-expanded', 'false');
  aktivny = -1;
}

function oznac(i) {
  const polozky = vysledky.querySelectorAll('li');
  if (!polozky.length) return;
  aktivny = (i + polozky.length) % polozky.length;
  polozky.forEach((li, j) => li.classList.toggle('aktivny', j === aktivny));
  polozky[aktivny].scrollIntoView({ block: 'nearest' });
}

function hladaj() {
  const q = vstup.value.trim();
  if (!q || !fuse) { zavri(); return; }
  const najdene = fuse.search(q);
  vysledky.innerHTML = najdene.map(({ item }) =>
    `<li role="option"><a href="${escape(item.url)}"><span>${escape(item.nazov)}</span> <small>${escape(item.kategoria)}</small></a></li>`
  ).join('');
  pocet.textContent = najdene.length ? `Nájdené: ${najdene.length}` : 'Nič sa nenašlo';
  aktivny = -1;
  rozbal.hidden = false;
  vstup.setAttribute('aria-expanded', 'true');
}

vstup.addEventListener('input', hladaj);
vstup.addEventListener('focus', () => { if (vstup.value.trim()) hladaj(); });
vstup.addEventListener('keydown', (e) => {
  if (rozbal.hidden) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); oznac(aktivny + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); oznac(aktivny - 1); }
  else if (e.key === 'Escape') { zavri(); }
  else if (e.key === 'Enter') {
    const a = vysledky.querySelectorAll('li a')[Math.max(aktivny, 0)];
    if (a) { e.preventDefault(); location.href = a.href; }
  }
});
// Klik mimo poľa a zoznamu zoznam zavrie
document.addEventListener('click', (e) => {
  if (!e.target.closest('.hladanie-obal')) zavri();
});
