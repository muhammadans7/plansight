from pathlib import Path
import pymupdf

PDF_DPI = 150


def to_png(data: bytes, suffix: str, out: Path) -> None:
    if suffix == ".pdf":
        with pymupdf.open(stream=data, filetype="pdf") as doc:
            pix = doc[0].get_pixmap(dpi=PDF_DPI)
    else:
        pix = pymupdf.Pixmap(data)
    if pix.alpha:
        pix = pymupdf.Pixmap(pix, 0)
    if pix.n - pix.alpha != 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    pix.save(out)
