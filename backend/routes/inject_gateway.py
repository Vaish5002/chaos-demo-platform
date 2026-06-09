from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import random

from database.db import get_db
from services.log_service import create_log

router = APIRouter(prefix="/inject")


@router.post("/gateway-failure")
def gateway_failure(db: Session = Depends(get_db)):

    failure_type = random.choice([
        "503 Service Unavailable",
        "Gateway Timeout",
        "Upstream Service Failure"
    ])

    create_log(
        db,
        "ERROR",
        failure_type,
        "gateway-simulator"
    )

    return {
        "status": "gateway failure injected",
        "error": failure_type
    }