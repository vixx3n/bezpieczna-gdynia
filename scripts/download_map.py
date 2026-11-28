"""Pobiera administracyjne granice 16 województw (GeoJSON WGS84)."""
import json
from pathlib import Path
from urllib.request import Request, urlopen

URLS = [
    "https://raw.githubusercontent.com/ppatrzyk/polska-geojson/master/wojewodztwa/wojewodztwa-medium.geojson",
    "https://raw.githubusercontent.com/ppatrzyk/polska-geojson/master/wojewodztwa/wojewodztwa-max.geojson",
]
output = Path(__file__).resolve().parents[1] / "src" / "data" / "wojewodztwa.geojson"
for url in URLS:
    try:
        req = Request(url, headers={"User-Agent": "BezpieczneMiasta/2.0 (school project)"})
        with urlopen(req, timeout=25) as response:
            payload = response.read(12_000_000)
        data = json.loads(payload)
        if data.get("type") != "FeatureCollection" or len(data.get("features", [])) < 16:
            raise ValueError("Źródło nie udostępnia wymaganych granic GeoJSON")
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(payload)
        print(f"Pobrano {len(data['features'])} obiektów GeoJSON: {output}")
        print(f"Źródło: {url}")
        break
    except (OSError, ValueError) as exc:
        print(f"Nie udało się pobrać z {url}: {exc}")
else:
    print("Nie pobrano granic. Umieść poprawny plik GeoJSON WGS84 w src/data/wojewodztwa.geojson")
    raise SystemExit(1)
