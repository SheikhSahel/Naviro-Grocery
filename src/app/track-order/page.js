'use client'
import { useState } from 'react'
import { FaSearch, FaShippingFast, FaCheckCircle, FaTruck, FaBox } from 'react-icons/fa'

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [orderData, setOrderData] = useState(null)

  const handleTrack = (e) => {
    e.preventDefault()
    
    // Simulated order data
    if (orderId.trim()) {
      setOrderData({
        orderId: orderId,
        status: 'In Transit',
        estimatedDelivery: 'Oct 18, 2025',
        timeline: [
          { status: 'Order Placed', date: 'Oct 14, 2025', completed: true },
          { status: 'Processing', date: 'Oct 15, 2025', completed: true },
          { status: 'Shipped', date: 'Oct 16, 2025', completed: true },
          { status: 'In Transit', date: 'Oct 17, 2025', completed: true },
          { status: 'Delivered', date: 'Oct 18, 2025', completed: false },
        ],
        items: [
          {
            name: 'Fresh-Cut Organic Broccoli',
            quantity: 2,
            img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-50-346x310.jpg',
          },
          {
            name: 'Natural Almond Milk',
            quantity: 1,
            img: 'https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-44-346x310.jpg',
          },
        ],
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Track Your Order</h1>
          <p className="text-gray-600 text-lg">
            Enter your order ID to track your delivery status
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-8">
          <form onSubmit={handleTrack} className="flex gap-4">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g., ORD-12345)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
            >
              <FaSearch size={18} />
              Track
            </button>
          </form>
        </div>

        {/* Order Details */}
        {orderData && (
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">
                    Order #{orderData.orderId}
                  </h2>
                  <p className="text-gray-600">
                    Status: <span className="font-semibold text-blue-600">{orderData.status}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
                  <p className="text-lg font-bold text-gray-800">{orderData.estimatedDelivery}</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                {orderData.timeline.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        step.completed ? 'bg-green-100' : 'bg-gray-100'
                      }`}
                    >
                      {step.completed ? (
                        <FaCheckCircle className="text-green-600" size={24} />
                      ) : (
                        <FaBox className="text-gray-400" size={24} />
                      )}
                    </div>
                    <div className="flex-1 pb-4 border-b border-gray-200 last:border-b-0">
                      <h3
                        className={`font-semibold mb-1 ${
                          step.completed ? 'text-gray-800' : 'text-gray-400'
                        }`}
                      >
                        {step.status}
                      </h3>
                      <p className="text-sm text-gray-600">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Order Items</h3>
              <div className="space-y-4">
                {orderData.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 pb-4 border-b last:border-b-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 flex items-start gap-4">
              <FaTruck className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Delivery Information</h3>
                <p className="text-gray-600 text-sm">
                  Your order is on its way! Our delivery partner will contact you before delivery.
                  Track your package in real-time for updates.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
