from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from database.models import RuntimeLog

router = APIRouter()


@router.get("/logs")
def get_logs(db: Session = Depends(get_db)):

    logs = db.query(RuntimeLog).all()

    return logs