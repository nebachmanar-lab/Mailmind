import asyncio
from app.database import AsyncSessionLocal
from sqlalchemy import text


async def test():
    async with AsyncSessionLocal() as session:
        result = await session.execute(text("SELECT 1"))
        print("SUCCESS:", result.scalar())


asyncio.run(test())