const productscard = [
  {
    id: 1,
    name: "Apple iMac 27, 1TB HDD, Retina 5K",
    price: 169999,
    originalPrice: 259999,
    discount: "35% OFF",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=600",
    isBestSeller: true,
    brand: "Apple"
  },
  {
    id: 2,
    name: "Apple iPhone 17 Pro Max, 1TB",
    price: 129999,
    originalPrice: 162499,
    discount: "20% OFF",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    isBestSeller: true,
    brand: "Apple"
  },
  {
    id: 3,
    name: "Samsung Galaxy S23 Ultra, 1TB",
    price: 119999,
    originalPrice: 141199,
    discount: "15% OFF",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
    isBestSeller: true,
    brand: "Samsung"
  },
  {
    id: 4,
    name: "Samsung Galaxy Z Fold 6",
    price: 154999,
    originalPrice: 174999,
    discount: "12% OFF",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    isBestSeller: false,
    brand: "Samsung"
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 29999,
    originalPrice: 34999,
    discount: "14% OFF",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    isBestSeller: true,
    brand: "Sony"
  },
  {
    id: 6,
    name: "Sony PlayStation 5 Slim",
    price: 54990,
    originalPrice: 59990,
    discount: "8% OFF",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
    isBestSeller: true,
    brand: "Sony"
  },
  {
    id: 7,
    name: "OnePlus 12, 512GB",
    price: 64999,
    originalPrice: 69999,
    discount: "7% OFF",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600",
    isBestSeller: true,
    brand: "OnePlus"
  },
  {
    id: 8,
    name: "OnePlus Nord CE 4",
    price: 24999,
    originalPrice: 27999,
    discount: "11% OFF",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600",
    isBestSeller: false,
    brand: "OnePlus"
  },
  {
    id: 9,
    name: "Xiaomi 14 Ultra",
    price: 99999,
    originalPrice: 109999,
    discount: "9% OFF",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600",
    isBestSeller: true,
    brand: "Xiaomi"
  },
  {
    id: 10,
    name: "Redmi Note 14 Pro+",
    price: 31999,
    originalPrice: 34999,
    discount: "8% OFF",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600",
    isBestSeller: false,
    brand: "Xiaomi"
  },
  {
    id: 11,
    name: "Realme GT 7 Pro",
    price: 54999,
    originalPrice: 59999,
    discount: "8% OFF",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600",
    isBestSeller: true,
    brand: "Realme"
  },
  {
    id: 12,
    name: "Realme Narzo 70 Pro",
    price: 19999,
    originalPrice: 22999,
    discount: "13% OFF",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600",
    isBestSeller: false,
    brand: "Realme"
  },
  {
    id: 13,
    name: "Vivo X100 Pro",
    price: 89999,
    originalPrice: 99999,
    discount: "10% OFF",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600",
    isBestSeller: true,
    brand: "Vivo"
  },
  {
    id: 14,
    name: "Vivo V40 Pro",
    price: 42999,
    originalPrice: 47999,
    discount: "10% OFF",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600",
    isBestSeller: false,
    brand: "Vivo"
  },
  {
    id: 15,
    name: "Oppo Find X8 Pro",
    price: 94999,
    originalPrice: 104999,
    discount: "10% OFF",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
    isBestSeller: true,
    brand: "Oppo"
  },
  {
    id: 16,
    name: "Oppo Reno 13 Pro",
    price: 44999,
    originalPrice: 49999,
    discount: "10% OFF",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    isBestSeller: false,
    brand: "Oppo"
  },
  {
    id: 17,
    name: "Google Pixel 9 Pro XL",
    price: 124999,
    originalPrice: 134999,
    discount: "7% OFF",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    isBestSeller: true,
    brand: "Google"
  },
  {
    id: 18,
    name: "Google Pixel 8a",
    price: 52999,
    originalPrice: 59999,
    discount: "12% OFF",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    isBestSeller: false,
    brand: "Google"
  },
  {
    id: 19,
    name: "Nothing Phone (3)",
    price: 49999,
    originalPrice: 54999,
    discount: "9% OFF",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",
    isBestSeller: true,
    brand: "Nothing"
  },
  {
    id: 20,
    name: "Nothing Phone (2a) Plus",
    price: 29999,
    originalPrice: 34999,
    discount: "14% OFF",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600",
    isBestSeller: false,
    brand: "Nothing"
  }
];

export default productscard;