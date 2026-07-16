const navMenus = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Shop",
    link: "/shop/:brandName/:categoryName",
  },
  {
    name: "Promotion/Campaigns",
    link: "/promotions",
  },
  {
    name: "Shop By Brands",
    link: "/brands",
  },
  {
    name: "Our Contacts",
    link: "/contact",
  },
  {
    name: "Wishlist",
    link: "/wishlist",
  },
  {
    name: "Compare",
    link: "/compare",
  },
  {
    name: "All categories",
    link: "/categories",
  },
  {
    name: "Blogs",
    link: "/blog",
  },
];

const categories = [
  // Air Cooler
  {
    name: "Air Cooler & Fans",
    icon: "BsStack",
    subCategories: [
      {
        name: "Air Cooler",
        subCategories: [
          {
            name: "Ceiling Fan",
            subCategories: [],
          },
          {
            name: "Exhaust Fan",
            subCategories: [],
          },
          {
            name: "Fan Capacitors",
            subCategories: [],
          },
          {
            name: "General Purpose Miscellaneous Fan",
            subCategories: [],
          },
          {
            name: "Industrial Blower Fans",
            subCategories: [],
          },
          {
            name: "Pedestal Fans & Table Fans",
            subCategories: [],
          },
        ],
      },
      {
        name: "Fans",
        subCategories: [
          {
            name: "Ceiling Fans",
            subCategories: [],
          },
          {
            name: "Table Fans",
            subCategories: [],
          },
          {
            name: "Pedestal Fans",
            subCategories: [],
          },
          {
            name: "Tower Fans",
            subCategories: [],
          },
          {
            name: "Exhaust Fans",
            subCategories: [],
          },
        ],
      },
    ],
  },

  //*Cleaning & Maintenance
  {
    name: "Cleaning & Maintenance",
    icon: "BsStack",
    subCategories: [
      {
        name: "Automotive",
        subCategories: [
          {
            name: "Auto Rikshaw Battery & Motor",
            subCategories: [],
          },
          {
            name: "Battery Charger",
            subCategories: [],
          },
          {
            name: "Engine Crane & Bike Ramp",
            subCategories: [],
          },
          {
            name: "Industrial Heavy/Wash Pumps Cars & Trucks",
            subCategories: [],
          },
          {
            name: "Load Lifting/Floor Jacks for Vehicles",
            subCategories: [],
          },
          {
            name: "Motorcycle Wash/ Light Home Garden Use",
            subCategories: [],
          },
          {
            name: "Power Car Washer Foam Tank",
            subCategories: [],
          },
          {
            name: "Power Washer Gun & Accessories",
            subCategories: [],
          },
          {
            name: "Tyre Changer",
            subCategories: [],
          },
        ],
      },
      {
        name: "Cleaning Buckets & Tubs",
        subCategories: [],
      },
      {
        name: "Cleaning Products",
        subCategories: [],
      },
      {
        name: "Disinfection",
        subCategories: [
          {
            name: "Disinfection Tools",
            subCategories: [],
          },
          {
            name: "Fogger Machines",
            subCategories: [],
          },
        ],
      },
      {
        name: "Dustbin",
        subCategories: [],
      },
      {
        name: "Fixtures & Plumbing",
        subCategories: [{ name: "Kitchen Tapware", subCategories: [] }],
      },
      {
        name: "Vacuum Cleaner",
        subCategories: [],
      },
    ],
  },

  //*Commercial Packaging Equipment
  {
    name: "Commercial Packaging Equipment",
    icon: "BsStack",
    subCategories: [
      {
        name: "Bag Closer Machine",
        subCategories: [],
      },
      {
        name: "Carton Belt Strapping Machine",
        subCategories: [],
      },
      {
        name: "Date Batch Coding Printer Machine",
        subCategories: [],
      },
      {
        name: "Juicer Machine",
        subCategories: [],
      },
      {
        name: "Liquid Filling Machine",
        subCategories: [],
      },
      {
        name: "Sealing Machine",
        subCategories: [],
      },
      {
        name: "Shrink Wrapping Machine",
        subCategories: [],
      },
      {
        name: "Vacuum Sealer Packaging Machine",
        subCategories: [],
      },
    ],
  },

  //* Construction Equipment & Machinery
  {
    name: "Construction Equipment & Machinery",
    icon: "BsStack",
    subCategories: [
      {
        name: "Automatic Gate Shutter Roller Motors",
        subCategories: [],
      },
      {
        name: "Compactor, Trowel & Rammer",
        subCategories: [],
      },
      {
        name: "Concrete Vibrator",
        subCategories: [],
      },
      {
        name: "Fuel Transfer Units",
        subCategories: [
          {
            name: "Fuel Machine",
            subCategories: "",
          },
          {
            name: "Fuel Gun Nozzle",
            subCategories: "",
          },
        ],
      },
      {
        name: "Nut, Bolt & Washer",
        subCategories: [],
      },
      {
        name: "Paints & Brushes",
        subCategories: [
          {
            name: "Brushes",
            subCategories: "",
          },
          {
            name: "Paints",
            subCategories: "",
          },
        ],
      },
      {
        name: "Pipe Threading & Bending",
        subCategories: [],
      },
      {
        name: "Rod Winding Machine",
        subCategories: [],
      },
      {
        name: "Scaffolding Items",
        subCategories: [],
      },
      {
        name: "Steel Rod Benders",
        subCategories: [],
      },
      {
        name: "Steel Rod Cutter",
        subCategories: [],
      },
      {
        name: "Wall/Concrete Breaker Machines",
        subCategories: [],
      },
    ],
  },

  //* Electrical
  {
    name: "Electrical",
    icon: "BsStack",
    subCategories: [
      {
        name: "Lights",
        subCategories: [
          {
            name: "Halogen Lights",
            subCategories: [],
          },
          {
            name: "LED Lights",
            subCategories: [],
          },
        ],
      },
      {
        name: "Switch, Sockets & Plugs",
        subCategories: [],
      },
      {
        name: "Tape & Clip",
        subCategories: [],
      },
      {
        name: "Testers",
        subCategories: [],
      },
      {
        name: "Wires & Cables",
        subCategories: [],
      },
      {
        name: "Generator",
        subCategories: [],
      },
    ],
  },

  //* Furniture Making Tools
  {
    name: "Furniture Making Tools",
    icon: "BsStack",
    subCategories: [
      {
        name: "Brad Nail Gun",
        subCategories: [],
      },
      {
        name: "Nail Pin",
        subCategories: [],
      },
    ],
  },

  //* Garden Tools
  {
    name: "Garden Tools",
    icon: "BsStack",
    subCategories: [],
  },

  //* Hand Tools
  {
    name: "Hand Tools",
    icon: "BsStack",
    subCategories: [
      {
        name: "Abrasive",
        subCategories: [],
      },
      {
        name: "Bench Vice",
        subCategories: [],
      },
      {
        name: "Clamps",
        subCategories: [],
      },
      {
        name: "Crimping Tools",
        subCategories: [],
      },
      {
        name: "Crow Bar",
        subCategories: [],
      },
      {
        name: "Cutters",
        subCategories: [],
      },
      {
        name: "Glass Tools",
        subCategories: [],
      },
      {
        name: "Grease",
        subCategories: [],
      },
      {
        name: "Hack Saw",
        subCategories: [],
      },
      {
        name: "Hammers",
        subCategories: [],
      },
      {
        name: "Knifes",
        subCategories: [],
      },
      {
        name: "Measuring Tape",
        subCategories: [],
      },
      {
        name: "Pliers",
        subCategories: [],
      },
      {
        name: "Rivet Gun",
        subCategories: [],
      },
      {
        name: "Screw Bits & Drivers",
        subCategories: [],
      },
      {
        name: "Sockets for Nut Opening",
        subCategories: [],
      },
      {
        name: "Spirit Level",
        subCategories: [],
      },
      {
        name: "Spray Gun",
        subCategories: [],
      },
      {
        name: "Wire Strippers",
        subCategories: [],
      },
      {
        name: "Working Tools",
        subCategories: [],
      },
      {
        name: "Wrenchers & Spanners",
        subCategories: [],
      },
      {
        name: "Allen Key Hex Key",
        subCategories: [],
      },
    ],
  },
];

