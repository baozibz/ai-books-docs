#!/usr/bin/env python3
"""Lightweight static checks for Markdown/HTML report deliverables.

Usage:
  python validate_report.py path/to/report.md
  python validate_report.py path/to/site/index.html
"""
from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import urlparse


def check_markdown(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    if not text.strip():
        errors.append("文件为空")
    if text.count("```") % 2:
        errors.append("代码围栏数量为奇数，可能存在未闭合代码块")
    if not re.search(r"^# .+", text, re.M):
        errors.append("缺少一级标题")
    for target in re.findall(r"!?(?:\[[^\]]*\])\(([^)]+)\)", text):
        if target.startswith(("http://", "https://", "mailto:", "#")):
            continue
        local = (path.parent / target.split("#", 1)[0]).resolve()
        if target.split("#", 1)[0] and not local.exists():
            errors.append(f"本地链接目标不存在：{target}")
    return errors


def check_html(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    if "<html" not in text.lower():
        errors.append("未检测到 html 根元素")
    ids = set(re.findall(r'\bid=["\']([^"\']+)["\']', text))
    for target in re.findall(r'href=["\']#([^"\']+)["\']', text):
        if target not in ids:
            errors.append(f"目录锚点不存在：#{target}")
    for src in re.findall(r'(?:src|href)=["\']([^"\']+)["\']', text):
        if src.startswith(("#", "http://", "https://", "mailto:", "data:")):
            continue
        candidate = (path.parent / src.split("#", 1)[0]).resolve()
        if not candidate.exists():
            errors.append(f"本地资源不存在：{src}")
    return errors


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    path = Path(sys.argv[1]).resolve()
    if not path.is_file():
        print(f"文件不存在：{path}")
        return 2
    errors = check_html(path) if path.suffix.lower() in {".html", ".htm"} else check_markdown(path)
    if errors:
        print("\n".join(f"FAIL: {item}" for item in errors))
        return 1
    print(f"PASS: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
