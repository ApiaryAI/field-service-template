#!/usr/bin/env python3
"""Check the exported site before release; no network or dependencies.

Run after next build, for example:
  python scripts/verify-seo.py --environment production
  python scripts/verify-seo.py --environment preview --preview-origin https://example.vercel.app

The sitemap always describes the intended production site. Preview HTML must
exclude itself from indexing; robots.txt permits reading that noindex metadata
without advertising the sitemap.
"""
from __future__ import annotations

import argparse
import json
import re
import struct
import sys
import shutil
import tempfile
from collections import Counter
from dataclasses import dataclass, field
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET
import unicodedata


ROOT = Path(__file__).resolve().parents[1]
OUT = Path(tempfile.mkdtemp(prefix="site-seo-build-"))


def prepare_prerendered_output():
    """Inspect actual Next build artifacts; the live app now also has a POST function."""
    build = ROOT / ".next/server/app"
    if not build.is_dir():
        raise RuntimeError("Run next build before checking SEO output")
    shutil.copytree(ROOT / "public", OUT, dirs_exist_ok=True)
    shutil.copytree(ROOT / ".next/static", OUT / "_next/static", dirs_exist_ok=True)
    for source in build.rglob("*.html"):
        relative = source.relative_to(build)
        destination = OUT / (relative if relative.as_posix() == "index.html" else relative.with_suffix("") / "index.html")
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, destination)
    for source in build.rglob("*.body"):
        destination = OUT / source.relative_to(build).with_suffix("")
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, destination)
# The business's own expectations: content/checks/seo.json.
CONFIG = json.loads((ROOT / "content/checks/seo.json").read_text(encoding="utf-8"))
ORIGIN = CONFIG["origin"]
PRIMARY = list(CONFIG["primary_pages"])
ORG = CONFIG["organization"]
NOTE_MARKERS = "|".join(re.escape(m) for m in CONFIG["draft_note_markers"])
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


@dataclass
class Element:
    tag: str
    attrs: dict[str, str]
    children: list = field(default_factory=list)

    def walk(self):
        yield self
        for child in self.children:
            if isinstance(child, Element):
                yield from child.walk()

    def text(self):
        return "".join(child.text() if isinstance(child, Element) else child for child in self.children)


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.root = Element("document", {})
        self.stack = [self.root]
        self.feed(path.read_text(encoding="utf-8"))
        self.nodes = list(self.root.walk())[1:]
        self.ids = {n.attrs["id"] for n in self.nodes if "id" in n.attrs}
        self.meta = {}
        for n in self.nodes:
            if n.tag == "meta":
                key = n.attrs.get("name", n.attrs.get("property", "")).lower()
                self.meta.setdefault(key, []).append(n.attrs.get("content", ""))

    def handle_starttag(self, tag, attrs):
        node = Element(tag, {key: value or "" for key, value in attrs})
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def normal(text):
    return " ".join(text.split())


def route_for(path):
    rel = path.relative_to(OUT).as_posix()
    if rel == "index.html":
        return "/"
    if rel.endswith("/index.html"):
        return "/" + rel[:-len("index.html")]
    return "/" + rel[:-len(".html")] + "/"


def export_target(path):
    clean = unquote(path).lstrip("/")
    candidate = (OUT / clean).resolve()
    if not candidate.is_relative_to(OUT.resolve()):
        return None
    if candidate.is_file():
        return candidate
    index = candidate / "index.html"
    return index if index.is_file() else None


def jpeg_size(path):
    data = path.read_bytes()
    if data[:2] != b"\xff\xd8":
        raise ValueError("not a JPEG")
    p = 2
    while p + 4 <= len(data):
        if data[p] != 255:
            raise ValueError("invalid JPEG marker")
        while p < len(data) and data[p] == 255:
            p += 1
        marker = data[p]
        p += 1
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            continue
        length = struct.unpack_from(">H", data, p)[0]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            height, width = struct.unpack_from(">HH", data, p + 3)
            return width, height
        if length < 2:
            raise ValueError("invalid JPEG segment")
        p += length
    raise ValueError("JPEG dimensions not found")


