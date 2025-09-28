from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
import os
from bson import ObjectId
import uuid

# Environment variables
MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/nexus_team')
SECRET_KEY = os.environ.get('SECRET_KEY', 'nexus_team_secret_key_2024_secure')
ALGORITHM = os.environ.get('ALGORITHM', 'HS256')
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.environ.get('ACCESS_TOKEN_EXPIRE_MINUTES', '30'))

# FastAPI app
app = FastAPI(title="Nexus Team Community API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
client = MongoClient(MONGO_URL)
db = client.nexus_team

# Collections
members_collection = db.members
events_collection = db.events
leaderboards_collection = db.leaderboards
gallery_collection = db.gallery
servers_collection = db.servers

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Pydantic models
class MemberRegister(BaseModel):
    username: str
    email: EmailStr
    password: str
    full_name: str
    roblox_username: str
    age: int
    discord_username: Optional[str] = None
    experience_level: str  # Beginner, Intermediate, Expert
    favorite_games: List[str] = []
    motivation: str
    availability: str  # Daily, Weekly, Weekends

class MemberLogin(BaseModel):
    email: EmailStr
    password: str

class EventCreate(BaseModel):
    title: str
    description: str
    date: datetime
    type: str  # Tournament, Meeting, Training, Fun Event
    max_participants: Optional[int] = None

class LeaderboardEntry(BaseModel):
    member_id: str
    game_name: str
    score: int
    achievement: str

class GalleryItem(BaseModel):
    title: str
    description: str
    image_url: str
    member_id: str

class ServerInfo(BaseModel):
    name: str
    game_name: str
    server_url: str
    description: str
    max_players: int
    status: str  # Online, Offline, Maintenance

# Utility functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return email
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# API Routes
@app.get("/api/")
async def root():
    return {"message": "Welcome to Nexus Team Community API"}

# Member routes
@app.post("/api/members/register")
async def register_member(member: MemberRegister):
    # Check if email already exists
    if members_collection.find_one({"email": member.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Check if username already exists
    if members_collection.find_one({"username": member.username}):
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create member document
    member_doc = {
        "id": str(uuid.uuid4()),
        "username": member.username,
        "email": member.email,
        "password": get_password_hash(member.password),
        "full_name": member.full_name,
        "roblox_username": member.roblox_username,
        "age": member.age,
        "discord_username": member.discord_username,
        "experience_level": member.experience_level,
        "favorite_games": member.favorite_games,
        "motivation": member.motivation,
        "availability": member.availability,
        "join_date": datetime.utcnow(),
        "status": "active",
        "role": "member",
        "points": 0
    }
    
    result = members_collection.insert_one(member_doc)
    return {"message": "Member registered successfully", "member_id": member_doc["id"]}

@app.post("/api/members/login")
async def login_member(member: MemberLogin):
    db_member = members_collection.find_one({"email": member.email})
    if not db_member or not verify_password(member.password, db_member["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": member.email}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "member": {
            "id": db_member["id"],
            "username": db_member["username"],
            "email": db_member["email"],
            "full_name": db_member["full_name"],
            "role": db_member["role"]
        }
    }

@app.get("/api/members/me")
async def get_current_member(current_user: str = Depends(get_current_user)):
    member = members_collection.find_one({"email": current_user}, {"password": 0, "_id": 0})
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")
    return member

@app.get("/api/members")
async def get_all_members():
    members = list(members_collection.find({}, {"password": 0, "_id": 0}).sort("join_date", -1))
    return {"members": members, "total": len(members)}

# Event routes
@app.post("/api/events")
async def create_event(event: EventCreate, current_user: str = Depends(get_current_user)):
    event_doc = {
        "id": str(uuid.uuid4()),
        "title": event.title,
        "description": event.description,
        "date": event.date,
        "type": event.type,
        "max_participants": event.max_participants,
        "participants": [],
        "created_by": current_user,
        "created_at": datetime.utcnow(),
        "status": "upcoming"
    }
    
    result = events_collection.insert_one(event_doc)
    return {"message": "Event created successfully", "event_id": event_doc["id"]}

@app.get("/api/events")
async def get_events():
    events = list(events_collection.find({}, {"_id": 0}).sort("date", 1))
    return {"events": events}

@app.post("/api/events/{event_id}/join")
async def join_event(event_id: str, current_user: str = Depends(get_current_user)):
    member = members_collection.find_one({"email": current_user})
    event = events_collection.find_one({"id": event_id})
    
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    if member["email"] in event.get("participants", []):
        raise HTTPException(status_code=400, detail="Already joined this event")
    
    events_collection.update_one(
        {"id": event_id},
        {"$push": {"participants": member["email"]}}
    )
    
    return {"message": "Successfully joined event"}

# Leaderboard routes
@app.get("/api/leaderboards")
async def get_leaderboards():
    leaderboards = list(leaderboards_collection.find({}, {"_id": 0}).sort("score", -1))
    return {"leaderboards": leaderboards}

@app.post("/api/leaderboards")
async def add_leaderboard_entry(entry: LeaderboardEntry, current_user: str = Depends(get_current_user)):
    entry_doc = {
        "id": str(uuid.uuid4()),
        "member_id": entry.member_id,
        "game_name": entry.game_name,
        "score": entry.score,
        "achievement": entry.achievement,
        "date": datetime.utcnow()
    }
    
    result = leaderboards_collection.insert_one(entry_doc)
    return {"message": "Leaderboard entry added successfully"}

# Gallery routes
@app.get("/api/gallery")
async def get_gallery():
    gallery_items = list(gallery_collection.find({}, {"_id": 0}).sort("uploaded_at", -1))
    return {"gallery": gallery_items}

@app.post("/api/gallery")
async def add_gallery_item(item: GalleryItem, current_user: str = Depends(get_current_user)):
    item_doc = {
        "id": str(uuid.uuid4()),
        "title": item.title,
        "description": item.description,
        "image_url": item.image_url,
        "member_id": item.member_id,
        "uploaded_at": datetime.utcnow()
    }
    
    result = gallery_collection.insert_one(item_doc)
    return {"message": "Gallery item added successfully"}

# Server routes
@app.get("/api/servers")
async def get_servers():
    servers = list(servers_collection.find({}, {"_id": 0}))
    return {"servers": servers}

@app.post("/api/servers")
async def add_server(server: ServerInfo, current_user: str = Depends(get_current_user)):
    server_doc = {
        "id": str(uuid.uuid4()),
        "name": server.name,
        "game_name": server.game_name,
        "server_url": server.server_url,
        "description": server.description,
        "max_players": server.max_players,
        "status": server.status,
        "created_at": datetime.utcnow()
    }
    
    result = servers_collection.insert_one(server_doc)
    return {"message": "Server added successfully"}

# Community stats
@app.get("/api/stats")
async def get_community_stats():
    total_members = members_collection.count_documents({})
    total_events = events_collection.count_documents({})
    upcoming_events = events_collection.count_documents({"status": "upcoming"})
    active_servers = servers_collection.count_documents({"status": "Online"})
    
    return {
        "total_members": total_members,
        "total_events": total_events,
        "upcoming_events": upcoming_events,
        "active_servers": active_servers
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)