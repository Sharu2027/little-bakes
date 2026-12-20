"""Application settings loaded from environment variables."""

from typing import List

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Database
    POSTGRES_USER: str = "littlebakes_user"
    POSTGRES_PASSWORD: str = "littlebakes_password"
    POSTGRES_DB: str = "littlebakes_db"
    DATABASE_URL: str

    # Security
    SECRET_KEY: str = "dev-secret-change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:5173"]
    ALLOWED_HOSTS: List[str] = ["localhost", "127.0.0.1", "0.0.0.0"]

    # App
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000

    @property
    def cors_origins(self) -> List[str]:
        return self.CORS_ORIGINS

    @property
    def allowed_hosts(self) -> List[str]:
        return self.ALLOWED_HOSTS

    class Config:
        env_file = ".env"


settings = Settings()
