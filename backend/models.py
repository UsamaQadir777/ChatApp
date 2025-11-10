from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from database import Base

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    sender = Column(String(100))
    text = Column(String(500))
    room = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)
