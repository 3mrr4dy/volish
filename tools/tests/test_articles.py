#!/usr/bin/env python3
"""Offline test for the Simple English Wikipedia shelf in tools/articles.py.

The fixture is the real API answer for "Nile" (simple.wikipedia.org,
2026-12-13, formatversion=2, explaintext, exsectionformat=wiki). It pins
what the reader receives: headings, the end at "References", no Arabic
script left anywhere, the credit fields the reader shows, and a level.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
import articles  # noqa: E402

fails: list[str] = []


def check(ok: bool, what: str) -> None:
    if not ok:
        fails.append(what)


data = json.loads((ROOT / "tools" / "tests" / "fixtures" / "simplewiki-nile.json").read_text(encoding="utf-8"))
page = data["query"]["pages"][0]
a = articles.simple_article(page, "world", "World")
check(a is not None, "Nile fixture should become an article")
if a:
    text = json.dumps(a, ensure_ascii=False)
    check(not articles.ARABIC.search(text), "no Arabic script may reach the reader")
    check(a["body"][0]["text"].startswith("The Nile is a river in Africa."), "the Arabic bracket is left out, the sentence is kept: " + a["body"][0]["text"][:60])
    check(a["summary"] == "The Nile is a river in Africa.", "deck is the opening sentence: " + a["summary"])
    kinds = [b["t"] for b in a["body"]]
    check(kinds.count("h2") == 1 and a["body"][kinds.index("h2")]["text"] == "History of the word Nile", "one h2 kept")
    check(not any("Citizendium" in b["text"] or b["text"] == "References" for b in a["body"]), "text ends before References")
    check(a["id"] == "sw-18589", "id is sw-<pageid>")
    check(a["source"] == "Simple English Wikipedia" and a["license"] == "CC BY-SA 4.0", "source and licence")
    check(a["licenseUrl"] == "https://creativecommons.org/licenses/by-sa/4.0/", "licence link")
    check(a["historyUrl"] == "https://simple.wikipedia.org/wiki/Nile?action=history", "history link credits the authors")
    check(bool(a["changes"]), "changes are stated")
    check(a["level"] in {"A2", "B1", "B2"}, "Nile reads at A2-B2 by the Flesch estimate, got " + a["level"])
    check(a["category"] == "world" and a["categoryName"] == "World", "topic")

# Skips: missing pages, foreign hosts, too-short text.
check(articles.simple_article({"missing": True, "title": "X"}, "world", "World") is None, "missing page is skipped")
bad = dict(page, fullurl="https://example.com/wiki/Nile", canonicalurl="")
check(articles.simple_article(bad, "world", "World") is None, "only simple.wikipedia.org links")
short = dict(page, extract="A short page.\n== References ==")
check(articles.simple_article(short, "world", "World") is None, "a stub is skipped")

# A heading with nothing under it never reaches the reader.
blocks = articles.simple_blocks("First paragraph of the page goes here.\n== Empty ==\n== Kept ==\nA second paragraph sits under this heading.\n== Notes ==\nignored")
check([b["t"] for b in blocks] == ["p", "h2", "p"] and blocks[1]["text"] == "Kept", "empty heading dropped: " + repr(blocks))
# A line with Arabic outside brackets is left out whole.
blocks = articles.simple_blocks("Its name in Arabic is مصر and that is all here.\nThis is a plain English sentence for readers.")
check(len(blocks) == 1 and blocks[0]["text"].startswith("This is"), "unbracketed Arabic line dropped")

# Every shelf title has a known topic.
labels = dict(articles.FEEDS)
check(all(cat in labels for _, cat in articles.SIMPLE_WIKI), "every Simple English title has a known topic")
check(len({t for t, _ in articles.SIMPLE_WIKI}) == len(articles.SIMPLE_WIKI), "no title twice")

if fails:
    for f in fails:
        print("FAIL: " + f)
    sys.exit(1)
print("test_articles: ok")
