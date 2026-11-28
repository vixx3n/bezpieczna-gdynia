# CHANGELOG

Historia rozwoju projektu. Data odnosi się do przygotowania lokalnej wersji, nie do publikacji na GitHubie.

## [2.0.0] - 2026-11-23 (lokalnie, nieopublikowane)

### Added
- Dashboard 16 województw z danymi KGP za 2025 rok.
- Wybór województwa i wskaźnika na stronie głównej.
- Interaktywna mapa województw z prawdziwymi granicami GeoJSON.
- Ranking województw z wyszukiwaniem i sortowaniem.
- Porównywarka dwóch województw z odniesieniem do wartości ogólnopolskiej.
- Panel wniosków edukacyjnych z raportu Policji.
- Zakładki: Przegląd, Mapa Polski, Ranking, Porównania, Wnioski, Dane i CSV.
- Eksport tabeli województw do CSV.
- Automatyczny test struktury i kompletności danych regionalnych.

### Changed
- Główny zakres analizy zmieniono z Gdyni na województwa.
- Ujednolicono wygląd i nawigację, ograniczając przewijanie strony.
- Podkreślono ograniczenia danych: rok 2025, wydzielony obszar KSP, brak oceny pojedynczych tras.

### Removed
- Nieaktywną porównywarkę miast bez porównywalnego źródła danych.
- Kwartalne statystyki Gdyni z aktualnego interfejsu.

### Notes
- Nie potwierdzono jeszcze publicznego wdrożenia wersji 2.0 ani automatycznego wyniku GitHub Actions.
- Dokumentacja końcowa wersji 1.0 powinna zostać oznaczona jako archiwalna lub zaktualizowana przy publikacji wersji 2.0.

## Dziennik realizacji (16–29 listopada 2026)

Harmonogram wykonanych i planowanych działań znajduje się w [docs/dziennik-prac-16-29-listopada-2026.md](docs/dziennik-prac-16-29-listopada-2026.md). Daty przypisania prac do poszczególnych dni 16–22 są rekonstrukcją etapów, nie potwierdzonym dziennikiem godzinowym.

## [1.0.0] - wcześniejsza wersja

- Pierwszy dashboard kwartalnych statystyk wypadków drogowych w Gdyni.
- Pobieranie i przetwarzanie danych CSV/JSON, lokalny serwer demo, podstawowe testy i dokumentacja open source.
