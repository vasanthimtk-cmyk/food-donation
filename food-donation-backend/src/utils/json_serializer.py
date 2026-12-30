from bson import ObjectId
import datetime

def serialize_mongo(doc):

    if isinstance(doc, list):
        return [serialize_mongo(d) for d in doc]

    if isinstance(doc, dict):
        new_doc = {}

        for k, v in doc.items():
            if isinstance(v, ObjectId):
                new_doc[k] = str(v)

            elif isinstance(v, datetime.datetime):
                new_doc[k] = v.isoformat()

            else:
                new_doc[k] = v

        return new_doc

    return doc