import json
from src.services.donation_service import add_donation, view_accepted_donations, view_donations
from src.middleware.role_decorator import authorize
from src.utils.json_serializer import serialize_mongo

@authorize(["donor"])
def add_donation_handler(event, context):

    body = json.loads(event["body"])
    user = event["current_user"]

    result = add_donation(user, body)

    return {
        "statusCode": 200,
        "body": json.dumps(result)
    }


# 🔥 All roles allowed
@authorize(["donor", "ngo", "admin"])
def view_donation_handler(event, context):

    user = event["current_user"]

    donations = view_donations(user)

    return {
        "statusCode": 200,
        "body": json.dumps(serialize_mongo(donations))
    }


from src.services.donation_service import accept_donation_service

@authorize(["ngo"])
def accept_donation_handler(event, context):

    donation_id = event["pathParameters"]["id"]
    user = event["current_user"]

    result = accept_donation_service(user, donation_id)

    return {
        "statusCode": 200,
        "body": json.dumps(result)
    }

@authorize(["ngo","admin"])
def accepted_donations_handler(event, context):

    user = event["current_user"]

    donations = view_accepted_donations(user)

    return {
        "statusCode": 200,
        "body": json.dumps(donations)
    }