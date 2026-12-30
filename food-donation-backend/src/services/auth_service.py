from src.repositories.user_repository import create_user, find_by_email
from src.utils.password_utils import hash_password, verify_password
from src.utils.jwt_utils import generate_token

def register_user(data):

    if find_by_email(data["email"]):
        return None, "User already exists"

    hashed_pw = hash_password(data["password"])

    user = {
        "name": data["name"],
        "email": data["email"],
        "password": hashed_pw,
        "role": data["role"]
    }

    create_user(user)

    return user, None


def login_user(data):

    user = find_by_email(data["email"])

    if not user:
        return None, "User not found"

    if not verify_password(data["password"], user["password"]):
        return None, "Invalid password"

    token = generate_token(user)

    return {
        "token": token,
        "role": user["role"]
    }, None