/*
 * GoTripzee storefront demo · dummy data.
 * Every name, price, rating and review here is invented for the design review.
 * In the real portal these come from the gotripzee_erp API (gotripzee_erp.api.v1).
 */
window.GT = window.GT || {};

GT.site = {
  name: "GoTripzee",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "hello@example.com",
  hours: "9 am to 9 pm, every day",
  address: "Tripzee Tours Pvt Ltd, 2nd floor, 14 Sample Road, Bengaluru 560001",
  today: "2026-12-20",
  demoUrl: "https://farhanmae.github.io/gotripzee_docs/new-site-plan/storefront-demo/",
  /* Advance when the product has no value of its own. Packages carry their own (see advance below). */
  advance: { room: 10, cab: 10, quote: 10 },
  /* WhatsApp accounts, one per team. The client connects the real numbers; more teams can be added here. */
  waTeams: [
    { id: "sales", name: "Plan a trip", sub: "New enquiries and quotes", icon: "bag", number: "" },
    { id: "support", name: "Existing booking", sub: "Changes, pickup or support", icon: "headset", number: "", askRef: true },
  ],
};

/* Places a search can point at. type decides which products can use it. */
GT.places = [
  { name: "Wayanad", type: "destination", sub: "Kerala", products: ["packages", "rooms", "cabs"] },
  { name: "Munnar", type: "destination", sub: "Kerala", products: ["packages", "rooms", "cabs"] },
  { name: "Alleppey", type: "destination", sub: "Kerala", products: ["packages", "rooms", "cabs"] },
  { name: "Varkala", type: "destination", sub: "Kerala", products: ["packages", "rooms", "cabs"] },
  { name: "Kochi", type: "city", sub: "Kerala", products: ["packages", "rooms", "cabs"] },
  { name: "Thekkady", type: "destination", sub: "Kerala", products: ["packages", "rooms"] },
  { name: "Lakshadweep", type: "region", sub: "Islands", products: ["packages"] },
  { name: "Andaman", type: "region", sub: "Islands", products: ["packages"] },
  { name: "Kashmir", type: "region", sub: "North India", products: ["packages"] },
  { name: "Meghalaya", type: "region", sub: "North-East", products: ["packages"] },
  { name: "Kochi Airport (COK)", type: "airport", sub: "Nedumbassery", products: ["cabs"] },
  { name: "Kozhikode Airport (CCJ)", type: "airport", sub: "Karipur", products: ["cabs"] },
  { name: "Bengaluru", type: "city", sub: "Karnataka", products: ["cabs"] },
  { name: "Thiruvananthapuram", type: "city", sub: "Kerala", products: ["cabs"] },
];

GT.destinations = [
  { slug: "wayanad", name: "Wayanad", art: "hills", line: "Misty hills, caves and tree houses", packages: 12, rooms: 34 },
  { slug: "munnar", name: "Munnar", art: "tea", line: "Tea estates and cool mornings", packages: 9, rooms: 21 },
  { slug: "alleppey", name: "Alleppey", art: "backwater", line: "Houseboats on the backwaters", packages: 7, rooms: 15 },
  { slug: "varkala", name: "Varkala", art: "beach", line: "Cliff-top cafés and quiet beaches", packages: 4, rooms: 11 },
  { slug: "lakshadweep", name: "Lakshadweep", art: "island", line: "Lagoons and coral islands", packages: 5, rooms: 0 },
  { slug: "kashmir", name: "Kashmir", art: "snow", line: "Valleys, lakes and snow", packages: 6, rooms: 0 },
  { slug: "andaman", name: "Andaman", art: "island2", line: "Havelock and Neil beaches", packages: 6, rooms: 0 },
  { slug: "meghalaya", name: "Meghalaya", art: "falls", line: "Living root bridges and falls", packages: 4, rooms: 0 },
];

/* Quality tiers are separate from experiences (client VIS file). Prices are for two adults. */
GT.packageTiers = {
  budget: { name: "Budget", line: "Affordable and comfortable", art: "room1" },
  standard: { name: "Standard", line: "Comfort and convenience", art: "room2" },
  premium: { name: "Premium", line: "Upgraded holiday", art: "room3" },
  platinum: { name: "Platinum", line: "Luxury and space", art: "room4" },
  dome: { name: "Dome Stay", line: "Experience · sleep under a clear dome", art: "dome", experience: true },
  pool: { name: "Private Pool", line: "Experience · villa with its own pool", art: "pool", experience: true },
};

