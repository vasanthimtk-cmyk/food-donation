import jwt
from src.config import JWT_SECRET

def verify_token(event):
    try:
        token = event["headers"]["Authorization"]
        token = token.split(" ")[1]

        decoded = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        return decoded

    except Exception:
        return None