#!/usr/bin/env python3
"""Annonce à IndexNow (Bing, Yandex, Naver…) les seules pages modifiées.

Usage : python tools/indexnow.py index.html article-01-cinq-regles.html
Google n'utilise pas IndexNow : il lit le sitemap.
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from CELESTBIP_MASTER import INDEXNOW_KEY, SITE_URL  # noqa: E402


def public_urls(paths) -> list:
    """Chemins de fichiers publiés -> adresses publiques, sans la page de retour de commande."""
    urls = []
    for path in paths:
        if path.endswith(".html") and path != "merci.html":
            urls.append(SITE_URL + (path[:-len("index.html")] if path.endswith("index.html") else path))
    return sorted(set(urls))


def payload(urls) -> dict:
    return {"host": urlsplit(SITE_URL).netloc, "key": INDEXNOW_KEY,
            "keyLocation": f"{SITE_URL}{INDEXNOW_KEY}.txt", "urlList": urls}


def key_is_live() -> bool:
    try:
        with urllib.request.urlopen(f"{SITE_URL}{INDEXNOW_KEY}.txt", timeout=15) as answer:
            return answer.read().decode().strip() == INDEXNOW_KEY
    except (urllib.error.URLError, TimeoutError):
        return False


def main() -> int:
    urls = public_urls(sys.argv[1:])
    if not urls:
        print("IndexNow : aucune page modifiée.")
        return 0
    for _ in range(20):  # GitHub Pages met jusqu'à quelques minutes à servir la nouvelle version
        if key_is_live():
            break
        time.sleep(15)
    else:
        print("IndexNow : clé pas encore en ligne, rien envoyé.")
        return 1
    request = urllib.request.Request("https://api.indexnow.org/indexnow", data=json.dumps(payload(urls)).encode(),
                                     headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(request, timeout=30) as answer:
            print(f"IndexNow : {answer.status}, {len(urls)} page(s) annoncée(s).")
            return 0
    except urllib.error.HTTPError as error:
        print(f"IndexNow : refus {error.code} {error.read().decode(errors='replace')[:300]}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
