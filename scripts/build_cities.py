"""Import verified, comparable quarterly city CSV files into frontend JSON.

Run from repository root:
  python scripts/build_cities.py --city Gdynia=data/raw/city_7_4_data.csv
  python scripts/build_cities.py --city Gdynia=data/raw/city_7_4_data.csv --city Gdansk=data/raw/gdansk.csv

For other cities the CSV must contain quarter, liczba_wypadkow,
liczba_rannych and liczba_zabitych. Confirm matching definitions and scope.
"""

import argparse
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COLUMNS = {
    "accidents": "liczba_wypadkow",
    "injured": "liczba_rannych",
    "deaths": "liczba_zabitych",
}


def read_city(name, path):
    if not name.strip():
        raise ValueError("Nazwa miasta nie moze byc pusta")
    records = []
    seen = set()
    with path.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        required = {"quarter", *COLUMNS.values()}
        if not reader.fieldnames or not required.issubset(reader.fieldnames):
            raise ValueError(f"{path}: wymagane kolumny: {', '.join(sorted(required))}")
        for line, row in enumerate(reader, start=2):
            quarter = row["quarter"].strip()
            if not re.fullmatch(r"\d{4}Q[1-4]", quarter):
                raise ValueError(f"{path}:{line}: niepoprawny kwartal {quarter!r}")
            if quarter in seen:
                raise ValueError(f"{path}:{line}: powtorzony kwartal {quarter}")
            seen.add(quarter)
            record = {"city": name, "quarter": quarter}
            for key, column in COLUMNS.items():
                raw = row[column].strip()
                if not raw.isdecimal():
                    raise ValueError(f"{path}:{line}: {column} musi byc liczba calkowita >= 0")
                record[key] = int(raw)
            records.append(record)
    if not records:
        raise ValueError(f"{path}: pusty plik")
    return sorted(records, key=lambda r: r["quarter"])


def build(city_items, output):
    records = []
    seen = set()
    for item in city_items:
        if "=" not in item:
            raise ValueError("Uzyj --city Miasto=sciezka/do/pliku.csv")
        city, path_text = item.split("=", 1)
        city = city.strip()
        if not city or city.casefold() in seen:
            raise ValueError(f"Powtorzone lub puste miasto: {city!r}")
        seen.add(city.casefold())
        path = Path(path_text)
        if not path.is_absolute():
            path = ROOT / path
        records.extend(read_city(city, path))
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Zapisano {len(records)} rekordow dla {len(seen)} miast: {output}")


def main():
    parser = argparse.ArgumentParser(description="Buduj src/data/cities.json z kwartalnych CSV")
    parser.add_argument("--city", action="append", required=True, help="Miasto=plik.csv (powtorz dla kolejnych miast)")
    parser.add_argument("--output", type=Path, default=ROOT / "src/data/cities.json")
    args = parser.parse_args()
    build(args.city, args.output)


if __name__ == "__main__":
    main()
