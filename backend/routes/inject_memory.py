from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.log_service import create_log

router = APIRouter(prefix="/inject")


@router.post("/memory-leak")
def memory_leak(db: Session = Depends(get_db)):

    create_log(
        db,
        "ERROR",
        "Out Of Memory Detected",
        "memory-simulator"
    )

    create_log(
        db,
        "ERROR",
        "Container Restarted Due To Memory Pressure",
        "memory-simulator"
    )

    return {"status": "memory-leak injected"}