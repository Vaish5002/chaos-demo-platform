from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from database.models import RuntimeLog, ActiveFailure
from services.failure_service import get_all_failure_events, get_active_failures

router = APIRouter()


@router.get("/logs")
def get_logs(limit: int = 100, db: Session = Depends(get_db)):
    """Get runtime logs"""
    logs = db.query(RuntimeLog).order_by(
        RuntimeLog.timestamp.desc()
    ).limit(limit).all()
    
    return [{
        "id": log.id,
        "timestamp": log.timestamp.isoformat(),
        "level": log.level,
        "message": log.message,
        "source": log.source
    } for log in logs]


@router.get("/failures")
def get_failures(db: Session = Depends(get_db)):
    """Get all failure events"""
    failures = get_all_failure_events(db)
    
    return [{
        "id": failure.id,
        "failure_type": failure.failure_type,
        "created_at": failure.created_at.isoformat(),
        "status": failure.status
    } for failure in failures]


@router.get("/status")
def get_status(db: Session = Depends(get_db)):
    """Get current system status and active failures"""
    active_failures = get_active_failures(db)
    
    if not active_failures:
        return {
            "status": "HEALTHY",
            "active_failures": []
        }
    
    return {
        "status": "DEGRADED" if active_failures else "HEALTHY",
        "active_failures": [{
            "failure_type": failure.failure_type,
            "status": failure.status
        } for failure in active_failures],
        "count": len(active_failures)
    }