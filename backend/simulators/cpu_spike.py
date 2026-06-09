"""
CPU Spike Simulator
Simulates high CPU usage scenarios
"""
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_cpu_spike(db: Session):
    """Simulate CPU spike scenario"""
    
    cpu_usage = random.randint(90, 100)
    
    create_log(
        db,
        "WARNING",
        f"CPU Usage at {cpu_usage}%",
        "cpu-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Application Unresponsive: High CPU load detected",
        "cpu-simulator"
    )
    
    create_log(
        db,
        "WARNING",
        "Request timeout: Processing delayed due to CPU saturation",
        "cpu-simulator"
    )
    
    return {
        "failure_type": "CPU_SPIKE",
        "status": "ACTIVE",
        "cpu_usage": f"{cpu_usage}%",
        "logs_generated": 3
    }
