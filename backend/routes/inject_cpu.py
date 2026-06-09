from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.failure_service import create_failure_event
from simulators.cpu_spike import simulate_cpu_spike

router = APIRouter(prefix="/inject")


@router.post("/cpu-spike")
def cpu_spike(db: Session = Depends(get_db)):
    result = simulate_cpu_spike(db)
    create_failure_event(db, "CPU_SPIKE", "ACTIVE")
    return result