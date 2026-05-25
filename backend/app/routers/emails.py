from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.schemas.email import EmailCreate, EmailResponse
from app.services import email_service
from app.services.ai_service import ai_service        # ← add this
from app.core.dependencies import get_current_user

router = APIRouter(
    prefix="/api/emails",
    tags=["emails"],
)


@router.get("/", response_model=list[EmailResponse])
async def list_emails(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await email_service.get_emails(db, current_user.id)


@router.get("/{email_id}", response_model=EmailResponse)
async def get_email(
    email_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    email = await email_service.get_email_by_id(db, email_id, current_user.id)
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    return email


@router.post("/", response_model=EmailResponse, status_code=201)
async def create_email(
    payload: EmailCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await email_service.create_email(db, payload, current_user.id)


@router.patch("/{email_id}/read", response_model=EmailResponse)
async def mark_email_read(
    email_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    email = await email_service.mark_as_read(db, email_id, current_user.id)
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    return email


@router.post("/{email_id}/process", response_model=EmailResponse)  # ← new
async def process_email_with_ai(
    email_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Triggers AI processing for a specific email.
    Classifies, summarizes, scores priority, and drafts a reply.
    Takes 3-6 seconds — this is normal, OpenAI API calls take time.
    """
    email = await email_service.get_email_by_id(db, email_id, current_user.id)
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")

    # Call OpenAI
    ai_results = await ai_service.process_email(
        subject=email.subject,
        body=email.body,
        sender=email.sender,
    )

    # Save results to DB
    updated_email = await email_service.update_ai_results(db, email_id, ai_results)
    return updated_email