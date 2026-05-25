from datetime import datetime
from pydantic import BaseModel, EmailStr


# --- INPUT schema ---
# This defines what the client sends when creating an email.
# Pydantic automatically validates it — if sender is missing,
# FastAPI returns a clear error before your code even runs.
class EmailCreate(BaseModel):
    sender: str
    subject: str
    body: str


# --- OUTPUT schema ---
# This defines what your API returns.
# Notice it includes the AI fields and database fields
# that the client never sends — only reads.
class EmailResponse(BaseModel):
    id: int
    sender: str
    subject: str
    body: str
    received_at: datetime
    is_read: bool
    is_replied: bool

    # AI fields — will be None until AI processes the email
    category: str | None
    summary: str | None
    draft_reply: str | None
    priority_score: float | None
    sentiment: str | None
    ai_processed: bool

    # This tells Pydantic: read values from object attributes,
    # not just from plain dictionaries.
    # Without this, SQLAlchemy model objects won't work.
    model_config = {"from_attributes": True}


# --- UPDATE schema ---
# Used later when marking emails as read, replied, etc.
# Every field is optional — you only send what you want to change.
class EmailUpdate(BaseModel):
    is_read: bool | None = None
    is_replied: bool | None = None