#!/usr/bin/env python3
"""Mesure hebdomadaire Lighthouse (mobile) des sites publics.

La vitesse varie d'une machine à l'autre : elle est affichée sans faire échouer la tâche.
Code de sortie 1 si accessibilité, bonnes pratiques ou SEO passent sous 90.
"""
import json
import os
import subprocess
import sys

VERSION = "13.9.1"
PAGES = ("https://infocee.tinypages.co/", "https://celeste-guides.lovable.app/",
         "https://ceeentreprises-dev.github.io/CelesteBip-starter/", "https://bonplan-select-ch.vercel.app/",
         "https://onyx-rix.vercel.app/", "https://celeste-bip-labs.vercel.app/")
STABLE = ("accessibility", "best-practices", "seo")


def scores(report: dict) -> dict:
    """Notes sur 100 des quatre catégories suivies ; 0 si Lighthouse n'a pas pu conclure."""
    return {key: round((report.get("categories", {}).get(key, {}).get("score") or 0) * 100)
            for key in ("performance",) + STABLE}


def measure(url: str) -> dict:
    command = ["npx", "--yes", f"lighthouse@{VERSION}", url, "--quiet", "--output=json",
               "--chrome-flags=--headless=new --no-sandbox"]
    try:
        return scores(json.loads(subprocess.run(command, capture_output=True, text=True, timeout=240).stdout))
    except (ValueError, subprocess.TimeoutExpired):
        return scores({})


def main() -> int:
    lines, bad = ["# Lighthouse mobile", "", "| Page | Vitesse | Accessibilité | Bonnes pratiques | SEO |",
                  "|---|---|---|---|---|"], []
    for url in PAGES:
        note = measure(url)
        lines.append("| " + " | ".join([url] + [str(value) for value in note.values()]) + " |")
        bad += [f"- {url} : {key} à {note[key]}" for key in STABLE if note[key] < 90]
    print("\n".join(lines + [""] + bad))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
            summary.write("\n".join(lines + [""] + bad) + "\n")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
