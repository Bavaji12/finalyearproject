from pydantic import BaseModel, Field, EmailStr
from typing import Optional


class RegisterRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: int
    name: str
    email: str


class DeviceRequest(BaseModel):
    name: str
    device_type: str
    room: str = ""
    source_node_id: int = Field(ge=1, le=232)
    criticality: str = "Medium"
    connection_status: str = "Online"
    security_status: str = "Secure"


class PacketRequest(BaseModel):
    SRC: int = Field(ge=0, le=255)
    DST: int = Field(ge=0, le=255)
    P1: int = Field(default=0, ge=0, le=255)
    P2: int = Field(default=0, ge=0, le=255)
    LEN: int = Field(default=0, ge=0, le=255)
    CMDCL: int = Field(ge=0, le=255)
    CMD: int = Field(ge=0, le=255)
    PARAM1: int = Field(default=0, ge=0, le=255)
    PARAM2: int = Field(default=0, ge=0, le=255)
    PARAM3: int = Field(default=0, ge=0, le=255)
    PARAM4: int = Field(default=0, ge=0, le=255)
    PARAM5: int = Field(default=0, ge=0, le=255)
    PARAM6: int = Field(default=0, ge=0, le=255)
    PARAM7: int = Field(default=0, ge=0, le=255)
    PARAM8: int = Field(default=0, ge=0, le=255)
    PARAM9: int = Field(default=0, ge=0, le=255)
    PARAM10: int = Field(default=0, ge=0, le=255)
    PARAM11: int = Field(default=0, ge=0, le=255)
    PARAM12: int = Field(default=0, ge=0, le=255)
    PARAM13: int = Field(default=0, ge=0, le=255)
    PARAM14: int = Field(default=0, ge=0, le=255)
    PARAM15: int = Field(default=0, ge=0, le=255)
    PARAM16: int = Field(default=0, ge=0, le=255)
    PARAM17: int = Field(default=0, ge=0, le=255)
    PARAM18: int = Field(default=0, ge=0, le=255)
    PARAM19: int = Field(default=0, ge=0, le=255)
    PARAM20: int = Field(default=0, ge=0, le=255)
    PARAM21: int = Field(default=0, ge=0, le=255)
    PARAM22: int = Field(default=0, ge=0, le=255)
    PARAM23: int = Field(default=0, ge=0, le=255)
