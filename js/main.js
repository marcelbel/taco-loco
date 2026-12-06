// Taco Loco – drobne skrypty (Bootstrap robi resztę)

// Grafik tygodnia – indeks zgodny z Date.getDay() (0 = niedziela)
const GRAFIK = [
  { miejsce: null },
  { miejsce: 'Kampus Ruczaj', gdzie: 'Przed Wydziałem Matematyki i Informatyki UJ', od: '11:00', do: '16:00' },
  { miejsce: 'Park Jordana', gdzie: 'Przy wejściu od al. 3 Maja', od: '12:00', do: '18:00' },
  { miejsce: 'Rynek Główny', gdzie: 'Od strony ul. Siennej', od: '11:00', do: '19:00' },
  { miejsce: 'Zabłocie', gdzie: 'Przy Fabryce Schindlera', od: '12:00', do: '20:00' },
  { miejsce: 'Plac Nowy', gdzie: 'Na Kazimierzu, obok okrąglaka', od: '16:00', do: '23:00' },
  { miejsce: 'Bulwary Wiślane', gdzie: 'Pod Wawelem, przy przystani', od: '12:00', do: '22:00' },
];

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