const products = [
  {
    _id: "01",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-SIL",
    price: 1099.0,
    isNew: true,
    discount: 100,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 0,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://youtu.be/0fCNMTfDVhw?si=Vt1bfnRkTcBFt6IN",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 7,
    Category: "Electronics",
  },
  {
    _id: "02",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-GLD",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/9WzLvHC/apple-14-1.jpg",
      "https://i.ibb.co/S0QGkZ4/apple-14-2.jpg",
      "https://www.youtube.com/shorts/6YlAhWFJqwk",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 10,
    Category: "Electronics",
  },
  {
    _id: "03",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-GRN",
    price: 1099.0,
    isNew: true,
    discount: 50,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 15,
    Category: "Electronics",
  },
  {
    _id: "04",
    product_name: "iPhone 13 Pro",
    category: "Smartphones",
    sku: "IPH13PRO-256GB-BLU",
    price: 1099.0,
    isNew: false,
    discount: 330,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/9WzLvHC/apple-14-1.jpg",
      "https://i.ibb.co/S0QGkZ4/apple-14-2.jpg",
      "https://www.youtube.com/shorts/VDe2Od7ibNs",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 20,
    Category: "Electronics",
  },
  {
    _id: "05",
    product_name: "iPhone 13 Pro",
    category: "Smartphones",
    sku: "IPH13PRO-256GB-RED",
    price: 1099.0,
    isNew: true,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/shorts/6YlAhWFJqwk",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 5,
    Category: "Electronics",
  },
  {
    _id: "06",
    product_name: "iPhone 13 Pro",
    category: "Smartphones",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 10,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/9WzLvHC/apple-14-1.jpg",
      "https://i.ibb.co/S0QGkZ4/apple-14-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "07",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: true,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 20,
    Category: "Electronics",
  },
  {
    _id: "08",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 200,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/9WzLvHC/apple-14-1.jpg",
      "https://i.ibb.co/S0QGkZ4/apple-14-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 11,
    Category: "Electronics",
  },
  {
    _id: "09",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: true,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/9WzLvHC/apple-14-1.jpg",
      "https://i.ibb.co/S0QGkZ4/apple-14-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 3,
    Category: "Electronics",
  },
  {
    _id: "10",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "11",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "12",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "13",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "14",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "15",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "16",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "17",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "18",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "19",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "20",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "21",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "22",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "23",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "24",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "25",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "26",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "27",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "28",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "29",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "30",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "31",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
  {
    _id: "32",
    product_name: "iPhone 13 Pro",
    category: "phone",
    sku: "IPH13PRO-256GB-BLK",
    price: 1099.0,
    isNew: false,
    discount: 0,
    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "256GB storage",
      "Triple 12MP camera system",
      "5G capable",
    ],
    description:
      "The iPhone 13 Pro features a stunning 6.1-inch Super Retina XDR display, powered by the lightning-fast A15 Bionic chip. With 256GB of storage, you'll have ample space for all your apps, photos, and videos. Capture incredible photos and videos with the triple 12MP camera system, and experience lightning-fast 5G connectivity.",
    stock: 50,
    images: [
      "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
      "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
      "https://www.youtube.com/embed/BBZ6WAg4Mbk?si=GP1NqT9Ajd35qiTw",
    ],
    brands: "Apple",
    weight: 189.0,
    tags: ["Featured", "Premium", "Smartphone"],
    coupon: null,
    sale_count: 0,
    Category: "Electronics",
  },
];

