import glob
import hashlib
import os
import re


def minify_css(css: str) -> str:
    # Preserve quoted strings and url(...) intact while stripping comments and excess whitespace
    out = []
    i = 0
    n = len(css)
    while i < n:
        ch = css[i]
        if ch in ('"', "'"):
            q = ch
            j = i + 1
            while j < n:
                if css[j] == "\\":
                    j += 2
                    continue
                if css[j] == q:
                    j += 1
                    break
                j += 1
            out.append(css[i:j])
            i = j
        elif css[i : i + 2] == "/*":
            end = css.find("*/", i + 2)
            i = n if end == -1 else end + 2
        elif ch.isspace():
            if out and not out[-1].endswith(" "):
                out.append(" ")
            i += 1
        else:
            out.append(ch)
            i += 1
    s = "".join(out)
    # Collapse safe punctuation whitespace outside quoted literals
    parts = re.split(r'("(?:\\.|[^"])*"|\'(?:\\.|[^\'])*\')', s)
    for idx in range(0, len(parts), 2):
        p = parts[idx]
        p = re.sub(r"\s*([{}:;,>~])\s*", r"\1", p)
        p = re.sub(r";\}", "}", p)
        parts[idx] = p
    return "".join(parts).strip()


def minify_js_safe(js: str) -> str:
    # Safe line/comment compactor: strips // full-line comments, /* block */ comments, and leading indentation
    # while never touching strings, template literals, or regexes.
    out = []
    i = 0
    n = len(js)
    state = "code"
    quote = ""
    while i < n:
        ch = js[i]
        if state == "code":
            if ch in ('"', "'", "`"):
                state = "string"
                quote = ch
                out.append(ch)
                i += 1
            elif js[i : i + 2] == "/*":
                end = js.find("*/", i + 2)
                i = n if end == -1 else end + 2
            elif js[i : i + 2] == "//":
                prev = out[-1] if out else "\n"
                if prev == "\n" or prev.isspace():
                    end = js.find("\n", i + 2)
                    i = n if end == -1 else end
                else:
                    out.append(ch)
                    i += 1
            elif ch == "\r":
                i += 1
            elif ch == "\n":
                if out and out[-1] != "\n":
                    out.append("\n")
                i += 1
                while i < n and js[i] in (" ", "\t"):
                    i += 1
            elif ch in (" ", "\t"):
                if out and out[-1] not in (" ", "\n", "\t"):
                    out.append(" ")
                i += 1
            else:
                out.append(ch)
                i += 1
        elif state == "string":
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                out.append(js[i + 1])
                i += 2
            elif ch == quote:
                state = "code"
                i += 1
            else:
                i += 1
    lines = [ln.strip() for ln in "".join(out).splitlines() if ln.strip()]
    return "\n".join(lines)


def main():
    for old in glob.glob("styles.min.*.css") + glob.glob("script.min.*.js"):
        os.remove(old)

    with open("styles.css", encoding="utf-8") as f:
        css_min = minify_css(f.read())
    css_hash = hashlib.sha256(css_min.encode("utf-8")).hexdigest()[:8]
    css_name = f"styles.min.{css_hash}.css"
    with open(css_name, "w", encoding="utf-8", newline="\n") as f:
        f.write(css_min)

    with open("script.js", encoding="utf-8") as f:
        js_min = minify_js_safe(f.read())
    js_hash = hashlib.sha256(js_min.encode("utf-8")).hexdigest()[:8]
    js_name = f"script.min.{js_hash}.js"
    with open(js_name, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_min)

    for html_file in ("index.html", "proof.html"):
        with open(html_file, encoding="utf-8") as f:
            html = f.read()
        html = re.sub(
            r'href="styles(?:\.min\.[a-f0-9]+)?\.css(?:\?v=\d+)?"',
            f'href="{css_name}"',
            html,
        )
        html = re.sub(
            r'src="script(?:\.min\.[a-f0-9]+)?\.js(?:\?v=\d+)?"',
            f'src="{js_name}"',
            html,
        )
        with open(html_file, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)

    print(f"CSS: {css_name} ({os.path.getsize(css_name)} bytes)")
    print(f"JS:  {js_name} ({os.path.getsize(js_name)} bytes)")


if __name__ == "__main__":
    main()
