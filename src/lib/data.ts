export type Medicine = {
  id: string;
  name: string;
  brand: string;
  category: "OTC" | "Prescription" | "Wellness" | "Devices" | "Personal Care";
  price: number;
  mrp: number;
  unit: string;
  rxRequired: boolean;
  inStock: boolean;
  shortDescription: string;
  description: string;
  usage: string;
  warnings: string[];
  tag?: "Bestseller" | "New" | "Save 20%";
};

export const medicines: Medicine[] = [
  {
    id: "paracip-500",
    name: "Paracip 500",
    brand: "Cipla",
    category: "OTC",
    price: 28,
    mrp: 35,
    unit: "Strip of 15 tablets",
    rxRequired: false,
    inStock: true,
    shortDescription: "Pain relief and fever reducer",
    description:
      "Paracip 500 contains paracetamol and is used to relieve mild to moderate pain such as headaches, toothache and reduce fever.",
    usage: "1 tablet every 4–6 hours as needed. Do not exceed 4 tablets in 24 hours.",
    warnings: [
      "Do not exceed recommended dose",
      "Avoid alcohol while taking this medication",
      "Consult doctor if symptoms persist beyond 3 days",
    ],
    tag: "Bestseller",
  },
  {
    id: "azithral-500",
    name: "Azithral 500",
    brand: "Alembic",
    category: "Prescription",
    price: 96,
    mrp: 112,
    unit: "Strip of 5 tablets",
    rxRequired: true,
    inStock: true,
    shortDescription: "Antibiotic for bacterial infections",
    description:
      "Azithral 500 is an antibiotic used to treat bacterial infections of the respiratory tract, ear, and skin.",
    usage: "1 tablet once daily for 3–5 days, or as prescribed by your doctor.",
    warnings: [
      "Complete the full course as prescribed",
      "May cause stomach upset — take with food",
      "Inform your doctor of any allergies",
    ],
  },
  {
    id: "vit-d3-60k",
    name: "Calcirol 60K",
    brand: "Cadila",
    category: "Wellness",
    price: 42,
    mrp: 52,
    unit: "Sachet of 1g",
    rxRequired: false,
    inStock: true,
    shortDescription: "Vitamin D3 supplement",
    description:
      "Calcirol granules provide Vitamin D3 (Cholecalciferol) 60,000 IU to support bone health and immunity.",
    usage: "Mix one sachet with milk or water, once a week or as advised by your doctor.",
    warnings: ["Not recommended for hypercalcemia", "Store in a cool, dry place"],
    tag: "Save 20%",
  },
  {
    id: "otrivin-spray",
    name: "Otrivin Nasal Spray",
    brand: "GSK",
    category: "OTC",
    price: 109,
    mrp: 125,
    unit: "10 ml bottle",
    rxRequired: false,
    inStock: true,
    shortDescription: "Fast-acting decongestant spray",
    description:
      "Otrivin provides relief from nasal congestion due to colds, allergies, and sinusitis.",
    usage: "1–2 sprays in each nostril, up to 3 times a day. Do not use for more than 7 days.",
    warnings: ["Not for children under 12", "Avoid prolonged use"],
  },
  {
    id: "ecosprin-75",
    name: "Ecosprin 75",
    brand: "USV",
    category: "Prescription",
    price: 14,
    mrp: 17,
    unit: "Strip of 14 tablets",
    rxRequired: true,
    inStock: true,
    shortDescription: "Antiplatelet for heart health",
    description:
      "Low-dose aspirin used to prevent blood clots and reduce the risk of heart attacks and strokes.",
    usage: "1 tablet daily after meals, as prescribed.",
    warnings: ["Do not stop without consulting doctor", "May cause stomach irritation"],
  },
  {
    id: "dolo-650",
    name: "Dolo 650",
    brand: "Micro Labs",
    category: "OTC",
    price: 32,
    mrp: 38,
    unit: "Strip of 15 tablets",
    rxRequired: false,
    inStock: true,
    shortDescription: "Fever and pain relief",
    description:
      "Dolo 650 is widely prescribed paracetamol used to manage fever and mild pain.",
    usage: "1 tablet every 6 hours as needed. Maximum 4 tablets per day.",
    warnings: ["Avoid in liver disease", "Do not combine with other paracetamol products"],
    tag: "Bestseller",
  },
  {
    id: "moov-spray",
    name: "Moov Pain Relief Spray",
    brand: "Reckitt",
    category: "Personal Care",
    price: 175,
    mrp: 199,
    unit: "55 g spray",
    rxRequired: false,
    inStock: false,
    shortDescription: "Topical analgesic spray",
    description:
      "Effective relief for back pain, joint pain, and muscle stiffness with cooling action.",
    usage: "Spray on affected area from 15 cm distance, 2–3 times daily.",
    warnings: ["For external use only", "Avoid contact with eyes"],
  },
  {
    id: "shelcal-500",
    name: "Shelcal 500",
    brand: "Torrent",
    category: "Wellness",
    price: 145,
    mrp: 168,
    unit: "Strip of 15 tablets",
    rxRequired: false,
    inStock: true,
    shortDescription: "Calcium + Vitamin D3",
    description:
      "Daily calcium and Vitamin D3 supplement supporting bone density and overall skeletal health.",
    usage: "1 tablet daily after meals.",
    warnings: ["Do not exceed recommended dose", "Consult doctor if pregnant"],
    tag: "New",
  },
];

export const categories = [
  { id: "otc", name: "OTC Medicines", desc: "Everyday relief", count: 1240 },
  { id: "rx", name: "Prescription", desc: "Verified Rx orders", count: 2380 },
  { id: "wellness", name: "Wellness", desc: "Vitamins & supplements", count: 560 },
  { id: "devices", name: "Devices", desc: "BP, glucose, masks", count: 180 },
  { id: "personal", name: "Personal Care", desc: "Skin, hair, hygiene", count: 720 },
  { id: "diabetes", name: "Diabetes Care", desc: "Sugar management", count: 210 },
];
