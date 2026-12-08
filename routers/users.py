from typing import Annotated
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, Path
from starlette import status
from models import Todos, Users
from database import SessionLocal
from .auth import get_current_user
from passlib.context import CryptContext


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)



def get_db():
    db = SessionLocal()
    try: 
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[dict, Depends(get_current_user)]
bcrypt_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserVerification(BaseModel):
    password: str
    new_password: str = Field(min_length=6)

@router.get("/users", status_code = status.HTTP_200_OK)
async def get_all_users(user: user_dependency, db: db_dependency):
    if user is None or user.role != "admin":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated or not authorized")
    return db.query(Users).all()

@router.get("/users/{user_id}", status_code = status.HTTP_200_OK)
async def get_user(user: user_dependency, db: db_dependency, user_id:int = Path(gt=0)):
    if user is None or user.role != "admin":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated or not authorized")
    user_model = db.query(Users).filter(Users.id == user_id).first()
    if user_model  is not None:
        return user_model
    raise HTTPException(status_code = 404, detail = "User not found.")

@router.put("/users/{user_id}/change-password", status_code = status.HTTP_200_OK)
async def change_password(user: user_dependency, db: db_dependency, user_id:int = Path(gt=0), user_verification: UserVerification = Depends()):
    if user is None or user.role != "admin":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated or not authorized")
    user_model = db.query(Users).filter(Users.id == user_id).first()
    if user_model is None:
        raise HTTPException(status_code=404, detail="User Not Found")
    if not bcrypt_context.verify(user_verification.password, user_model.hashed_password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Incorrect password")
    hashed_new_password = bcrypt_context.hash(user_verification.new_password)
    user_model.hashed_password = hashed_new_password
    db.commit()
    return {"message": "Password changed successfully."}