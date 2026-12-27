export type Language = "pl" | "nl" | "en";

type Translation = {
  heroRole: string;
  openToWork: string;
  contactMe: string;
  projects: string;
  about: string;
  contact: string;
  heroTitle: string;
  heroDescription: string;
  navigationLabel: string;
  languageLabel: string;
  darkTheme: string;
  lightTheme: string;
  viewProjects: string;
  contactDescription: string;
  emailLink: string;
  copyEmail: string;
  emailCopied: string;
  emailCopyError: string;
  technologiesLabel: string;
  projectDescription: string;
  projectLink: string;
  projectNote: string;
  lumaDescription: string;
  lumaNote: string;
  lumaContribution: string;
  backProjects: string;
  codeLink: string;
  demoLink: string;
  notFoundTitle: string;
  notFoundDescription: string;
  backHome: string;
  aboutTitle: string;
  aboutIntro: string;
  buildTitle: string;
  buildDescription: string;
  workTitle: string;
  workDescription: string;
  areasLabel: string;
  areas: string[];
  projectKicker: string;
  projectIntro: string;
  projectStatus: string;
  rolesTitle: string;
  rolesIntro: string;
  userTitle: string;
  userFeatures: string[];
  supportFeatures: string[];
  technicalTitle: string;
  technical: { title: string; description: string }[];
  contributionTitle: string;
  contribution: string;
  limitations: string;
  homeMeta: string;
  aboutMeta: string;
  projectMeta: string;
  openMenu: string;
  closeMenu: string;
  lumaStoreAlt: string;
  lumaAdminAlt: string;
  lumaOrderAlt: string;
  tsmDashboardAlt: string;
  lumaCatalogTitle: string;
  lumaCatalogDescription: string;
  lumaCheckoutTitle: string;
  lumaCheckoutDescription: string;
  lumaAccountTitle: string;
  lumaAccountDescription: string;
  lumaAdminTitle: string;
  lumaAdminDescription: string;
  lumaFeaturesTitle: string;
  lumaUrlStateTitle: string;
  lumaUrlStateDescription: string;
  lumaSharedLogicTitle: string;
  lumaSharedLogicDescription: string;
  lumaErrorHandlingTitle: string;
  lumaErrorHandlingDescription: string;
  lumaUrlStateAlt: string;
  lumaSharedLogicAlt: string;
  lumaErrorHandlingAlt: string;
  lumaTechnicalDecisionsTitle: string;
  lumaTestingTitle: string;
  lumaTestingDescription: string;
  lumaContributionTitle: string;
  lumaContributionDescription: string;
  lumaRealizationTitle: string;
  skillsTitle: string;
  skillsFrontendTitle: string;
  skillsFrontendDescription: string;
  skillsBackendTitle: string;
  skillsBackendDescription: string;
  skillsTestingTitle: string;
  skillsTestingDescription: string;
  skillsToolsTitle: string;
  skillsToolsDescription: string;
  technologyStripLabel: string;
};

