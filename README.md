# Bezpieczne Regiony 2.0 🚦

Interaktywny dashboard bezpieczeństwa drogowego w **16 województwach Polski**, oparty na oficjalnym raporcie Komendy Głównej Policji za **2025 rok**.

Projekt powstał jako rozwinięcie aplikacji „Bezpieczna Gdynia”. Obecna wersja skupia się na analizie województw, dlatego dawny panel kwartalnych danych miejskich nie jest już częścią interfejsu.

## Po co powstał projekt?

Aplikacja pomaga mieszkańcom i osobom zainteresowanym bezpieczeństwem ruchu drogowego porównywać skalę zarejestrowanych wypadków oraz poznawać różnice między regionami. Jest narzędziem edukacyjnym opartym na danych historycznych. **Nie przewiduje ryzyka konkretnej podróży i nie wskazuje ulic, których należy unikać.**

## Funkcje

- **Przegląd:** wybór województwa; liczby wypadków, rannych i zabitych; porównanie z wartością ogólnopolską.
- **Mapa Polski:** interaktywne granice 16 województw, kolory zależne od wskaźnika i panel szczegółów.
- **Ranking:** sortowanie według sześciu miar oraz wyszukiwanie województwa.
- **Porównania:** zestawienie dwóch województw i średniej krajowej.
- **Wnioski:** najważniejsze informacje z raportu Policji, m.in. dotyczące pór roku, dni tygodnia i godzin.
- **Dane i CSV:** tabela wszystkich województw oraz pobieranie zestawienia CSV.
- **Zakładki:** przechodzenie między sekcjami bez długiego przewijania strony.

## Dane i ograniczenia

**Źródło:** [Komenda Główna Policji, *Wypadki drogowe w Polsce w 2025 roku*](https://statystyka.policja.pl/download/20/473186/Wypadkidrogowew2025roku.pdf), strony 8 i 12. Dane z policyjnej bazy SEWIK, a wskaźniki ludnościowe z raportu wykorzystują dane GUS według stanu na 30 czerwca 2025 r.

- Zakres: **2025 rok**. W aktualnym wydaniu nie ma danych dla innych lat na poziomie województw.
- Region „Mazowieckie (bez KSP)” **nie obejmuje Warszawy i podległych Komendzie Stołecznej Policji powiatów**. KSP jest wykazane osobno w raporcie, a w aplikacji nie stanowi siedemnastego województwa.
- Łączna liczba zdarzeń z samych 16 pozycji wojewódzkich nie odpowiada całemu krajowi ze względu na wydzielenie obszaru KSP.
- Wypadki na 100 tys. mieszkańców umożliwiają porównanie w przeliczeniu na ludność, ale nie uwzględniają m.in. natężenia ruchu i liczby przejechanych kilometrów.
- Mapa używa zewnętrznego pliku GeoJSON z granicami województw. Należy sprawdzić jego pochodzenie i warunki wykorzystania przed publikacją.

## Uruchomienie lokalne (Windows)

Wymagania: Python 3 oraz przeglądarka internetowa. Pierwsze przygotowanie danych i pobranie granic może wymagać internetu.

```cmd
 git clone https://github.com/vixx3n/bezpieczna-gdynia.git
 cd bezpieczna-gdynia
```

**Uwaga:** do czasu opublikowania wersji 2.0 repozytorium GitHub zawiera starszą wersję. Poniższe kroki dotyczą lokalnego projektu po podmianie plików z pakietu aktualizacji.

Pliki `src/data/regions-2025.json` oraz `src/data/wojewodztwa.geojson` muszą znajdować się na swoich miejscach. Jeżeli pliku mapy brakuje, uruchom skrypt `scripts/download_map.py` dodany w poprzednim etapie:

```cmd
python scripts\download_map.py
```

Potem, w głównym katalogu projektu:

```cmd
scripts\run_demo.cmd
```

Otwórz `http://127.0.0.1:8000/`. Zatrzymanie lokalnego serwera: `Ctrl+C` w terminalu.

Jeżeli `run_demo.cmd` przygotowuje też dawne kwartalne dane Gdyni, jest to element starszej infrastruktury. Nowy interfejs odczytuje dane wojewódzkie z `src/data/regions-2025.json`.

## Testy

Test danych województw:

```cmd
python -m unittest discover -s tests -p "test_regions_data.py" -v
```

Sprawdzenie składni JavaScript (jeżeli masz Node.js):

```cmd
node --check src\app.js
node --check src\ui-enhancements.js
```

Przed oddaniem sprawdź ręcznie wszystkie sześć zakładek, zmianę województwa, mapę, ranking, porównywarkę i eksport CSV. Automatyczny test danych nie zastępuje testowania w przeglądarce.

## Struktura istotnych plików

```text
src/
  index.html                 # interfejs i zakładki
  style.css                  # wygląd
  app.js                     # logika i wykresy
  ui-enhancements.js         # nawigacja i wyszukiwarka
  data/
    regions-2025.json       # statystyki województw
    wojewodztwa.geojson     # granice na mapie
scripts/
  run_demo.cmd               # lokalne demo
  download_map.py            # pobieranie granic
tests/
  test_regions_data.py       # kontrola jakości danych
```

## Dziennik prac i plan rozwoju

Szczegółowy opis prac i plan na 16–29 listopada 2026 r. znajduje się w [docs/dziennik-prac-16-29-listopada-2026.md](docs/dziennik-prac-16-29-listopada-2026.md). Prace po 23 listopada są oznaczone jako planowane.

## Rozwój i współpraca

Zgłoszenia i propozycje zmian: [GitHub Issues](https://github.com/vixx3n/bezpieczna-gdynia/issues). Zasady współpracy opisano w `CONTRIBUTING.md`, a zmiany w `CHANGELOG.md`.

**Autor:** Jakub Woźniak  
**Licencja kodu projektu:** MIT (plik `LICENSE`). Dane i granice administracyjne mogą podlegać osobnym warunkom udostępniania.
