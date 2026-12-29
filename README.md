# [Portfolio Szymona Michałka](https://szymon-michalek.dev/) · v2.0.1

Portfolio prezentuje Luma Studio i Support Ticket Manager. Każdy projekt ma własną stronę z opisem rozwiązań, odnośnikami do kodu i działającego demo. [Historia zmian](CHANGELOG.md)

Strona obsługuje PL, NL i EN. Przy pierwszej wizycie wykorzystuje język przeglądarki i motyw systemowy. Dla pozostałych języków wybiera polski. Wybór użytkownika zapisuje w localStorage.

## Technologie i struktura

React, TypeScript, React Router, Vite, Tailwind CSS i Motion.

- `src/pages/` — strona główna, opis autora, strony obu projektów i widok nieznanej trasy.
- `src/components/` — nawigacja, karty projektów, pasek technologii z pauzą i formularz.
- `src/data/projects.ts` — dane projektów, odnośniki do demo i kodu.
- `src/i118n/translations.ts` — treści i opisy stron w trzech językach.
- `public/` — CV w EN i NL, zrzuty, favicon, obraz Open Graph oraz przekierowania.
- `functions/api/contact.js` i `contact-worker/` — obsługa wiadomości na Cloudflare.

Trasy obejmują `/`, `/o-mnie`, `/projekty/luma/`, `/projekty/tsm/` i [politykę prywatności](https://szymon-michalek.dev/privacy).
Podglądy linków korzystają ze wspólnej angielskiej karty portfolio. React aktualizuje tytuł, opis i język po zmianie trasy lub języka.

## Uruchomienie lokalne

W głównym folderze repozytorium, z zainstalowanymi Node.js 24 LTS i npm:

```sh
npm ci
npm run dev
```

Adres developerski: `http://localhost:5501`. Nie otwieraj `index.html` bezpośrednio.
Lokalny Vite wyświetla stronę bez sekretów. Wysyłka formularza wymaga konfiguracji Cloudflare.

Podgląd gotowej wersji:

```sh
npm run build
npm run preview
```

Build trafia do `dist`, a podgląd działa na porcie 5501. Zatrzymaj wcześniej
serwer developerski, jeśli korzysta z tego portu. Podgląd Vite nie emuluje
przekierowań Cloudflare z pliku `_redirects`.

## Prezentacja Support Ticket Managera

Podstrona projektu opisuje aplikację React i TypeScript z API ASP.NET Core
oraz SQL Server. Pokazuje role użytkownika i Supportu, obsługę zgłoszeń,
rozwiązania techniczne i galerię listy, szczegółów oraz archiwum.
Zdjęcia przedstawiają polski interfejs; podpisy i opisy alternatywne są tłumaczone.
Kliknięcie otwiera pełny obraz w nowej karcie.

[Kod i instrukcja uruchomienia TSM](https://github.com/Syntholx/support-ticket-manager).
[Publiczne demo TSM](https://tsm.szymon-michalek.dev) działa na osobnym VPS.
Portfolio zawiera linki do demo na karcie projektu i jego podstronie.
Demo ma wspólne konta Użytkownik i Support oraz fikcyjne dane przywracane codziennie.
Nie wpisuj danych osobowych ani poufnych informacji. Rejestracja, odzyskiwanie
hasła i wysyłka e-maili są w demo wyłączone; pełna wersja lokalna je zachowuje.
Projekt powstaje w ramach nauki, z prowadzeniem, pomocą AI i review;
nie jest deklaracją samodzielnego wykonania całego systemu.

## Weryfikacja

```sh
npm test
node --test navigation.test.mjs
```

Pierwsze polecenie sprawdza typy, buduje stronę i uruchamia testy plików oraz Workera. Drugie korzysta z lokalnego Chrome przez Playwright i sprawdza zbudowaną stronę, w tym nawigację, formularz, metadane i ograniczenie ruchu. Wysyłka maili jest symulowana.

## Publikacja na Cloudflare Pages

Istniejąca integracja z GitHub publikuje gałąź `main`. Push na tę gałąź
uruchamia automatyczne wdrożenie.

- Build command: `npm run build`.
- Build output directory: `dist`.
- Root directory: puste, czyli główny folder repozytorium.

Vite kopiuje pliki z `public` do `dist`. Dawne adresy `/tsm-demo`, `/tsm-demo/*`,
`/tsm` i `/tsm/*` przekierowują do `/#projekty`. Zdjęcia mają osobne adresy
`/images/tsm/`, więc nie kolidują z tymi regułami.

Nie dodajemy głównego `404.html`: Cloudflare Pages korzysta wtedy z domyślnej
obsługi SPA i przekazuje trasy aplikacji do `index.html`. Widok nieznanej trasy
w React nie oznacza odpowiedzi HTTP 404.
[Dokumentacja obsługi SPA](https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering)
i [przekierowań](https://developers.cloudflare.com/pages/configuration/redirects/).

## Historia interfejsu

Główne `script.js` i `styles.css` pochodzą ze starego portfolio i nie są używane
przez wersję React ani kopiowane do `dist`. Historyczny katalog `tsm-demo`
z makietą i dawnym lokalnym klientem został usunięty. Można odzyskać go
z historii Git. Przekierowania dawnych adresów pozostają aktywne;
aktualna galeria znajduje się w `public/images/tsm/`, a aplikacja na osobnej subdomenie.

## Kontakt

- E-mail: contact@szymon-michalek.dev
- GitHub: https://github.com/Syntholx

## Formularz kontaktowy

[Konfiguracja podglądu i przygotowanie wydania](contact-worker/README.md)
