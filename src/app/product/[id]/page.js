'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FaRegHeart, FaHeart, FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa'
import { useParams } from 'next/navigation'

const allProducts = [
  {
    id: 1,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-50-346x310.jpg',
    title: 'Fresh-Cut Organic Broccoli',
    price: 2.99,
    oldPrice: 3.79,
    category: 'Vegetables',
    stock: true,
    discount: '21%',
    description: 'Crisp, organic broccoli florets, ready for cooking or snacking. Rich in vitamins and minerals.',
    features: ['100% Organic', 'Fresh Daily', 'No Pesticides', 'High in Vitamin C'],
  },
  {
    id: 2,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-44-346x310.jpg',
    title: 'Natural Almond Milk',
    price: 3.49,
    oldPrice: 4.19,
    category: 'Dairy',
    stock: true,
    discount: '17%',
    description: 'Unsweetened almond milk, a great dairy-free alternative. Perfect for smoothies and coffee.',
    features: ['Dairy-Free', 'Low Calorie', 'No Added Sugar', 'Rich in Vitamin E'],
  },
  {
    id: 3,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-48-346x310.jpg',
    title: 'Boneless Skinless Chicken Breast',
    price: 8.99,
    oldPrice: 10.99,
    category: 'Meat',
    stock: false,
    discount: '18%',
    description: 'Premium, lean chicken breast, ideal for a variety of meals. High in protein and low in fat.',
    features: ['Premium Quality', 'Lean Protein', 'Hormone-Free', 'Fresh Cut'],
  },
  {
    id: 4,
    img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-49-346x310.jpg',
    title: 'Organic Cage-Free Brown Eggs',
    price: 4.99,
    oldPrice: 5.99,
    category: 'Dairy',
    stock: true,
    discount: '17%',
    description: 'Farm-fresh, large brown eggs from cage-free hens. Perfect for breakfast or baking.',
    features: ['Cage-Free', 'Organic Feed', 'Fresh Daily', '12 Count'],
  },
]

export default function ProductPage() {
  const params = useParams()
  const productId = parseInt(params.id)
  const product = allProducts.find((p) => p.id === productId) || allProducts[0]

  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const increaseQuantity = () => setQuantity((prev) => prev + 1)
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          {' > '}
          <Link href="/shop" className="hover:text-blue-600">Shop</Link>
          {' > '}
          <span className="text-gray-800">{product.title}</span>
        </div>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="relative">
              {product.discount && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full z-10">
                  -{product.discount}
                </span>
              )}
              {!product.stock && (
                <span className="absolute top-4 right-4 bg-gray-800 text-white text-sm font-bold px-3 py-1 rounded-full z-10">
                  Out of Stock
                </span>
              )}
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-blue-600">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3">Key Features:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Quantity:</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={decreaseQuantity}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    <FaMinus size={14} />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={increaseQuantity}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    <FaPlus size={14} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
                <button
                  disabled={!product.stock}
                  className={`flex-1 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                    product.stock
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <FaShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition"
                >
                  {isWishlisted ? (
                    <FaHeart className="text-red-500" size={24} />
                  ) : (
                    <FaRegHeart className="text-gray-600" size={24} />
                  )}
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-6">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Category:</strong> {product.category}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Stock Status:</strong>{' '}
                  <span className={product.stock ? 'text-green-600' : 'text-red-600'}>
                    {product.stock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Shop */}
        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
          >
            ← Back to Shop
          </Link>
        </div>
      </div>
    </div>
  )
}
