from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from database import SessionLocal, engine
from models import Message as MessageModel
from database import Base

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow React frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Pydantic schema
class MessageCreate(BaseModel):
    sender: str
    text: str
    room: str
    created_at: datetime = datetime.utcnow()


# GET - Fetch messages by room
@app.get("/messages/{room}")
def get_messages(room: str, db: Session = Depends(get_db)):
    return db.query(MessageModel).filter(MessageModel.room == room).all()


# POST - Add a new message
@app.post("/messages")
def send_message(msg: MessageCreate, db: Session = Depends(get_db)):
    new_msg = MessageModel(
        sender=msg.sender,
        text=msg.text,
        room=msg.room,
        created_at=msg.created_at,
    )
    db.add(new_msg)
    db.commit()
    db.refresh(new_msg)
    return new_msg