def main():
    prepare_prerendered_output()
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--environment", choices=("production", "preview"), required=True)
    parser.add_argument("--preview-origin", help="Origin used for VERCEL_URL at preview build time")
    args = parser.parse_args()
    preview_origin = (args.preview_origin or ORIGIN).rstrip("/")
    if not urlsplit(preview_origin).scheme:
        parser.error("--preview-origin needs https://")
    production = args.environment == "production"
    asset_origin = ORIGIN if production else preview_origin
    local_hosts = {urlsplit(ORIGIN).netloc, urlsplit(preview_origin).netloc}
    failures = []
    checks = 0

    def check(condition, name, page="", detail=""):
        nonlocal checks
        checks += 1
        if not condition:
            failures.append({"check": name, **({"page": page} if page else {}), **({"detail": detail} if detail else {})})

    docs = {}
    paths = sorted(OUT.rglob("*.html")) if OUT.is_dir() else []
    check(bool(paths), "static HTML output exists")
    for path in paths:
        try:
            docs[path] = Document(path)
        except Exception as exc:
            check(False, "HTML parses", path.relative_to(OUT).as_posix(), str(exc))
    by_route = {route_for(path): doc for path, doc in docs.items()}

    published = set()
    drafts = set()
    guide_images = {}
    # Section switches, read the way app/sitemap.ts sees them (content/sections.ts).
    sections_source = (ROOT / "content/sections.ts").read_text(encoding="utf-8")
    section_on = lambda key: bool(re.search(rf"^\s*{key}:\s*\{{\s*enabled:\s*true\b", sections_source, re.M))
    guides_on = section_on("guides")
    for path in (ROOT / "content/guides").glob("*.md") if guides_on else []:
        raw = path.read_text(encoding="utf-8")
        front = re.match(r"\A---\s*\n(.*?)\n---\s*\n", raw, re.S)
        is_published = bool(front and re.search(r"^status:\s*['\"]?published['\"]?\s*$", front[1], re.M))
        (published if is_published else drafts).add(path.stem)
        image = front and re.search(r"^image:\s*['\"]?([^'\"\s]+)['\"]?\s*$", front[1], re.M)
        if image:
            guide_images[path.stem] = image[1]
    intended_indexable = set(PRIMARY) | {f"/guides/{slug}/" for slug in published}
    news_routes = set()
    if section_on("news"):
        news_routes.add("/news/")
        news_routes.update(f"/news/{p.stem}/" for p in (ROOT / "content/news").glob("*.md")
                           if p.name.lower() != "readme.md")
        intended_indexable.update(news_routes)
    about_topics = set()
    if "/about/" in by_route:
        main = next(n for n in by_route["/about/"].nodes if n.tag == "main")
        about_topics = {n.attrs["href"] for n in main.walk() if n.tag == "a" and
                        re.fullmatch(r"/about/[a-z0-9-]+/", n.attrs.get("href", ""))}
        intended_indexable.update(about_topics)
    employees = {}
    if section_on("team"):
        for person in json.loads((ROOT / "content/employees.json").read_text(encoding="utf-8")):
            name = "".join(c for c in unicodedata.normalize("NFKD", person["name"]) if not unicodedata.category(c).startswith("M"))
            slug = person.get("slug", re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"))
            employees[f"/team/{slug}/"] = person
        intended_indexable.update(route for route, person in employees.items() if not person.get("example"))
    if len(published) >= 3:
        intended_indexable.add("/guides/")
    # Project pages are in the sitemap when the section is switched on, as app/sitemap.ts does.
    if section_on("projects"):
        projects = json.loads((ROOT / "content/projects.json").read_text(encoding="utf-8"))
        intended_indexable.add("/projects/")
        intended_indexable |= {f"/projects/{p['slug']}/" for p in projects if p.get("status") == "published" and not p.get("example")}

    page_summary = []
    titles, descriptions = [], []
    for route in PRIMARY + sorted(about_topics | news_routes) + list(employees) + (["/guides/"] if guides_on else []) + sorted(f"/guides/{slug}/" for slug in published):
        doc = by_route.get(route)
        check(doc is not None, "required page exported", route)
        if doc is None:
            continue
        title = [normal(n.text()) for n in doc.nodes if n.tag == "title"]
        desc = doc.meta.get("description", [])
        h1 = [normal(n.text()) for n in doc.nodes if n.tag == "h1"]
        canonicals = [n.attrs.get("href", "") for n in doc.nodes if n.tag == "link" and n.attrs.get("rel") == "canonical"]
        robots = set(re.split(r"[\s,]+", ",".join(doc.meta.get("robots", [])).lower())) - {""}
        expected_index = production and route in intended_indexable
        check(len(title) == 1 and bool(title[0]), "one nonempty title", route)
        check(len(desc) == 1 and bool(desc[0].strip()), "one nonempty description", route)
        check(len(h1) == 1 and bool(h1[0]), "one nonempty H1", route)
        check(canonicals == [ORIGIN + route], "production self-canonical", route, repr(canonicals))
        expected = {"index" if expected_index else "noindex", "follow" if production else "nofollow"}
        forbidden = {"noindex" if expected_index else "index", "nofollow" if production else "follow"}
        check(expected <= robots and not (forbidden & robots), "environment robots metadata", route, repr(sorted(robots)))
        titles.extend(title)
        descriptions.extend(desc)
        check(doc.meta.get("og:url") == [ORIGIN + route], "Open Graph page URL", route)
        check(doc.meta.get("og:locale") == [CONFIG["locale"]], "Open Graph locale", route)
        check(doc.meta.get("og:image") == [asset_origin + CONFIG["social_image"]], "Open Graph image origin", route)
        check(doc.meta.get("og:image:width") == ["1200"] and doc.meta.get("og:image:height") == ["630"], "Open Graph image dimensions", route)
        check(bool(doc.meta.get("og:image:alt", [""])[0]), "Open Graph image alternative text", route)
        check(doc.meta.get("twitter:card") == ["summary_large_image"], "Twitter large-image card", route)
        check(doc.meta.get("twitter:image") == [asset_origin + CONFIG["social_image"]], "Twitter image origin", route)
        check(bool(doc.meta.get("og:title", [""])[0]) and bool(doc.meta.get("og:description", [""])[0]) and bool(doc.meta.get("twitter:title", [""])[0]) and bool(doc.meta.get("twitter:description", [""])[0]), "social title and description", route)

        graph = []
        for node in doc.nodes:
            if node.tag == "script" and node.attrs.get("type") == "application/ld+json":
                try:
                    payload = json.loads(node.text())
                    check(isinstance(payload, dict) and payload.get("@context") == "https://schema.org", "JSON-LD context", route)
                    if isinstance(payload, dict):
                        graph.extend(payload.get("@graph", [payload]))
                except (ValueError, TypeError) as exc:
                    check(False, "JSON-LD parses", route, str(exc))
        organizations = [n for n in graph if isinstance(n, dict) and n.get("@type") in ("Organization", "LocalBusiness")]
        websites = [n for n in graph if isinstance(n, dict) and n.get("@type") == "WebSite"]
        check(len(organizations) == 1 and len(websites) == 1, "Organization and WebSite JSON-LD", route)
        if route in employees:
            member = employees[route]
            profiles = [n for n in graph if n.get("@type") == "ProfilePage"]
            check(len(profiles) == 1, "one employee profile schema", route)
            if profiles:
                person = profiles[0].get("mainEntity", {})
                check(person.get("@type") == "Person" and person.get("@id") == ORIGIN + route + "#person" and
                      person.get("name") == member["name"] and person.get("jobTitle") == member["role"] and
                      person.get("worksFor", {}).get("@id") == ORIGIN + "/#organization", "employee name, role and employer", route)
                expected_services, topics = [], []
                for item in member.get("serviceDuties", []):
                    service_route = f"/services/{item['slug']}/"
                    if service_route not in by_route:
                        continue
                    expected_services.append(ORIGIN + service_route + "#service")
                    if item.get("specialism"):
                        topics.append(item["specialism"])
                    for source, target in [(route, service_route), (service_route, route)]:
                        main = next(n for n in by_route[source].nodes if n.tag == "main")
                        check(any(n.tag == "a" and n.attrs.get("href") == target for n in main.walk()) and
                              item["duty"] in main.text(), "linked responsibility in page content", source, target)
                check([node.get("@id") for node in profiles[0].get("mentions", [])] == expected_services and
                      person.get("knowsAbout", []) == topics, "profile references assigned services and explicit expertise", route)
        if route.startswith("/guides/") and route != "/guides/":
            articles = [n for n in graph if isinstance(n, dict) and n.get("@type") == "Article"]
            check(len(articles) == 1, "one Article schema per guide", route)
            if articles:
                article = articles[0]
                author = article.get("author", {})
                check(author.get("@type") == "Organization" and author.get("name") == ORG["name"], "company authorship without unconfirmed personal review", route)
                check(article.get("headline") == h1[0] and article.get("url") == ORIGIN + route and article.get("mainEntityOfPage") == ORIGIN + route, "Article headline and canonical identity", route)
                check(article.get("publisher", {}).get("@id") == ORIGIN + "/#organization", "Article publisher identity", route)
                check(article.get("datePublished") == doc.meta.get("article:published_time", [None])[0] and article.get("dateModified") == doc.meta.get("article:modified_time", [None])[0], "Article dates match social metadata", route)
                image = guide_images.get(route.strip('/').split('/')[-1])
                if image is None:
                    check("image" not in article, "no Article image on a guide without a image", route)
                else:
                    images = [n for n in doc.nodes if n.tag == "img" and n.attrs.get("src") == image]
                    check(len(images) == 1 and bool(images[0].attrs.get("alt")), "one accessible guide image", route)
                    check(article.get("image") == ORIGIN + image, "Article image identity", route)
                asset = OUT / image.lstrip('/') if image else None
                if asset is not None:
                    check(asset.is_file(), "guide image asset resolves", route)
                if asset and asset.suffix == ".webp":
                    for width in (360, 720, 1440):
                        variant = image.replace("-1440.webp", f"-{width}.webp")
                        check((OUT / variant.lstrip("/")).is_file(), f"{width}px guide photo exists", route)
                        if width >= 720:
                            check(bool(images) and f"{variant} {width}w" in images[0].attrs.get("srcset", ""), "responsive article photo", route)
                if asset and asset.suffix == ".svg" and asset.is_file():
                    svg = ET.parse(asset).getroot()
                    check(svg.attrib.get("viewBox") == "0 0 760 620" and svg.find("{http://www.w3.org/2000/svg}title") is not None, "labelled scalable diagram", route)
            check(not re.search(rf"(?:{NOTE_MARKERS}):", doc.root.text()), "no editorial draft notes in published guides", route)
        if route.startswith("/services/") and route != "/services/":
            service_nodes = [n for n in graph if isinstance(n, dict) and n.get("@type") == "Service"]
            check(len(service_nodes) == 1, "one service schema per service page", route)
            if service_nodes:
                service = service_nodes[0]
                check(service.get("@id") == ORIGIN + route + "#service", "canonical service identity", route)
                check(service.get("url") == ORIGIN + route and service.get("provider", {}).get("@id") == ORIGIN + "/#organization", "service URL and provider identity", route)
                check(service.get("areaServed", {}).get("name") == CONFIG["service_area"], "verified service coverage", route)
        if organizations:
            org = organizations[0]
            facts = {"@id": ORIGIN + "/#organization", "name": ORG["name"], "url": ORIGIN + "/", "telephone": ORG["telephone"], "email": ORG["email"]}
            check(all(org.get(k) == v for k, v in facts.items()), "verified organization facts", route)
            check(not ({"aggregateRating", "review"} & org.keys()), "no unverified reviews in schema", route)
            if org.get("@type") == "LocalBusiness":
                check(bool(org.get("address", {}).get("addressLocality")) and org.get("areaServed", {}).get("name") == CONFIG["service_area"], "configured locality and service area", route)
            else:
                check(not ({"address", "areaServed"} & org.keys()), "no unconfigured business location", route)
            check(org.get("logo", {}).get("url") == ORIGIN + ORG["logo"] and (OUT / ORG["logo"].lstrip("/")).is_file(), "organization logo resolves in export", route)
            contact = org.get("contactPoint", {})
            check(contact.get("telephone") == facts["telephone"] and contact.get("email") == facts["email"], "verified structured contact details", route)
        if websites:
            website = websites[0]
            check(website.get("url") == ORIGIN + "/" and website.get("inLanguage") == CONFIG["language"] and website.get("publisher", {}).get("@id") == ORIGIN + "/#organization", "WebSite identity and publisher", route)
        page_summary.append({"route": route, "title": title[0] if title else "", "index": expected_index})

    check(not [text for text, count in Counter(titles).items() if count > 1], "unique page and guide titles")
    check(not [text for text, count in Counter(descriptions).items() if count > 1], "unique page and guide descriptions")
    for path, doc in docs.items():
        route = route_for(path)
        is_not_found = route in {"/404/", "/_not-found/", "/guides/none/"}
        if is_not_found:
            robots = ",".join(doc.meta.get("robots", [])).lower()
            check("noindex" in re.split(r"[\s,]+", robots), "not-found page noindex", route)
        for slug in drafts:
            check(route != f"/guides/{slug}/", "draft not exported", route)

    reference_count = 0
    for path, doc in docs.items():
        route = route_for(path)
        for node in doc.nodes:
            refs = []
            for attribute in ("href", "src", "poster"):
                if attribute in node.attrs:
                    refs.append(node.attrs[attribute])
            if "srcset" in node.attrs:
                refs.extend(part.strip().split()[0] for part in node.attrs["srcset"].split(",") if part.strip() and not part.lstrip().startswith("data:"))
            for ref in refs:
                if not ref or ref.startswith(("data:", "mailto:", "tel:", "javascript:")):
                    continue
                target_url = urlsplit(urljoin(ORIGIN + route, ref))
                if target_url.scheme not in {"http", "https"} or target_url.netloc not in local_hosts:
                    continue
                reference_count += 1
                target = export_target(target_url.path)
                check(target is not None, "local link or asset resolves", route, ref)
                if target is not None and target_url.fragment and target.suffix == ".html" and not target_url.fragment.startswith(":~:text="):
                    target_doc = docs.get(target)
                    fragment = unquote(target_url.fragment).split(":~:text=", 1)[0]
                    check(target_doc is not None and fragment in target_doc.ids, "local fragment exists", route, ref)

    sitemap_path = OUT / "sitemap.xml"
    sitemap_routes = set()
    check(sitemap_path.is_file(), "sitemap.xml exported")
    if sitemap_path.is_file():
        try:
            tree = ET.parse(sitemap_path)
            locations = [n.text or "" for n in tree.findall(".//{*}loc")]
            check(bool(locations) and len(locations) == len(set(locations)), "sitemap has unique URLs")
            for location in locations:
                url = urlsplit(location)
                sitemap_routes.add(url.path)
                check(url.scheme == "https" and url.netloc == urlsplit(ORIGIN).netloc and not url.query and not url.fragment, "sitemap production URL", detail=location)
                check(url.path in intended_indexable and export_target(url.path) is not None, "sitemap route exists and intended indexable", detail=location)
                check("/none/" not in url.path and not any(url.path == f"/guides/{s}/" for s in drafts), "sitemap excludes placeholders and drafts", detail=location)
            check(sitemap_routes == intended_indexable, "complete production sitemap inventory", detail=repr(sorted(intended_indexable - sitemap_routes)))
        except ET.ParseError as exc:
            check(False, "sitemap XML parses", detail=str(exc))

    robots_path = OUT / "robots.txt"
    check(robots_path.is_file(), "robots.txt exported")
    if robots_path.is_file():
        lines = {normal(line).lower() for line in robots_path.read_text().splitlines() if line.strip() and not line.lstrip().startswith("#")}
        check("user-agent: *" in lines, "robots rules target all bots")
        if production:
            check("allow: /" in lines and "disallow: /" not in lines, "production crawl allowed")
            check(f"sitemap: {ORIGIN}/sitemap.xml" in lines, "production sitemap declared")
        else:
            check("allow: /" in lines and "disallow: /" not in lines, "preview permits reading noindex metadata")
            check(not any(line.startswith("sitemap:") for line in lines), "preview does not advertise sitemap")

    image = OUT / CONFIG["social_image"].lstrip("/")
    check(image.is_file(), "social image exported")
    if image.is_file():
        try:
            check(jpeg_size(image) == (1200, 630), "social JPEG is 1200 by 630")
            check(image.stat().st_size < 250_000, "social JPEG size under 250 KB")
        except (ValueError, IndexError, struct.error) as exc:
            check(False, "social JPEG decodes dimensions", detail=str(exc))

    # Optional: a record of policy wording carried over from an earlier website, which must stay word for word.
    baseline = ROOT / CONFIG["legal_baseline"] if CONFIG.get("legal_baseline") else None
    if baseline:
        check(baseline.is_file(), "original legal content baseline exists")
    if baseline and baseline.is_file():
        for policy in json.loads(baseline.read_text(encoding="utf-8")):
            route = urlsplit(policy["source_url"]).path.rstrip("/") + "/"
            doc = by_route.get(route)
            bodies = [n for n in doc.nodes if "hk-policy__body" in n.attrs.get("class", "").split()] if doc else []
            check(len(bodies) == 1, "legacy policy body exists", route)
            if bodies:
                mapping = {"h2": "heading", "p": "paragraph", "li": "list-item"}
                actual = [{"type": mapping[n.tag], "text": normal(n.text())} for n in bodies[0].walk() if n.tag in mapping]
                expected = [{"type": block["type"], "text": normal(block["text"])} for block in policy["blocks"]]
                check(actual == expected, "legacy policy wording and block order unchanged", route, f"expected {len(expected)} blocks, found {len(actual)}")

    report = {"checked_at_utc": datetime.now(timezone.utc).isoformat(), "environment": args.environment,
              "preview_origin": args.preview_origin, "passed": not failures, "checks": checks,
              "html_files": len(docs), "local_references": reference_count,
              "published_guides": len(published), "draft_guides_excluded": len(drafts),
              "sitemap_urls": len(sitemap_routes), "pages": page_summary, "failures": failures,
              "scope": "Exported HTML, local assets/links/fragments, metadata, schema, robots, sitemap and faithful legal text. Does not test DNS, HTTP redirects, browser rendering or search rankings."}
    # The report describes one build, so it is kept beside that build (.next is not tracked).
    destination = ROOT / f".next/seo-verification-{args.environment}.json"
    destination.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(f"{args.environment}: {'PASS' if not failures else 'FAIL'} — {checks} checks, {len(docs)} HTML files, {reference_count} local references, {len(failures)} failures")
    print(destination)
    for failure in failures[:20]:
        print(f"- {failure['check']}: {failure.get('page', '')} {failure.get('detail', '')}".rstrip())
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
