export const locations = [
  {
    id: 1,
    city: "New York",
    name: "Nova Bank Manhattan",
    address: "350 Park Avenue, New York, NY 10022",
    phone: "+1 (212) 555-0190",
    hours: "Mon–Fri: 9am–5pm | Sat: 10am–2pm",
    lat: 40.7580,
    lon: -73.9855,
    services: ["ATM", "Safe Deposit", "Notary", "Wealth Management"]
  },
  {
    id: 2,
    city: "San Francisco",
    name: "Nova Bank Financial District",
    address: "555 California Street, San Francisco, CA 94104",
    phone: "+1 (415) 555-0234",
    hours: "Mon–Fri: 9am–5pm | Sat: 10am–2pm",
    lat: 37.7749,
    lon: -122.4194,
    services: ["ATM", "Drive-thru", "Safe Deposit", "Mortgage Center"]
  },
  {
    id: 3,
    city: "Chicago",
    name: "Nova Bank Loop Center",
    address: "233 S Wacker Drive, Chicago, IL 60606",
    phone: "+1 (312) 555-0456",
    hours: "Mon–Fri: 8:30am–5:30pm | Sat: 9am–1pm",
    lat: 41.8781,
    lon: -87.6298,
    services: ["ATM", "Coin Counter", "Safe Deposit", "Loan Office"]
  },
  {
    id: 4,
    city: "Austin",
    name: "Nova Bank Downtown Austin",
    address: "600 Congress Avenue, Austin, TX 78701",
    phone: "+1 (512) 555-0789",
    hours: "Mon–Fri: 9am–5pm | Sat: 10am–2pm",
    lat: 30.2672,
    lon: -97.7431,
    services: ["ATM", "Drive-thru", "Notary"]
  },
  {
    id: 5,
    city: "Miami",
    name: "Nova Bank Brickell",
    address: "701 Brickell Avenue, Miami, FL 33131",
    phone: "+1 (305) 555-0321",
    hours: "Mon–Fri: 9am–5pm",
    lat: 25.7617,
    lon: -80.1918,
    services: ["ATM", "Safe Deposit", "Wealth Management"]
  },
  {
    id: 6,
    city: "Seattle",
    name: "Nova Bank South Lake Union",
    address: "440 Terry Avenue N, Seattle, WA 98109",
    phone: "+1 (206) 555-0654",
    hours: "Mon–Fri: 9am–5pm | Sat: 10am–2pm",
    lat: 47.6062,
    lon: -122.3321,
    services: ["ATM", "Safe Deposit", "Mortgage Center", "Loan Office"]
  }
];

export const cities = [...new Set(locations.map((l) => l.city))].sort();
