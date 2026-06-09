from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from database.models import Payment
from services.log_service import create_log

router = APIRouter()


@router.post("/payment")
def create_payment(amount: int, db: Session = Depends(get_db)):

    payment = Payment(
        amount=amount,
        status="SUCCESS"
    )

    db.add(payment)
    db.commit()
    db.refresh(payment)

    create_log(
        db,
        "INFO",
        f"Payment {payment.id} created",
        "payment-service"
    )

    return {
        "id": payment.id,
        "amount": payment.amount,
        "status": payment.status
    }


@router.get("/payments")
def get_payments(db: Session = Depends(get_db)):
    payments = db.query(Payment).all()
    return payments