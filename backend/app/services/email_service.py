from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc

from app.models.email import Email
from app.schemas.email import EmailCreate


async def create_email(
    db: AsyncSession,
    payload: EmailCreate,
    user_id: int          # ← now requires the owner's ID
) -> Email:
    email = Email(
        user_id=user_id,  # ← link to the user
        sender=payload.sender,
        subject=payload.subject,
        body=payload.body,
    )
    db.add(email)
    await db.flush()
    await db.refresh(email)
    return email


async def get_emails(
    db: AsyncSession,
    user_id: int          # ← only return this user's emails
) -> list[Email]:
    result = await db.execute(
        select(Email)
        .where(Email.user_id == user_id)   # ← filter by owner
        .order_by(desc(Email.received_at))
    )
    return result.scalars().all()


async def get_email_by_id(
    db: AsyncSession,
    email_id: int,
    user_id: int          # ← verify ownership
) -> Email | None:
    result = await db.execute(
        select(Email).where(
            Email.id == email_id,
            Email.user_id == user_id   # ← can't access other users' emails
        )
    )
    return result.scalar_one_or_none()


async def mark_as_read(
    db: AsyncSession,
    email_id: int,
    user_id: int
) -> Email | None:
    email = await get_email_by_id(db, email_id, user_id)
    if not email:
        return None
    email.is_read = True
    await db.flush()
    await db.refresh(email)
    return email

async def update_ai_results(
    db: AsyncSession,
    email_id: int,
    ai_results: dict
) -> Email | None:
    result = await db.execute(
        select(Email).where(Email.id == email_id)
    )
    email = result.scalar_one_or_none()
    if not email:
        return None

    email.category = ai_results.get("category")
    email.sentiment = ai_results.get("sentiment")
    email.summary = ai_results.get("summary")
    email.priority_score = ai_results.get("priority_score")
    email.draft_reply = ai_results.get("draft_reply")
    email.ai_processed = True

    await db.flush()
    await db.refresh(email)
    return email