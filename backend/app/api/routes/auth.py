from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from ...db.session import get_session
from ...models.user import User
from ...schemas.user import UserLogin, Token, UserResponse
from ...core.security import verify_password, create_access_token
from ...api.deps import get_current_user

router = APIRouter()


@router.post("/login", response_model=Token)
def login(
    credentials: UserLogin,
    session: Session = Depends(get_session)
):
    """Autentica usuário e retorna JWT token."""
    stmt = select(User).where(User.username == credentials.username)
    user = session.exec(stmt).first()

    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )

    access_token = create_access_token(data={"sub": user.username})

    return Token(access_token=access_token, token_type="bearer")


@router.get("/me", response_model=UserResponse)
def get_me(
    current_user: Annotated[User, Depends(get_current_user)]
):
    """Retorna dados do usuário atual."""
    return UserResponse(
        id=current_user.id,
        username=current_user.username,
        is_admin=current_user.is_admin
    )
