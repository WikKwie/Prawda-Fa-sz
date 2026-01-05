import javascriptLogo from './javascript.svg';
import viteLogo from '/vite.svg';
import { setupCounter } from './counter.js';

const ageInput = document.getElementById('age');
const vipInput = document.getElementById('isVip');
const checkBtn = document.getElementById('checkBtn');
const statusSpan = document.getElementById('status');

checkBtn.addEventListener('click', function () {
  // Zbieramy dane (celowo w "złym" formacie, jak z API)
  let wiekUzytkownika = ageInput.value; // Np. "25" (zawsze string)
  let czyVip = vipInput.checked.toString(); // Np. "true" (celowo string!)

  console.log('--- DANE WEJŚCIOWE ---');
  console.log(
    'Wiek (typ):',
    typeof wiekUzytkownika,
    '| Wartość:',
    wiekUzytkownika
  );
  console.log('VIP (typ):', typeof czyVip, '| Wartość:', czyVip);

  // =======================================================
  // ZADANIE: Napraw poniższą logikę, używając JAWNEJ
  // konwersji typów (Number(), Boolean(), +, !!)
  // =======================================================

  // PROBLEM 1: Błędne sprawdzanie wieku
  // "25" > 18 zadziała, ale "10" > 18 też zwróci false.
  // Ale co jeśli wiek to "2"? "2" > 18 (false) i "2" > "18" (true - błąd!)
  // Musimy mieć pewność, że porównujemy liczby.
  let czyPelnoletni_BLEDNE = wiekUzytkownika > 18;

  // NAPRAW TUTAJ (użyj konwersji na Number)
  let czyPelnoletni_POPRAWNE = Number(wiekUzytkownika) > 18; // Zastąp 0 poprawną logiką

  // PROBLEM 2: Błędne sprawdzanie statusu VIP
  // Używamy 'if (czyVip)'... ale 'czyVip' to string ("true" lub "false").
  // String "false" NIE jest wartością 'falsy'! Jest 'truthy'!
  let czyVip_BLEDNE = false;
  if (czyVip) {
    // Ten warunek jest ZAWSZE prawdziwy!
    czyVip_BLEDNE = true;
  }

  // NAPRAW TUTAJ (jak poprawnie skonwertować string "true"/"false" na boolean?)
  // (Wskazówka: to nie jest takie proste jak Boolean("false"))

  let czyVip_POPRAWNE = Boolean(czyVip === 'true'); // Zastąp false poprawną logiką

  // Wyświetlenie wyników
  console.log('--- WYNIKI ---');
  console.log('Czy pełnoletni (Błędne):', czyPelnoletni_BLEDNE);
  console.log('Czy pełnoletni (Poprawne):', czyPelnoletni_POPRAWNE);
  console.log('Czy VIP (Błędne):', czyVip_BLEDNE);
  console.log('Czy VIP (Poprawne):', czyVip_POPRAWNE);

  if (czyPelnoletni_POPRAWNE && czyVip_POPRAWNE) {
    statusSpan.innerHTML = 'Witaj w strefie VIP!';
  } else {
    statusSpan.innerHTML = 'Brak dostępu.';
  }
});
