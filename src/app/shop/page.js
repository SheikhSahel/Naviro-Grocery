'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FaRegHeart, FaHeart, FaShoppingCart } from 'react-icons/fa'

const products = [
  {
    id: 1,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-50-346x310.jpg',
    title: 'Chobani Complete',
    price: 2.99,
    oldPrice: 3.79,
    category: 'Dairy',
    stock: true,
    discount: '21%',
    description: 'High-protein, lactose-free yogurt drink for on-the-go nutrition.',
  },
  {
    id: 2,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-46-346x310.jpg',
    title: 'Chao Slices by Field Roast',
    price: 4.49,
    oldPrice: 5.29,
    category: 'Deli',
    stock: true,
    discount: '15%',
    description: 'Plant-based cheese slices, perfect for sandwiches and melts.',
  },
  {
    id: 3,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-48-346x310.jpg',
    title: 'Wild Alaskan Salmon Fillet With Seafood Stuffing',
    price: 8.99,
    oldPrice: 10.99,
    category: 'Seafood',
    stock: false,
    discount: '18%',
    description: 'Premium wild-caught salmon fillet stuffed with savory seafood.',
  },
  {
    id: 4,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-38-346x310.jpg',
    title: 'Grapes',
    price: 3.99,
    oldPrice: 4.49,
    category: 'Fruits',
    stock: true,
    discount: '10%',
    description: 'Fresh, sweet grapes perfect for snacking.',
  },
  {
    id: 5,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-47-346x310.jpg',
    title: 'Fairlife Reduced Fat Milk',
    price: 2.79,
    oldPrice: 3.49,
    category: 'Dairy',
    stock: true,
    discount: '20%',
    description: 'Ultra-filtered, reduced fat milk with more protein and less sugar.',
  },
  {
    id: 6,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-44-346x310.jpg',
    title: 'Kiwi',
    price: 3.49,
    oldPrice: 4.19,
    category: 'Fruits',
    stock: true,
    discount: '17%',
    description: 'Fresh, tangy kiwis packed with vitamin C and fiber.',
  },
  {
    id: 7,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-39-346x310.jpg',
    title: 'Cinnamon Vanilla by Good & Gather',
    price: 4.29,
    oldPrice: 4.99,
    category: 'Bakery',
    stock: true,
    discount: '8%',
    description: 'Soft cinnamon vanilla pastries by Good & Gather.',
  },
  {
    id: 8,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-35-346x310.jpg',
    title: 'Lemon Crunch by Archer Farms',
    price: 5.99,
    oldPrice: 6.99,
    category: 'Bakery',
    stock: true,
    discount: '12%',
    description: 'Zesty lemon crunch dessert by Archer Farms.',
  },
]

export default function ShopPage() {
  const [wishlist, setWishlist] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Vegetables', 'Dairy', 'Meat', 'Bakery', 'Pantry', 'Frozen']

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Shop</h1>
          <p className="text-gray-600">Discover our fresh products and amazing deals</p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              <Link href={`/product/${product.id}`} className="block relative">
                {/* Discount Badge */}
                {product.discount && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                    -{product.discount}
                  </span>
                )}

                {/* Out of Stock Badge */}
                {!product.stock && (
                  <span className="absolute top-2 right-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                    Out of Stock
                  </span>
                )}

                {/* Product Image */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </Link>

              {/* Product Details */}
              <div className="p-4">
                <Link href={`/product/${product.id}`}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition line-clamp-2">
                    {product.title}
                  </h3>
                </Link>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                  {product.oldPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ${product.oldPrice}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    disabled={!product.stock}
                    className={`flex-1 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                      product.stock
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <FaShoppingCart size={16} />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition"
                  >
                    {wishlist.includes(product.id) ? (
                      <FaHeart className="text-red-500" size={20} />
                    ) : (
                      <FaRegHeart className="text-gray-600" size={20} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
