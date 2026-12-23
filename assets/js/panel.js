// Vysúvací zoznam receptov na ľavej strane receptu.
// Otvorený recept je zvýraznený a zoznam sa naň vždy nastaví do stredu.
const panel = document.getElementById('panel');
const sipka = panel.querySelector('.panel-sipka');
const zoznam = document.getElementById('panel-zoznam');
const zaves = document.getElementById('panel-zaves');
// Na širokej obrazovke sa recept posunie vedľa zoznamu, na úzkej ho zoznam prekryje.
const siroka = matchMedia('(min-width: 1000px)');
const KLUC = 'panel-otvoreny';
let aktualny = null;

function pamat(hodnota) {
  try {
    if (hodnota === undefined) return sessionStorage.getItem(KLUC) === '1';
    sessionStorage.setItem(KLUC, hodnota ? '1' : '0');
  } catch { /* súkromný režim: stav sa len nezapamätá */ }
  return false;
}

function vytvor(kategorie) {
  for (const { kategoria, recepty } of kategorie) {
    const skupina = document.createElement('section');
    const nadpis = document.createElement('h2');
    nadpis.textContent = kategoria;
    const ul = document.createElement('ul');
    for (const { nazov, url } of recepty) {
      const a = document.createElement('a');
      a.href = url;
      a.textContent = nazov;
      if (url === panel.dataset.aktualny) {
        a.setAttribute('aria-current', 'page');
        aktualny = a;
      }
      const li = document.createElement('li');
      li.append(a);
      ul.append(li);
    }
    skupina.append(nadpis, ul);
    zoznam.append(skupina);
  }
}

function vystred() {
  if (!aktualny) return;
  const a = aktualny.getBoundingClientRect();
  const z = zoznam.getBoundingClientRect();
  zoznam.scrollTop += a.top + a.height / 2 - (z.top + z.height / 2);
}

function nastav(otvoreny) {
  panel.classList.toggle('otvoreny', otvoreny);
  document.body.classList.toggle('s-panelom', otvoreny);
  zoznam.inert = !otvoreny;
  zaves.hidden = !otvoreny;
  sipka.setAttribute('aria-expanded', String(otvoreny));
  sipka.setAttribute('aria-label', otvoreny ? 'Skryť zoznam receptov' : 'Zobraziť zoznam receptov');
  if (otvoreny) vystred();
}

function zavri() {
  nastav(false);
  pamat(false);
}

sipka.addEventListener('click', () => {
  const otvoreny = !panel.classList.contains('otvoreny');
  nastav(otvoreny);
  pamat(otvoreny);
});
zaves.addEventListener('click', zavri);
document.addEventListener('keydown', (e) => {
  // Esc pri otvorenej fotke zatvára fotku, nie zoznam
  if (e.key !== 'Escape' || !panel.classList.contains('otvoreny') || document.querySelector('.pswp')) return;
  const boloVnutri = zoznam.contains(document.activeElement);
  zavri();
  if (boloVnutri) sipka.focus();
});
zoznam.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  // Na mobile zoznam po výbere zmizne, aby bolo vidno recept
  if (a && !siroka.matches) {
    pamat(false);
    if (a === aktualny) { e.preventDefault(); zavri(); }
  }
});

const odpoved = await fetch(panel.dataset.zdroj);
if (odpoved.ok) {
  vytvor(await odpoved.json());
  panel.hidden = false;
  if (pamat() && siroka.matches) {
    // Pri prepnutí na ďalší recept ostane zoznam otvorený, bez animácie
    document.documentElement.classList.add('bez-animacie');
    nastav(true);
    await document.fonts.ready;
    vystred();
    requestAnimationFrame(() => document.documentElement.classList.remove('bez-animacie'));
  }
}
