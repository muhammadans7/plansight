from pathlib import Path
from typing import Any
import cv2
import numpy as np
from app.pipeline.rooms import SQFT_PER_MARLA, measure_rooms, pixels_per_foot, room_labels
from app.pipeline.walls import hough_lines, wall_mask

WALL_COLOR = (40, 60, 180)
LINE_COLOR = (140, 110, 20)
ROOM_COLORS = [(180, 210, 230), (190, 225, 200), (225, 205, 185), (215, 195, 220), (185, 220, 225), (200, 200, 235)]


def draw(image: np.ndarray, walls: np.ndarray, labels: np.ndarray, rooms: list[dict], lines: np.ndarray) -> np.ndarray:
    overlay = image.copy()
    for index, room in enumerate(rooms, start=1):
        overlay[labels == room["label"]] = ROOM_COLORS[index % len(ROOM_COLORS)]
    overlay[walls > 0] = WALL_COLOR
    overlay = cv2.addWeighted(overlay, 0.6, image, 0.4, 0)
    for x1, y1, x2, y2 in lines:
        cv2.line(overlay, (int(x1), int(y1)), (int(x2), int(y2)), LINE_COLOR, 2)
    for index, room in enumerate(rooms, start=1):
        text = f"R{index} {room['area_sqft']:g} sq ft"
        (w, _), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
        cv2.putText(overlay, text, (room["x"] - w // 2, room["y"]), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (30, 30, 30), 1, cv2.LINE_AA)
    return overlay


def analyze(image_path: Path, overlay_path: Path, width_ft: float) -> dict[str, Any]:
    image = cv2.imread(str(image_path))
    walls = wall_mask(cv2.cvtColor(image, cv2.COLOR_BGR2GRAY))
    lines = hough_lines(walls)
    ppf = pixels_per_foot(walls, width_ft)
    labels = room_labels(walls, ppf)
    rooms = measure_rooms(labels, ppf)
    cv2.imwrite(str(overlay_path), draw(image, walls, labels, rooms, lines))
    total = round(sum(room["area_sqft"] for room in rooms), 1)
    return {
        "wall_lines": len(lines),
        "pixels_per_foot": round(ppf, 2),
        "rooms": [{"name": f"R{index}", "area_sqft": room["area_sqft"], "area_marla": room["area_marla"]} for index, room in enumerate(rooms, start=1)],
        "total_sqft": total,
        "total_marla": round(total / SQFT_PER_MARLA, 2),
    }
