#!/usr/bin/env python3
"""Build a random sample from NIKL's public Elementary-level vocabulary."""

import argparse
import html
import json
import random
import re
import time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

HANGUL_WORD = re.compile(r"^[가-힣]+$")
ROMANIZATION = re.compile(r"^[a-z][a-z' -]*$", re.IGNORECASE)
NIKL_SEARCH_URL = "https://krdict.korean.go.kr/eng/dicSearchDetail/searchDetailWordsResult"
KAIKKI_SOURCE = "https://kaikki.org/dictionary/Korean/"


def clean_gloss(value):
    value = html.unescape(re.sub(r"<[^>]*>", "", value))
    return " ".join(value.split()).strip()


def parse_nikl_results(page_html):
    entries = []
    for block in re.findall(r"<dl>(.*?)</dl>", page_html, re.DOTALL):
        id_match = re.search(r"checkSubmit\('([0-9]+)',''\)", block)
        word_match = re.search(r'<span class="word_type1_17">(.*?)</span>', block, re.DOTALL)
        if not id_match or not word_match:
            continue

        word = clean_gloss(word_match.group(1))
        word = re.sub(r"\s+[1-9]$", "", word).strip()
        if not HANGUL_WORD.fullmatch(word):
            continue

        gloss_match = re.search(r'<dd class="manyLang6">(.*?)</dd>', block, re.DOTALL)
        gloss = clean_gloss(gloss_match.group(1)) if gloss_match else ""
        gloss = re.sub(r"^\d+\.\s*", "", gloss)
        if gloss:
            entries.append({"hangul": word, "meaning": gloss, "source_id": id_match.group(1)})
    return entries


def fetch_nikl_elementary_words():
    """Fetch the public Elementary-level search results; this is not the keyed API."""
    words = {}
    for page_number in range(1, 100):
        query = urlencode({
            "nation": "eng",
            "nationCode": "6",
            "searchFlag": "Y",
            "currentPage": page_number,
            "imcnt": "1",
            "blockCount": "100",
        })
        request = Request(
            f"{NIKL_SEARCH_URL}?{query}",
            headers={"User-Agent": "HanaKoreanStudy/1.0 (educational vocabulary builder)"},
        )
        with urlopen(request, timeout=30) as response:
            page_html = response.read().decode("utf-8", "replace")
        entries = parse_nikl_results(page_html)
        for item in entries:
            words.setdefault(item["hangul"], item)
        if len(re.findall(r"<dl>(.*?)</dl>", page_html, re.DOTALL)) < 100:
            break
        time.sleep(0.25)
    return list(words.values())


def load_kaikki_romanizations(path):
    romanizations = {}
    with path.open(encoding="utf-8") as source:
        for line in source:
            entry = json.loads(line)
            word = entry.get("word", "")
            if not HANGUL_WORD.fullmatch(word):
                continue
            roman = next(
                (
                    form.get("form")
                    for form in entry.get("forms", [])
                    if "romanization" in form.get("tags", []) and form.get("form")
                ),
                None,
            )
            if not roman:
                roman = next(
                    (form.get("roman") for form in entry.get("forms", []) if form.get("roman")),
                    None,
                )
            if roman:
                roman = roman.strip().lower()
                if ROMANIZATION.fullmatch(roman):
                    romanizations.setdefault(word, roman)
    return romanizations


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kaikki_jsonl", type=Path, help="Kaikki Korean JSONL download for romanization")
    parser.add_argument("output", type=Path, help="Generated JavaScript output path")
    parser.add_argument("--count", type=int, default=1000)
    parser.add_argument("--seed", type=int, default=20261216)
    args = parser.parse_args()

    nikl_words = fetch_nikl_elementary_words()
    romanizations = load_kaikki_romanizations(args.kaikki_jsonl)
    candidates = []
    for entry in nikl_words:
        roman = romanizations.get(entry["hangul"])
        if not roman:
            continue
        candidates.append({
            "hangul": entry["hangul"],
            "roman": roman,
            "accepted": list(dict.fromkeys([roman, roman.replace("'", "")])),
            "meaning": entry["meaning"],
        })
    if len(candidates) < args.count:
        raise SystemExit(
            f"Only {len(candidates)} NIKL Elementary entries have a Kaikki romanization; need {args.count}."
        )

    random.Random(args.seed).shuffle(candidates)
    selected = candidates[: args.count]
    lines = [
        "/*",
        " * Headwords and English glosses: NIKL Basic Korean Dictionary, Elementary level.",
        " * Romanization: Kaikki Korean dictionary, extracted from English Wiktionary.",
        " * Random sample from Elementary-level entries with matching romanization; not frequency-ranked.",
        " * NIKL copyright policy: https://krdict.korean.go.kr/eng/kboardPolicy/copyRightTermsInfo",
        f" * Kaikki source and CC BY-SA 4.0: {KAIKKI_SOURCE} | https://creativecommons.org/licenses/by-sa/4.0/",
        " */",
        "window.hanaVocabulary = [",
    ]
    lines.extend(
        "  " + json.dumps(item, ensure_ascii=False, separators=(",", ":")) + ","
        for item in selected
    )
    lines.extend(["];"])
    args.output.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {len(selected)} NIKL Elementary entries from {len(candidates)} romanization matches (seed {args.seed}).")


if __name__ == "__main__":
    main()