GT.packages = [
  {
    slug: "wayanad-couple-escape", name: "Wayanad Couple Escape", dest: "Wayanad", region: "Kerala",
    days: 3, nights: 2, route: [["Kalpetta", 1], ["Vythiri", 1]], art: "hills", rating: 4.7, reviews: 212,
    pickup: "Kozhikode Airport or Kalpetta bus stand",
    tags: ["Couples", "Hills"],
    tiers: { budget: 12600, standard: 18000, premium: 24800, platinum: 34000, dome: 27600, pool: 39000 },
    highlights: ["Private car with driver for all sightseeing", "Breakfast and dinner at both stays", "Edakkal Caves and Banasura Sagar Dam", "Candle-light dinner on night 2"],
    advance: 10, offer: { name: "Winter offer", pct: 10 }, pickupCity: "Kozhikode", meals: "Breakfast and dinner",
    /* Planned stay for each night, by tier: "property.room" in GT.stays. */
    areas: ["Wayanad", "Wayanad"],
    plan: {
      budget: ["banasura.standard", "pookode.double"], standard: ["banasura.cottage", "misty.valley"], premium: ["kabini.villa", "misty.poolvilla"],
      platinum: ["kabini.suite", "canopy.suite"], dome: ["banasura.cottage", "skydome.dome"], pool: ["kabini.villa", "misty.poolvilla"],
    },
    itinerary: [
      {
        day: 1, title: "Arrive in Wayanad · Kalpetta", stop: "Kalpetta", meals: "Dinner", drive: "Kozhikode Airport to Kalpetta · about 2 h 30 min",
        items: [
          { t: "Pickup from Kozhikode Airport or Kalpetta bus stand", s: "included" },
          { t: "Banasura Sagar Dam viewpoint", s: "included" },
          { t: "Speed boat at the dam", s: "optional", note: "about ₹600 per person, pay at the counter" },
        ],
      },
      {
        day: 2, title: "Caves and waterfalls · on to Vythiri", stop: "Vythiri", meals: "Breakfast, dinner", drive: "Kalpetta to Vythiri with stops · about 4 h of driving",
        items: [
          { t: "Edakkal Caves", s: "extra", note: "entry ticket bought at the gate; the climb takes about 45 min" },
          { t: "Soochipara Waterfalls", s: "extra", note: "entry ticket bought at the gate" },
          { t: "Candle-light dinner at the resort", s: "included" },
        ],
      },
      {
        day: 3, title: "Pookode Lake and departure", stop: "Pookode",
        meals: "Breakfast", drive: "Vythiri to Kozhikode Airport · about 2 h",
        items: [
          { t: "Pookode Lake", s: "included" },
          { t: "Pedal boat at Pookode Lake", s: "unconfirmed", note: "operator has not confirmed the 2027 price" },
          { t: "Drop at Kozhikode Airport or Kalpetta", s: "included" },
        ],
      },
    ],
    includes: ["2 nights in the stays you choose", "Breakfast on days 2 and 3, dinner on days 1 and 2", "Private car with driver, fuel, tolls and parking", "Pickup and drop at Kozhikode Airport or Kalpetta", "GST"],
    excludes: ["Entry tickets (Edakkal Caves, Soochipara)", "Lunch", "Boating and other optional activities", "Anything not listed under Included"],
  },
  { slug: "munnar-tea-trails", name: "Munnar Tea Trails", dest: "Munnar", region: "Kerala", days: 4, nights: 3, route: [["Munnar", 3]], art: "tea", rating: 4.6, reviews: 148, tags: ["Hills", "Family"], advance: 15, offer: { name: "Early booking offer", pct: 8 }, pickupCity: "Kochi", meals: "Breakfast and dinner", tiers: { budget: 15800, standard: 21400, premium: 29600, platinum: 41000 } },
  { slug: "alleppey-houseboat-classic", name: "Alleppey Houseboat Classic", dest: "Alleppey", region: "Kerala", days: 2, nights: 1, route: [["Alleppey houseboat", 1]], art: "backwater", rating: 4.5, reviews: 96, tags: ["Couples", "Backwaters"], advance: 20, pickupCity: "Kochi", meals: "All meals", tiers: { budget: 9800, standard: 13200, premium: 18600 } },
  { slug: "kerala-grand-circuit", name: "Kerala Grand Circuit", dest: "Kochi", region: "Kerala", days: 7, nights: 6, route: [["Kochi", 1], ["Munnar", 2], ["Thekkady", 1], ["Alleppey", 1], ["Kochi", 1]], art: "backwater2", rating: 4.8, reviews: 61, tags: ["Family", "First visit"], advance: 20, offer: { name: "Early booking offer", pct: 12 }, pickupCity: "Kochi", meals: "Breakfast", tiers: { standard: 46800, premium: 62400, platinum: 88000 } },
  { slug: "varkala-cliff-break", name: "Varkala Cliff Break", dest: "Varkala", region: "Kerala", days: 3, nights: 2, route: [["Varkala", 2]], art: "beach", rating: 4.4, reviews: 54, tags: ["Beach", "Couples"], advance: 10, pickupCity: "Thiruvananthapuram", meals: "Breakfast", tiers: { budget: 10400, standard: 14600, premium: 21000 } },
  { slug: "lakshadweep-agatti-islands", name: "Lakshadweep Agatti Islands", dest: "Lakshadweep", region: "Islands", days: 4, nights: 3, route: [["Agatti", 3]], art: "island", rating: 4.6, reviews: 38, tags: ["Islands", "Beach"], advance: 25, pickupCity: "Agatti Airport", meals: "All meals", tiers: { standard: 58000, premium: 74000 } },
  { slug: "andaman-havelock-neil", name: "Andaman Havelock and Neil", dest: "Andaman", region: "Islands", days: 5, nights: 4, route: [["Port Blair", 1], ["Havelock", 2], ["Neil", 1]], art: "island2", rating: 4.7, reviews: 83, tags: ["Islands", "Beach"], advance: 25, offer: { name: "Early booking offer", pct: 10 }, pickupCity: "Port Blair", meals: "Breakfast", tiers: { budget: 39800, standard: 49600, premium: 66000 } },
  { slug: "kashmir-valley-circuit", name: "Kashmir Valley Circuit", dest: "Kashmir", region: "North India", days: 6, nights: 5, route: [["Srinagar", 2], ["Gulmarg", 1], ["Pahalgam", 2]], art: "snow", rating: 4.5, reviews: 72, tags: ["Snow", "Family"], advance: 20, pickupCity: "Srinagar", meals: "Breakfast and dinner", tiers: { budget: 36000, standard: 45800, premium: 61000 } },
  { slug: "meghalaya-living-roots", name: "Meghalaya Living Roots", dest: "Meghalaya", region: "North-East", days: 6, nights: 5, route: [["Shillong", 2], ["Cherrapunji", 2], ["Dawki", 1]], art: "falls", rating: 4.6, reviews: 29, tags: ["Nature", "Adventure"], advance: 15, offer: { name: "Early booking offer", pct: 5 }, pickupCity: "Guwahati", meals: "Breakfast", tiers: { standard: 42600, premium: 55800 } },
  { slug: "kerala-hills-to-coast", name: "Kerala Hills to Coast", dest: "Kochi", region: "Kerala", days: 8, nights: 7, route: [["Kochi", 1], ["Munnar", 2], ["Thekkady", 1], ["Alleppey", 1], ["Varkala", 2]], art: "backwater2", rating: 4.7, reviews: 33, tags: ["Family", "First visit"], advance: 20, offer: { name: "Early booking offer", pct: 10 }, pickupCity: "Kochi", meals: "Breakfast", tiers: { standard: 54000, premium: 72000 } },
  { slug: "kashmir-slow-journey", name: "Kashmir Slow Journey", dest: "Kashmir", region: "North India", days: 10, nights: 9, route: [["Srinagar", 4], ["Gulmarg", 2], ["Pahalgam", 3]], art: "snow", rating: 4.6, reviews: 18, tags: ["Snow", "Nature"], advance: 25, pickupCity: "Srinagar", meals: "Breakfast and dinner", tiers: { standard: 78000, premium: 104000 } },
];

