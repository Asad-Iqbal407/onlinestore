export const categories = [
  {
    id: "mobile-accessories",
    name: "Mobile Accessories",
    shortName: "Mobile",
    description: "Cases, stands and everyday essentials for your phone.",
    color: "#3972f6",
    icon: "Smartphone",
  },
  {
    id: "audio",
    name: "Audio & Wearables",
    shortName: "Audio",
    description: "Immersive sound and smart gear for life on the move.",
    color: "#8a5cf5",
    icon: "Headphones",
  },
  {
    id: "power-charging",
    name: "Power & Charging",
    shortName: "Power",
    description: "Fast, dependable power for every device you own.",
    color: "#f59e0b",
    icon: "BatteryCharging",
  },
  {
    id: "smart-electronics",
    name: "Smart Electronics",
    shortName: "Smart Tech",
    description: "Connected devices that make your space work smarter.",
    color: "#11a87d",
    icon: "Cpu",
  },
];

const mobile = [
  ["AeroShield Mag Case", 24.99, 29.99, 4.8, 126, "Smartphone", "Best seller", "Midnight Blue"],
  ["CrystalGuard Clear Case", 18.99, 22.99, 4.7, 84, "Smartphone", "", "Crystal"],
  ["FlexGrip Phone Stand", 14.99, 19.99, 4.6, 67, "PanelTop", "", "Graphite"],
  ["SnapMount Car Holder", 29.99, 39.99, 4.9, 203, "Car", "Top rated", "Black"],
  ["PocketPro Selfie Stick", 21.99, 27.99, 4.5, 91, "Aperture", "", "Silver"],
  ["CamGuard Lens Protector", 12.99, 16.99, 4.7, 144, "Camera", "", "Clear"],
  ["ArmorGlass Screen Shield", 16.99, 21.99, 4.8, 188, "ShieldCheck", "2 pack", "Clear"],
  ["TouchMate Stylus Pen", 26.99, 34.99, 4.6, 73, "PenTool", "", "Space Gray"],
  ["TravelLoop Phone Lanyard", 11.99, 15.99, 4.5, 52, "Link", "", "Ocean"],
  ["FoldView Desk Stand", 19.99, 25.99, 4.8, 115, "PanelTop", "New", "Aluminum"],
];

const audio = [
  ["SonicPods Pro", 79.99, 99.99, 4.9, 342, "Bluetooth", "Best seller", "Pearl White"],
  ["PulseBeat Headphones", 64.99, 84.99, 4.8, 219, "Headphones", "", "Matte Black"],
  ["MiniBoom Speaker", 39.99, 49.99, 4.7, 175, "Speaker", "Popular", "Electric Blue"],
  ["AirTune Lite Buds", 44.99, 59.99, 4.6, 121, "Bluetooth", "", "Cloud White"],
  ["StudioArc Wireless", 89.99, 119.99, 4.9, 98, "Headphones", "Premium", "Sandstone"],
  ["WaveClip Sport Buds", 54.99, 69.99, 4.7, 154, "AudioWaveform", "", "Lime"],
  ["EchoBar Mini", 74.99, 94.99, 4.8, 87, "Speaker", "", "Charcoal"],
  ["TalkClear USB Mic", 49.99, 64.99, 4.7, 132, "Mic2", "", "Black"],
  ["TempoFit Smart Band", 59.99, 79.99, 4.6, 201, "Watch", "New", "Midnight"],
  ["Orbit Smart Watch", 109.99, 139.99, 4.9, 164, "Watch", "Top rated", "Titanium"],
];

const power = [
  ["VoltMax 65W Charger", 34.99, 44.99, 4.9, 278, "Zap", "Best seller", "White"],
  ["PowerBrick 20K", 49.99, 64.99, 4.8, 311, "BatteryCharging", "", "Black"],
  ["MagFlow Wireless Pad", 29.99, 39.99, 4.7, 196, "RadioTower", "Popular", "Arctic"],
  ["TriCharge Station", 69.99, 89.99, 4.9, 143, "BatteryFull", "3 in 1", "Graphite"],
  ["RapidLink USB-C Cable", 14.99, 19.99, 4.8, 402, "Cable", "", "Blue"],
  ["RoadCharge Dual Port", 22.99, 29.99, 4.7, 158, "CarFront", "", "Black"],
  ["NanoVolt 30W Plug", 27.99, 34.99, 4.8, 126, "PlugZap", "Compact", "White"],
  ["TravelGrid Adapter", 38.99, 49.99, 4.6, 94, "Globe2", "", "Charcoal"],
  ["EcoCell Rechargeable Kit", 31.99, 41.99, 4.7, 77, "BatteryMedium", "", "Green"],
  ["DeskHub Power Strip", 42.99, 54.99, 4.8, 168, "Unplug", "New", "Slate"],
];

const smart = [
  ["HomeGlow Smart Bulb", 16.99, 22.99, 4.7, 286, "Lightbulb", "Best seller", "RGB"],
  ["SecureView Mini Cam", 49.99, 64.99, 4.8, 194, "Cctv", "", "White"],
  ["SmartNest Wi-Fi Plug", 18.99, 24.99, 4.7, 253, "Plug", "Popular", "White"],
  ["Breeze Mini Desk Fan", 32.99, 42.99, 4.6, 112, "Fan", "", "Sage"],
  ["PureMist Humidifier", 44.99, 59.99, 4.8, 139, "CloudSun", "", "Ivory"],
  ["KeyFind Tracker Duo", 29.99, 39.99, 4.7, 221, "MapPin", "2 pack", "Black"],
  ["Vision LED Desk Lamp", 54.99, 69.99, 4.9, 104, "LampDesk", "Top rated", "Silver"],
  ["SmartTemp Sensor", 24.99, 32.99, 4.6, 88, "ThermometerSun", "", "White"],
  ["CleanWave Mini Vacuum", 69.99, 89.99, 4.7, 147, "Wind", "New", "Navy"],
  ["StreamBox 4K Stick", 46.99, 59.99, 4.8, 267, "Tv", "", "Black"],
];

const groups = [
  ["mobile-accessories", mobile, "#3972f6", "#dce8ff"],
  ["audio", audio, "#8a5cf5", "#e8defe"],
  ["power-charging", power, "#f59e0b", "#ffedc4"],
  ["smart-electronics", smart, "#11a87d", "#d2f4e9"],
];

export const products = groups.flatMap(([category, items, color, softColor], groupIndex) =>
  items.map(([name, price, oldPrice, rating, reviews, icon, badge, colorName], index) => ({
    id: `${category}-${index + 1}`,
    sku: `AIO-${groupIndex + 1}${String(index + 1).padStart(2, "0")}`,
    name,
    price,
    oldPrice,
    rating,
    reviews,
    icon,
    badge,
    colorName,
    category,
    image: `/products/${category}-${index + 1}.jpg`,
    color,
    softColor,
    stock: 7 + ((index * 9 + groupIndex * 5) % 45),
    description: `Reliable performance, thoughtful design and everyday convenience. ${name} is selected by our team for quality you can count on.`,
    features: [
      "Built for dependable everyday use",
      "Quality tested before dispatch",
      "Compact, modern and easy to use",
      "Covered by a 12-month store warranty",
    ],
  })),
);

export const featuredProducts = products.filter((product) => product.badge).slice(0, 8);

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export const getCategory = (id) => categories.find((category) => category.id === id);
