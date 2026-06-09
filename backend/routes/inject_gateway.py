from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.failure_service import create_failure_event
from simulators.gateway_failure import simulate_gateway_failure

router = APIRouter(prefix="/inject")


@router.post("/gateway-failure")
def gateway_failure(db: Session = Depends(get_db)):
    result = simulate_gateway_failure(db)
    create_failure_event(db, "GATEWAY_FAILURE", "ACTIVE")
    return result