const brandsData = [
  {
    name: "crown",
    image: "https://i.ibb.co/pbmFXK6/2023-04-16-643b9c663ccf6.jpg",
  },
  {
    name: "click",
    image: "https://i.ibb.co/d7BgL22/2023-04-16-643b9c8da0532.jpg",
  },
  {
    name: "dca",
    image: "https://i.ibb.co/qm4gsYc/2023-04-16-643b9c4e92e1a.jpg",
  },
  {
    name: "deWalt",
    image: "https://i.ibb.co/RhR9J1s/2023-04-16-643b9bdc451d3.jpg",
  },
  {
    name: "energypack",
    image: "https://i.ibb.co/qp887Bg/2023-04-16-643b9bd1adb78.jpg",
  },
  {
    name: "evapure",
    image: "https://i.ibb.co/4KYw5dJ/2023-04-16-643b9bca16618.jpg",
  },
  {
    name: "gazi",
    image: "https://i.ibb.co/dPbZSrj/2023-04-16-643b9bc235a43.jpg",
  },
  {
    name: "groz",
    image: "https://i.ibb.co/L8trG0b/2023-04-16-643b9ba846e06.jpg",
  },
  {
    name: "crown",
    image: "https://i.ibb.co/ZgdL9yJ/2023-04-16-643b9ba210ccb.jpg",
  },
  {
    name: "click",
    image: "https://i.ibb.co/JnB3hWt/2023-04-16-643b9b993b50a.jpg",
  },
  {
    name: "dca",
    image: "https://i.ibb.co/5KMKXrX/2023-04-16-643b9ad3b1ffd.jpg",
  },
  {
    name: "deWalt",
    image: "https://i.ibb.co/Tw5Dtk7/2023-04-16-643b9af272e54.jpg",
  },
  {
    name: "energypack",
    image: "https://i.ibb.co/f2kjNDc/2023-04-16-643b9a5eaf022.jpg",
  },
  {
    name: "evapure",
    image: "https://i.ibb.co/JpcqR1w/2023-04-16-643b9a112d522.jpg",
  },
  {
    name: "gazi",
    image: "https://i.ibb.co/z59hWKv/2023-04-16-643b9a2170069.jpg",
  },
  {
    name: "groz",
    image: "https://i.ibb.co/bvfTN84/2023-04-16-643b9a6de92ec.jpg",
  },
];

