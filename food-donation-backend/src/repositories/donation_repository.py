from pymongo import MongoClient
from src.config import MONGO_URI, DB_NAME
from bson import ObjectId


client = MongoClient(MONGO_URI)
db = client[DB_NAME]
collection = db["donations"]

def create_donation(data):
    return collection.insert_one(data)

# Donor → Only their donations
def get_by_donor(donor_id):
    return list(collection.find({"donor_id": donor_id}))

# NGO → Only Pending donations
def get_all_pending():
    return list(collection.find({"status": "Pending"}))

# Admin → All donations
def get_all():
    return list(collection.find())

def accept_donation(donation_id, ngo_id):
    return collection.update_one(
        {"_id": ObjectId(donation_id)},
        {
            "$set": {
                "status": "Accepted",
                "accepted_by": ngo_id
            }
        }
    )

def get_all_accepted():
    return list(collection.find({"status": "Accepted"}))