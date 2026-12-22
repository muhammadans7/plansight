from pathlib import Path
from typing import Annotated
from uuid import uuid4
from fastapi import APIRouter, Form, HTTPException, UploadFile
from sqlalchemy import select
from app.core.config import get_settings
from app.db.models import Analysis
from app.db.session import SessionDep
from app.pipeline.convert import to_png
from app.schemas import AnalysisOut

ALLOWED = {".pdf", ".png", ".jpg", ".jpeg"}

router = APIRouter(prefix="/api/analyses", tags=["analyses"])


@router.post("", response_model=AnalysisOut, status_code=201)
def create_analysis(file: UploadFile, scale_ft: Annotated[float, Form(gt=0)], db: SessionDep) -> Analysis:
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in ALLOWED:
        raise HTTPException(status_code=400, detail="upload a PDF, PNG or JPG")
    image_path = f"uploads/{uuid4().hex}.png"
    try:
        to_png(file.file.read(), suffix, get_settings().media_dir / image_path)
    except Exception:
        raise HTTPException(status_code=400, detail="could not read this file")
    analysis = Analysis(filename=file.filename, image_path=image_path, width_ft=scale_ft)
    db.add(analysis)
    db.commit()
    return analysis


@router.get("", response_model=list[AnalysisOut])
def list_analyses(db: SessionDep) -> list[Analysis]:
    return list(db.scalars(select(Analysis).order_by(Analysis.created_at.desc())))


@router.get("/{analysis_id}", response_model=AnalysisOut)
def get_analysis(analysis_id: int, db: SessionDep) -> Analysis:
    analysis = db.get(Analysis, analysis_id)
    if analysis is None:
        raise HTTPException(status_code=404, detail="analysis not found")
    return analysis
