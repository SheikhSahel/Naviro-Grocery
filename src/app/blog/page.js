'use client'
import Link from 'next/link'
import { FaCalendar, FaUser } from 'react-icons/fa'

const blogPosts = [
  {
    id: 1,
    title: '10 Health Benefits of Organic Foods',
    excerpt: 'Discover why choosing organic can improve your health and wellbeing...',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600',
    author: 'Sarah Johnson',
    date: 'Oct 10, 2025',
    category: 'Health',
  },
  {
    id: 2,
    title: 'Fresh Meal Prep Ideas for Busy Weeks',
    excerpt: 'Save time and eat healthy with these easy meal prep strategies...',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600',
    author: 'Mike Chen',
    date: 'Oct 8, 2025',
    category: 'Recipes',
  },
  {
    id: 3,
    title: 'Seasonal Vegetables: A Complete Guide',
    excerpt: 'Learn which vegetables are in season and how to select the best...',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
    author: 'Emma Davis',
    date: 'Oct 5, 2025',
    category: 'Tips',
  },
  {
    id: 4,
    title: 'Sustainable Shopping: Making a Difference',
    excerpt: 'How your grocery choices can impact the environment positively...',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600',
    author: 'John Smith',
    date: 'Oct 1, 2025',
    category: 'Sustainability',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Blog</h1>
          <p className="text-gray-600 text-lg">
            Tips, recipes, and insights for healthy living
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition line-clamp-2">
                  {post.title}
                </h2>

                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-2">
                    <FaUser size={14} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendar size={14} />
                    <span>{post.date}</span>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.id}`}
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
