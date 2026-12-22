import cv2
import numpy as np


def binarize(gray: np.ndarray) -> np.ndarray:
    _, binary = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    return binary


def wall_thickness(binary: np.ndarray) -> float:
    dist = cv2.distanceTransform(binary, cv2.DIST_L2, 3)
    return 2 * float(np.percentile(dist[dist > 0], 99))


def wall_mask(gray: np.ndarray) -> np.ndarray:
    binary = binarize(gray)
    size = max(3, round(wall_thickness(binary) / 3))
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (size, size))
    return cv2.morphologyEx(binary, cv2.MORPH_OPEN, kernel)


def hough_lines(mask: np.ndarray) -> np.ndarray:
    edges = cv2.Canny(mask, 50, 150)
    min_length = max(mask.shape) // 40
    lines = cv2.HoughLinesP(edges, 1, np.pi / 180, threshold=50, minLineLength=min_length, maxLineGap=min_length // 2)
    return np.empty((0, 4), int) if lines is None else lines.reshape(-1, 4)
