import sys
from pathlib import Path
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from parking import ParkingLot

class ParkingTest(unittest.TestCase):
    def test_normal_park_and_leave(self):
        lot = ParkingLot()
        ticket = lot.park(" A1 ", "small")
        self.assertEqual(ticket.plate, "A1")
        self.assertEqual(lot.available("small"), 0)
        lot.leave(ticket.id)
        self.assertEqual(lot.available("small"), 1)

    def test_invalid_input(self):
        lot = ParkingLot()
        with self.assertRaisesRegex(ValueError, "INVALID_PLATE"): lot.park(" ", "small")
        with self.assertRaisesRegex(ValueError, "INVALID_SIZE"): lot.park("A", "medium")
        with self.assertRaisesRegex(ValueError, "INVALID_CAPACITY"): ParkingLot(-1, 1)
        self.assertEqual(lot.available("small"), 1)

    def test_missing_ticket(self):
        with self.assertRaisesRegex(ValueError, "TICKET_NOT_FOUND"): ParkingLot().leave("999")

    def test_independent_lots(self):
        one, two = ParkingLot(), ParkingLot()
        one.park("A", "small")
        self.assertEqual(two.available("small"), 1)

    def test_full_capacity_preserves_state(self):
        lot = ParkingLot()
        lot.park("A", "small")
        with self.assertRaisesRegex(ValueError, "LOT_FULL"): lot.park("B", "small")
        self.assertEqual(lot.available("small"), 0)
        self.assertEqual(lot.available("large"), 1)

    def test_duplicate_plate_across_sizes(self):
        lot = ParkingLot()
        lot.park("A", "small")
        with self.assertRaisesRegex(ValueError, "ALREADY_PARKED"): lot.park(" A ", "large")
        self.assertEqual(lot.available("large"), 1)

    def test_zero_capacity(self):
        lot = ParkingLot(0, 1)
        with self.assertRaisesRegex(ValueError, "LOT_FULL"): lot.park("A", "small")

    def test_plate_can_return_after_leaving(self):
        lot = ParkingLot()
        first = lot.park("A", "small")
        lot.leave(first.id)
        second = lot.park("A", "small")
        self.assertNotEqual(first.id, second.id)

if __name__ == "__main__": unittest.main()
