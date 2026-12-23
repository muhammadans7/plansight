from functools import lru_cache
import cv2
import numpy as np
import segmentation_models_pytorch as smp
import torch
from app.core.config import get_settings

WALL, ROOM, DOOR, WINDOW = 1, 2, 3, 4
MAX_SIDE = 1024
MEAN = np.array([0.485, 0.456, 0.406], np.float32)[:, None, None]
STD = np.array([0.229, 0.224, 0.225], np.float32)[:, None, None]


@lru_cache
def load_model() -> torch.nn.Module:
    model = smp.Unet("efficientnet-b0", encoder_weights=None, in_channels=3, classes=5)
    model.load_state_dict(torch.load(get_settings().weights_path, map_location="cpu"))
    return model.eval()


def segment(gray: np.ndarray) -> np.ndarray:
    height, width = gray.shape
    scale = min(1.0, MAX_SIDE / max(height, width))
    small = cv2.resize(gray, (round(width * scale), round(height * scale)), interpolation=cv2.INTER_AREA)
    small_height, small_width = small.shape
    padded = cv2.copyMakeBorder(small, 0, -small_height % 32, 0, -small_width % 32, cv2.BORDER_CONSTANT, value=255)
    image = np.repeat(padded[None], 3, axis=0).astype(np.float32) / 255
    with torch.inference_mode():
        labels = load_model()(torch.from_numpy((image - MEAN) / STD)[None]).argmax(1)[0].numpy().astype(np.uint8)
    return cv2.resize(labels[:small_height, :small_width], (width, height), interpolation=cv2.INTER_NEAREST)
