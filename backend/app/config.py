from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "MailMind"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = False

    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    OPENAI_API_KEY: str
    OPENAI_MODEL: str = "google/gemini-2.0-flash-exp:free"
    OPENAI_BASE_URL: str = "https://openrouter.ai/api/v1"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()