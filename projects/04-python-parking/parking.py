from dataclasses import dataclass

@dataclass(frozen=True)
class Ticket:
    id: str
    plate: str
    size: str

class ParkingLot:
    def __init__(self, small=1, large=1):
        if type(small) is not int or type(large) is not int or min(small, large) < 0:
            raise ValueError("INVALID_CAPACITY")
        self._capacity = {"small": small, "large": large}
        self._tickets = {}
        self._next_id = 1

    def available(self, size):
        if size not in self._capacity:
            raise ValueError("INVALID_SIZE")
        used = sum(t.size == size for t in self._tickets.values())
        return self._capacity[size] - used

    def park(self, plate, size):
        if not isinstance(plate, str) or not plate.strip():
            raise ValueError("INVALID_PLATE")
        plate = plate.strip()
        if size not in self._capacity:
            raise ValueError("INVALID_SIZE")
        ticket = Ticket(str(self._next_id), plate, size)
        self._next_id += 1
        self._tickets[ticket.id] = ticket
        return ticket

    def leave(self, ticket_id):
        if ticket_id not in self._tickets:
            raise ValueError("TICKET_NOT_FOUND")
        del self._tickets[ticket_id]