/*
 * Stays a guest can pick for a package night. Only stays approved by the team are listed.
 * rate = per person per night. A dearer stay adds the difference to the planned one;
 * a cheaper stay never lowers the package price (owner decision, 23 Dec 2026).
 */
GT.stays = {
  Wayanad: [
    { id: "banasura", name: "Banasura Hill Cottages", place: "Kalpetta", level: "Budget and Standard", art: "cottage", pool: "", rooms: [
      { id: "standard", name: "Standard room", bed: "1 queen bed", rate: 1000, art: "room1", bath: "bath1" },
      { id: "cottage", name: "Hill cottage", bed: "1 king bed", rate: 1800, art: "bed2", bath: "bath2" }] },
    { id: "pookode", name: "Pookode Lake Homestay", place: "Pookode", level: "Budget", art: "cottage2", pool: "", rooms: [
      { id: "double", name: "Double room", bed: "1 queen bed", rate: 900, art: "room1", bath: "bath1" }] },
    { id: "misty", name: "Misty Woods Resort", place: "Vythiri", level: "Standard and Premium", art: "resort", pool: "Shared pool", rooms: [
      { id: "valley", name: "Valley View Cottage", bed: "1 king bed", rate: 2200, art: "bed1", bath: "bath2" },
      { id: "poolvilla", name: "Pool Villa", bed: "1 king bed", rate: 4800, art: "bed4", bath: "bath3", privatePool: true, unavailableOn: ["2027-01-17"] }] },
    { id: "canopy", name: "Canopy Tree House Retreat", place: "Meppadi", level: "Premium and Platinum", art: "treehouse", pool: "", rooms: [
      { id: "treehouse", name: "Canopy Tree House", bed: "1 king bed", rate: 3400, art: "bed2", bath: "bath1" },
      { id: "suite", name: "Tree house suite", bed: "1 king bed, sitting area", rate: 5200, art: "bed4", bath: "bath3" }] },
    { id: "kabini", name: "Kabini Riverside Villas", place: "Mananthavady", level: "Premium and Platinum", art: "river", pool: "Shared pool", rooms: [
      { id: "villa", name: "River villa", bed: "1 king bed", rate: 3900, art: "bed3", bath: "bath2" },
      { id: "suite", name: "Riverside suite", bed: "1 king bed, sitting area", rate: 5200, art: "bed4", bath: "bath3" }] },
    { id: "skydome", name: "Skylight Dome Camp", place: "Vythiri", level: "Experience", art: "dome", pool: "", rooms: [
      { id: "dome", name: "Dome with skylight", bed: "1 king bed", rate: 3600, art: "bed3", bath: "bath1" }] },
  ],
};
/* The other stops share three room levels each; only the property names differ. */
[
  ["Munnar", "tea", ["Mist Trail Homestay", "Tea Valley Resort", "Cloud Ridge Resort"]],
  ["Alleppey houseboat", "backwater", ["Kuttanad Houseboats", "Vembanad Houseboats", "Punnamada Luxury Boats"]],
  ["Alleppey", "backwater", ["Canal View Homestay", "Lakeside Heritage Home", "Backwater Palms Resort"]],
  ["Kochi", "backwater2", ["Fort Lane Homestay", "Harbour House Hotel", "Marine Bay Hotel"]],
  ["Thekkady", "hills", ["Spice Garden Homestay", "Periyar Grove Resort", "Cardamom Hills Resort"]],
  ["Varkala", "beach", ["Cliff Edge Stays", "Red Cliff Resort", "Papanasam Beach Resort"]],
  ["Agatti", "island", ["Lagoon Homestay", "Coral Beach Huts", "Turquoise Reef Resort"]],
  ["Port Blair", "island2", ["Bay Side Inn", "Blue Jetty Hotel", "Palm Cove Resort"]],
  ["Havelock", "island2", ["Palm Grove Huts", "White Sand Beach Resort", "Blue Lagoon Villas"]],
  ["Neil", "island", ["Bharatpur Huts", "Kelp Bay Resort", "Coral Reef Villas"]],
  ["Srinagar", "snow", ["Dal Gate Guest House", "Lake View Houseboat", "Chinar Garden Hotel"]],
  ["Gulmarg", "snow", ["Meadow Guest House", "Pine Slope Hotel", "Snow Ridge Resort"]],
  ["Pahalgam", "snow", ["Lidder Guest House", "River Bend Hotel", "Valley Mist Resort"]],
  ["Shillong", "falls", ["Pine City Homestay", "Lake Garden Hotel", "Hill Crest Resort"]],
  ["Cherrapunji", "falls", ["Root Bridge Homestay", "Seven Falls Resort", "Cloud Edge Resort"]],
  ["Dawki", "falls", ["Umngot Camp", "River Clear Cottages", "Border Hills Resort"]],
].forEach(([place, art, [b, s, p]], n) => {
  const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, "");
  const cabin = /houseboat/i.test(place);
  GT.stays[place] = [
    { id: slug(b), name: b, place, level: "Budget", art: cabin ? art : "cottage2", pool: "", rooms: [{ id: "standard", name: cabin ? "Standard cabin" : "Standard room", bed: "1 queen bed", rate: 900, art: "room1", bath: "bath1" }] },
    { id: slug(s), name: s, place, level: "Standard", art: cabin ? art : n % 2 ? "resort" : "cottage", pool: cabin ? "" : "Shared pool", rooms: [
      { id: "deluxe", name: cabin ? "Deluxe cabin" : "Deluxe room", bed: "1 king bed", rate: 1800, art: "bed3", bath: "bath2" },
      { id: "view", name: cabin ? "Upper deck cabin" : "Room with a view", bed: "1 king bed", rate: 2400, art: "bed2", bath: "bath2" }] },
    { id: slug(p), name: p, place, level: "Premium and Platinum", art: cabin ? art : "aerial", pool: cabin ? "" : "Shared pool", rooms: [
      { id: "premium", name: cabin ? "Premium cabin" : "Premium room", bed: "1 king bed", rate: 3200, art: "bed1", bath: "bath3" },
      { id: "suite", name: "Suite", bed: "1 king bed, sitting area", rate: 4600, art: "bed4", bath: "bath3" }] },
  ];
});

