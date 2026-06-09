from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.failure_service import create_failure_event
from simulators.db_timeout import simulate_db_timeout
from simulators.missing_env import simulate_missing_env
from simulators.null_pointer import simulate_null_pointer
from simulators.slow_response import simulate_slow_response

router = APIRouter(prefix="/inject")


@router.post("/db-timeout")
def db_timeout(db: Session = Depends(get_db)):
    result = simulate_db_timeout(db)
    create_failure_event(db, "DB_TIMEOUT", "ACTIVE")
    return result


@router.post("/missing-env")
def missing_env(db: Session = Depends(get_db)):
    result = simulate_missing_env(db)
    create_failure_event(db, "MISSING_ENV", "ACTIVE")
    return result


@router.post("/null-pointer")
def null_pointer(db: Session = Depends(get_db)):
    result = simulate_null_pointer(db)
    create_failure_event(db, "NULL_POINTER", "ACTIVE")
    return result


@router.post("/slow-response")
def slow_response(db: Session = Depends(get_db)):
    result = simulate_slow_response(db)
    create_failure_event(db, "SLOW_RESPONSE", "ACTIVE")
    return result