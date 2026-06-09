from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.db import engine
from database.models import Base

from routes.health import router as health_router
from routes.payment import router as payment_router
from routes.logs import router as logs_router
from routes.inject import router as inject_router
from routes.inject_memory import router as memory_router
from routes.inject_cpu import router as cpu_router
from routes.inject_gateway import router as gateway_router

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Chaos Demo Platform",
    version="1.0.0",
    description="Error Generation & Runtime Log Producer for SmartOps AI"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(health_router)
app.include_router(payment_router)
app.include_router(logs_router)
app.include_router(inject_router)
app.include_router(memory_router)
app.include_router(cpu_router)
app.include_router(gateway_router)

@app.get("/")
def root():
    return {
        "message": "Chaos Demo Platform Running",
        "version": "1.0.0",
        "status": "operational",
        "endpoints": {
            "health": "/health",
            "logs": "/logs",
            "failures": "/failures",
            "status": "/status",
            "payment": "/payment",
            "chaos_injection": {
                "db_timeout": "/inject/db-timeout",
                "memory_leak": "/inject/memory-leak",
                "cpu_spike": "/inject/cpu-spike",
                "missing_env": "/inject/missing-env",
                "gateway_failure": "/inject/gateway-failure",
                "null_pointer": "/inject/null-pointer",
                "slow_response": "/inject/slow-response"
            }
        }
    }