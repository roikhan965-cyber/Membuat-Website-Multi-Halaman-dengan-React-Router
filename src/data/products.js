// Data produk dipakai bersama oleh Products.jsx dan Detail.jsx.
// Harga acuan peritel resmi Apple di Indonesia (iBox, Digimap, dll.)
// dan bisa berubah sewaktu-waktu.

export const products = [
  {
    id: 1,
    image: "/images/iphone-18-pro-max.png",
    name: "iPhone 18 Pro Max",
    category: "iPhone",
    icon: "📱",
    description: "iPhone dengan layar terbesar dan chip A20 Pro 2 nanometer.",
    price: "Rp29.499.000",
    specification: "Chip A20 Pro, kamera 48MP dengan aperture variabel, penyimpanan 256GB hingga 2TB"
  },
  {
    id: 2,
    image: "/images/iphone-18-pro.png",
    name: "iPhone 18 Pro",
    category: "iPhone",
    icon: "📱",
    description: "Performa A20 Pro dalam ukuran yang tetap nyaman digenggam.",
    price: "Rp27.499.000",
    specification: "Chip A20 Pro, kamera 48MP dengan aperture variabel, penyimpanan 256GB hingga 2TB"
  },
  {
    id: 3,
    image: "/images/macbook-pro-14-m5-pro.png",
    name: "MacBook Pro 14\" M5 Pro",
    category: "Mac",
    icon: "💻",
    description: "Laptop bertenaga untuk coding, editing video, dan pekerjaan AI.",
    price: "Rp49.499.000",
    specification: "Chip M5 Pro, RAM 16GB, SSD 1TB, Wi-Fi 7"
  },
  {
    id: 4,
    image: "/images/macbook-air-13-m5.png",
    name: "MacBook Air 13\" M5",
    category: "Mac",
    icon: "💻",
    description: "Tipis dan ringan dengan chip M5 dan penyimpanan awal 512GB.",
    price: "Rp24.999.000",
    specification: "Chip M5 (CPU 10-core, GPU 8-core), RAM 16GB, SSD 512GB, Wi-Fi 7"
  },
  {
    id: 5,
    image: "/images/apple-watch-series-12.png",
    name: "Apple Watch Series 12",
    category: "Apple Watch",
    icon: "⌚",
    description: "Sensor detak jantung lebih akurat dengan skor kesiapan harian.",
    price: "Rp7.199.000",
    specification: "Chip S11, Health Sensing System, ukuran 42mm dan 46mm, baterai hingga 24 jam"
  },
  {
    id: 6,
    image: "/images/apple-watch-ultra-4.png",
    name: "Apple Watch Ultra 4",
    category: "Apple Watch",
    icon: "⌚",
    description: "Jam pintar tangguh untuk olahraga intens dan petualangan outdoor.",
    price: "Rp16.599.000",
    specification: "Chip S11, layar 49mm, GPS + Cellular, Health Sensing System"
  }
];