const districts = [
  {
    id: 1,
    name: "Bagerhat",
  },
  {
    id: 2,
    name: "Bandarban",
  },
  {
    id: 3,
    name: "Barguna",
  },
  {
    id: 4,
    name: "Barisal",
  },
  {
    id: 5,
    name: "Bhola",
  },
  {
    id: 6,
    name: "Bogra",
  },
  {
    id: 7,
    name: "Branhmanbaria",
  },
  {
    id: 8,
    name: "Chandpur",
  },
  {
    id: 9,
    name: "Chapai Nawabganj",
  },
  {
    id: 10,
    name: "Chattogram (Chittagong)",
  },
  {
    id: 11,
    name: "Chuadanga",
  },
  {
    id: 12,
    name: "Comilla",
  },
  {
    id: 13,
    name: "Cox's Bazar",
  },
  {
    id: 14,
    name: "Dhaka",
  },
  {
    id: 15,
    name: "Dinajpur",
  },
  {
    id: 16,
    name: "Faridpur",
  },
  {
    id: 17,
    name: "Feni",
  },
  {
    id: 18,
    name: "Gaibandha",
  },
  {
    id: 19,
    name: "Gazipur",
  },
  {
    id: 20,
    name: "Gopalganj",
  },
  {
    id: 21,
    name: "Habiganj",
  },
  {
    id: 22,
    name: "Jamalpur",
  },
  {
    id: 23,
    name: "Jashore (Jessore)",
  },
  {
    id: 24,
    name: "Jhalokati",
  },
  {
    id: 25,
    name: "Jhenaidah",
  },
  {
    id: 26,
    name: "Joypurhat",
  },
  {
    id: 27,
    name: "Khagrachhari",
  },
  {
    id: 28,
    name: "Khulna",
  },
  {
    id: 29,
    name: "Kishoreganj",
  },
  {
    id: 30,
    name: "Kurigram",
  },
  {
    id: 31,
    name: "Kushtia",
  },
  {
    id: 32,
    name: "Lakshmipur",
  },
  {
    id: 33,
    name: "Lalmonirhat",
  },
  {
    id: 34,
    name: "Madaripur",
  },
  {
    id: 35,
    name: "Magura",
  },
  {
    id: 36,
    name: "Manikganj",
  },
  {
    id: 37,
    name: "Meherpur",
  },
  {
    id: 38,
    name: "Moulvibazar",
  },
  {
    id: 39,
    name: "Munshiganj",
  },
  {
    id: 40,
    name: "Mymensingh",
  },
  {
    id: 41,
    name: "Naogaon",
  },
  {
    id: 42,
    name: "Narail",
  },
  {
    id: 43,
    name: "Narayanganj",
  },
  {
    id: 44,
    name: "Narsingdi",
  },
  {
    id: 45,
    name: "Natore",
  },
  {
    id: 46,
    name: "Netrokona",
  },
  {
    id: 47,
    name: "Nilphamari",
  },
  {
    id: 48,
    name: "Noakhali",
  },
  {
    id: 49,
    name: "Pabna",
  },
  {
    id: 50,
    name: "Panchagarh",
  },
  {
    id: 51,
    name: "Patuakhali",
  },
  {
    id: 52,
    name: "Pirojpur",
  },
  {
    id: 53,
    name: "Rajbari",
  },
  {
    id: 54,
    name: "Rajshahi",
  },
  {
    id: 55,
    name: "Rangamati",
  },
  {
    id: 56,
    name: "Rangpur",
  },
  {
    id: 57,
    name: "Satkhira",
  },
  {
    id: 58,
    name: "Shariatpur",
  },
  {
    id: 59,
    name: "Sherpur",
  },
  {
    id: 60,
    name: "Sirajganj",
  },
  {
    id: 61,
    name: "Sunamganj",
  },
  {
    id: 62,
    name: "Sylhet",
  },
  {
    id: 63,
    name: "Tangail",
  },
  {
    id: 64,
    name: "Thakurgaon",
  },
];

