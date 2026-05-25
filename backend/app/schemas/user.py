from pydantic import BaseModel, EmailStr


# What the client sends to register
class UserCreate(BaseModel):
    email: EmailStr   # validates it's a real email format
    password: str


# What we return about a user (never include the password)
class UserResponse(BaseModel):
    id: int
    email: str
    is_active: bool

    model_config = {"from_attributes": True}


# What the client sends to log in
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# What we return after successful login
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"