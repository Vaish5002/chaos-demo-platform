"""
Failure Event Tracking Service
Manages failure events and active failures
"""
from sqlalchemy.orm import Session
from database.models import FailureEvent, ActiveFailure
from datetime import datetime


def create_failure_event(db: Session, failure_type: str, status: str = "ACTIVE"):
    """Create a new failure event"""
    failure = FailureEvent(
        failure_type=failure_type,
        status=status,
        created_at=datetime.utcnow()
    )
    
    db.add(failure)
    db.commit()
    db.refresh(failure)
    
    # Also track as active failure
    update_active_failure(db, failure_type, status)
    
    return failure


def update_active_failure(db: Session, failure_type: str, status: str):
    """Update or create active failure"""
    active = db.query(ActiveFailure).filter(
        ActiveFailure.failure_type == failure_type
    ).first()
    
    if active:
        active.status = status
    else:
        active = ActiveFailure(
            failure_type=failure_type,
            status=status
        )
        db.add(active)
    
    db.commit()
    db.refresh(active)
    return active


def get_all_failure_events(db: Session, limit: int = 100):
    """Get all failure events"""
    return db.query(FailureEvent).order_by(
        FailureEvent.created_at.desc()
    ).limit(limit).all()


def get_active_failures(db: Session):
    """Get all active failures"""
    return db.query(ActiveFailure).filter(
        ActiveFailure.status == "ACTIVE"
    ).all()


def clear_active_failure(db: Session, failure_type: str):
    """Mark a failure as resolved"""
    active = db.query(ActiveFailure).filter(
        ActiveFailure.failure_type == failure_type
    ).first()
    
    if active:
        active.status = "RESOLVED"
        db.commit()
        db.refresh(active)
    
    return active
