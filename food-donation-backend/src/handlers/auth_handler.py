import sys
sys.stdout.reconfigure(encoding='utf-8')

import json
from src.services.auth_service import register_user, login_user

def register_handler(event, context):

    print("🔥 REGISTER API CALLED")
    print("📦 Event Body:", event["body"])

    body = json.loads(event["body"])
    user, error = register_user(body)

    if error:
        print("❌ Register Error:", error)
        return {
            "statusCode": 400,
            "body": json.dumps({"message": error})
        }

    print("✅ User Registered Successfully")
    return {
        "statusCode": 201,
        "body": json.dumps({"message": "User registered successfully"})
    }


def login_handler(event, context):

    print("🔥 LOGIN API CALLED")
    print("📦 Event Body:", event["body"])

    body = json.loads(event["body"])
    result, error = login_user(body)

    if error:
        print("❌ Login Error:", error)
        return {
            "statusCode": 401,
            "body": json.dumps({"message": error})
        }

    print("✅ Login Success")
    return {
        "statusCode": 200,
        "body": json.dumps(result)
    }