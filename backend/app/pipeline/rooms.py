import cv2
import numpy as np

DOOR_FT = 3
MIN_ROOM_SQFT = 10
SQFT_PER_MARLA = 225


def pixels_per_foot(walls: np.ndarray, width_ft: float) -> float:
    _, _, stats, _ = cv2.connectedComponentsWithStats(walls)
    largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    return stats[largest, cv2.CC_STAT_WIDTH] / width_ft


def room_labels(walls: np.ndarray, ppf: float) -> np.ndarray:
    free = cv2.bitwise_not(walls)
    radius = round(DOOR_FT * ppf / 2) + 1
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * radius + 1, 2 * radius + 1))
    count, markers = cv2.connectedComponents(cv2.erode(free, kernel))
    outside = np.concatenate([markers[0], markers[-1], markers[:, 0], markers[:, -1]])
    markers[walls > 0] = count
    labels = cv2.watershed(cv2.cvtColor(walls, cv2.COLOR_GRAY2BGR), markers)
    labels[(labels == count) | (walls > 0) | np.isin(labels, outside)] = 0
    return labels


def measure_rooms(labels: np.ndarray, ppf: float) -> list[dict[str, float]]:
    rooms = []
    for label in np.unique(labels[labels > 0]):
        mask = labels == label
        sqft = mask.sum() / ppf**2
        if sqft < MIN_ROOM_SQFT:
            labels[mask] = 0
            continue
        ys, xs = np.nonzero(mask)
        rooms.append({"label": int(label), "area_sqft": round(sqft, 1), "area_marla": round(sqft / SQFT_PER_MARLA, 2), "x": int(xs.mean()), "y": int(ys.mean())})
    return rooms