/* Rooms: priced per room per night. Extra adults come from occupancy, not a checkbox. */
GT.properties = [
  {
    slug: "misty-woods-resort-vythiri", tier: "standard", name: "Misty Woods Resort", dest: "Wayanad", area: "Vythiri", art: "resort", rating: 4.6, reviews: 184,
    checkin: "14:00", checkout: "11:00", distance: "65 km from Kozhikode Airport",
    amenities: ["Pool", "Restaurant", "Free Wi-Fi", "Parking", "Campfire", "Kids play area"],
    about: "A hillside resort in Vythiri with cottages facing the valley, a short drive from Pookode Lake.",
    extraAdult: 1200, childBands: [["0–5 years", 0], ["6–11 years", 600]],
    rooms: [
      {
        id: "valley", name: "Valley View Cottage", art: "room2", bed: "1 king bed", size: "28 m²", base: 2, max: 3, left: 3,
        rates: [
          { id: "ro", name: "Room only", meals: "No meals", cancel: { free: false, text: "Non-refundable" }, perNight: 4800 },
          { id: "bb", name: "Breakfast and free cancellation", meals: "Breakfast for 2", cancel: { free: true, text: "Free cancellation until 6 Jan 2027, 12:00 IST" }, perNight: 5200 },
        ],
      },
      {
        id: "poolvilla", name: "Pool Villa", art: "pool", bed: "1 king bed", size: "46 m²", base: 2, max: 4, left: 1,
        rates: [
          { id: "ro", name: "Room only", meals: "No meals", cancel: { free: false, text: "Non-refundable" }, perNight: 7900 },
          { id: "bb", name: "Breakfast and free cancellation", meals: "Breakfast for 2", cancel: { free: true, text: "Free cancellation until 6 Jan 2027, 12:00 IST" }, perNight: 8600 },
          { id: "map", name: "Breakfast and dinner", meals: "Breakfast and dinner for 2", cancel: { free: true, text: "Free cancellation until 6 Jan 2027, 12:00 IST" }, perNight: 9800 },
        ],
      },
    ],
  },
  { slug: "banasura-hill-cottages", tier: "budget", name: "Banasura Hill Cottages", dest: "Wayanad", area: "Kalpetta", art: "cottage", rating: 4.3, reviews: 97, fromNight: 2600, amenities: ["Restaurant", "Parking", "Free Wi-Fi"] },
  { slug: "canopy-tree-house-retreat", tier: "premium", name: "Canopy Tree House Retreat", dest: "Wayanad", area: "Meppadi", art: "treehouse", rating: 4.8, reviews: 66, fromNight: 8400, amenities: ["Tree house", "Restaurant", "Plantation walk"] },
  { slug: "kabini-riverside-villas", tier: "premium", name: "Kabini Riverside Villas", dest: "Wayanad", area: "Mananthavady", art: "river", rating: 4.7, reviews: 52, fromNight: 9200, amenities: ["Pool", "River view", "Spa"] },
  { slug: "pookode-lake-homestay", tier: "budget", name: "Pookode Lake Homestay", dest: "Wayanad", area: "Pookode", art: "cottage2", rating: 4.4, reviews: 41, fromNight: 1900, amenities: ["Home food", "Parking"] },
  { slug: "tea-valley-resort-munnar", tier: "standard", name: "Tea Valley Resort", dest: "Munnar", area: "Chithirapuram", art: "tea", rating: 4.5, reviews: 133, fromNight: 4200, amenities: ["Restaurant", "Campfire", "Free Wi-Fi"] },
  { slug: "lakeside-heritage-alleppey", tier: "standard", name: "Lakeside Heritage Home", dest: "Alleppey", area: "Punnamada", art: "backwater", rating: 4.5, reviews: 78, fromNight: 3900, amenities: ["Lake view", "Kerala breakfast"] },
  { slug: "cliff-edge-stays-varkala", tier: "budget", name: "Cliff Edge Stays", dest: "Varkala", area: "North Cliff", art: "beach", rating: 4.2, reviews: 64, fromNight: 2400, amenities: ["Sea view", "Café"] },
];

