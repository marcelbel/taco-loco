// Taco Loco – drobne skrypty (Bootstrap robi resztę)

// Grafik tygodnia – indeks zgodny z Date.getDay() (0 = niedziela)
const GRAFIK = [
  { miejsce: null },
  { miejsce: 'Kampus Ruczaj', gdzie: 'Przed Wydziałem Matematyki i Informatyki UJ', od: '11:00', do: '16:00', lat: 50.0294, lon: 19.9058 },
  { miejsce: 'Park Jordana', gdzie: 'Przy wejściu od al. 3 Maja', od: '12:00', do: '18:00', lat: 50.0612, lon: 19.9185 },
  { miejsce: 'Rynek Główny', gdzie: 'Od strony ul. Siennej', od: '11:00', do: '19:00', lat: 50.0605, lon: 19.9389 },
  { miejsce: 'Zabłocie', gdzie: 'Przy Fabryce Schindlera', od: '12:00', do: '20:00', lat: 50.0475, lon: 19.9614 },
  { miejsce: 'Plac Nowy', gdzie: 'Na Kazimierzu, obok okrąglaka', od: '16:00', do: '23:00', lat: 50.0515, lon: 19.9446 },
  { miejsce: 'Bulwary Wiślane', gdzie: 'Pod Wawelem, przy przystani', od: '12:00', do: '22:00', lat: 50.0522, lon: 19.9338 },
];

// pierwsza litera mała – „przy wejściu…”, ale nazwy własne zostają (al. 3 Maja)
const zMalej = (tekst) => tekst.charAt(0).toLowerCase() + tekst.slice(1);

const DNI = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

// Lokalizacje – mapa OpenStreetMap z pinezką w miejscu postoju z wybranego dnia
function pokazNaMapie(nrDnia, napis) {
  const mapa = document.getElementById('mapa-iframe');
  const m = GRAFIK[nrDnia];
  if (!mapa || !m.lat) return;

  const bbox = [m.lon - 0.012, m.lat - 0.006, m.lon + 0.012, m.lat + 0.006].map((x) => x.toFixed(4)).join('%2C');
  mapa.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${m.lat}%2C${m.lon}`;
  mapa.title = `Mapa: ${m.miejsce} – ${zMalej(m.gdzie)}`;
  document.getElementById('mapa-link').href =
    `https://www.openstreetmap.org/?mlat=${m.lat}&mlon=${m.lon}#map=17/${m.lat}/${m.lon}`;
  document.getElementById('mapa-opis').textContent = napis || `${DNI[nrDnia]}: ${m.miejsce}, ${zMalej(m.gdzie)}`;

  // zaznaczenie wybranego wiersza w tabeli
  document.querySelectorAll('.grafik tr.wybrany').forEach((tr) => tr.classList.remove('wybrany'));
  document.querySelector(`.grafik tr[data-dzien="${nrDnia}"]`).classList.add('wybrany');
  document.querySelectorAll('.grafik__pokaz').forEach((b) => b.setAttribute('aria-pressed', b.dataset.dzien == nrDnia));
}

document.addEventListener('DOMContentLoaded', () => {
  const dzis = new Date().getDay();

  const d = GRAFIK[dzis];

  // Górny pasek (wszystkie podstrony) – dzisiejsze miejsce
  const pasek = document.getElementById('pasek-dzis');
  if (pasek) {
    pasek.textContent = d.miejsce
      ? `Dziś: ${d.miejsce}, ${d.od}–${d.do}`
      : 'Dziś zamknięte, jutro od 11:00 na Kampusie Ruczaj';
  }

  // Strona główna – ramka „Dziś stoimy”
  const miejsce = document.getElementById('dzis-miejsce');
  if (miejsce) {
    const gdzie = document.getElementById('dzis-gdzie');
    if (d.miejsce) {
      miejsce.textContent = d.miejsce;
      gdzie.textContent = `${d.gdzie}, od ${d.od} do ${d.do}`;
    } else {
      miejsce.textContent = 'Dziś mamy wolne';
      gdzie.textContent = 'W poniedziałek od 11:00 na Kampusie Ruczaj';
    }
  }

  // Lokalizacje – wyróżnienie dzisiejszego dnia w tabeli
  const wiersz = document.querySelector(`.grafik tr[data-dzien="${dzis}"]`);
  if (wiersz) {
    wiersz.classList.add('dzisiaj');
    wiersz.setAttribute('aria-current', 'date');
  }

  // Lokalizacje – na start mapa pokazuje dzisiejsze miejsce (w niedzielę: poniedziałkowe)
  if (document.getElementById('mapa-iframe')) {
    if (d.miejsce) {
      pokazNaMapie(dzis, `Dziś (${DNI[dzis].toLowerCase()}): ${d.miejsce}, ${zMalej(d.gdzie)}`);
    } else {
      pokazNaMapie(1, `Dziś zamknięte – jutro: ${GRAFIK[1].miejsce}, ${zMalej(GRAFIK[1].gdzie)}`);
    }
    document.querySelectorAll('.grafik__pokaz').forEach((przycisk) => {
      przycisk.addEventListener('click', () => {
        pokazNaMapie(Number(przycisk.dataset.dzien));
        // na tablecie i telefonie mapa jest pod tabelą – przewijamy do niej
        if (window.matchMedia('(max-width: 991.98px)').matches) {
          document.querySelector('.mapa').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // Menu – modal ze szczegółami dania
  const modalDanie = document.getElementById('modalDanie');
  if (modalDanie) {
    modalDanie.addEventListener('show.bs.modal', (e) => {
      const przycisk = e.relatedTarget;
      const pozycja = przycisk.closest('.pozycja');
      const img = modalDanie.querySelector('#modalDanieImg');

      modalDanie.querySelector('#modalDanieTytul').textContent = przycisk.textContent;
      img.src = przycisk.dataset.img;
      img.alt = przycisk.dataset.alt;
      modalDanie.querySelector('#modalDanieCena').textContent = pozycja.querySelector('.cena').textContent;
      modalDanie.querySelector('#modalDanieSkladniki').textContent = przycisk.dataset.skladniki;
      modalDanie.querySelector('#modalDanieAlergeny').textContent = przycisk.dataset.alergeny;
    });
  }

  // Formularz cateringu – walidacja Bootstrap + komunikat
  const form = document.getElementById('formCatering');
  if (form) {
    form.querySelector('#data').min = new Date().toISOString().split('T')[0];

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector(':invalid').focus();
        return;
      }
      form.reset();
      form.classList.remove('was-validated');
      bootstrap.Toast.getOrCreateInstance(document.getElementById('toastWyslano')).show();
    });
  }
});
