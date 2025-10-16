'use client'
import Link from 'next/link'

const categories = [
  {
    id: 1,
    name: 'Fresh Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500',
    count: 45,
  },
  {
    id: 2,
    name: 'Dairy Products',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500',
    count: 32,
  },
  {
    id: 3,
    name: 'Meat & Seafood',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500',
    count: 28,
  },
  {
    id: 4,
    name: 'Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
    count: 38,
  },
  {
    id: 5,
    name: 'Beverages',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500',
    count: 52,
  },
  {
    id: 6,
    name: 'Frozen Foods',
    image: 'https://images.unsplash.com/photo-1476887334197-56adbf254e1a?w=500',
    count: 24,
  },
  {
    id: 7,
    name: 'Fruits',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500',
    count: 41,
  },
  {
    id: 8,
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500',
    count: 36,
  },
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Shop by Category
          </h1>
          <p className="text-gray-600 text-lg">
            Browse our wide selection of fresh products
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                    <p className="text-sm opacity-90">{category.count} Products</p>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <span className="inline-block px-6 py-2 bg-blue-600 text-white rounded-full font-medium group-hover:bg-blue-700 transition">
                    Browse →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
