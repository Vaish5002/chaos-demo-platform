"""
Slow Response Simulator
Simulates slow API responses and performance degradation
"""
import random
import time
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_slow_response(db: Session):
    """Simulate slow response scenario"""
    
    delay = random.uniform(2.0, 5.0)
    time.sleep(delay)
    
    create_log(
        db,
        "WARNING",
        f"Slow Response Detected: Request took {delay:.2f} seconds",
        "performance-simulator"
    )
    
    create_log(
        db,
        "WARNING",
        "API Response Time Exceeded SLA: Expected < 1s, Actual > 2s",
        "performance-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Request Timeout: Client disconnected due to slow response",
        "performance-simulator"
    )
    
    return {
        "failure_type": "SLOW_RESPONSE",
        "status": "ACTIVE",
        "response_time": f"{delay:.2f}s",
        "logs_generated": 3
    }
