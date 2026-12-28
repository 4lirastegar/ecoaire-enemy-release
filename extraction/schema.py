"""The structure the model's answer must have."""
from typing import List, Literal

from pydantic import BaseModel, ConfigDict


class Strict(BaseModel):
    """Base class: fields that are not declared are an error."""

    model_config = ConfigDict(extra="forbid")


class Passage(Strict):
    """One quoted passage. H hypothesis, O operationalisation, C context, E evidence."""

    dimension: Literal["H", "O", "C", "E"]
    summary: str
    quote: str
    pdf_page: int


class Test(Strict):
    """One comparison that bears on the hypothesis, with a verdict."""

    comparison: Literal["home", "neighbours", "other"]
    release: Literal["total burden", "original enemies lost"]
    measure: Literal["richness", "prevalence", "abundance", "other"]
    result: str
    note: str
    verdict: Literal["support", "contradict", "neutral"]
    quote: str
    pdf_page: int


class Extraction(Strict):
    """The complete answer for one paper."""

    passages: List[Passage]
    tests: List[Test]