/* Cabs: vehicle options are coupled with their fare terms. */
GT.vehicles = [
  { id: "hatchback", name: "Hatchback", model: "Swift or similar", seats: 4, bags: 2, perKm: 11, art: "car1" },
  { id: "sedan", name: "Sedan", model: "Dzire or similar", seats: 4, bags: 3, perKm: 13, art: "car2" },
  { id: "muv", name: "MUV", model: "Innova Crysta or similar", seats: 6, bags: 4, perKm: 19, art: "car3" },
  { id: "tempo", name: "Tempo Traveller", model: "12-seater", seats: 12, bags: 8, perKm: 26, art: "van" },
];

GT.cabRoutes = [
  { slug: "kochi-airport-to-munnar", from: "Kochi Airport (COK)", to: "Munnar", km: 110, hours: "3 h 30 min", airport: true, terminal: "Terminal 1 and 3 arrivals", meet: "Pillar 7, outside the arrivals exit", art: "tea" },
  { slug: "kozhikode-airport-to-wayanad", from: "Kozhikode Airport (CCJ)", to: "Kalpetta, Wayanad", km: 85, hours: "2 h 30 min", airport: true, terminal: "Domestic and international arrivals", meet: "Prepaid taxi counter, arrivals hall", art: "hills" },
  { slug: "bengaluru-to-wayanad", from: "Bengaluru", to: "Kalpetta, Wayanad", km: 280, hours: "6 h 30 min", airport: false, art: "road" },
  { slug: "kochi-to-alleppey", from: "Kochi", to: "Alleppey", km: 55, hours: "1 h 30 min", airport: false, art: "backwater" },
  { slug: "trivandrum-to-varkala", from: "Thiruvananthapuram", to: "Varkala", km: 50, hours: "1 h 15 min", airport: false, art: "beach" },
];

