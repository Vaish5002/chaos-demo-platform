"""
Gateway Failure Simulator
Simulates external service and gateway failures
"""
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_gateway_failure(db: Session):
    """Simulate gateway failure scenario"""
    
    failure_types = [
        "503 Service Unavailable",
        "Gateway Timeout",
        "Connection Refused",
        "DNS Resolution Failed"
    ]
    
    failure = random.choice(failure_types)
    
    create_log(
        db,
        "ERROR",
        f"Gateway Failure: {failure}",
        "gateway-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Payment Gateway Unreachable: Unable to process transaction",
        "gateway-simulator"
    )
    
    create_log(
        db,
        "WARNING",
        "Retrying connection to upstream service (attempt 1/3)",
        "gateway-simulator"
    )
    
    return {
        "failure_type": "GATEWAY_FAILURE",
        "status": "ACTIVE",
        "error": failure,
        "logs_generated": 3
    }
