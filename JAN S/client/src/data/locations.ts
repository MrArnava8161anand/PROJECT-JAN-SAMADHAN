export type LocationCategory = {
  name: string;
  subs: string[];
  icon: string;
};

export const categories: LocationCategory[] = [
  { name: "Water & sanitation", icon: "◌", subs: ["Drinking water", "Drainage", "Toilets", "Waste management"] },
  { name: "Roads & transport", icon: "↗", subs: ["Roads", "Bridges", "Public transport", "Street lighting"] },
  { name: "Health", icon: "+", subs: ["Primary care", "Maternal health", "Medicines", "Emergency services"] },
  { name: "Education", icon: "▤", subs: ["Schools", "Teachers", "Learning resources", "Connectivity"] },
  { name: "Livelihoods", icon: "₹", subs: ["Agriculture", "Employment", "Markets", "Skills"] },
  { name: "Electricity", icon: "ϟ", subs: ["Power supply", "Connections", "Solar energy", "Billing"] },
  { name: "Housing & welfare", icon: "⌂", subs: ["Housing", "Social security", "Food security", "Accessibility"] },
  { name: "Environment", icon: "♧", subs: ["Forests", "Pollution", "Climate resilience", "Biodiversity"] },
];

export const districts = [
  "Bokaro",
  "Chatra",
  "Deoghar",
  "Dhanbad",
  "Dumka",
  "East Singhbhum",
  "Garhwa",
  "Giridih",
  "Godda",
  "Gumla",
  "Hazaribagh",
  "Jamtara",
  "Khunti",
  "Koderma",
  "Latehar",
  "Lohardaga",
  "Pakur",
  "Palamu",
  "Ramgarh",
  "Ranchi",
  "Sahibganj",
  "Seraikela-Kharsawan",
  "Simdega",
  "West Singhbhum",
] as const;

export const blocksByDistrict: Record<string, string[]> = {
  Ranchi: ["Angara", "Bero", " कांके", "Khelari", "Mandar", "Namkum", "Ormanjhi", "Ratu"],
  Dhanbad: ["Baghmara", "Baliapur", "Dhanbad", "Govindpur", "Nirsa", "Topchanchi"],
  "East Singhbhum": ["Baharagora", "Ghatshila", "Golmuri-cum-Jugsalai", "Musabani", "Potka"],
  Dumka: ["Dumka", "Jama", "Jarmundi", "Kathikund", "Masalia", "Ramgarh", "Shikaripara"],
  Hazaribagh: ["Barkagaon", "Bishnugarh", "Chouparan", "Hazaribagh", "Ichak", "Katkamsandi"],
};
