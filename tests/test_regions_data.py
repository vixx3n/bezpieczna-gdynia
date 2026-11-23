"""Testy danych wojewódzkich wykorzystywanych w dashboardzie."""
import json
import unittest
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "src" / "data" / "regions-2025.json"


class RegionsDataTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with DATA.open(encoding="utf-8") as handle:
            cls.data = json.load(handle)
        cls.regions = cls.data["regions"]

    def test_year_and_region_count(self):
        self.assertEqual(self.data["year"], 2025)
        self.assertEqual(len(self.regions), 16)

    def test_unique_names_and_complete_numbers(self):
        names = [r["name"] for r in self.regions]
        self.assertEqual(len(set(names)), 16)
        keys = ("accidents", "injured", "deaths", "rateAccidents", "rateInjured", "rateDeaths")
        for region in self.regions:
            with self.subTest(region=region["name"]):
                for key in keys:
                    self.assertIn(key, region)
                    self.assertIsInstance(region[key], (int, float))
                    self.assertGreaterEqual(region[key], 0)

    def test_known_report_values(self):
        indexed = {r["name"]: r for r in self.regions}
        self.assertEqual(indexed["Pomorskie"]["accidents"], 1523)
        self.assertEqual(indexed["Pomorskie"]["deaths"], 101)
        self.assertAlmostEqual(indexed["Łódzkie"]["rateAccidents"], 89.9)
        self.assertAlmostEqual(indexed["Podlaskie"]["rateAccidents"], 31.3)
        self.assertIn("Mazowieckie (bez KSP)", indexed)

    def test_total_does_not_claim_to_be_all_poland(self):
        # Raport wyodrębnia obszar KSP poza 16 pozycjami województw.
        self.assertEqual(sum(r["accidents"] for r in self.regions), 19809)
        self.assertLess(19809, 20925)


if __name__ == "__main__":
    unittest.main()
