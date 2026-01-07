export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description?: string;
  features?: string[];
}

export const productsData: Product[] = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    category: "Electronics",
    rating: 4.5,
    description:
      "High-quality wireless headphones designed for comfort, clear sound, and long battery life. Perfect for music lovers and professionals.",
    features: [
      "Bluetooth 5.0 connectivity",
      "Active noise cancellation",
      "Up to 30 hours battery life",
      "Comfortable over-ear design",
      "Built-in microphone for calls",
    ],
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    category: "Wearables",
    rating: 4.8,
    description:
      "Feature-packed smartwatch with fitness tracking, notifications, and health monitoring to keep you connected and healthy.",
    features: [
      "Heart rate & sleep tracking",
      "GPS built-in",
      "Water resistant up to 50m",
      "7-day battery life",
      "Compatible with iOS & Android",
    ],
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    category: "Audio",
    rating: 4.3,
    description:
      "Portable Bluetooth speaker with powerful sound, deep bass, and durable design perfect for outdoor adventures.",
    features: [
      "360° surround sound",
      "Waterproof IPX7 rating",
      "12 hours playtime",
      "Wireless stereo pairing",
      "Built-in power bank",
    ],
  },
  {
    id: 4,
    title: "Noise Cancelling Earbuds",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    category: "Audio",
    rating: 4.7,
    description:
      "Premium wireless earbuds with industry-leading noise cancellation and exceptional sound quality for immersive listening.",
    features: [
      "Active noise cancellation",
      "Transparency mode",
      "24 hours total battery",
      "Sweat & water resistant",
      "Touch controls",
    ],
  },
  {
    id: 5,
    title: "Fitness Tracker",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80",
    category: "Wearables",
    rating: 4.4,
    description:
      "Lightweight fitness tracker that monitors your activity, heart rate, and sleep patterns to help you reach your goals.",
    features: [
      "24/7 heart rate monitoring",
      "Step counter & calorie tracking",
      "Sleep quality analysis",
      "10-day battery life",
      "Water resistant",
    ],
  },
  {
    id: 6,
    title: "Portable Charger",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80",
    category: "Accessories",
    rating: 4.2,
    description:
      "High-capacity portable power bank with fast charging to keep your devices powered throughout the day.",
    features: [
      "20,000mAh capacity",
      "Fast charging 18W",
      "Charges 3 devices simultaneously",
      "LED battery indicator",
      "Universal compatibility",
    ],
  },
  {
    id: 7,
    title: "Laptop Stand",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    category: "Accessories",
    rating: 4.6,
    description:
      "Ergonomic laptop stand that elevates your screen to eye level, reducing neck strain and improving posture.",
    features: [
      "Adjustable height & angle",
      "Aluminum alloy construction",
      "Fits laptops 10-17 inches",
      "Cable management",
      "Non-slip silicone pads",
    ],
  },
  {
    id: 8,
    title: "Mechanical Keyboard",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    category: "Electronics",
    rating: 4.9,
    description:
      "Premium mechanical keyboard with customizable RGB lighting and tactile switches for the ultimate typing experience.",
    features: [
      "Cherry MX switches",
      "Customizable RGB backlighting",
      "N-key rollover",
      "Detachable USB-C cable",
      "Programmable keys",
    ],
  },
  {
    id: 9,
    title: "Wireless Mouse",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80",
    category: "Electronics",
    rating: 4.1,
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life, perfect for work and gaming.",
    features: [
      "Ergonomic design",
      "Adjustable DPI up to 3200",
      "Rechargeable battery",
      "6 programmable buttons",
      "Compatible with multiple devices",
    ],
  },
];

export const getProductById = (id: number): Product | undefined => {
  return productsData.find((p) => p.id === id);
};

export const getFeaturedProducts = (count: number = 3): Product[] => {
  return productsData.slice(0, count);
};
