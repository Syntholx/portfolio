# Formularz kontaktowy w podglądzie

[Podgląd #24](https://feat-24-contact-form.szymon-michalek.pages.dev/#kontakt)

Pages Function w `functions/api/contact.js` przekazuje żądania do prywatnego Workera przez powiązanie `CONTACT`. GET /api/contact zwraca publiczny klucz Turnstile. POST sprawdza dane, token Turnstile i limit D1. Po przyjęciu wiadomości przez usługę pocztową zwraca 204. Dostarczenie sprawdzamy osobno w skrzynce.

## Konfiguracja podglądu

1. W Cloudflare skonfiguruj Email Sending dla `send.szymon-michalek.dev`. Zachowaj MX domeny głównej. Sprawdź adres nadawcy w `wrangler.jsonc` i `index.mjs`.
2. Utwórz widget Turnstile dla domeny podglądu i bazę D1 `portfolio-contact-preview`. Przy odtwarzaniu środowiska wpisz aktualny identyfikator bazy w konfiguracji.
3. Z katalogu głównego repo uruchom poniższe polecenia. Wprowadź wartości w interaktywnych monitach. INBOX to jedyny zweryfikowany adres odbiorcy. Nie zapisuj sekretów w Git.

```sh
npm ci
npx wrangler login
npx wrangler d1 execute portfolio-contact-preview --config contact-worker/wrangler.jsonc --remote --file contact-worker/schema.sql
npx wrangler deploy --config contact-worker/wrangler.jsonc
npx wrangler secret put SITE_KEY --config contact-worker/wrangler.jsonc
npx wrangler secret put TURNSTILE_SECRET --config contact-worker/wrangler.jsonc
npx wrangler secret put INBOX --config contact-worker/wrangler.jsonc
```

4. W Pages dla środowiska Preview dodaj powiązanie usługi `CONTACT` z Workerem `portfolio-contact-preview`. Po zmianie powiązania ponownie wdróż podgląd.

## Sprawdzenie i aktualizacja

Sam serwer Vite nie uruchamia funkcji Pages. Testy automatyczne symulują wysyłkę. Zmiany Workera wdrażaj oddzielnie poleceniem deploy z konfiguracją powyżej.

```sh
npm test
node --test navigation.test.mjs
npx wrangler pages deploy dist --project-name szymon-michalek --branch feat/24-contact-form
```

Przy ręcznym sprawdzaniu używaj danych testowych. Pusty obiekt JSON wysłany z podglądu powinien zwrócić 400, a poprawne dane z błędnym tokenem 403. Rzeczywista wysyłka wymaga przejścia Turnstile w przeglądarce.

## Produkcja

Konfiguracja `wrangler.production.jsonc` ogranicza formularz do szymon-michalek.dev. Produkcja ma osobną bazę D1, widget i prywatną usługę portfolio-contact-production. W Pages ustaw powiązanie CONTACT osobno dla Production i Preview. Nie zmieniaj MX głównej domeny.

Przy aktualizacji kodu produkcyjnego Workera uruchom z katalogu repo `npx wrangler deploy --config contact-worker/wrangler.production.jsonc`. Przy pierwszej konfiguracji zastosuj schema.sql w bazie produkcyjnej i ustaw SITE_KEY, TURNSTILE_SECRET oraz INBOX przy użyciu tej samej konfiguracji produkcyjnej. Zachowaj wartości poza Git.

Po wdrożeniu sprawdź GET i odrzucanie niepoprawnego POST na /api/contact. Prawdziwą dostawę i Reply-To potwierdź oddzielnie. W razie problemów przywróć poprzednie wdrożenie Production w Pages. Worker jest wdrażany niezależnie.
