"use client"

import { useState } from "react"

import { Search, Package, Eye, Download, Truck, Filter } from "lucide-react"

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  const [orders] = useState([
    {
      id: "ORD-001",
      date: "2024-01-15",
      status: "Delivered",
      total: 199.99,
      items: 3,
      trackingNumber: "1Z999AA1234567890",
      estimatedDelivery: "Delivered",
      products: [{ name: "Wireless Bluetooth Headphones", quantity: 1, price: 199.99 }],
    },
    {
      id: "ORD-002",
      date: "2024-01-10",
      status: "Shipped",
      total: 89.99,
      items: 1,
      trackingNumber: "1Z999AA1234567891",
      estimatedDelivery: "Jan 18, 2024",
      products: [{ name: "Smart Fitness Watch", quantity: 1, price: 89.99 }],
    },
    {
      id: "ORD-003",
      date: "2024-01-05",
      status: "Processing",
      total: 299.99,
      items: 2,
      trackingNumber: null,
      estimatedDelivery: "Jan 20, 2024",
      products: [
        { name: "Professional Camera Lens", quantity: 1, price: 199.99 },
        { name: "Minimalist Desk Lamp", quantity: 1, price: 100.0 },
      ],
    },
    {
      id: "ORD-004",
      date: "2023-12-28",
      status: "Cancelled",
      total: 49.99,
      items: 1,
      trackingNumber: null,
      estimatedDelivery: "Cancelled",
      products: [{ name: "Yoga Mat Pro", quantity: 1, price: 49.99 }],
    },
    {
      id: "ORD-005",
      date: "2023-12-20",
      status: "Delivered",
      total: 159.99,
      items: 1,
      trackingNumber: "1Z999AA1234567892",
      estimatedDelivery: "Delivered",
      products: [{ name: "Designer Sunglasses", quantity: 1, price: 159.99 }],
    },
  ])

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.products.some((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesStatus = statusFilter === "all" || order.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "30days" && new Date(order.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) ||
      (dateFilter === "90days" && new Date(order.date) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
      (dateFilter === "year" && new Date(order.date) > new Date(Date.now() - 365 * 24 * 60 * 60 * 1000))

    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
 
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Order History</h1>
            <p className="text-gray-500">Track and manage all your orders</p>
          </div>

          <div className="mb-8 border rounded-lg p-6 bg-white">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="search"
                  placeholder="Search orders or products..."
                  className="pl-10 pr-3 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex gap-4 w-full md:w-auto">
                <select
                  className="border rounded-md px-4 py-2 w-full md:w-[150px]"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <select
                  className="border rounded-md px-4 py-2 w-full md:w-[150px]"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                >
                  <option value="all">All Time</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="90days">Last 90 Days</option>
                  <option value="year">This Year</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
            <button className="flex items-center gap-2 text-sm border px-3 py-1.5 rounded-md">
              <Filter className="h-4 w-4" />
              More Filters
            </button>
          </div>

          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold text-lg">{order.id}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <p>Order Date: {new Date(order.date).toLocaleDateString()}</p>
                        <p>Items: {order.items}</p>
                        <p>
                          Total: <span className="font-medium text-gray-900">${order.total.toFixed(2)}</span>
                        </p>
                      </div>
                      <div>
                        {order.trackingNumber && <p>Tracking: {order.trackingNumber}</p>}
                        <p>Delivery: {order.estimatedDelivery}</p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="text-sm">
                        {order.products.map((product, index) => (
                          <span key={index}>
                            {product.name}
                            {index < order.products.length - 1 && ", "}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 lg:flex-col">
                    <button className="border px-3 py-1.5 rounded-md text-sm flex items-center gap-2">
                      <Eye className="h-4 w-4" /> View Details
                    </button>
                    {order.status === "Shipped" && (
                      <button className="border px-3 py-1.5 rounded-md text-sm flex items-center gap-2">
                        <Truck className="h-4 w-4" /> Track Package
                      </button>
                    )}
                    {(order.status === "Delivered" || order.status === "Cancelled") && (
                      <button className="border px-3 py-1.5 rounded-md text-sm flex items-center gap-2">
                        <Download className="h-4 w-4" /> Download Receipt
                      </button>
                    )}
                    {order.status === "Processing" && (
                      <button className="border px-3 py-1.5 rounded-md text-sm flex items-center gap-2">
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <div className="border rounded-lg p-12 text-center">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No orders found</h3>
              <p className="text-gray-500 mb-6">
                {searchQuery || statusFilter !== "all" || dateFilter !== "all"
                  ? "Try adjusting your search or filters"
                  : "You haven't placed any orders yet"}
              </p>
              <a
                href="/products"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Start Shopping
              </a>
            </div>
          )}
        </div>
      </main>
      
    </div>
  )
}
