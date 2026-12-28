"""Build the prompt and call the language model."""
import hashlib
import pathlib

from .grounding import ground
from .schema import Extraction

DEFAULT_MODEL = "claude-opus-5-6"
PROMPTS = pathlib.Path(__file__).resolve().parent / "prompts"
EXTRACT_PROMPT = (PROMPTS / "extract.md").read_text(encoding="utf-8")
REPAIR_PROMPT = (PROMPTS / "repair.md").read_text(encoding="utf-8")


def prompt_id():
    """Short fingerprint that shows which version of the prompt was used."""
    return hashlib.sha256(EXTRACT_PROMPT.encode()).hexdigest()[:12]


def build_prompt(pages):
    """Return the instructions followed by the paper, page by page."""
    paper = "\n".join(
        f'<page number="{number}">\n{text.strip()}\n</page>'
        for number, text in enumerate(pages, 1)
    )
    return f"{EXTRACT_PROMPT}\n<paper>\n{paper}\n</paper>"


def ask(client, model, messages):
    """Send one request whose answer has to fit the Extraction schema."""
    with client.beta.messages.stream(
        model=model,
        max_tokens=64000,
        thinking={"type": "adaptive"},
        output_config={"effort": "high"},
        output_format=Extraction,
        # If the model declines a request, the API retries it on a fallback model.
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        messages=messages,
    ) as stream:
        reply = stream.get_final_message()
    if reply.stop_reason != "end_turn" or reply.parsed_output is None:
        raise RuntimeError(f"no usable answer, stop_reason={reply.stop_reason}")
    return reply


def extract(client, model, pages):
    """Extract one paper; quotes that are not in it are sent back once.

    Returns the accepted items, the rejected items, the model that answered and
    the number of quotes that were not found at the first try.
    """
    messages = [{"role": "user", "content": build_prompt(pages)}]
    reply = ask(client, model, messages)
    accepted, rejected = ground(reply.parsed_output, pages)
    missing_at_first = len(rejected)

    if rejected:
        quotes = "\n".join(f"- {item['quote']}" for item in rejected)
        messages.append({"role": "assistant", "content": reply.content})
        messages.append({"role": "user", "content": REPAIR_PROMPT.replace("{quotes}", quotes)})
        second = ask(client, model, messages)
        repaired, rejected = ground(second.parsed_output, pages)
        for kind in accepted:
            accepted[kind] += repaired[kind]

    return accepted, rejected, reply.model, missing_at_first
