"""Print the CV routes to PDF.

Run after `npm run build`: serves out/, prints every CV version listed in
src/content/cv-versions.ts (read from out/cv-print-jobs.json) with Chrome and writes the PDFs
to public/docs/ (committed, served by the site) and out/docs/ (current build). The main version
goes to public/docs/, the others to public/docs/versions/ (linked only from the private
/cv/versions/ page). Fails if a full CV passes two pages or a resume passes one.

    npm run build
    python scripts/build-cv.py

Needs: pip install playwright pypdf. Uses the installed Google Chrome.
"""

import functools
import http.server
import json
import shutil
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
DOCS = ROOT / "public" / "docs"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

def main() -> None:
    if not (OUT / "cv" / "pdf").exists():
        raise SystemExit("out/cv/pdf not found. Run `npm run build` first.")

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    handler = functools.partial(Quiet, directory=str(OUT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"

    DOCS.mkdir(parents=True, exist_ok=True)
    (OUT / "docs").mkdir(exist_ok=True)
    problems = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        page = browser.new_page()
        jobs = json.loads((OUT / "cv-print-jobs.json").read_text(encoding="utf-8"))
        for job in jobs:
            route, max_pages = job["route"], job["maxPages"]
            rel = job["pdf"].removeprefix("/docs/")
            name = rel
            page.goto(base + route, wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            target = DOCS / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            page.pdf(path=str(target), format="A4", print_background=True, prefer_css_page_size=True)
            (OUT / "docs" / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(target, OUT / "docs" / rel)
            pages = len(PdfReader(target).pages)
            print(f"{name}: {pages} page(s)")
            if max_pages and pages > max_pages:
                problems.append(f"{name} has {pages} pages, expected {max_pages}")
        browser.close()
    server.shutdown()
    if problems:
        raise SystemExit("\n".join(problems))


if __name__ == "__main__":
    main()
