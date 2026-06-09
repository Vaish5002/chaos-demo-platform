"""
Memory Leak Simulator
Simulates out of memory conditions
"""
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_memory_leak(db: Session):
    """Simulate memory leak scenario"""
    
    memory_usage = random.randint(85, 98)
    
    create_log(
        db,
        "WARNING",
        f"Memory usage at {memory_usage}%",
        "memory-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Out Of Memory: Unable to allocate memory for operation",
        "memory-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Container Restarted: Memory limit exceeded",
        "memory-simulator"
    )
    
    create_log(
        db,
        "INFO",
        "Recovery: Container restarted successfully",
        "memory-simulator"
    )
    
    return {
        "failure_type": "MEMORY_LEAK",
        "status": "ACTIVE",
        "memory_usage": f"{memory_usage}%",
        "logs_generated": 4
    }