GT.tripTypes = [
  { id: "oneway", name: "One way" },
  { id: "round", name: "Round trip" },
  { id: "airport", name: "Airport transfer" },
];

/* Sample reviews. Placement and wording stay configurable until the client decides (docs/07). */
GT.reviews = [
  { who: "Anjali and Rahul", from: "Bengaluru", when: "Nov 2026", rating: 5, product: "Wayanad Couple Escape", text: "The driver knew every stop and the tree house night was the best part. The balance reminder came on time and the voucher had everything." },
  { who: "Sreejith K", from: "Chennai", when: "Oct 2026", rating: 4, product: "Misty Woods Resort", text: "Clean cottage with a good view. Breakfast was simple. The price we saw was the price we paid." },
  { who: "Farah M", from: "Hyderabad", when: "Oct 2026", rating: 5, product: "Munnar Tea Trails", text: "We changed our date once by WhatsApp and the team sent a new quote within an hour." },
  { who: "Vivek and family", from: "Coimbatore", when: "Sep 2026", rating: 4, product: "Kochi Airport to Munnar cab", text: "Driver was waiting at the pillar mentioned in the voucher. Tolls were already in the fare as promised." },
];

GT.faqs = [
  { q: "How much do I pay to book?", a: "You pay an advance today, shown on the page before you pay. The percentage is set for each trip, so it can differ between packages. The balance is due before the trip starts." },
  { q: "What is the difference between a quote and a booking?", a: "A quote is our written price for your trip. It is valid until the date shown on it and reserves nothing. Your trip is booked only after you pay the advance and receive a voucher." },
  { q: "Can I change my dates after booking?", a: "Yes, send a change request from your booking page or on WhatsApp. We check availability and send you the new price before anything changes. Your booking stays as it is until you accept." },
  { q: "What if my payment is stuck on processing?", a: "Do not pay again. Open the payment status page from your email or your account. It checks with the bank and shows the result. If money left your account and the booking did not go through, it is refunded automatically." },
  { q: "Are entry tickets included in packages?", a: "Only when the itinerary marks them Included. Tickets marked Entry extra are paid at the gate, and we list them again before you pay." },
  { q: "How are room prices worked out?", a: "Rooms are priced per room per night for the number of adults the room includes. Extra adults and children over 5 are added per night at the rates shown on the room." },
];

