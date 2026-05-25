from fastapi import APIRouter

# APIRouter is like a mini-app.
# You define routes on it, then plug it into the main app in main.py.
# This keeps each feature in its own file — clean and organized.
router = APIRouter(
    prefix="/health",   # all routes here start with /health
    tags=["health"],    # groups this in the auto-generated docs
)


@router.get("/")
async def health_check():
    """
    A simple endpoint that confirms the server is running.
    Every real API has one. Load balancers and deployment platforms
    ping this to know if your app is alive.
    """
    return {"status": "ok", "message": "MailMind API is running"}


@router.get("/version")
async def get_version():
    """Returns the current app version. Useful for debugging deployments."""
    from app.config import settings
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
    }