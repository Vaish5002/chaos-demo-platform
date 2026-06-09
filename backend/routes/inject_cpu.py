from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import time

from database.db import get_db
from services.log_service import create_log

router = APIRouter(prefix="/inject")


@router.post("/cpu-spike")
def cpu_spike(db: Session = Depends(get_db)):

    # simulate load
    time.sleep(1)

    create_log(
        db,
        "WARNING",
        "CPU Usage at 95%",
        "cpu-simulator"
    )

    create_log(
        db,
        "ERROR",
        "Service Unresponsive due to CPU Spike",
        "cpu-simulator"
    )

    return {"status": "cpu-spike injected"}