"""Tests without PDFs or API: python3 -m unittest"""
import types
import unittest

from evaluation.matching import match_passages, match_tests
from extraction.grounding import ground
from extraction.model import extract
from extraction.schema import Extraction

PAGES = ["Title page", "Introduced species lose some of their nat-\nural enemies.", "Results"]
REAL = "lose some of their natural enemies"
FAKE = "lose all of their natural enemies"


def answer(quote, page):
    passage = {"dimension": "H", "summary": "s", "quote": quote, "pdf_page": page}
    return Extraction(passages=[passage], tests=[])


class FakeClient:
    """Stands in for the API and returns the prepared answers in order."""

    def __init__(self, *answers):
        self.answers, self.requests = list(answers), []
        self.beta = types.SimpleNamespace(messages=self)

    def stream(self, **request):
        self.requests.append(list(request["messages"]))
        return self

    def __enter__(self):
        return self

    def __exit__(self, *error):
        return False

    def get_final_message(self):
        return types.SimpleNamespace(stop_reason="end_turn", parsed_output=self.answers.pop(0),
                                     content=[], model="fake")


class Grounding(unittest.TestCase):
    def test_quote_across_a_hyphenated_line_break_is_found(self):
        accepted, rejected = ground(answer(REAL, 2), PAGES)
        self.assertEqual((len(accepted["passages"]), rejected), (1, []))

    def test_wrong_page_is_corrected(self):
        item = ground(answer(REAL, 3), PAGES)[0]["passages"][0]
        self.assertEqual((item["pdf_page"], item["model_said_page"]), (2, 3))

    def test_invented_quote_is_rejected(self):
        accepted, rejected = ground(answer(FAKE, 2), PAGES)
        self.assertEqual((accepted["passages"], len(rejected)), ([], 1))


class Repair(unittest.TestCase):
    def test_invented_quote_is_sent_back_once(self):
        client = FakeClient(answer(FAKE, 2), answer(REAL, 2))
        accepted, rejected, _, missing_at_first = extract(client, "fake", PAGES)
        self.assertEqual((len(accepted["passages"]), rejected, missing_at_first), (1, [], 1))
        self.assertIn(FAKE, client.requests[1][-1]["content"])

    def test_quote_that_stays_wrong_is_rejected(self):
        client = FakeClient(answer(FAKE, 2), answer(FAKE, 2))
        accepted, rejected, _, _ = extract(client, "fake", PAGES)
        self.assertEqual((accepted["passages"], len(rejected)), ([], 1))
        self.assertEqual(len(client.requests), 2)


class Matching(unittest.TestCase):
    def test_overlap_and_missing(self):
        texts = ["introducedspecieslosesomeenemies"]
        claims = [{"id": "A", "dimension": "H", "quote": "species lose some enemies", "pdf_page": 1},
                  {"id": "B", "dimension": "H", "quote": "introduced", "pdf_page": 1}]
        extracted = {"passages": [{"dimension": "H", "quote": "lose some enemies", "pdf_page": 1}], "tests": []}
        rows, extra = match_passages(claims, extracted, texts, {})
        self.assertEqual(([row["match"] for row in rows], extra), (["same text", "missing"], []))

    def test_mixed_verdicts_do_not_agree(self):
        reference = [{"id": "T", "comparison": "home", "concept": "total burden",
                      "measure": "abundance", "verdict": "support"}]
        test = {"comparison": "home", "release": "total burden", "measure": "abundance"}
        both = [{**test, "verdict": "support"}, {**test, "verdict": "neutral"}]
        self.assertFalse(match_tests(reference, both)[0][0]["agree"])
        self.assertTrue(match_tests(reference, both[:1] * 2)[0][0]["agree"])


if __name__ == "__main__":
    unittest.main()
