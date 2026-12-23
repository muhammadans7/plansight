from datetime import datetime
from typing import Any
from pydantic import BaseModel, ConfigDict, computed_field


def media_url(path: str | None) -> str | None:
    return f"/media/{path}" if path else None


class AnalysisOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    filename: str
    image_path: str
    overlay_path: str | None
    width_ft: float
    status: str
    results: dict[str, Any] | None
    created_at: datetime

    @computed_field
    def image_url(self) -> str | None:
        return media_url(self.image_path)

    @computed_field
    def overlay_url(self) -> str | None:
        return media_url(self.overlay_path)