export const translations: Record<Language, Translation> = {
  pl: {
    projects: "Projekty",
    heroRole: "Frontend Developer",
    openToWork: "Otwarty na oferty pracy · Oss, NL",
    contactMe: "Skontaktuj się",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    about: "O mnie",
    contact: "Kontakt",
    heroTitle: "Cześć, jestem Szymon.",
    heroDescription:
      "Tworzę aplikacje internetowe w React, TypeScript i Next.js — od platform e-commerce po interaktywne panele zarządzania.",
    navigationLabel: "Nawigacja główna",
    languageLabel: "Wybór języka",
    darkTheme: "Włącz ciemny motyw",
    lightTheme: "Włącz jasny motyw",
    viewProjects: "Zobacz projekty",
    contactDescription: "Chcesz porozmawiać o projekcie lub współpracy?",
    emailLink: "Napisz do mnie",
    copyEmail: "Kopiuj adres",
    emailCopied: "Adres e-mail został skopiowany.",
    emailCopyError:
      "Nie udało się skopiować adresu. Zaznacz go i skopiuj ręcznie.",
    technologiesLabel: "Technologie projektu",
    projectDescription:
      "Aplikacja do zgłaszania problemów i obsługi zgłoszeń przez pracowników wsparcia.",
    projectLink: "Poznaj projekt",
    projectNote:
      "Projekt edukacyjny. Publiczne demo z kontami Użytkownik i Support.",
    lumaDescription:
      "Demonstracyjny sklep z biżuterią zbudowany w Next.js i TypeScripcie. Możesz przeglądać i filtrować katalog, zamówić jako gość lub zalogować się, aby zapisać adres i zobaczyć historię swoich zamówień.",
    lumaNote:
      "Publiczne demo. Zamówienia demonstracyjne są obsługiwane przez API — bez prawdziwej sprzedaży i płatności. Zdjęcia produktów wygenerowano przez AI.",
    lumaContribution:
      "Frontend rozwijam w ramach prowadzonej nauki, z wymaganiami, wskazówkami i review AI. Backend oraz wdrożenie przygotowano z pomocą AI. Repozytorium pokazuje rozwój projektu i testy.",
    backProjects: "Wróć do projektów",
    codeLink: "Zobacz kod i dokumentację",
    demoLink: "Uruchom demo",
    notFoundTitle: "Nie znaleziono strony",
    notFoundDescription:
      "Podany adres nie istnieje. Wróć na stronę główną, aby zobaczyć projekty.",
    backHome: "Wróć na stronę główną",
    aboutTitle: "Lubię budować rzeczy, które działają.",
    aboutIntro:
      "Jestem Szymon. Rozwijam się we frontendzie, tworząc aplikacje w React i TypeScript. Lubię moment, w którym interfejs przestaje być samym widokiem i zaczyna odpowiadać na działania użytkownika.",
    buildTitle: "Co tworzę",
    buildDescription:
      "Pracuję nad interfejsami z formularzami, nawigacją i danymi z API. W Support Ticket Managerze połączyłem frontend z backendem ASP.NET Core, który rozwijałem wcześniej w C#.",
    workTitle: "Jak pracuję",
    workDescription:
      "Dzielę zadania na mniejsze kroki i korzystam z dokumentacji. Sprawdzam nie tylko poprawny przebieg, ale też błędy, wolne połączenie i zachowanie na telefonie. Testy automatyczne pomagają mi wracać do tych samych przypadków po zmianach kodu.",
    areasLabel: "Obszary pracy",
    areas: ["React i TypeScript", "Integracja API", "Testowanie"],
    projectKicker: "Projekt aplikacji webowej",
    projectIntro:
      "Od zgłoszenia problemu do zakończenia obsługi. Aplikacja łączy panel użytkownika i narzędzia pracownika wsparcia we wspólnym przepływie pracy — z aktualnym statusem, priorytetem i archiwum spraw.",
    projectStatus:
      "Publiczne demo · wspólne konta Użytkownik i Support · fikcyjne dane przywracane codziennie",
    rolesTitle: "Jeden proces, dwie perspektywy",
    rolesIntro:
      "Użytkownik śledzi własne sprawy, a Support zarządza kolejką zgłoszeń. Dostęp do danych i operacji kontroluje API, nie tylko widoczność przycisków w interfejsie.",
    userTitle: "Użytkownik",
    userFeatures: [
      "Tworzenie zgłoszenia i bezpośrednie przejście do szczegółów.",
      "Podgląd statusu i priorytetu, zamknięcie własnej sprawy.",
      "Aktywne zgłoszenia i archiwum z paginacją.",
      "Potwierdzanie konta i odzyskiwanie dostępu przez e-mail.",
    ],
    supportFeatures: [
      "Dostęp do kolejki zgłoszeń wszystkich użytkowników.",
      "Rozpoczęcie obsługi i aktualizacja statusu sprawy.",
      "Zmiana priorytetu w zakresie od 1 do 5.",
      "Zamknięcie zgłoszenia i ponowne otwarcie zamkniętej sprawy.",
    ],
    technicalTitle: "Nie tylko poprawny przebieg",
    technical: [
      {
        title: "Spójny interfejs",
        description:
          "Wspólne komponenty listy, wyszukiwania oraz etykiet statusu i priorytetu. Hooki oddzielają sesję i operacje API od prezentacji ekranów. Układ dostosowuje się do wąskich ekranów.",
      },
      {
        title: "Reakcja na błędy",
        description:
          "Osobne stany ładowania, pustych wyników i błędów. Blokady przycisków podczas operacji, ponawianie po utracie połączenia i obsługa wygasłej sesji oraz konfliktów zapisu.",
      },
      {
        title: "Sprawdzone zachowania",
        description:
          "Testy Vitest i React Testing Library sprawdzają logikę oraz reakcje formularzy na symulowane odpowiedzi. Uzupełniają je ręczne próby z API, wolnym połączeniem, klawiaturą i widokiem mobilnym.",
      },
    ],
    contributionTitle: "Mój wkład i dalszy kierunek",
    contribution:
      "Frontend rozwijałem podczas prowadzonej nauki, korzystając z kontraktów, przykładów i review AI. Implementowałem ekrany, integrację API i testy. Wcześniejsza praca nad backendem C# pomogła mi zrozumieć przepływ danych między interfejsem a serwerem. Projekt nie powstał całkowicie samodzielnie.",
    limitations:
      "Demo korzysta ze wspólnych kont i fikcyjnych danych przywracanych codziennie. Nie wpisuj danych osobowych ani poufnych informacji. Rejestracja, odzyskiwanie hasła i wysyłka e-maili są w demo wyłączone; pełna wersja lokalna zachowuje te funkcje. Wyszukiwanie i sortowanie dotyczą pobranej strony zgłoszeń, nie całej bazy.",
    homeMeta:
      "Portfolio Szymona Michałka — aplikacje w React i TypeScript, integracja API i testy.",
    aboutMeta:
      "Poznaj Szymona Michałka: rozwój frontendowy, React, TypeScript i sposób pracy nad aplikacjami.",
    projectMeta:
      "Support Ticket Manager — interfejs React i TypeScript, obsługa zgłoszeń, role użytkownika i Support oraz testy.",
    lumaStoreAlt: "Strona główna sklepu Luma Studio",
    lumaAdminAlt: "Panel administratora ze statystykami sklepu",
    lumaOrderAlt: "Szczegóły zamówienia z podsumowaniem kosztów",
    tsmDashboardAlt: "Lista zgłoszeń ze statusami i priorytetami",

    lumaCatalogTitle: "Katalog produktów",
    lumaCatalogDescription:
      "Wyszukiwanie produktów, filtrowanie według kategorii i dostępności oraz sortowanie według ceny.",
    lumaCheckoutTitle: "Koszyk i zamówienia",
    lumaCheckoutDescription:
      "Wybór wariantów produktów, zarządzanie koszykiem i składanie zamówień z wybraną metodą dostawy.",

    lumaAccountTitle: "Konto klienta",
    lumaAccountDescription:
      "Rejestracja, logowanie, zarządzanie adresem dostawy oraz dostęp do historii i szczegółów zamówień.",

    lumaAdminTitle: "Panel administratora",
    lumaAdminDescription:
      "Podgląd statystyk, wyszukiwanie i filtrowanie użytkowników oraz przeglądanie szczegółów zamówień.",
    lumaFeaturesTitle: "Najważniejsze funkcjonalności",
    lumaUrlStateTitle: "Stan tabeli zapisany w URL",
    lumaUrlStateDescription:
      "Przejście do szczegółów zamówienia powodowało utratę ustawień tabeli. Wykorzystałem parametry URL do przechowywania wyszukiwania, sortowania i numeru strony. Dzięki temu administrator po powrocie może kontynuować pracę bez ponownego ustawiania filtrów.",
    lumaSharedLogicTitle: "Współdzielona logika zamówień",
    lumaSharedLogicDescription:
      "Widoki klienta i administratora korzystają z tego samego mechanizmu pobierania szczegółów zamówienia. Wydzieliłem generyczny hook Reacta, który obsługuje pobieranie danych, stan ładowania i błędy, zachowując odpowiednie typowanie dla obu widoków.",
    lumaErrorHandlingTitle: "Obsługa błędów API",
    lumaErrorHandlingDescription:
      "Różne odpowiedzi API wymagają różnych komunikatów. Wykorzystałem własne klasy błędów i operator instanceof, aby rozróżnić brak logowania, niedostępne zamówienie oraz nieoczekiwane problemy. Użytkownik otrzymuje czytelną informację bez ujawniania technicznych szczegółów.",
    lumaUrlStateAlt:
      "Tabela zamówień z aktywnym wyszukiwaniem, sortowaniem według kwoty i drugą stroną wyników.",
    lumaSharedLogicAlt:
      "Porównanie szczegółów tego samego zamówienia w panelu klienta i administratora.",
    lumaErrorHandlingAlt:
      "Komunikat o niedostępnym zamówieniu w panelu klienta.",
    lumaTechnicalDecisionsTitle: "Decyzje techniczne",
    lumaTestingTitle: "Testy i jakość",
    lumaTestingDescription:
      "Projekt obejmuje testy komponentów i testy integracyjne. Sprawdzają one między innymi współdziałanie filtrowania, sortowania i paginacji, dostęp klientów do własnych zamówień oraz obsługę błędów API.",
    lumaContributionTitle: "Mój wkład",
    lumaContributionDescription:
      "Odpowiadałem głównie za rozwój frontendu, implementację komponentów React, zarządzanie stanem i integrację z API. Backend oraz wdrożenia na VPS realizowałem przy wsparciu AI. Podczas nauki korzystałem z AI również jako mentora, do przeglądu kodu, tworzenia testów i wyjaśniania zagadnień technicznych.",
    lumaRealizationTitle: "Realizacja projektu",
    skillsTitle: "Umiejętności w praktyce",

    skillsFrontendTitle: "Frontend",
    skillsFrontendDescription:
      "W Luma Studio stworzyłem responsywny katalog produktów, koszyk oraz panel administratora z filtrowaniem, sortowaniem i paginacją.",

    skillsBackendTitle: "Backend i API",
    skillsBackendDescription:
      "W Support Ticket Manager wykorzystałem REST API do obsługi zgłoszeń, zarządzania ich statusami i kontroli dostępu użytkowników.",

    skillsTestingTitle: "Testowanie",
    skillsTestingDescription:
      "W Luma Studio testowałem komponenty, obsługę błędów API oraz współdziałanie filtrowania, sortowania i paginacji.",

    skillsToolsTitle: "Narzędzia i wdrożenia",
    skillsToolsDescription:
      "Przy rozwoju Luma Studio korzystałem z Git i GitHub, a aplikację wdrażałem na serwerze VPS za pomocą Dockera.",
    technologyStripLabel: "Główne technologie",
  },
  nl: {
    projects: "Projecten",
    about: "Over mij",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    contact: "Contact",
    heroTitle: "Hoi, ik ben Szymon.",
    heroDescription:
      "Ik bouw webapplicaties met React, TypeScript en Next.js, van e-commerceplatforms tot interactieve dashboards.",
    heroRole: "Frontend Developer",
    openToWork: "Beschikbaar voor werk · Oss, NL",
    contactMe: "Neem contact op",
    navigationLabel: "Hoofdnavigatie",
    languageLabel: "Taal kiezen",
    darkTheme: "Donker thema inschakelen",
    lightTheme: "Licht thema inschakelen",
    viewProjects: "Bekijk projecten",
    contactDescription: "Wil je praten over een project of samenwerking?",
    emailLink: "Stuur me een e-mail",
    copyEmail: "E-mailadres kopiëren",
    emailCopied: "Het e-mailadres is gekopieerd.",
    emailCopyError:
      "Kopiëren is niet gelukt. Selecteer het adres en kopieer het handmatig.",
    technologiesLabel: "Projecttechnologieën",
    projectDescription:
      "Een applicatie om problemen te melden en supporttickets te behandelen.",
    projectLink: "Bekijk het project",
    projectNote:
      "Leerproject. Publieke demo met accounts voor gebruiker en support.",
    lumaDescription:
      "Een demojuwelierswinkel gebouwd met Next.js en TypeScript. Bezoekers kunnen de catalogus doorzoeken en filteren, als gast bestellen of inloggen om een adres op te slaan en hun eigen bestellingen te bekijken.",
    lumaNote:
      "Publieke demo. De API verwerkt demonstratiebestellingen, zonder echte verkoop of betalingen. De productafbeeldingen zijn met AI gegenereerd.",
    lumaContribution:
      "Ik ontwikkel de frontend tijdens een begeleid leertraject, met specificaties, aanwijzingen en AI-review. De backend en het deployment zijn met AI-ondersteuning voorbereid. De repository toont de ontwikkeling en tests.",
    backProjects: "Terug naar projecten",
    codeLink: "Bekijk code en documentatie",
    demoLink: "Open de demo",
    notFoundTitle: "Pagina niet gevonden",
    notFoundDescription:
      "Dit adres bestaat niet. Ga terug naar de startpagina om de projecten te bekijken.",
    backHome: "Terug naar de startpagina",
    aboutTitle: "Ik bouw graag dingen die werken.",
    aboutIntro:
      "Ik ben Szymon. Ik ontwikkel mijn frontendvaardigheden door applicaties met React en TypeScript te bouwen. Ik houd van het moment waarop een interface meer wordt dan een scherm en reageert op wat de gebruiker doet.",
    buildTitle: "Wat ik bouw",
    buildDescription:
      "Ik werk aan interfaces met formulieren, navigatie en gegevens uit API’s. In Support Ticket Manager heb ik de frontend gekoppeld aan een ASP.NET Core-backend die ik eerder in C# ontwikkelde.",
    workTitle: "Hoe ik werk",
    workDescription:
      "Ik verdeel taken in kleinere stappen en gebruik documentatie. Ik controleer niet alleen het normale verloop, maar ook fouten, trage verbindingen en de weergave op een telefoon. Geautomatiseerde tests helpen me dezelfde scenario’s na codewijzigingen opnieuw te controleren.",
    areasLabel: "Werkgebieden",
    areas: ["React en TypeScript", "API-integratie", "Testen"],
    projectKicker: "Webapplicatieproject",
    projectIntro:
      "Van het melden van een probleem tot het afronden van de behandeling. De applicatie verbindt een gebruikerspaneel met de tools van supportmedewerkers in één werkproces, met een actuele status, prioriteit en ticketarchief.",
    projectStatus:
      "Publieke demo · gedeelde accounts voor gebruiker en support · fictieve gegevens worden dagelijks hersteld",
    rolesTitle: "Eén proces, twee perspectieven",
    rolesIntro:
      "Gebruikers volgen hun eigen tickets, terwijl Support de volledige wachtrij beheert. De API controleert de toegang tot gegevens en acties; beveiliging berust niet alleen op zichtbare knoppen.",
    userTitle: "Gebruiker",
    userFeatures: [
      "Een ticket aanmaken en direct de details openen.",
      "Status en prioriteit bekijken en eigen tickets sluiten.",
      "Actieve tickets en een archief met paginering.",
      "Het account bevestigen en toegang herstellen via e-mail.",
    ],
    supportFeatures: [
      "Toegang tot de tickets van alle gebruikers.",
      "De behandeling starten en de ticketstatus bijwerken.",
      "De prioriteit wijzigen van 1 tot en met 5.",
      "Tickets sluiten en gesloten tickets opnieuw openen.",
    ],
    technicalTitle: "Meer dan alleen het normale verloop",
    technical: [
      {
        title: "Een consistente interface",
        description:
          "Gedeelde componenten voor lijsten, zoeken en status- en prioriteitslabels. Hooks scheiden de sessie en API-acties van de schermweergave. De lay-out past zich aan smalle schermen aan.",
      },
      {
        title: "Omgaan met fouten",
        description:
          "Aparte toestanden voor laden, lege resultaten en fouten. Knoppen worden tijdens acties geblokkeerd. De applicatie ondersteunt opnieuw proberen na verbindingsverlies en handelt verlopen sessies en opslagconflicten af.",
      },
      {
        title: "Getest gedrag",
        description:
          "Vitest en React Testing Library controleren de logica en de reactie van formulieren op gesimuleerde antwoorden. Handmatige controles met de API, een trage verbinding, het toetsenbord en een mobiel scherm vullen deze tests aan.",
      },
    ],
    contributionTitle: "Mijn bijdrage en volgende stappen",
    contribution:
      "Ik ontwikkelde de frontend tijdens een begeleid leertraject, met specificaties, voorbeelden en AI-review. Ik implementeerde schermen, API-integratie en tests. Eerder werk aan de C#-backend hielp me de gegevensstroom tussen interface en server te begrijpen. Het project is niet volledig zelfstandig gemaakt.",
    limitations:
      "De demo gebruikt gedeelde accounts en fictieve gegevens die dagelijks worden hersteld. Voer geen persoonsgegevens of vertrouwelijke informatie in. Registratie, wachtwoordherstel en e-mailverzending zijn in de demo uitgeschakeld; de volledige lokale versie behoudt deze functies. Zoeken en sorteren werken alleen op de opgehaalde pagina met tickets, niet op de volledige database.",
    homeMeta:
      "Portfolio van Szymon Michałek — applicaties met React en TypeScript, API-integratie en tests.",
    aboutMeta:
      "Maak kennis met Szymon Michałek: frontendontwikkeling, React, TypeScript en zijn werkwijze.",
    projectMeta:
      "Support Ticket Manager — een React- en TypeScript-interface met tickets, gebruikers- en Supportrollen en tests.",
    lumaStoreAlt: "Homepage van Luma Studio",
    lumaAdminAlt: "Beheerdersdashboard met winkelstatistieken",
    lumaOrderAlt: "Bestelgegevens met kostenoverzicht",
    tsmDashboardAlt:
      "Overzicht van supporttickets met statussen en prioriteiten",
    lumaCatalogTitle: "Productcatalogus",
    lumaCatalogDescription:
      "Producten zoeken, filteren op categorie en beschikbaarheid en sorteren op prijs.",
    lumaCheckoutTitle: "Winkelwagen en bestellen",
    lumaCheckoutDescription:
      "Productvarianten kiezen, de winkelwagen beheren en bestellingen plaatsen met een bezorgmethode naar keuze.",

    lumaAccountTitle: "Klantaccount",
    lumaAccountDescription:
      "Registreren, inloggen, het bezorgadres beheren en de bestelgeschiedenis en bestelgegevens bekijken.",

    lumaAdminTitle: "Beheerderspaneel",
    lumaAdminDescription:
      "Statistieken bekijken, gebruikers zoeken en filteren en bestelgegevens raadplegen.",
    lumaFeaturesTitle: "Belangrijkste functionaliteiten",
    lumaUrlStateTitle: "Tabelstatus opgeslagen in de URL",
    lumaUrlStateDescription:
      "Bij het openen van een bestelling gingen de tabelinstellingen verloren. Ik heb URL-parameters gebruikt om de zoekopdracht, sorteervolgorde en het paginanummer te bewaren. Zo kan de beheerder na terugkeer verder werken zonder de filters opnieuw in te stellen.",
    lumaSharedLogicTitle: "Gedeelde logica voor bestellingen",
    lumaSharedLogicDescription:
      "De klant- en beheerdersweergave gebruiken dezelfde logica om bestelgegevens op te halen. Ik heb een generieke React-hook gemaakt die het ophalen van gegevens, de laadstatus en foutafhandeling beheert, met behoud van de juiste typen voor beide weergaven.",
    lumaErrorHandlingTitle: "Foutafhandeling van de API",
    lumaErrorHandlingDescription:
      "Verschillende API-antwoorden vragen om verschillende meldingen. Ik heb eigen foutklassen en de instanceof-operator gebruikt om onderscheid te maken tussen een ontbrekende aanmelding, een niet-beschikbare bestelling en onverwachte problemen. De gebruiker krijgt een duidelijke melding zonder technische details.",
    lumaUrlStateAlt:
      "Besteltabel met een actieve zoekopdracht, sortering op bedrag en de tweede pagina met resultaten.",
    lumaSharedLogicAlt:
      "Vergelijking van dezelfde bestelling in het klantaccount en het beheerderspaneel.",
    lumaErrorHandlingAlt:
      "Melding over een niet-beschikbare bestelling in het klantaccount.",
    lumaTechnicalDecisionsTitle: "Technische keuzes",
    lumaTestingTitle: "Testen en kwaliteit",
    lumaTestingDescription:
      "Het project bevat componenttests en integratietests. Ze controleren onder andere de samenwerking tussen filteren, sorteren en paginering, de toegang van klanten tot hun eigen bestellingen en de afhandeling van API-fouten.",
    lumaContributionTitle: "Mijn bijdrage",
    lumaContributionDescription:
      "Ik was voornamelijk verantwoordelijk voor de frontend, het ontwikkelen van React-componenten, state management en API-integratie. Voor de backend en implementatie op een VPS kreeg ik ondersteuning van AI. Tijdens het leerproces gebruikte ik AI ook als mentor, voor code reviews, het schrijven van tests en het uitleggen van technische onderwerpen.",
    lumaRealizationTitle: "Projectimplementatie",
    skillsTitle: "Vaardigheden in de praktijk",

    skillsFrontendTitle: "Frontend",
    skillsFrontendDescription:
      "Voor Luma Studio ontwikkelde ik een responsieve productcatalogus, een winkelwagen en een beheerpaneel met filters, sortering en paginering.",

    skillsBackendTitle: "Backend en API",
    skillsBackendDescription:
      "In Support Ticket Manager gebruikte ik een REST API om tickets te beheren, hun status bij te werken en de gebruikerstoegang te regelen.",

    skillsTestingTitle: "Testen",
    skillsTestingDescription:
      "In Luma Studio testte ik componenten, de afhandeling van API-fouten en de samenwerking tussen filters, sortering en paginering.",

    skillsToolsTitle: "Tools en deployment",
    skillsToolsDescription:
      "Tijdens de ontwikkeling van Luma Studio gebruikte ik Git en GitHub en implementeerde ik de applicatie op een VPS met Docker.",
    technologyStripLabel: "Belangrijkste technologieën",
  },
  en: {
    projects: "Projects",
    about: "About me",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    contact: "Contact",
    heroTitle: "Hi, I’m Szymon.",
    heroDescription:
      "I build web applications with React, TypeScript and Next.js, from e-commerce platforms to interactive dashboards.",
    heroRole: "Frontend Developer",
    openToWork: "Open to work · Oss, NL",
    contactMe: "Contact me",
    navigationLabel: "Main navigation",
    languageLabel: "Choose language",
    darkTheme: "Switch to dark theme",
    lightTheme: "Switch to light theme",
    viewProjects: "View projects",
    contactDescription: "Would you like to discuss a project or collaboration?",
    emailLink: "Email me",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    emailCopyError:
      "Could not copy the address. Select it and copy it manually.",
    technologiesLabel: "Project technologies",
    projectDescription:
      "An application for reporting problems and managing support tickets.",
    projectLink: "Explore the project",
    projectNote:
      "Learning project. Public demo with user and support accounts.",
    lumaDescription:
      "A demo jewellery shop built with Next.js and TypeScript. Visitors can search and filter the catalogue, check out as a guest, or sign in to save an address and view their own order history.",
    lumaNote:
      "Public demo. The API handles demo orders, with no real sales or payments. Product images were generated with AI.",
    lumaContribution:
      "I develop the frontend through guided learning, using specifications, hints and AI review. The backend and deployment were prepared with AI assistance. The repository shows the project's development and tests.",
    backProjects: "Back to projects",
    codeLink: "View code and documentation",
    demoLink: "Launch demo",
    notFoundTitle: "Page not found",
    notFoundDescription:
      "This address does not exist. Return to the home page to explore the projects.",
    backHome: "Back to home",
    aboutTitle: "I like building things that work.",
    aboutIntro:
      "I’m Szymon. I’m developing my frontend skills by building applications with React and TypeScript. I enjoy the moment when an interface becomes more than a static view and starts responding to what users do.",
    buildTitle: "What I build",
    buildDescription:
      "I work on interfaces with forms, navigation and API data. In Support Ticket Manager, I connected the frontend to an ASP.NET Core backend that I had previously developed in C#.",
    workTitle: "How I work",
    workDescription:
      "I break tasks into smaller steps and use documentation. I check not only the happy path, but also errors, slow connections and behaviour on a phone. Automated tests help me revisit the same scenarios after code changes.",
    areasLabel: "Areas of work",
    areas: ["React and TypeScript", "API integration", "Testing"],
    projectKicker: "Web application project",
    projectIntro:
      "From reporting a problem to completing its resolution workflow. The application connects a user dashboard with support staff tools in a shared workflow, with an up-to-date status, priority and ticket archive.",
    projectStatus:
      "Public demo · shared user and support accounts · fictional data restored daily",
    rolesTitle: "One workflow, two perspectives",
    rolesIntro:
      "Users follow their own tickets, while Support manages the full queue. The API controls access to data and actions; security does not rely solely on which buttons are visible.",
    userTitle: "User",
    userFeatures: [
      "Create a ticket and open its details directly.",
      "View status and priority, and close your own tickets.",
      "Browse active tickets and a paginated archive.",
      "Confirm an account and recover access by email.",
    ],
    supportFeatures: [
      "Access tickets from all users.",
      "Start handling a ticket and update its status.",
      "Change priority on a scale from 1 to 5.",
      "Close tickets and reopen closed ones.",
    ],
    technicalTitle: "Beyond the happy path",
    technical: [
      {
        title: "A consistent interface",
        description:
          "Shared components for lists, search, and status and priority badges. Hooks separate session handling and API operations from screen presentation. The layout adapts to narrow screens.",
      },
      {
        title: "Handling errors",
        description:
          "Separate loading, empty and error states. Buttons are disabled during operations. Users can retry after a connection failure, while the application handles expired sessions and write conflicts.",
      },
      {
        title: "Tested behaviour",
        description:
          "Vitest and React Testing Library check logic and form responses to simulated API results. Manual checks with the API, slow connections, keyboard navigation and mobile layouts complement these tests.",
      },
    ],
    contributionTitle: "My contribution and next steps",
    contribution:
      "I developed the frontend through guided learning, using specifications, examples and AI review. I implemented screens, API integration and tests. Earlier work on the C# backend helped me understand the flow of data between the interface and the server. The project was not built entirely independently.",
    limitations:
      "The demo uses shared accounts and fictional data restored daily. Do not enter personal or confidential information. Registration, password recovery and email delivery are disabled in the demo; the full local version retains these features. Search and sorting apply to the fetched page of tickets, not the entire database.",
    homeMeta:
      "Szymon Michałek portfolio — React and TypeScript applications, API integration and testing.",
    aboutMeta:
      "Meet Szymon Michałek: frontend development, React, TypeScript and his approach to building applications.",
    projectMeta:
      "Support Ticket Manager — a React and TypeScript interface with tickets, user and Support roles, and tests.",
    lumaStoreAlt: "Luma Studio storefront",
    lumaAdminAlt: "Admin dashboard with store statistics",
    lumaOrderAlt: "Order details with cost breakdown",
    tsmDashboardAlt: "Support tickets with statuses and priorities",
    lumaCatalogTitle: "Product catalogue",
    lumaCatalogDescription:
      "Search for products, filter by category and availability, and sort by price.",
    lumaCheckoutTitle: "Cart and checkout",
    lumaCheckoutDescription:
      "Select product variants, manage the shopping cart and place orders with a preferred delivery method.",

    lumaAccountTitle: "Customer account",
    lumaAccountDescription:
      "Register, sign in, manage a delivery address and view order history and details.",

    lumaAdminTitle: "Admin dashboard",
    lumaAdminDescription:
      "View statistics, search and filter users, and inspect individual orders.",
    lumaFeaturesTitle: "Key features",
    lumaUrlStateTitle: "Table state stored in the URL",
    lumaUrlStateDescription:
      "Opening an order caused the table settings to be lost. I used URL parameters to preserve the search query, sort order and page number. Administrators can return to the list and continue working without reapplying their filters.",
    lumaSharedLogicTitle: "Shared order logic",
    lumaSharedLogicDescription:
      "The customer and admin views share the same logic for retrieving order details. I extracted a generic React hook that handles data fetching, loading states and errors while preserving type safety for both views.",
    lumaErrorHandlingTitle: "API error handling",
    lumaErrorHandlingDescription:
      "Different API responses require different messages. I used custom error classes and the instanceof operator to distinguish between unauthenticated requests, unavailable orders and unexpected failures. Users receive clear feedback without being exposed to technical details.",
    lumaUrlStateAlt:
      "Orders table with an active search, sorting by total and the second page of results.",
    lumaSharedLogicAlt:
      "Comparison of the same order details in the customer and administrator views.",
    lumaErrorHandlingAlt: "Order unavailable message in the customer account.",
    lumaTechnicalDecisionsTitle: "Technical decisions",
    lumaTestingTitle: "Testing and quality",
    lumaTestingDescription:
      "The project includes component and integration tests covering how filtering, sorting and pagination work together, customer access to their own orders, and API error handling.",
    lumaContributionTitle: "My contribution",
    lumaContributionDescription:
      "I was primarily responsible for frontend development, including React components, state management and API integration. I worked on the backend and VPS deployments with AI assistance. I also used AI as a learning mentor for code reviews, writing tests and understanding technical concepts.",
    lumaRealizationTitle: "Project implementation",
    skillsTitle: "Skills in practice",

    skillsFrontendTitle: "Frontend",
    skillsFrontendDescription:
      "In Luma Studio, I built a responsive product catalogue, shopping cart and admin panel with filtering, sorting and pagination.",

    skillsBackendTitle: "Backend and API",
    skillsBackendDescription:
      "In Support Ticket Manager, I used a REST API to manage support tickets, update their status and control user access.",

    skillsTestingTitle: "Testing",
    skillsTestingDescription:
      "In Luma Studio, I tested components, API error handling and how filtering, sorting and pagination work together.",

    skillsToolsTitle: "Tools and deployment",
    skillsToolsDescription:
      "I used Git and GitHub throughout the development of Luma Studio and deployed the application to a VPS using Docker.",
    technologyStripLabel: "Core technologies",
  },
};
