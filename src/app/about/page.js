'use client'
import Link from 'next/link'
import { FaShoppingCart, FaLeaf, FaHeadset, FaTruck } from 'react-icons/fa'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Nuviro</h1>
          <p className="text-xl md:text-2xl opacity-90">
            Your trusted partner for fresh, quality groceries
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2020, Nuviro started with a simple mission: to bring fresh, organic, and
              quality groceries directly to your doorstep. We believe that everyone deserves access
              to healthy food options without compromising on quality or convenience.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Today, we serve thousands of happy customers across the country, partnering with local
              farmers and trusted suppliers to ensure you get the best products at competitive prices.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Start Shopping
            </Link>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
              alt="About Us"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaLeaf className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">100% Fresh</h3>
            <p className="text-gray-600">
              All our products are sourced fresh daily from trusted suppliers
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTruck className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your groceries delivered to your door within hours
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingCart className="text-purple-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Great Prices</h3>
            <p className="text-gray-600">
              Competitive pricing with regular discounts and offers
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHeadset className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">24/7 Support</h3>
            <p className="text-gray-600">
              Our customer service team is always here to help you
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
          <p className="text-gray-600 text-lg">
            Passionate people working to bring you the best shopping experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Sarah Johnson', role: 'CEO & Founder', img: 'https://i.pravatar.cc/300?img=5' },
            { name: 'Mike Chen', role: 'Operations Manager', img: 'https://i.pravatar.cc/300?img=13' },
            { name: 'Emma Davis', role: 'Customer Relations', img: 'https://i.pravatar.cc/300?img=9' },
          ].map((member, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-blue-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
