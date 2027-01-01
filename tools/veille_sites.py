#!/usr/bin/env python3
"""Contrôle hebdomadaire des sites publics : pages, plan du site, balises et liens internes au groupe.

Aucun lien affilié n'est ouvert : seuls les domaines du groupe (OWN) sont suivis.
Code de sortie 1 si un problème est trouvé ; GitHub prévient alors par e-mail.
"""
import os
import re
import sys
import time
import urllib.error
import urllib.request
from html import unescape
from urllib.parse import urljoin, urlsplit

SITES = ("https://infocee.tinypages.co/", "https://celeste-guides.lovable.app/",
         "https://ceeentreprises-dev.github.io/CelesteBip-starter/",
         "https://bonplan-select-ch.vercel.app/", "https://onyx-rix.vercel.app/")
OWN = tuple(urlsplit(site).netloc for site in SITES) + ("djpp.tinypages.co", "laracail.gumroad.com")


def fetch(url: str) -> tuple:
    """(code, adresse finale, texte) ; deux essais pour ignorer une coupure passagère."""
    for attempt in range(2):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (veille CelestBIP)"})
            with urllib.request.urlopen(request, timeout=25) as answer:
                return answer.status, answer.url, answer.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as error:
            if error.code < 500 and error.code != 429:
                return error.code, url, ""
            code = error.code
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            code = 0
        if attempt == 0:
            time.sleep(10)
    return code, url, ""


def page_problems(html: str) -> list:
    problems = []
    title = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
    if not title or not title.group(1).strip():
        problems.append("titre absent")
    if not re.search(r'<meta[^>]+name="description"[^>]+content="[^"]{20,}', html):
        problems.append("description absente ou trop courte")
    if re.search(r'<meta[^>]+name="robots"[^>]+noindex', html):
        problems.append("page du plan du site marquée noindex")
    return problems


def own_links(html: str, base: str) -> set:
    links = {urljoin(base, unescape(href)).split("#")[0] for href in re.findall(r'<a[^>]+href="([^"]+)"', html)}
    return {link for link in links if urlsplit(link).netloc in OWN}


def lost(link: str, code: int, final: str) -> bool:
    """Lien cassé, ou redirigé vers un site qui n'appartient pas au groupe."""
    return code in (404, 410) or (code == 200 and urlsplit(final).netloc not in OWN)


def main() -> int:
    issues, pages, links = [], 0, {}
    for site in SITES:
        code, _, sitemap = fetch(site + "sitemap.xml")
        urls = re.findall(r"<loc>\s*(.*?)\s*</loc>", sitemap)
        if code != 200 or not urls:
            issues.append(f"{site} : plan du site illisible (code {code})")
            urls = [site]
        for url in urls:
            code, _, html = fetch(url)
            pages += 1
            if code != 200:
                issues.append(f"{url} : code {code}")
                continue
            issues += [f"{url} : {problem}" for problem in page_problems(html)]
            for link in own_links(html, url):
                links.setdefault(link, url)
    for link, source in sorted(links.items()):
        code, final, _ = fetch(link)
        if lost(link, code, final):
            issues.append(f"{source} : lien perdu {link} (code {code}, arrive sur {final})")
    report = [f"# Veille des sites : {pages} pages, {len(links)} liens contrôlés", ""]
    report += [f"- {issue}" for issue in issues] or ["Aucun problème."]
    print("\n".join(report))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
            summary.write("\n".join(report) + "\n")
    return 1 if issues else 0


if __name__ == "__main__":
    sys.exit(main())
