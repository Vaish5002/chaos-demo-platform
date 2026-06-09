"""
Null Pointer / Runtime Exception Simulator
Simulates application crashes and runtime exceptions
"""
import random
from sqlalchemy.orm import Session
from services.log_service import create_log


def simulate_null_pointer(db: Session):
    """Simulate null pointer / runtime exception scenario"""
    
    exceptions = [
        ("AttributeError", "NoneType object has no attribute 'id'"),
        ("KeyError", "Key 'user_id' not found in dictionary"),
        ("IndexError", "list index out of range"),
        ("TypeError", "unsupported operand type(s) for +: 'NoneType' and 'int'"),
        ("ValueError", "invalid literal for int() with base 10: 'None'")
    ]
    
    exception_type, exception_msg = random.choice(exceptions)
    
    create_log(
        db,
        "ERROR",
        f"{exception_type}: {exception_msg}",
        "runtime-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Unhandled Exception: Application crash detected",
        "runtime-simulator"
    )
    
    create_log(
        db,
        "ERROR",
        "Null Reference: Attempted to access property of null object",
        "runtime-simulator"
    )
    
    create_log(
        db,
        "WARNING",
        "Application recovering from crash",
        "runtime-simulator"
    )
    
    return {
        "failure_type": "NULL_POINTER",
        "status": "ACTIVE",
        "exception": exception_type,
        "message": exception_msg,
        "logs_generated": 4
    }
