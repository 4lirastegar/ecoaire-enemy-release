"""Tests that the website data is complete and fits the papers: python3 -m unittest"""
import csv
import json
import re
import unittest

from extraction.papers import ROOT, load_site_data
from review.__main__ import build


def numbers(text):
    return set(re.findall(r"\d+(?:\.\d+)?", text))


class SiteData(unittest.TestCase):
    def setUp(self):
        self.data = load_site_data()
        self.places = json.loads((ROOT / "data" / "places.json").read_text(encoding="utf-8"))

    def test_site_data_is_built_from_the_extraction(self):
        self.assertEqual(self.data, build())

    def test_links_lead_to_passages(self):
        known = {claim["id"] for claim in self.data["claims"]}
        for item in self.data["tests"] + self.data["differences"]:
            self.assertLessEqual(set(item["claims"]), known)

    def test_every_quote_is_marked_on_a_page_picture(self):
        self.assertEqual(set(self.places), {claim["id"] for claim in self.data["claims"]})
        for place in self.places.values():
            self.assertTrue((ROOT / place["picture"]).is_file())
            self.assertTrue(place["boxes"])
            for left, top, width, height in place["boxes"]:
                self.assertTrue(0 <= left and 0 <= top and left + width <= 1 and top + height <= 1)

    def test_picture_shows_the_cited_page(self):
        for claim in self.data["claims"]:
            self.assertIn(f"{claim['study']}-{claim['page']}.jpg", self.places[claim["id"]]["picture"])

    def test_shown_numbers_are_in_the_source(self):
        """Every compared number is in the quote, the result or the remark of its test."""
        quotes = {claim["id"]: claim["quote"] for claim in self.data["claims"]}
        for test in self.data["tests"]:
            source = numbers(" ".join([quotes[test["claims"][0]], test["result"], test["caveat"]]))
            for name, value in test["plain"].get("rows", []):
                if name != "Known from home":  # the 100 % that the share is taken of
                    self.assertIn(str(value), source, test["id"])

    def test_summaries_use_numbers_from_their_passages(self):
        for study, summary in self.data["summaries"].items():
            for dimension, text in summary.items():
                source = " ".join(
                    f"{claim['quote']} {claim['summary']}" for claim in self.data["claims"]
                    if claim["study"] == study and claim["dimension"] == dimension)
                self.assertLessEqual(numbers(text), numbers(source), f"{study} {dimension}")

    def test_infected_minnows_follow_from_table_1(self):
        with open(ROOT / "data" / "pettersen_table1.csv", encoding="utf-8") as file:
            table = list(csv.DictReader(file))
        shares = []
        for group in ("native", "introduced"):
            rows = [row for row in table if row["group"] == group]
            shares.append(round(100 * sum(int(row["n_infected"]) for row in rows) / sum(int(row["n_fish"]) for row in rows)))
        shown = next(test["plain"]["rows"] for test in self.data["tests"] if test["id"] == "P2")
        self.assertEqual(shares, [value for _, value in shown])

    def test_papers_are_there_to_open(self):
        for study in self.data["studies"].values():
            self.assertTrue((ROOT / "papers" / study["file"]).is_file())


if __name__ == "__main__":
    unittest.main()
