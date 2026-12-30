from pymongo import MongoClient
from src.config import MONGO_URI, DB_NAME

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
collection = db["users"]

def create_user(user):
    print("💾 Inserting user into DB")
    return collection.insert_one(user)

def find_by_email(email):
    print("🔎 Searching user:", email)
    return collection.find_one({"email": email})

def find_by_id(user_id):
    return collection.find_one({"_id": user_id})