'use client'
import Link from 'next/link'
import { FaRegHeart, FaHeart, FaShoppingCart, FaTrash } from 'react-icons/fa'
import { useState } from 'react'

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-50-346x310.jpg',
      title: 'Fresh-Cut Organic Broccoli',
      price: 2.99,
      oldPrice: 3.79,
      stock: true,
    },
    {
      id: 4,
      img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-49-346x310.jpg',
      title: 'Organic Cage-Free Brown Eggs',
      price: 4.99,
      oldPrice: 5.99,
      stock: true,
    },
    {
      id: 7,
      img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-46-346x310.jpg',
      title: 'Frozen Blackberries',
      price: 4.49,
      oldPrice: 5.29,
      stock: false,
    },
  ])

  const removeFromWishlist = (id) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">My Wishlist</h1>
          <span className="text-gray-600">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FaRegHeart className="mx-auto text-gray-300 mb-4" size={80} />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">Save your favorite items here!</p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden group"
              >
                <Link href={`/product/${item.id}`} className="block relative">
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    {!item.stock && (
                      <span className="absolute top-2 right-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                        Out of Stock
                      </span>
                    )}
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </Link>

                <div className="p-4">
                  <Link href={`/product/${item.id}`}>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition line-clamp-2">
                      {item.title}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-blue-600">${item.price}</span>
                    {item.oldPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ${item.oldPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      disabled={!item.stock}
                      className={`flex-1 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                        item.stock
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <FaShoppingCart size={16} />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition"
                    >
                      <FaTrash className="text-red-500" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
