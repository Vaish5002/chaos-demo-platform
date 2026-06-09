from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from services.log_service import create_log

router = APIRouter(prefix="/inject")


@router.post("/db-timeout")
def db_timeout(db: Session = Depends(get_db)):

    create_log(
        db,
        "ERROR",
        "Database Timeout Occurred",
        "db-simulator"
    )

    return {"status": "db-timeout injected"}