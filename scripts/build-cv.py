"""Print the CV routes to PDF.

Run after `npm run build`: serves out/, prints each /cv/pdf/ route with Chrome and writes
the PDFs to public/docs/ (committed, served by the site) and out/docs/ (current build).
Tailored versions (TAILORED_JOBS) go to cv-tailored/ only, which git ignores.

    npm run build
    python scripts/build-cv.py

Needs: pip install playwright pypdf. Uses the installed Google Chrome.
"""

import functools
import http.server
import shutil
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
DOCS = ROOT / "public" / "docs"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

TAILORED = ROOT / "cv-tailored"

# route -> (file name, maximum page count). Public PDFs go to public/docs/.
JOBS = {
    "/pt/cv/pdf/full/": ("Joao_Santaniello_Curriculo_PT.pdf", 2),
    "/pt/cv/pdf/one-page/": ("Joao_Santaniello_Curriculo_1pag_PT.pdf", 1),
    "/cv/pdf/full/": ("Joao_Santaniello_CV_EN.pdf", 2),
    "/cv/pdf/one-page/": ("Joao_Santaniello_Resume_EN.pdf", 1),
}

# Tailored versions for specific roles: written to cv-tailored/ (git ignored), never published.
TAILORED_JOBS = {
    "/cv/pdf/ai/": ("Joao_Santaniello_CV_AI_Product_Engineer.pdf", 2),
    "/cv/pdf/ai-one-page/": ("Joao_Santaniello_Resume_AI_Product_Engineer.pdf", 1),
    "/pt/cv/pdf/ai-agents/": ("Joao_Santaniello_Curriculo_Agentes_IA_PT.pdf", 2),
    "/pt/cv/pdf/ai-agents-one-page/": ("Joao_Santaniello_Curriculo_1pag_Agentes_IA_PT.pdf", 1),
    "/cv/pdf/ai-lead/": ("Joao_Santaniello_CV_AI_Engineering_Lead.pdf", 2),
    "/cv/pdf/ai-lead-one-page/": ("Joao_Santaniello_Resume_AI_Engineering_Lead.pdf", 1),
    "/cv/pdf/agentic/": ("Joao_Santaniello_CV_Software_Engineer.pdf", 2),
    "/cv/pdf/agentic-one-page/": ("Joao_Santaniello_Resume_Software_Engineer.pdf", 1),
}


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
        TAILORED.mkdir(exist_ok=True)
        jobs = [(r, n, m, True) for r, (n, m) in JOBS.items()] + [(r, n, m, False) for r, (n, m) in TAILORED_JOBS.items()]
        for route, name, max_pages, public in jobs:
            page.goto(base + route, wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            target = (DOCS if public else TAILORED) / name
            page.pdf(path=str(target), format="A4", print_background=True, prefer_css_page_size=True)
            if public:
                shutil.copy2(target, OUT / "docs" / name)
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
