# Builds public/Fathallah_Haj_DevOps_CV_2026.pdf from src/content/cv.json, the text the /cv page shows.
# Python 3 with reportlab 5.0.1. Run: npm run cv:build
from __future__ import annotations

import hashlib
import io
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "content" / "cv.json"
OUTPUT = ROOT / "public" / "Fathallah_Haj_DevOps_CV_2026.pdf"

SOURCE_BYTES = SOURCE.read_bytes()
CV = json.loads(SOURCE_BYTES.decode("utf-8"))
# The tests recompute this hash from cv.json; a mismatch means the PDF is stale.
STAMP = "cv-source-sha256:" + hashlib.sha256(SOURCE_BYTES.replace(b"\r\n", b"\n")).hexdigest()

INK = "#111827"
MUTED = "#4B5563"
BODY = "#1F2937"
BLUE = "#0369A1"
RULE = "#CBD5E1"


def styles() -> dict[str, ParagraphStyle]:
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            name="Name",
            parent=base["Title"],
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=23,
            alignment=TA_CENTER,
            textColor=colors.HexColor(INK),
            spaceAfter=2,
        ),
        "tagline": ParagraphStyle(
            name="Tagline",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.2,
            leading=11.5,
            alignment=TA_CENTER,
            textColor=colors.HexColor(MUTED),
            spaceAfter=5,
        ),
        "section": ParagraphStyle(
            name="Section",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9,
            leading=10.8,
            textColor=colors.HexColor(BLUE),
            spaceBefore=8,
            spaceAfter=3,
        ),
        "tight": ParagraphStyle(
            name="TightBody",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=7.55,
            leading=9.15,
            textColor=colors.HexColor(BODY),
            spaceAfter=1.6,
        ),
        "role": ParagraphStyle(
            name="Role",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.7,
            leading=10.5,
            textColor=colors.HexColor(INK),
            spaceBefore=3,
            spaceAfter=0.5,
        ),
        "meta": ParagraphStyle(
            name="Meta",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=7.4,
            leading=8.7,
            textColor=colors.HexColor(MUTED),
            spaceAfter=1,
        ),
    }


def para(text: str, style: ParagraphStyle) -> Paragraph:
    return Paragraph(text, style)


def link(label: str, href: str) -> str:
    return f'<font color="{BLUE}"><link href="{escape(href, {chr(34): "&quot;"})}">{escape(label)}</link></font>'


def contact_line() -> str:
    links = [link(c["label"], c["href"]) for c in CV["contacts"]]
    return " | ".join(links + [escape(CV["location"])])


def section(title: str, st: dict[str, ParagraphStyle]) -> list:
    return [
        para(escape(title.upper()), st["section"]),
        HRFlowable(width="100%", thickness=0.45, color=colors.HexColor(RULE), spaceAfter=3),
    ]


def bullet(text: str, style: ParagraphStyle) -> Paragraph:
    return para(f"- {escape(text)}", style)


def role_heading(role: dict, st: dict[str, ParagraphStyle]) -> Table:
    table = Table(
        [[
            para(escape(f"{role['title']} - {role['company']}"), st["role"]),
            para(escape(role["period"]), st["meta"]),
        ]],
        colWidths=[124 * mm, 38 * mm],
        hAlign="LEFT",
    )
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ]
        )
    )
    return table


def skill_table(st: dict[str, ParagraphStyle]) -> Table:
    rows = [
        [para(f"<b>{escape(row['label'])}</b>", st["tight"]), para(escape(row["items"]), st["tight"])]
        for row in CV["skills"]
    ]
    table = Table(rows, colWidths=[38 * mm, 124 * mm], hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                ("TOPPADDING", (0, 0), (-1, -1), 0.8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0.8),
            ]
        )
    )
    return table


def header(st: dict[str, ParagraphStyle]) -> list:
    return [
        para(escape(CV["name"]), st["name"]),
        para(escape(CV["tagline"]), st["tagline"]),
        para(contact_line(), st["tagline"]),
        Spacer(1, 1.2),
    ]


def one_page_story(st: dict[str, ParagraphStyle]) -> list:
    headings = CV["headings"]
    story = header(st)
    story += section(headings["summary"], st)
    story.append(para(escape(CV["summary"]), st["tight"]))

    story += section(headings["experience"], st)
    for role in CV["experience"]:
        story.append(role_heading(role, st))
        for item in role["bullets"]:
            story.append(bullet(item, st["tight"]))

    story += section(headings["skills"], st)
    story.append(skill_table(st))

    story += section(headings["education"], st)
    story.append(para(escape(" | ".join([CV["education"], *CV["languages"]])), st["tight"]))
    return story


def footer(canvas, doc) -> None:
    # Drawn straight onto the canvas, not parsed as markup, so it is not escaped.
    canvas.saveState()
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(colors.HexColor(MUTED))
    canvas.drawCentredString(A4[0] / 2, 7 * mm, f"{CV['pdfFooter']} | Page {doc.page}")
    canvas.restoreState()


def main() -> None:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=17 * mm,
        leftMargin=17 * mm,
        topMargin=11 * mm,
        bottomMargin=12 * mm,
        title="Fathallah Haj DevOps CV 2026",
        author=CV["name"],
        subject=STAMP,
    )
    doc.build(one_page_story(styles()), onFirstPage=footer, onLaterPages=footer)
    if doc.page != 1:
        print(f"The CV no longer fits on one page ({doc.page} pages). The PDF was not changed.", file=sys.stderr)
        sys.exit(1)
    OUTPUT.write_bytes(buffer.getvalue())
    print(OUTPUT)
    print("1 page")


if __name__ == "__main__":
    main()
