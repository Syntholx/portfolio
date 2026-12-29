import type { Language } from "../i118n/translations";

type Notice = {
  title: string;
  summary: string;
  newTab: string;
  intro: string;
  sections: [string, string][];
  resources: string;
};

export const privacy: Record<Language, Notice> = {
  pl: {
    title: "Polityka prywatności",
    summary: "Używam Twoich danych, żeby odpowiedzieć na wiadomość i chronić formularz przed spamem.",
    newTab: "otwiera się w nowej karcie",
    intro: "Administratorem danych na tej stronie jest Szymon Michałek z Oss w Holandii. W sprawach prywatności napisz na",
    sections: [
      ["Kontakt", "Kontakt jest dobrowolny. Aby wysłać formularz, podaj imię i nazwisko, adres e-mail, temat i wiadomość. Firma jest opcjonalna. Możesz też napisać bezpośrednio. Zwykłą korespondencję usuwam po zakończeniu sprawy."],
      ["Ustawienia strony", "Przeglądarka zapisuje język i motyw w localStorage, aby pamiętać je podczas kolejnych wizyt. Dane pozostają do czasu zmiany ustawień lub usunięcia danych witryny. Nie używam ich do reklam ani śledzenia między stronami."],
      ["Ochrona przed spamem", "Cloudflare obsługuje ruch na stronie i przetwarza m.in. adres IP. Przy wysyłaniu formularza Turnstile sprawdza sygnały przeglądarki i urządzenia. Cloudflare jest odrębnym administratorem w zakresie doskonalenia wykrywania botów. Jeśli weryfikacja się nie powiedzie, możesz napisać e-mail."],
      ["Limit wysyłek", "Po weryfikacji zapisuję w Cloudflare D1 skrót wyliczony z adresu IP, przedziału czasu i sekretu oraz licznik prób. Limit wynosi trzy próby na 10 minut. Starsze wpisy są usuwane przy kolejnym zweryfikowanym zgłoszeniu, więc mogą pozostać dłużej. Treści wiadomości nie zapisuję w D1."],
      ["Podstawa przetwarzania", "Moje prawnie uzasadnione interesy to odpowiadanie na zapytania, zapamiętywanie preferencji i ochrona strony przed nadużyciami (art. 6 ust. 1 lit. f RODO). Gdy prosisz o działania niezbędne do zawarcia z Tobą umowy, stosuję art. 6 ust. 1 lit. b RODO."],
      ["Dostawcy i przekazywanie danych", "Cloudflare zapewnia hosting, ochronę i wysyłkę formularza. Wiadomości odbieram w Gmailu (Google). Dane mogą być przetwarzane poza EOG, w tym w USA. Zależnie od usługi dostawcy stosują decyzje o odpowiednim poziomie ochrony lub standardowe klauzule umowne. Informacje o zabezpieczeniach uzyskasz pod linkami poniżej lub pisząc do mnie."],
      ["Twoje prawa", "Możesz poprosić o dostęp do danych, sprostowanie, usunięcie, ograniczenie przetwarzania oraz, gdy ma to zastosowanie, przeniesienie danych. Możesz wnieść sprzeciw wobec przetwarzania na podstawie uzasadnionego interesu i złożyć skargę do organu nadzorczego, np. Autoriteit Persoonsgegevens w Holandii. Nie podejmuję automatycznych decyzji o skutkach prawnych lub podobnie istotnych dla Ciebie."],
    ],
    resources: "Dostawcy i organ nadzorczy",
  },
  en: {
    title: "Privacy policy",
    summary: "I use your details to respond to your message and protect the form from spam.",
    newTab: "opens in a new tab",
    intro: "I’m Szymon Michałek, based in Oss, the Netherlands. I’m the data controller for this site. For privacy enquiries, email",
    sections: [
      ["Contact", "Contacting me is optional. The form requires your full name, email address, topic and message. Company is optional. You can also email me directly. I delete routine correspondence once the enquiry is resolved."],
      ["Site preferences", "Your browser saves your language and theme in localStorage for future visits. These values remain until you change them or clear site data. I do not use them for advertising or cross-site tracking."],
      ["Spam protection", "Cloudflare handles site traffic and processes technical data including your IP address. When you submit the form, Turnstile checks browser and device signals. Cloudflare acts as a separate controller when improving bot detection. If verification fails, you can email me directly."],
      ["Submission limits", "After verification, I store a hash derived from your IP address, a time window and a secret, plus an attempt counter in Cloudflare D1. The limit is three attempts per 10 minutes. Older entries are removed on the next verified submission, so they may remain longer. I do not store message content in D1."],
      ["Legal grounds", "My legitimate interests are responding to enquiries, remembering preferences and protecting the site from abuse (GDPR Article 6(1)(f)). If you ask me to take steps necessary to enter into a contract with you, Article 6(1)(b) applies."],
      ["Providers and data transfers", "Cloudflare provides hosting, protection and form delivery. I receive email in Gmail (Google). Data may be processed outside the EEA, including in the US. Depending on the service, providers rely on adequacy decisions or standard contractual clauses. For details of safeguards, follow the links below or contact me."],
      ["Your rights", "You can request access, correction, erasure, restriction and, where applicable, data portability. You can object to processing based on legitimate interests and complain to a supervisory authority such as the Dutch Autoriteit Persoonsgegevens. I do not make automated decisions with legal or similarly significant effects on you."],
    ],
    resources: "Providers and supervisory authority",
  },
  nl: {
    title: "Privacyverklaring",
    summary: "Ik gebruik je gegevens om je bericht te beantwoorden en het formulier tegen spam te beschermen.",
    newTab: "opent in een nieuw tabblad",
    intro: "Ik ben Szymon Michałek uit Oss, Nederland. Ik ben de verwerkingsverantwoordelijke voor deze website. Voor privacyvragen kun je mailen naar",
    sections: [
      ["Contact", "Contact opnemen is vrijwillig. Voor het formulier zijn je volledige naam, e-mailadres, onderwerp en bericht verplicht. Je bedrijfsnaam is optioneel. Je kunt me ook rechtstreeks mailen. Ik verwijder gewone correspondentie zodra je vraag is afgehandeld."],
      ["Voorkeuren", "Je browser bewaart je taal en thema in localStorage voor volgende bezoeken. Deze waarden blijven bewaard totdat je ze wijzigt of de websitegegevens wist. Ik gebruik ze niet voor advertenties of om je op andere websites te volgen."],
      ["Bescherming tegen spam", "Cloudflare verwerkt het websiteverkeer en technische gegevens zoals je IP-adres. Bij verzending controleert Turnstile signalen van je browser en apparaat. Cloudflare is zelfstandig verwerkingsverantwoordelijke voor het verbeteren van botdetectie. Als de controle mislukt, kun je me rechtstreeks mailen."],
      ["Verzendlimiet", "Na verificatie sla ik in Cloudflare D1 een hash van je IP-adres, het tijdvak en een geheime waarde op, samen met een teller. De limiet is drie pogingen per tien minuten. Oudere gegevens worden bij de volgende geverifieerde inzending verwijderd en kunnen dus langer bewaard blijven. Ik sla de inhoud van berichten niet op in D1."],
      ["Grondslagen", "Mijn gerechtvaardigde belangen zijn het beantwoorden van vragen, het onthouden van voorkeuren en het beschermen van de site tegen misbruik (artikel 6 lid 1 onder f AVG). Als je mij vraagt stappen te zetten die nodig zijn om met jou een overeenkomst te sluiten, geldt artikel 6 lid 1 onder b AVG."],
      ["Dienstverleners en doorgifte", "Cloudflare verzorgt hosting, beveiliging en verzending van het formulier. Ik ontvang berichten via Gmail (Google). Gegevens kunnen buiten de EER worden verwerkt, onder meer in de VS. Afhankelijk van de dienst gebruiken de aanbieders adequaatheidsbesluiten of standaardcontractbepalingen. Meer informatie over de waarborgen vind je via de links hieronder of door contact met mij op te nemen."],
      ["Je rechten", "Je kunt vragen om inzage, correctie, verwijdering, beperking en, waar van toepassing, overdracht van gegevens. Je kunt bezwaar maken tegen verwerking op grond van gerechtvaardigd belang en een klacht indienen bij een toezichthouder, zoals de Autoriteit Persoonsgegevens. Ik neem geen geautomatiseerde besluiten met juridische of vergelijkbaar ingrijpende gevolgen voor jou."],
    ],
    resources: "Dienstverleners en toezichthouder",
  },
};
