from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from database.db import Base


class RuntimeLog(Base):
    __tablename__ = "runtime_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    level = Column(String)
    message = Column(String)
    source = Column(String)


class FailureEvent(Base):
    __tablename__ = "failure_events"

    id = Column(Integer, primary_key=True, index=True)
    failure_type = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    status = Column(String)


class ActiveFailure(Base):
    __tablename__ = "active_failures"

    id = Column(Integer, primary_key=True, index=True)
    failure_type = Column(String)
    status = Column(String)


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    amount = Column(Integer)
    status = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)