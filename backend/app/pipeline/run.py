from pathlib import Path
from typing import Any
import cv2
from app.pipeline.walls import hough_lines, wall_mask

WALL_COLOR = (40, 60, 180)
LINE_COLOR = (140, 110, 20)


def analyze(image_path: Path, overlay_path: Path) -> dict[str, Any]:
    image = cv2.imread(str(image_path))
    walls = wall_mask(cv2.cvtColor(image, cv2.COLOR_BGR2GRAY))
    lines = hough_lines(walls)
    overlay = image.copy()
    overlay[walls > 0] = WALL_COLOR
    overlay = cv2.addWeighted(overlay, 0.6, image, 0.4, 0)
    for x1, y1, x2, y2 in lines:
        cv2.line(overlay, (int(x1), int(y1)), (int(x2), int(y2)), LINE_COLOR, 2)
    cv2.imwrite(str(overlay_path), overlay)
    return {"wall_lines": len(lines)}
