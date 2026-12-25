// Old Mill Squash: the facts the page, the assistant and other sites all read. Edit them here.
// bookings: {weekday: 0 (Sunday) to 6, or date: "2027-01-31", from: "18:00", to: "20:00", courtId: optional}
export const CLUB = {
  "name": "Old Mill Squash",
  "codePrefix": "OMS",
  "sport": "squash and racketball",
  "town": "Marrow Point",
  "address": "The Old Mill, River Lane 9, Marrow Point",
  "phone": "+00 555 0162 (made-up number)",
  "page": "",
  "seed": "old_mill_squash",
  "busyPercent": 30,
  "deskEmail": "",
  "bookings": [
    {
      "weekday": 3,
      "from": "19:00",
      "to": "21:00"
    }
  ],
  "opening": {
    "weekday": {
      "open": "07:00",
      "close": "22:00"
    },
    "weekend": {
      "open": "09:00",
      "close": "18:00"
    }
  },
  "closedDates": [
    "2026-12-25",
    "2027-01-01"
  ],
  "courts": [
    {
      "id": "s1",
      "name": "Court 1 (glass back)",
      "sport": "squash",
      "indoor": true,
      "surface": "not stated",
      "floodlit": true
    },
    {
      "id": "s2",
      "name": "Court 2",
      "sport": "squash",
      "indoor": true,
      "surface": "not stated",
      "floodlit": true
    },
    {
      "id": "r1",
      "name": "Racketball court",
      "sport": "racketball",
      "indoor": true,
      "surface": "not stated",
      "floodlit": true
    }
  ],
  "prices": {
    "currency": "EUR",
    "offPeakPerHour": 12,
    "peakPerHour": 17,
    "peakFrom": "17:00",
    "weekendIsPeak": false,
    "indoorSurchargePerHour": 0
  },
  "cancellation": "Free up to 6 hours before; later, half the price is due.",
  "rules": [
    "Non-marking shoes only.",
    "Rackets can be borrowed at the desk for 2 EUR."
  ],
  "cannot": [
    "online payment",
    "memberships",
    "coaching or lessons",
    "recurring weekly bookings"
  ]
};
