import jwt
import datetime
from src.config import JWT_SECRET

def generate_token(user):

    payload = {
        "user_id": str(user["_id"]),
        "role": user["role"],
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=6)
    }

    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")