"""
Missing Environment Variable Simulator
Simulates configuration failures due to missing environment variables
"""
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_missing_env(db: Session):
    """Simulate missing environment variable scenario"""
    
    env_vars = ["DATABASE_URL", "API_KEY", "SECRET_KEY", "JWT_SECRET", "REDIS_URL"]
    missing_var = random.choice(env_vars)
    
    create_log(
        db,
        "ERROR",
        f"Environment Variable Missing: {missing_var} not found",
        "config-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Authentication Failed: Unable to load credentials",
        "config-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Application Startup Failed: Required configuration missing",
        "config-simulator"
    )
    
    return {
        "failure_type": "MISSING_ENV",
        "status": "ACTIVE",
        "missing_variable": missing_var,
        "logs_generated": 3
    }
