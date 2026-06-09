"""
Database Timeout Simulator
Simulates database connection timeouts and pool exhaustion
"""
import time
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_db_timeout(db: Session):
    """Simulate database timeout scenario"""
    
    # Simulate delay
    time.sleep(random.uniform(0.5, 1.5))
    
    # Generate timeout logs
    create_log(
        db,
        "ERROR",
        "Database Timeout: Connection attempt exceeded maximum wait time",
        "db-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Connection Pool Exhausted: All connections in use",
        "db-simulator"
    )
    
    create_log(
        db,
        "WARNING",
        "Query execution time exceeded threshold (5000ms)",
        "db-simulator"
    )
    
    return {
        "failure_type": "DB_TIMEOUT",
        "status": "ACTIVE",
        "logs_generated": 3
    }
