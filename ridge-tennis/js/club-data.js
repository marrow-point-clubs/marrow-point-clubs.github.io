// Ridge Tennis & Padel: a made-up club in Marrow Point, the made-up town of the challenge's examples.
export const CLUB = {
  name: "Ridge Tennis & Padel",
  codePrefix: "RTP",
  sport: "tennis and padel",
  town: "Marrow Point",
  address: "Ridgeway 22, Marrow Point (next to the school fields)",
  phone: "+00 555 0177 (made-up number)",
  page: "",
  seed: "ridge",
  busyPercent: 35,
  opening: { weekday: { open: "08:00", close: "21:30" }, weekend: { open: "09:00", close: "20:00" } },
  closedDates: ["2026-12-24", "2026-12-25", "2027-01-01"],
  courts: [
    { id: "t1", name: "Tennis court A (clay, outdoor)", sport: "tennis", indoor: false, surface: "clay", floodlit: false },
    { id: "t2", name: "Tennis court B (hard, indoor hall)", sport: "tennis", indoor: true, surface: "hard court", floodlit: true },
    { id: "p1", name: "Padel court (outdoor, panoramic)", sport: "padel", indoor: false, surface: "artificial grass", floodlit: true },
  ],
  prices: { currency: "EUR", offPeakPerHour: 18, peakPerHour: 26, peakFrom: "18:00", weekendIsPeak: false, indoorSurchargePerHour: 6 },
  cancellation: "Free up to 12 hours before; later, half the price is due.",
  rules: ["Tennis courts: up to four players; padel: four players.", "Clay court closes in rain or frost.", "Rackets can be borrowed for 3 EUR, paid at the desk."],
  cannot: ["online payment", "memberships", "coaching or lessons", "ball machine hire", "recurring weekly bookings"],
};
