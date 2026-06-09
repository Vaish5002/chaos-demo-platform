from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.failure_service import create_failure_event
from simulators.memory_leak import simulate_memory_leak

router = APIRouter(prefix="/inject")


@router.post("/memory-leak")
def memory_leak(db: Session = Depends(get_db)):
    result = simulate_memory_leak(db)
    create_failure_event(db, "MEMORY_LEAK", "ACTIVE")
    return result