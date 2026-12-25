// Harbour Padel Club: a made-up club in Marrow Point, the made-up town of the challenge's examples.
export const CLUB = {
  name: "Harbour Padel Club",
  codePrefix: "HPC",
  sport: "padel",
  town: "Marrow Point",
  address: "Quay Road 4, Marrow Point (behind the ferry terminal)",
  phone: "+00 555 0141 (made-up number)",
  page: "", // filled in by the page from its own address
  seed: "harbour",
  busyPercent: 55,
  opening: { weekday: { open: "07:00", close: "22:00" }, weekend: { open: "08:00", close: "21:00" } },
  closedDates: ["2026-12-25", "2026-12-26", "2027-01-01"],
  courts: [
    { id: "p1", name: "Court 1 (glass, indoor)", sport: "padel", indoor: true, surface: "artificial grass", floodlit: true },
    { id: "p2", name: "Court 2 (glass, indoor)", sport: "padel", indoor: true, surface: "artificial grass", floodlit: true },
    { id: "p3", name: "Court 3 (outdoor, sea side)", sport: "padel", indoor: false, surface: "artificial grass", floodlit: true },
  ],
  prices: { currency: "EUR", offPeakPerHour: 24, peakPerHour: 32, peakFrom: "17:00", weekendIsPeak: true, indoorSurchargePerHour: 4 },
  cancellation: "Free up to 24 hours before; later, the full price is due.",
  rules: ["Four players per court.", "Rackets and balls can be borrowed at the desk for free.", "Indoor courts need clean indoor shoes."],
  cannot: ["online payment", "memberships", "coaching or lessons", "tournaments", "recurring weekly bookings"],
};
