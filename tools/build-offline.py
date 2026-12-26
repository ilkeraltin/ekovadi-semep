#!/usr/bin/env python3
"""Build a self-contained HTML copy using Python 3 and local files only.

Run from any directory:
    python3 tools/build-offline.py
    python3 tools/build-offline.py --output /tmp/ekovadi-offline.html

The default output is dist/ekovadi-offline.html. No network or packages needed.
"""

import argparse
import base64
import mimetypes
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent.parent
URL_PATTERN = re.compile(r"url\(\s*(['\"]?)([^)'\"]+)\1\s*\)", re.I)


def local_file(url, base):
    parsed = urlsplit(url)
    if parsed.scheme or parsed.netloc or parsed.query or parsed.fragment:
        raise ValueError(f"Expected a plain local asset path, got {url!r}")
    path = (base / unquote(parsed.path)).resolve()
    if ROOT not in path.parents or not path.is_file():
        raise ValueError(f"Asset must be a file inside the project, got {url!r}")
    return path


def inline_css(css, base):
    if re.search(r"@import\b", css, re.I):
        raise ValueError("CSS imports must be replaced with local stylesheet links")

    def replace_url(match):
        url = match.group(2).strip()
        if url.startswith(('data:', '#')):
            return match.group(0)
        path = local_file(url, base)
        mime = mimetypes.guess_type(path)[0] or 'application/octet-stream'
        payload = base64.b64encode(path.read_bytes()).decode('ascii')
        return f'url("data:{mime};base64,{payload}")'

    return URL_PATTERN.sub(replace_url, css)


def build(output):
    html = (ROOT / 'index.html').read_text(encoding='utf-8')

    def replace_link(match):
        tag = match.group(0)
        if not re.search(r'\brel=["\']stylesheet["\']', tag, re.I):
            return tag
        href = re.search(r'\bhref=["\']([^"\']+)["\']', tag, re.I)
        if not href:
            raise ValueError('Stylesheet link has no href')
        path = local_file(href.group(1), ROOT)
        css = inline_css(path.read_text(encoding='utf-8'), path.parent)
        return f'<style>\n{css}\n</style>'

    html = re.sub(r'<link\b[^>]*>', replace_link, html, flags=re.I)

    def replace_audio(match):
        path = local_file(match.group(2), ROOT)
        payload = base64.b64encode(path.read_bytes()).decode('ascii')
        return f'{match.group(1)}data:audio/mpeg;base64,{payload}"'

    html = re.sub(r'(<audio\b[^>]*\bsrc=")([^"]+\.mp3)"', replace_audio, html, flags=re.I)
    # Also support fonts defined in the main inline stylesheet.
    html = re.sub(
        r'(<style\b[^>]*>)([\s\S]*?)(</style>)',
        lambda m: m.group(1) + inline_css(m.group(2), ROOT) + m.group(3),
        html,
        flags=re.I,
    )

    def replace_script(match):
        attrs = match.group(1)
        src = re.search(r'\bsrc=["\']([^"\']+)["\']', attrs, re.I)
        if not src:
            return match.group(0)
        path = local_file(src.group(1), ROOT)
        script = path.read_text(encoding='utf-8')
        # A literal closing tag inside a JS string must not close the HTML tag.
        script = re.sub(r'</script', r'<\/script', script, flags=re.I)
        attrs = attrs[:src.start()] + attrs[src.end():]
        attrs = re.sub(r'\s*(?:defer|async)\b', '', attrs, flags=re.I)
        return f'<script{attrs}>\n{script}\n</script>'

    html = re.sub(
        r'<script\b([^>]*)>[\s\S]*?</script>', replace_script, html, flags=re.I
    )
    notices = '\n\n'.join(
        (ROOT / 'vendor' / name).read_text(encoding='utf-8')
        for name in ('THREE-LICENSE.txt', 'NUNITO-LICENSE.txt')
    )
    html += '\n<!-- Third-party notices\n' + notices.replace('--', '—') + '\n-->\n'
    output = output.resolve()
    if output == ROOT / 'index.html':
        raise ValueError('Output cannot overwrite index.html')
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(html, encoding='utf-8')
    print(f'Created {output} ({output.stat().st_size:,} bytes)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'dist/ekovadi-offline.html')
    args = parser.parse_args()
    try:
        build(args.output)
    except (OSError, ValueError) as error:
        parser.exit(1, f'Offline build failed: {error}\n')
