// js/config.js
// All the app's fixed lists live here.
// To add a new category, platform or popular subscription, just add a line below —
// the dropdowns, banners and charts update automatically.

const CATEGORIES = ["OTT", "Music", "Gym & Fitness", "Apps", "Gaming"];

// How many months each billing cycle covers (used to work out the monthly cost)
const BILLING_CYCLES = { Monthly: 1, Quarterly: 3, Yearly: 12 };

// "Active" = good value. The other two count as a "leak" (money being wasted).
const STATUSES = ["Active", "Rarely Used", "Forgotten"];

// Banners shown on the main page
const OTT_PLATFORMS = [
  { name: "Netflix", amount: 199, cycle: "Monthly", color: "#b20710" },
  { name: "Prime Video", amount: 1499, cycle: "Yearly", color: "#0a6c94" },
  { name: "JioHotstar", amount: 299, cycle: "Quarterly", color: "#3730a3" },
  { name: "SonyLIV", amount: 1499, cycle: "Yearly", color: "#a16207" },
  { name: "ZEE5", amount: 999, cycle: "Yearly", color: "#86198f" },
  { name: "YouTube Premium", amount: 149, cycle: "Monthly", color: "#b91c1c" }
];

// Options in the "Popular subscriptions" drop-down
const POPULAR_SUBSCRIPTIONS = [
  { name: "Spotify Premium", category: "Music", amount: 119, cycle: "Monthly" },
  { name: "YouTube Music", category: "Music", amount: 109, cycle: "Monthly" },
  { name: "Cult.fit Gym Pass", category: "Gym & Fitness", amount: 1200, cycle: "Monthly" },
  { name: "Canva Pro", category: "Apps", amount: 499, cycle: "Monthly" },
  { name: "ChatGPT Plus", category: "Apps", amount: 1999, cycle: "Monthly" },
  { name: "Google One 100 GB", category: "Apps", amount: 130, cycle: "Monthly" },
  { name: "PlayStation Plus", category: "Gaming", amount: 499, cycle: "Monthly" }
];
