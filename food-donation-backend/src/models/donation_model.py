class Donation:

    def __init__(self, donor_id, food_type, quantity, location, expiry_time):
        self.donor_id = donor_id
        self.food_type = food_type
        self.quantity = quantity
        self.location = location
        self.status = "Pending"

    def to_dict(self):
        return {
            "donor_id": self.donor_id,
            "food_type": self.food_type,
            "quantity": self.quantity,
            "location": self.location,
            "status": self.status
        }