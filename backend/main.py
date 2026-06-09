from fastapi import FastAPI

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
    version="1.0.0"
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
        "message": "Chaos Demo Platform Running"
    }