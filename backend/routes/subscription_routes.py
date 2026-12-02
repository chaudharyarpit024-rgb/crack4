from fastapi import APIRouter, Depends

from security.dependencies import current_user
from controllers.subscription_controller import get_my_subscription

router = APIRouter(prefix="/subscription", tags=["subscription"])


@router.get("/me")
async def subscription_me(user: dict = Depends(current_user)):
    return await get_my_subscription(user)


# Payment and checkout routes (/checkout, /checkout-page, /callback, /webhook)
# are temporarily disconnected while the app subscription billing is paused.

