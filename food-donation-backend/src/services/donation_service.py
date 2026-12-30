from src.repositories.donation_repository import (
    create_donation,
    get_by_donor,
    get_all_pending,
    get_all
)
import datetime
from bson import ObjectId
from src.repositories.donation_repository import accept_donation
from src.repositories.donation_repository import get_all_accepted

def add_donation(user, body):

    donation = {
        "donor_id": user["user_id"],
        "food_type": body["food_type"],
        "quantity": body["quantity"],
        "location": body["location"],
        "status": "Pending",
        "created_at": datetime.datetime.utcnow()
    }

    create_donation(donation)
    return {"message": "Donation added successfully"}

def view_donations(user):

    role = user["role"]

    if role == "donor":
        donations = get_by_donor(user["user_id"])

    elif role == "ngo":
        donations = get_all_pending()

    elif role == "admin":
        donations = get_all()

    else:
        return []

    # ✅ Serialize Mongo fields
    for d in donations:
        d["_id"] = str(d["_id"])

        if "created_at" in d and isinstance(d["created_at"], datetime.datetime):
            d["created_at"] = d["created_at"].isoformat()

    return donations

def accept_donation_service(user, donation_id):

    if user["role"] != "ngo":
        raise Exception("Unauthorized")

    accept_donation(donation_id, user["user_id"])

    return {"message": "Donation accepted"}



def view_accepted_donations(user):

    if user["role"] not in ["ngo", "admin"]:
        return []

    donations = get_all_accepted()

    for d in donations:
        d["_id"] = str(d["_id"])

        if "created_at" in d:
            d["created_at"] = d["created_at"].isoformat()

    return donations