const blogs = [
  {
    _id: "01",
    title: "Introducing the Next-Gen Smartphone: Revolution X",
    author: "TechGeek",
    date: "2024-03-24",
    category: "Smartphones",
    tags: ["Revolution X", "Mobile", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/fdZFyQ2/apple-13-1.jpg",
  },
  {
    _id: "02",
    title: "Unleashing the Power of AI: The All-New Quantum Processor",
    author: "AIWizard",
    date: "2024-03-23",
    category: "Artificial Intelligence",
    tags: ["Quantum Processor", "AI", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "03",
    title: "The Future of Travel: Hyperloop Transport System",
    author: "Futurist123",
    date: "2024-03-22",
    category: "Transportation",
    tags: ["Hyperloop", "Transportation", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "04",
    title: "Revolutionizing Healthcare: Nano-bots for Disease Detection",
    author: "MedTechExpert",
    date: "2024-03-21",
    category: "Healthcare",
    tags: ["Nano-bots", "Healthcare", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "05",
    title: "Eco-Friendly Living: Solar-Powered Home Solutions",
    author: "GreenTechEnthusiast",
    date: "2024-03-20",
    category: "Sustainability",
    tags: ["Solar Power", "Eco-Friendly", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "06",
    title: "Unlocking Creativity: VR Headsets for Artists",
    author: "ArtTechGuru",
    date: "2024-03-19",
    category: "Virtual Reality",
    tags: ["VR", "Art", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "07",
    title: "Enhancing Productivity: AI-Powered Personal Assistants",
    author: "ProductivityPro",
    date: "2024-03-18",
    category: "Productivity Tools",
    tags: ["AI", "Productivity", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "08",
    title: "The Evolution of Gaming: Cloud-Based Gaming Platforms",
    author: "GameDevMaster",
    date: "2024-03-17",
    category: "Gaming",
    tags: ["Cloud Gaming", "Gaming", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "09",
    title: "Breaking Barriers: Wearable Translation Devices",
    author: "LanguageTechExpert",
    date: "2024-03-16",
    category: "Language",
    tags: ["Translation", "Wearables", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
  {
    _id: "10",
    title: "Next-Gen Security: Biometric Authentication Systems",
    author: "SecurityTechGuru",
    date: "2024-03-15",
    category: "Security",
    tags: ["Biometrics", "Security", "Innovation"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et sem sed nisi ullamcorper dapibus. Nulla nec nisi ut augue pharetra pharetra sit amet non justo.",
    image: "https://i.ibb.co/Mhf93cC/apple-13-2.jpg",
  },
];



const city = [
  {
    city_id: 30000,
    city_name: "Select A CIty",
  },
  {
    city_id: 32,
    city_name: "B. Baria",
  },
  {
    city_id: 52,
    city_name: "Bagerhat",
  },
  {
    city_id: 62,
    city_name: "Bandarban ",
  },
  {
    city_id: 34,
    city_name: "Barguna ",
  },
  {
    city_id: 17,
    city_name: "Barisal",
  },
  {
    city_id: 53,
    city_name: "Bhola",
  },
  {
    city_id: 9,
    city_name: "Bogra",
  },
  {
    city_id: 8,
    city_name: "Chandpur",
  },
  {
    city_id: 15,
    city_name: "Chapainawabganj",
  },
  {
    city_id: 2,
    city_name: "Chittagong",
  },
  {
    city_id: 61,
    city_name: "Chuadanga",
  },
  {
    city_id: 11,
    city_name: "Cox's Bazar",
  },
  {
    city_id: 5,
    city_name: "Cumilla",
  },
  {
    city_id: 1,
    city_name: "Dhaka",
  },
  {
    city_id: 35,
    city_name: "Dinajpur",
  },
  {
    city_id: 18,
    city_name: "Faridpur",
  },
  {
    city_id: 6,
    city_name: "Feni",
  },
  {
    city_id: 38,
    city_name: "Gaibandha",
  },
  {
    city_id: 22,
    city_name: "Gazipur",
  },
  {
    city_id: 56,
    city_name: "Gopalgonj ",
  },
  {
    city_id: 30,
    city_name: "Habiganj",
  },
  {
    city_id: 41,
    city_name: "Jamalpur",
  },
  {
    city_id: 19,
    city_name: "Jashore",
  },
  {
    city_id: 27,
    city_name: "Jhalokathi",
  },
  {
    city_id: 49,
    city_name: "Jhenidah",
  },
  {
    city_id: 48,
    city_name: "Joypurhat",
  },
  {
    city_id: 63,
    city_name: "Khagrachari",
  },
  {
    city_id: 20,
    city_name: "Khulna",
  },
  {
    city_id: 42,
    city_name: "Kishoreganj",
  },
  {
    city_id: 55,
    city_name: "Kurigram ",
  },
  {
    city_id: 28,
    city_name: "Kushtia",
  },
  {
    city_id: 40,
    city_name: "Lakshmipur",
  },
  {
    city_id: 57,
    city_name: "Lalmonirhat ",
  },
  {
    city_id: 43,
    city_name: "Madaripur",
  },
  {
    city_id: 60,
    city_name: "Magura ",
  },
  {
    city_id: 16,
    city_name: "Manikganj",
  },
  {
    city_id: 50,
    city_name: "Meherpur",
  },
  {
    city_id: 12,
    city_name: "Moulvibazar",
  },
  {
    city_id: 23,
    city_name: "Munsiganj",
  },
  {
    city_id: 26,
    city_name: "Mymensingh",
  },
  {
    city_id: 46,
    city_name: "Naogaon",
  },
  {
    city_id: 54,
    city_name: "Narail ",
  },
  {
    city_id: 21,
    city_name: "Narayanganj",
  },
  {
    city_id: 47,
    city_name: "Narshingdi",
  },
  {
    city_id: 14,
    city_name: "Natore",
  },
  {
    city_id: 44,
    city_name: "Netrakona",
  },
  {
    city_id: 39,
    city_name: "Nilphamari",
  },
  {
    city_id: 7,
    city_name: "Noakhali",
  },
  {
    city_id: 24,
    city_name: "Pabna",
  },
  {
    city_id: 37,
    city_name: "Panchagarh",
  },
  {
    city_id: 29,
    city_name: "Patuakhali",
  },
  {
    city_id: 31,
    city_name: "Pirojpur",
  },
  {
    city_id: 58,
    city_name: "Rajbari ",
  },
  {
    city_id: 4,
    city_name: "Rajshahi",
  },
  {
    city_id: 59,
    city_name: "Rangamati ",
  },
  {
    city_id: 25,
    city_name: "Rangpur",
  },
  {
    city_id: 51,
    city_name: "Satkhira",
  },
  {
    city_id: 64,
    city_name: "Shariatpur ",
  },
  {
    city_id: 33,
    city_name: "Sherpur",
  },
  {
    city_id: 10,
    city_name: "Sirajganj",
  },
  {
    city_id: 45,
    city_name: "Sunamganj",
  },
  {
    city_id: 3,
    city_name: "Sylhet",
  },
  {
    city_id: 13,
    city_name: "Tangail",
  },
  {
    city_id: 36,
    city_name: "Thakurgaon ",
  },
];

export {
  navMenus,
  categories,
  brandsData,
  products,
  districts,
  blogs,

  city,
};
