"""Tests that the website data is complete: python3 -m unittest"""
import json
import re
import unittest

from extraction.papers import ROOT, load_site_data
from review.__main__ import build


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

    def test_every_test_has_a_plain_text(self):
        content = (ROOT / "site" / "content.js").read_text(encoding="utf-8")
        texts = re.search(r"export const TESTS = \{(.*?)\n\};", content, re.S)[1]
        self.assertEqual(set(re.findall(r"^  (\w+): \{", texts, re.M)), {test["id"] for test in self.data["tests"]})


if __name__ == "__main__":
    unittest.main()
