from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    PageBreak
)

from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.lib.styles import ParagraphStyle

import uuid
import os


def create_pdf(notes, pdf_title, video_title):

    # Create folder if not exists
    if not os.path.exists("generated_pdfs"):

        os.makedirs("generated_pdfs")

    # Unique filename
    filename = f"{uuid.uuid4()}.pdf"

    pdf_path = os.path.join(
        "generated_pdfs",
        filename
    )

    # PDF Document
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=45,
        leftMargin=45,
        topMargin=55,
        bottomMargin=45
    )

    styles = getSampleStyleSheet()

    # =========================
    # MAIN TITLE STYLE
    # =========================
    title_style = ParagraphStyle(
        "TitleStyle",
        parent=styles["Heading1"],
        fontSize=26,
        leading=34,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#0f172a"),
        fontName="Helvetica-Bold",
        spaceAfter=8
    )

    # =========================
    # VIDEO TITLE STYLE
    # =========================
    subtitle_style = ParagraphStyle(
        "SubtitleStyle",
        parent=styles["BodyText"],
        fontSize=12,
        leading=20,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#64748b"),
        fontName="Helvetica-Oblique",
        spaceAfter=22
    )

    # =========================
    # HEADING STYLE
    # =========================
    heading_style = ParagraphStyle(
        "HeadingStyle",
        parent=styles["Heading2"],
        fontSize=18,
        leading=28,
        textColor=colors.HexColor("#2563eb"),
        fontName="Helvetica-Bold",
        spaceBefore=18,
        spaceAfter=12
    )

    # =========================
    # BODY STYLE
    # =========================
    body_style = ParagraphStyle(
        "BodyStyle",
        parent=styles["BodyText"],
        fontSize=11,
        leading=22,
        alignment=TA_JUSTIFY,
        textColor=colors.HexColor("#334155"),
        fontName="Helvetica",
        spaceAfter=10
    )

    # =========================
    # BULLET STYLE
    # =========================
    bullet_style = ParagraphStyle(
        "BulletStyle",
        parent=body_style,
        leftIndent=15,
        bulletIndent=5,
        spaceAfter=8
    )

    elements = []

    # =========================================
    # MAIN PDF TITLE
    # =========================================
    elements.append(
        Paragraph(
            pdf_title,
            title_style
        )
    )

    # =========================================
    # VIDEO TITLE / REEL CAPTION
    # =========================================
    elements.append(
        Paragraph(
            video_title,
            subtitle_style
        )
    )

    # =========================================
    # BLUE DIVIDER LINE
    # =========================================
    elements.append(
        HRFlowable(
            width="100%",
            thickness=1.5,
            color=colors.HexColor("#2563eb")
        )
    )

    elements.append(Spacer(1, 24))

    # =========================================
    # PROCESS NOTES
    # =========================================
    lines = notes.split("\n")

    for line in lines:

        line = line.strip()

        # Skip empty lines
        if not line:

            continue

        # =====================================
        # DETECT HEADINGS
        # =====================================
        if (
            line.startswith("##")
            or line.isupper()
            or line.endswith(":")
        ):

            clean_heading = (
                line.replace("#", "")
                .replace(":", "")
                .strip()
            )

            elements.append(
                Spacer(1, 6)
            )

            elements.append(
                Paragraph(
                    clean_heading,
                    heading_style
                )
            )

        # =====================================
        # DETECT BULLET POINTS
        # =====================================
        elif (
            line.startswith("- ")
            or line.startswith("• ")
            or line.startswith("* ")
        ):

            clean_bullet = (
                line.replace("- ", "")
                .replace("• ", "")
                .replace("* ", "")
                .strip()
            )

            elements.append(
                Paragraph(
                    f"• {clean_bullet}",
                    bullet_style
                )
            )

        # =====================================
        # NORMAL PARAGRAPHS
        # =====================================
        else:

            elements.append(
                Paragraph(
                    line,
                    body_style
                )
            )

    # Build PDF
    doc.build(elements)

    return pdf_path, filename