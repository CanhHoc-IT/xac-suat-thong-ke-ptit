#!/usr/bin/env python3
"""Chuyển đổi toàn bộ giáo trình BaiGiang-XSTK-ThayNguyenVanHung-Version-1.pdf sang Markdown sạch."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "BaiGiang-XSTK-ThayNguyenVanHung-Version-1.pdf"
OUT_PATH = ROOT / "BaiGiang-XSTK-ThayNguyenVanHung-Version-1.md"

VI_LOWER = "a-záàảãạăắằẳẵặâấầẩẫậđéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵ"
VI_UPPER = "A-ZÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ"
VI_ALPHA = VI_LOWER + VI_UPPER


def clean_running_page_number(lines: list[str], pdf_page_1based: int) -> list[str]:
    """Loại bỏ số trang in ở đầu hoặc cuối trang PDF."""
    if not lines:
        return lines
    out = list(lines)
    # Các trang đầu (2-5) có thể có i, ii, iii, 1, 2
    roman_or_small = {"i", "ii", "iii", "iv", "v", "1", "2"}
    if pdf_page_1based <= 5:
        if out and out[0].strip().lower() in roman_or_small:
            out = out[1:]
        if out and out[-1].strip().lower() in roman_or_small:
            out = out[:-1]
        return out

    # Từ trang 6 trở đi, số trang in thường là pdf_page_1based - 3
    expected = str(pdf_page_1based - 3)
    if out and out[0].strip() == expected:
        out = out[1:]
    if out and out[-1].strip() == expected:
        out = out[:-1]
    return out


def fix_line_spacing(line: str) -> str:
    """Sửa các lỗi dính chữ an toàn không làm hỏng số thập phân hay ký hiệu toán học."""
    s = line.strip()
    if not s:
        return ""

    # Chuẩn hóa bullet đầu dòng
    if s.startswith("•"):
        s = "- " + s[1:].lstrip()
    elif s.startswith("◦"):
        s = "  - " + s[1:].lstrip()

    # Sửa lỗi thiếu dấu cách trước từ in đậm/nghiêng phổ biến trong pypdf
    # Ví dụ: "gọi làmẫu" -> không đoán từ ghép bừa, chỉ sửa các cụm mẫu đã thấy rõ
    replacements = [
        ("gọi làbiến", "gọi là biến"),
        ("gọi làmẫu", "gọi là mẫu"),
        ("gọi làrời", "gọi là rời"),
        ("gọi làliên", "gọi là liên"),
        ("mộtđại lượng", "một đại lượng"),
        ("mộtđám đông", "một đám đông"),
        ("tachỉ", "ta chỉ"),
        ("cáchđó", "cách đó"),
        ("cóthể", "có thể"),
        ("sốphần tử", "số phần tử"),
        ("xácsuất", "xác suất"),
        ("biếncố", "biến cố"),
        ("Địnhnghĩa", "Định nghĩa"),
        ("Địnhlý", "Định lý"),
        ("Địnhlí", "Định lí"),
        ("Tínhchất", "Tính chất"),
        ("Hệquả", "Hệ quả"),
        ("Nhậnxét", "Nhận xét"),
        ("Hướngdẫngiải", "Hướng dẫn giải"),
        ("Lờigiải", "Lời giải"),
        ("Côngthứcnhânxácsuất", "Công thức nhân xác suất"),
        ("Côngthứcxácsuấttoànphần", "Công thức xác suất toàn phần"),
        ("xácsuấttoànphần", "xác suất toàn phần"),
        ("đượcgọilà", "được gọi là"),
        ("bài toán", "bài toán"),
    ]
    for old, new in replacements:
        s = s.replace(old, new)

    # Thêm dấu cách sau dấu câu tiếng Việt nếu dính liền chữ có dấu hoặc chữ thường dài >=2 ký tự
    # Tránh đụng số thập phân (0,05), ký hiệu mục (1.1.1), cặp (X,Y)
    s = re.sub(rf"([{VI_LOWER}])\.([{VI_UPPER}][{VI_LOWER}])", r"\1. \2", s)
    s = re.sub(rf"([{VI_LOWER}]),([{VI_ALPHA}]{{2,}})", r"\1, \2", s)
    s = re.sub(rf"([{VI_LOWER}]):([{VI_ALPHA}]{{2,}})", r"\1: \2", s)
    s = re.sub(rf"([{VI_LOWER}]);([{VI_ALPHA}]{{2,}})", r"\1; \2", s)
    # "Định nghĩa 1.1.1(Nguyên" -> "Định nghĩa 1.1.1 (Nguyên"
    s = re.sub(r"(\d)\(([A-ZÀ-Ỹ])", r"\1 (\2", s)
    # "là:N =" -> "là: N ="
    s = re.sub(rf"([{VI_LOWER}]):([A-Z]\s*=)", r"\1: \2", s)
    # "gồm6 chương" -> "gồm 6 chương" (chữ thường tiếng Việt có dấu dính số)
    s = re.sub(rf"([{VI_LOWER}])(\d+)(\s+[{VI_LOWER}])", r"\1 \2\3", s)
    # Chuẩn hóa nhiều khoảng trắng thành 1 (giữ thụt lề đầu dòng cho list)
    indent = ""
    if s.startswith("  - "):
        indent = "  - "
        s = s[4:]
    elif s.startswith("- "):
        indent = "- "
        s = s[2:]
    s = re.sub(r"[ \t]{2,}", " ", s)
    return indent + s


def format_heading_or_block(line: str) -> str:
    """Chuyển các dòng tiêu đề chương, mục, định nghĩa, định lý, ví dụ, bài tập sang Markdown."""
    s = line.strip()
    if not s:
        return ""

    # Mục cấp 2: "1.1 Bổ túc..." hoặc "1.1. Bổ túc..." (không khớp Mục lục có "....")
    if "...." not in s and ". . ." not in s:
        m_sub2 = re.match(r"^(\d+\.\d+)\.?\s+(.+)$", s)
        if m_sub2 and len(s) <= 120:
            code, title = m_sub2.groups()
            # Tránh nhận nhầm dòng số liệu hoặc phương trình bắt đầu bằng số thập phân
            if re.match(rf"^[{VI_UPPER}]", title):
                return f"\n## {code} {title}\n"

        m_sub3 = re.match(r"^(\d+\.\d+\.\d+)\.?\s+(.+)$", s)
        if m_sub3 and len(s) <= 120:
            code, title = m_sub3.groups()
            if re.match(rf"^[{VI_UPPER}]", title):
                return f"\n### {code} {title}\n"

    # Khối Định nghĩa, Định lý, Tính chất, Hệ quả, Nhận xét, Ví dụ, Bài tập
    block_pattern = (
        r"^(Định nghĩa(?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Định l[ýí](?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Tính chất(?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Hệ quả(?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Nhận xét(?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Bổ đề(?:\s+\d+(?:\.\d+)*)?(?:\s*\([^)]+\))?\.?|"
        r"Ví dụ(?:\s+\d+(?:\.\d+)*)?\.?|"
        r"Chú ý(?:\s+\d+(?:\.\d+)*)?\.?|"
        r"Ghi chú\.?|"
        r"Gợi ý:?|"
        r"Lời giải(?:\s+gợi ý)?\.?:?|"
        r"Hướng dẫn giải\.?:?)"
        r"(\s*.*)$"
    )
    m_blk = re.match(block_pattern, s)
    if m_blk:
        head, rest = m_blk.group(1).strip(), m_blk.group(2).strip()
        if rest:
            return f"\n**{head}** {rest}"
        return f"\n**{head}**"

    m_ex = re.match(r"^(Bài tập\s+\d+(?:\.\d+)?\.?)(\s*.*)$", s)
    if m_ex:
        head, rest = m_ex.group(1).strip(), m_ex.group(2).strip()
        return f"\n#### {head}\n\n{rest}" if rest else f"\n#### {head}\n"

    return s


def format_appendix_table_page(lines: list[str]) -> list[str]:
    """Chuyển các dòng bảng số ở Phụ lục Bảng 1-5 thành bảng Markdown nếu nhận diện được hàng số."""
    out: list[str] = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if re.match(r"^Bảng\s+\d+\s*:", line):
            out.append(f"\n### {line}\n")
            i += 1
            continue

        if line.startswith("φ(x)") and "∞" in line:
            out.append(r"$$\varphi(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-t^2/2}\,dt$$")
            i += 1
            continue

        # Phát hiện tiêu đề cột dạng "k\λ 0,1 0,2 ..." hoặc "x 0 1 2 ..." hoặc "n\α 0,4 ..."
        if re.match(r"^(k\\λ|k|x|n\\α)\s+", line) and len(line.split()) >= 5:
            headers = line.split()
            out.append("| " + " | ".join(headers) + " |")
            out.append("| " + " | ".join(["---"] * len(headers)) + " |")
            i += 1
            while i < len(lines):
                row_line = lines[i].strip()
                if not row_line:
                    i += 1
                    continue
                if re.match(r"^(Bảng\s+\d+|k\\λ|k\s+\d|x\s+0|n\\α|P\[)", row_line):
                    break
                # Hợp nhất số thập phân bị tách dấu cách kiểu "0, 0" -> "0,0"
                row_fixed = re.sub(r"(\d),\s+(\d)", r"\1,\2", row_line)
                cols = row_fixed.split()
                if len(cols) == len(headers) + 1 and cols[0] == "10" and cols[1] == "100":
                    cols = cols[1:]
                if len(cols) >= 4 and re.match(r"^-?\d", cols[0]):
                    while len(cols) < len(headers):
                        cols.append("")
                    out.append("| " + " | ".join(cols[: len(headers)]) + " |")
                    i += 1
                else:
                    break
            out.append("")
            continue

        out.append(line)
        i += 1
    return out


def convert() -> None:
    reader = PdfReader(str(PDF_PATH))
    total_pages = len(reader.pages)
    md_parts: list[str] = []

    # Trang bìa (trang 1)
    cover_lines = [ln.strip() for ln in (reader.pages[0].extract_text() or "").splitlines() if ln.strip()]
    md_parts.append("# GIÁO TRÌNH LÝ THUYẾT XÁC SUẤT VÀ THỐNG KÊ\n")
    md_parts.append("> **Tác giả:** Nguyễn Văn Hưng — Học viện Công nghệ Bưu chính Viễn thông (Cơ sở tại TP. Hồ Chí Minh, 2025)  ")
    md_parts.append("> **Nguồn chuyển đổi:** `BaiGiang-XSTK-ThayNguyenVanHung-Version-1.pdf` (396 trang)\n")
    md_parts.append("<details>\n<summary>Thông tin trang bìa gốc</summary>\n\n")
    md_parts.extend(cover_lines)
    md_parts.append("\n</details>\n\n---\n")

    for idx in range(1, total_pages):
        pdf_page = idx + 1
        raw = reader.pages[idx].extract_text() or ""
        raw_lines = raw.splitlines()
        cleaned_lines = clean_running_page_number(raw_lines, pdf_page)

        # Kiểm tra trang bắt đầu Chương mới
        non_empty = [ln.strip() for ln in cleaned_lines if ln.strip()]
        if non_empty and re.match(r"^CHƯƠNG\s+\d+$", non_empty[0]):
            ch_num = non_empty[0]
            ch_title = non_empty[1] if len(non_empty) > 1 else ""
            md_parts.append(f"\n---\n\n<!-- Trang PDF: {pdf_page} -->\n\n# {ch_num}. {ch_title}\n")
            body_lines = non_empty[2:]
        elif pdf_page == 2:
            md_parts.append(f"\n<!-- Trang PDF: {pdf_page} -->\n\n# LỜI NÓI ĐẦU\n")
            body_lines = non_empty[1:] if non_empty and "LỜI NÓI ĐẦU" in non_empty[0] else non_empty
        elif pdf_page == 4:
            md_parts.append(f"\n<!-- Trang PDF: {pdf_page} -->\n\n# MỤC LỤC\n")
            body_lines = non_empty[1:] if non_empty and "MỤC LỤC" in non_empty[0] else non_empty
        elif pdf_page == 391:
            md_parts.append(f"\n---\n\n<!-- Trang PDF: {pdf_page} -->\n\n# PHỤ LỤC: MỘT SỐ BẢNG THÔNG DỤNG\n")
            body_lines = non_empty[1:] if non_empty and "MỘT SỐ BẢNG THÔNG DỤNG" in non_empty[0] else non_empty
        elif pdf_page == 396:
            md_parts.append(f"\n---\n\n<!-- Trang PDF: {pdf_page} -->\n\n# TÀI LIỆU THAM KHẢO\n")
            body_lines = non_empty[1:] if non_empty and "TÀI LIỆU THAM KHẢO" in non_empty[0] else non_empty
        else:
            md_parts.append(f"\n<!-- Trang PDF: {pdf_page} -->")
            body_lines = cleaned_lines

        fixed = [fix_line_spacing(ln) for ln in body_lines]
        if 391 <= pdf_page <= 395:
            fixed = format_appendix_table_page(fixed)
            md_parts.extend(fixed)
            continue

        for ln in fixed:
            if not ln:
                continue
            formatted = format_heading_or_block(ln)
            md_parts.append(formatted)

    text = "\n".join(md_parts)
    # Rút gọn các dòng trống liên tiếp quá 2 dòng
    text = re.sub(r"\n{4,}", "\n\n\n", text)
    OUT_PATH.write_text(text, encoding="utf-8")
    print(f"Converted {total_pages} pages -> {OUT_PATH} ({len(text):,} chars, {text.count(chr(10)):,} lines)")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    convert()
