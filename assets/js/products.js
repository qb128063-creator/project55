// Sample products array for the site
// Each product: id, name, price (VND), oldPrice (optional), image (relative path), category, rating, stock, description
const products = [
  {
    id: 1,
    name: "Serum Dưỡng Ẩm Sâu",
    price: 199000,
    oldPrice: 249000,
    image: "assets/img/product/serum1.jpg",
    category: "Skincare",
    rating: 4.7,
    stock: 25,
    description: "Serum cấp ẩm sâu, thấm nhanh, phù hợp da khô và hỗn hợp."
  },
  {
    id: 2,
    name: "Kem Dưỡng Trắng Da",
    price: 259000,
    oldPrice: null,
    image: "assets/img/product/cream1.jpg",
    category: "Skincare",
    rating: 4.5,
    stock: 12,
    description: "Kem dưỡng ban ngày giúp da sáng và đều màu hơn theo thời gian."
  },
  {
    id: 3,
    name: "Sữa Rửa Mặt Dịu Nhẹ",
    price: 89000,
    oldPrice: 119000,
    image: "assets/img/product/cleanser1.jpg",
    category: "Cleansers",
    rating: 4.4,
    stock: 40,
    description: "Sữa rửa mặt pH cân bằng, làm sạch nhẹ nhàng mà không khô da."
  },
  {
    id: 4,
    name: "Mặt Nạ Giấy Chiết Xuất Tràm",
    price: 49000,
    oldPrice: null,
    image: "assets/img/product/mask1.jpg",
    category: "Masks",
    rating: 4.3,
    stock: 60,
    description: "Mặt nạ làm dịu da, giảm đỏ và cấp ẩm tức thì."
  },
  {
    id: 5,
    name: "Xịt Khoáng Dưỡng Ẩm",
    price: 129000,
    oldPrice: 159000,
    image: "assets/img/product/mist1.jpg",
    category: "Skincare",
    rating: 4.6,
    stock: 30,
    description: "Xịt khoáng cấp ẩm nhanh, tiện mang theo khi di chuyển."
  }
];

// Expose globally so older script files can access it
window.products = products;

// Example helper: get product by id
function getProductById(id) {
  return products.find(p => p.id === Number(id)) || null;
}

window.getProductById = getProductById;

/* Usage in HTML pages:
  <script src="js/products.js"></script>
  then access `products` or `getProductById(1)` from other scripts.
*/
