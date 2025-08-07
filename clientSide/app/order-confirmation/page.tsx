"use client"

import { useEffect, useState } from "react"

import Link from "next/link"
import {
  CheckCircle,
  Package,
  Truck,
  Mail,
  Download,
  ArrowRight
} from "lucide-react"

export default function OrderConfirmationPage() {
  const [orderDetails] = useState({
    orderNumber: "ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    date: new Date().toLocaleDateString(),
    email: "john.doe@example.com",
    total: 327.99,
    items: [
      {
        id: "1",
        name: "Wireless Bluetooth Headphones",
        price: 199.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80"
      },
      {
        id: "2",
        name: "Smart Fitness Watch",
        price: 99.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80"
      }
    ],
    shippingAddress: {
      name: "John Doe",
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zip: "10001"
    },
    estimatedDelivery: "3-5 business days"
  })

  useEffect(() => {
    console.log("Sending confirmation email to:", orderDetails.email)
  }, [orderDetails.email])

  return (
    <div className="min-h-screen bg-white">

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
            <p className="text-xl text-gray-500 mb-2">Thank you for your purchase. Your order has been successfully placed.</p>
            <p className="text-gray-500">Order #{orderDetails.orderNumber} • Placed on {orderDetails.date}</p>
          </div>

          <div className="bg-gray-50 border rounded-lg mb-8 p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Package className="h-5 w-5" /> Order Status
            </h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">✓</div>
                  <span className="ml-2 font-medium">Order Placed</span>
                </div>
                <div className="w-16 h-0.5 bg-gray-300"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">2</div>
                  <span className="ml-2 text-gray-500">Processing</span>
                </div>
                <div className="w-16 h-0.5 bg-gray-300"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">3</div>
                  <span className="ml-2 text-gray-500">Shipped</span>
                </div>
                <div className="w-16 h-0.5 bg-gray-300"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">4</div>
                  <span className="ml-2 text-gray-500">Delivered</span>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Estimated Delivery: {orderDetails.estimatedDelivery}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">We'll send you tracking information once your order ships.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Order Details</h2>
                <div className="space-y-4">
                  {orderDetails.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-medium">${item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                <div className="text-sm">
                  <p className="font-medium">{orderDetails.shippingAddress.name}</p>
                  <p>{orderDetails.shippingAddress.address}</p>
                  <p>
                    {orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state} {orderDetails.shippingAddress.zip}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${(orderDetails.total / 1.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${(orderDetails.total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${orderDetails.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div className="border rounded-lg p-6">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
                  <Mail className="h-5 w-5" /> Confirmation Email
                </h2>
                <p className="text-sm text-gray-500 mb-4">A confirmation email has been sent to:</p>
                <p className="font-medium mb-2">{orderDetails.email}</p>
                <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs mb-4">Email Sent</span>
                <p className="text-xs text-gray-500">Check your spam folder if you don't see it in your inbox.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="inline-flex items-center justify-center px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
              View Order History
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
            <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded text-sm">
              <Download className="h-4 w-4 mr-2" /> Download Receipt
            </button>
            <Link href="/products" className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded text-sm">
              Continue Shopping
            </Link>
          </div>

          <div className="mt-12 text-center">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-gray-500 mb-4">If you have any questions about your order, we're here to help.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="px-4 py-2 border rounded text-sm hover:bg-gray-100">Contact Support</Link>
              <Link href="/faq" className="px-4 py-2 border rounded text-sm hover:bg-gray-100">View FAQ</Link>
            </div>
          </div>
        </div>
      </main>
      
    </div>
  )
}
