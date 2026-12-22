"""Tạo lại fonts/hsk-kai.woff2: font LXGW WenKai cắt còn đúng những chữ web đang dùng.
Chạy khi `node --test` báo thiếu chữ (thường là sau khi thêm bài mới), từ thư mục gốc của repo:
    python3 -m venv /tmp/font && /tmp/font/bin/pip install fonttools brotli && /tmp/font/bin/python fonts/build.py
"""
import io, re, string, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from fontTools import merge, subset
from fontTools.ttLib import TTFont

SRC = "https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/"
here = Path(__file__).parent
get = lambda path: urllib.request.urlopen(SRC + path, timeout=60).read()

# Chữ Hán và dấu câu trong web, cộng chữ cái, số, pinyin hay đứng cạnh chữ Hán
files = [p for d in ("", "hsk*/", "them/") for p in here.parent.glob(d + "*.js") if p.name != "pinyin.js"] + [here.parent / "index.html"]
used = {c for p in files for c in p.read_text("utf-8") if "\u2e80" <= c <= "\u9fff" or "\uff00" <= c <= "\uffef"}
want = used | set(string.printable.strip() + " ·–—‘’“”…āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈŌÓǑÒ")

# Nguồn chia font thành nhiều file nhỏ: lấy các file có chữ cần, cắt từng file rồi ghép lại
pieces = []
for path, ranges in re.findall(r"url\('\./(files/[^']+)'\).*?unicode-range: ([^;}]+)", get("lxgwwenkai-regular.css").decode(), re.S):
    spans = [(int(a, 16), int(b or a, 16)) for a, b in re.findall(r"U\+([0-9a-f]+)(?:-([0-9a-f]+))?", ranges, re.I)]
    chars = {c for c in want if any(a <= ord(c) <= b for a, b in spans)}
    if chars: pieces.append((path, chars))

def cut(piece):
    font = TTFont(io.BytesIO(get(piece[0])))
    opts = subset.Options(layout_features=[], hinting=False, drop_tables=["FFTM", "GDEF", "GPOS", "GSUB", "bsln", "feat", "morx", "vhea", "vmtx", "gasp"])
    s = subset.Subsetter(opts); s.populate(unicodes=map(ord, piece[1])); s.subset(font)
    font.flavor = None
    out = io.BytesIO(); font.save(out); out.seek(0)
    return out

with ThreadPoolExecutor(8) as pool: parts = list(pool.map(cut, pieces))
font = merge.Merger().merge(parts)
font.flavor = "woff2"
font.save(here / "hsk-kai.woff2")
have = set(map(chr, font.getBestCmap()))
(here / "chars.txt").write_text("".join(sorted(have)) + "\n", "utf-8")
print(len(have), "chữ,", (here / "hsk-kai.woff2").stat().st_size // 1024, "KB. Font nguồn không có:", "".join(sorted(want - have)) or "không thiếu chữ nào")
