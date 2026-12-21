# PlanSight

Floor-plan analysis from CAD drawings: upload a plan (PDF or image) and get walls, rooms, doors and windows segmented, plus room areas in sq ft and marla.

Computer Vision course project.

## Scope
- Input: **CAD-drawn floor plans only**, uploaded as PDF or image (PNG/JPG). No photos, scans or hand-drawn plans.
- Model: U-Net with a pretrained EfficientNet-B0 encoder, trained on CubiCasa5K.
- Baseline: Canny + Hough lines.

## Stack
| Layer | Tech |
|---|---|
| Frontend | React + Vite + TypeScript + Tailwind |
| Backend | FastAPI + SQLAlchemy |
| Database | PostgreSQL (Docker) |
| ML | PyTorch (training on Colab, CPU inference in the backend) |

## Layout
```
frontend/        web app (Analyze + History pages)
backend/app/     FastAPI: api/, db/, pipeline/ (pdf → image → model → rooms/areas, Hough baseline)
ml/notebooks/    Colab notebooks: data, training, evaluation
samples/         a few test plans
weights/         model weights (not committed)
media/           uploads and result images (not committed)
```

## Status
Work in progress.