/* Signed-in demo traveller. */
GT.account = {
  name: "Anjali Menon", phone: "+91 98xxx xx210", email: "anjali@example.com",
  bookings: [
    { ref: "GTZ-24817", kind: "package", title: "Wayanad Couple Escape · Standard + tree house", dates: "9–11 Jan 2027", party: "2 adults", total: 20400, paid: 2040, status: "Confirmed", balanceDue: "6 Jan 2027", art: "hills" },
    { ref: "GTZ-24902", kind: "cab", title: "Kozhikode Airport to Kalpetta · Sedan", dates: "9 Jan 2027, 10:30", party: "2 adults, 3 bags", total: 2450, paid: 245, status: "Confirmed", balanceDue: "Pay the driver", art: "road" },
    { ref: "GTZ-23310", kind: "room", title: "Tea Valley Resort, Munnar · 2 nights", dates: "12–14 Oct 2026", party: "2 adults", total: 9200, paid: 9200, status: "Completed", art: "tea" },
  ],
};

GT.quote = {
  id: "Q-2026-0412", token: "demo", forName: "Anjali Menon", created: "18 Dec 2026", validTill: "27 Dec 2026, 23:59 IST", expiredOn: "17 Dec 2026, 23:59 IST",
  title: "Wayanad Couple Escape · Standard, 3 days / 2 nights", dates: "9–11 Jan 2027", party: "2 adults",
  lines: [
    ["Accommodation · 2 nights, Standard", 11800],
    ["Private car with driver, 3 days", 6200],
    ["Meals as listed", 2000],
    ["Winter offer", -2000],
    ["Night 2 upgrade · Canopy Tree House", 2400],
  ],
  advance: 10, saving: 2000, balanceOn: "6 Jan 2027",
  stays: [["Night 1 · Sat 9 Jan", "Banasura Hill Cottages, Kalpetta · Hill cottage"], ["Night 2 · Sun 10 Jan", "Canopy Tree House Retreat, Meppadi · Canopy Tree House"]],
  agent: "Nikhil from GoTripzee",
};
