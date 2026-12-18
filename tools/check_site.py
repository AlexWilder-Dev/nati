#!/usr/bin/env python3
"""Check the static site: every local link and asset exists, every image has alt text
(empty alt for decorative ones is fine), every page has a title, a description and one h1,
and ids are unique.

Run from the repository root:  python3 tools/check_site.py [folder]
Standard library only. Exits non-zero if anything is wrong.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent).resolve()
PAGES = sorted(p for p in ROOT.rglob("*.html") if not ({".git", "node_modules", "research", "_site"} & set(p.relative_to(ROOT).parts)))


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs, self.ids, self.no_alt = [], [], []
        self.h1 = 0
        self.title = self.desc = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        for key in ("href", "src"):
            if a.get(key):
                self.refs.append(a[key])
        if a.get("srcset"):
            self.refs += [part.strip().split(" ")[0] for part in a["srcset"].split(",")]
        if tag == "img" and "alt" not in a:
            self.no_alt.append(a.get("src"))
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self.title = True
        if tag == "meta" and a.get("name") == "description" and a.get("content"):
            self.desc = True


problems = []
for page in PAGES:
    p = Page()
    p.feed(page.read_text(encoding="utf-8"))
    rel = page.relative_to(ROOT)
    if not p.title: problems.append(f"{rel}: no <title>")
    if not p.desc: problems.append(f"{rel}: no meta description")
    if p.h1 != 1: problems.append(f"{rel}: {p.h1} <h1> elements")
    for src in p.no_alt: problems.append(f"{rel}: image without alt: {src}")
    dupes = {i for i in p.ids if p.ids.count(i) > 1}
    if dupes: problems.append(f"{rel}: duplicate ids {sorted(dupes)}")
    for ref in p.refs:
        u = urlsplit(ref)
        if u.scheme or ref.startswith(("#", "mailto:", "tel:", "//")):
            continue
        path = unquote(u.path)
        if not path:
            continue
        target = (page.parent / path).resolve()
        if path.endswith("/"):
            target = target / "index.html"
        if not target.exists():
            problems.append(f"{rel}: missing {ref}")
        elif u.fragment and target.suffix == ".svg":
            if f'id="{u.fragment}"' not in target.read_text(encoding="utf-8"):
                problems.append(f"{rel}: {ref} has no #{u.fragment}")

if problems:
    print("\n".join(problems))
    sys.exit(1)
print(f"{len(PAGES)} pages checked, all links and images present.")
