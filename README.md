# PlanSight

Floor-plan analysis from CAD drawings: upload a plan (PDF, PNG or JPG) and get walls, rooms, doors and windows segmented, plus room areas in sq ft and marla.

Computer Vision course project.

## How it works
1. **Input**: PDF page 1 is rendered at 150 DPI; images are converted to RGB PNG.
2. **Segmentation**, two methods to compare:
   - **U-Net** (default): EfficientNet-B0 encoder pretrained on ImageNet, trained on CubiCasa5K for 5 classes (background, wall, room, door, window). Runs on CPU in about 1 s.
   - **Classic CV** (baseline): Otsu threshold, morphological opening sized from the distance transform to keep only thick wall strokes, Canny edges and probabilistic Hough lines.
3. **Scale**: pixels per foot = width of the building outline in pixels ÷ the plan width you enter.
4. **Rooms**: free space is eroded by half a door width (3 ft) so door gaps close, each remaining region is a seed, and a watershed grows seeds back to the walls. Regions touching the image border (outside) and specks under 10 sq ft are dropped.
5. **Areas**: pixel count ÷ (pixels per foot)², in sq ft and marla (1 marla = 225 sq ft).

## Results

U-Net on the CubiCasa5K test split (400 plans), intersection over union per class:

| Background | Wall | Room | Door | Window | Mean |
|---|---|---|---|---|---|
| 0.94 | 0.76 | 0.93 | 0.64 | 0.75 | 0.80 |

U-Net vs classic CV on the two plans in `samples/`:

| Plan | U-Net | Classic CV |
|---|---|---|
| `synthetic_40ft.png`, 4 rooms of 268.1 sq ft each | 4 rooms, about 260 sq ft each, 5 of 5 doors | 4 rooms, about 264 sq ft each, no doors or windows |
| `cubicasa_1579.png`, room areas printed on the plan add up to 1,255 sq ft (width 56 ft) | 10 rooms, 1,234.7 sq ft total (within 2%), 11 doors, 11 windows | Fails: thin double-line walls are erased by the opening, so no rooms are found |

Classic CV works on clean drawings with thick, solid walls. U-Net also handles thin or hatched walls, scans and text, and finds doors and windows.

## Stack
| Layer | Tech |
|---|---|
| Frontend | React + Vite + TypeScript + Tailwind |
| Backend | FastAPI + SQLAlchemy + Alembic, OpenCV, PyTorch 2.2.2 (CPU), segmentation-models-pytorch |
| Database | Local PostgreSQL |
| ML | Training on Colab (T4 GPU), notebooks in `ml/notebooks/` |

## Layout
```
frontend/        web app: Analyze, History and analysis detail pages
backend/app/     FastAPI: api/, db/, pipeline/ (convert, walls, rooms, model, run)
backend/alembic/ database migrations
ml/notebooks/    01_data (CubiCasa5K to masks), 02_train (U-Net training)
samples/         test plans
weights/         model weights (not committed)
media/           uploads and result images (not committed)
```

## Model weights
`weights/plansight_unet.pt` is not in git. Run `ml/notebooks/01_data.ipynb` (CPU, about 1.5 h) and then `ml/notebooks/02_train.ipynb` (T4 GPU, about 2 h) in Colab; the weights are saved to `MyDrive/plansight/plansight_unet.pt`. Download that file into `weights/`.

## Run the backend
Needs Python 3.12, [uv](https://docs.astral.sh/uv/) and a local PostgreSQL.
```bash
createdb plansight
cd backend
cp .env.example .env        # put your Postgres user in DATABASE_URL
uv sync
uv run alembic upgrade head
uv run fastapi dev app/main.py
```
API: http://127.0.0.1:8000 · docs: http://127.0.0.1:8000/docs · health check: `/health`

## Run the frontend
Needs Node 22+. Start the backend first; the dev server proxies `/api`, `/health` and `/media` to it.
```bash
cd frontend
npm install
npm run dev
```
App: http://localhost:5173

## Credits
Training data: [CubiCasa5K](https://github.com/CubiCasa/CubiCasa5k) (Kalervo et al., 2019), CC BY-NC 4.0. `samples/cubicasa_1579.png` comes from this dataset.
