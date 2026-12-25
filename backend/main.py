
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from redis.asyncio import Redis
import os


@asynccontextmanager
async def lifespan(app: FastAPI):
    mongo_uri = os.getenv(
        "MONGODB_URI",
        "mongodb://localhost:27017/horizon"
    )
    redis_url = os.getenv(
        "REDIS_URL",
        "redis://localhost:6379"
    )

    app.state.mongo_status = "disconnected"
    app.state.redis_status = "disconnected"

    app.state.mongo_client = MongoClient(
        mongo_uri,
        serverSelectionTimeoutMS=3000
    )

    try:
        app.state.mongo_client.admin.command("ping")
        app.state.mongo_status = "connected"
        print("MongoDB connected successfully")
    except Exception as error:
        print("MongoDB connection failed:", error)

    app.state.redis_client = Redis.from_url(
        redis_url,
        decode_responses=True
    )

    try:
        await app.state.redis_client.ping()
        app.state.redis_status = "connected"
        print("Redis connected successfully")
    except Exception as error:
        print("Redis connection failed:", error)

    yield

    app.state.mongo_client.close()
    await app.state.redis_client.aclose()


app = FastAPI(
    title="Horizon API",
    description="Backend API for Horizon Social Network",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "name": "Horizon API",
        "status": "running"
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "services": {
            "mongodb": app.state.mongo_status,
            "redis": app.state.redis_status
        }
    }
