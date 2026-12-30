from functools import wraps
from src.middleware.jwt_middleware import verify_token
import json

def authorize(allowed_roles):

    def decorator(func):

        @wraps(func)
        def wrapper(event, context):

            user = verify_token(event)

            if not user:
                return {
                    "statusCode": 401,
                    "body": json.dumps({"message": "Unauthorized"})
                }

            if user["role"] not in allowed_roles:
                return {
                    "statusCode": 403,
                    "body": json.dumps({"message": "Forbidden"})
                }

            event["current_user"] = user
            return func(event, context)

        return wrapper
    return decorator