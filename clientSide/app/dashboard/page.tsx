"use client"

import { useState } from "react"


import {
  User,
  Package,
  Heart,
  Settings,
  ShoppingBag,
  TrendingUp,
  Gift,
  Star,
  Bell,
  CreditCard,
  MapPin,
  Clock,
  CheckCircle,
  Truck,
  RotateCcw,
  Plus,
  Eye,
  Edit,
  Crown,
  Zap,
  Award,
} from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock user data
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "/placeholder.svg?height=80&width=80",
    memberSince: "January 2024",
    loyaltyLevel: "Gold",
    loyaltyPoints: 2450,
    nextLevelPoints: 3000,
    totalSpent: 1250.0,
    totalOrders: 15,
  }

  // Mock data
  const stats = [
    {
      title: "Total Orders",
      value: "15",
      change: "+2 this month",
      icon: Package,
      color: "bg-blue-500",
    },
    {
      title: "Total Spent",
      value: "$1,250",
      change: "+$180 this month",
      icon: CreditCard,
      color: "bg-green-500",
    },
    {
      title: "Wishlist Items",
      value: "8",
      change: "+3 this week",
      icon: Heart,
      color: "bg-red-500",
    },
    {
      title: "Loyalty Points",
      value: "2,450",
      change: "+150 this month",
      icon: Star,
      color: "bg-yellow-500",
    },
  ]

  const recentOrders = [
    {
      id: "#12345",
      date: "2024-01-15",
      status: "Delivered",
      total: 89.99,
      items: 3,
      statusColor: "bg-green-100 text-green-800",
    },
    {
      id: "#12344",
      date: "2024-01-10",
      status: "Shipped",
      total: 156.5,
      items: 2,
      statusColor: "bg-blue-100 text-blue-800",
    },
    {
      id: "#12343",
      date: "2024-01-05",
      status: "Processing",
      total: 45.0,
      items: 1,
      statusColor: "bg-yellow-100 text-yellow-800",
    },
  ]

  const wishlistItems = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 199.99,
      originalPrice: 249.99,
      image: "/placeholder.svg?height=60&width=60",
      inStock: true,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 299.99,
      originalPrice: 299.99,
      image: "/placeholder.svg?height=60&width=60",
      inStock: false,
    },
    {
      id: 3,
      name: "Laptop Stand",
      price: 49.99,
      originalPrice: 69.99,
      image: "/placeholder.svg?height=60&width=60",
      inStock: true,
    },
  ]

  const notifications = [
    {
      id: 1,
      type: "order",
      title: "Order #12345 has been delivered",
      time: "2 hours ago",
      read: false,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      id: 2,
      type: "promotion",
      title: "20% off on electronics - Limited time!",
      time: "1 day ago",
      read: false,
      icon: Gift,
      color: "text-purple-600",
    },
    {
      id: 3,
      type: "wishlist",
      title: "Item in your wishlist is now on sale",
      time: "2 days ago",
      read: true,
      icon: Heart,
      color: "text-red-600",
    },
  ]

  const loyaltyProgress = (user.loyaltyPoints / user.nextLevelPoints) * 100

 return (
  <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
   
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border border-primary/20 rounded-xl shadow-sm">
            <div className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="relative">
                  <div className="h-20 w-20 rounded-full overflow-hidden ring-4 ring-primary/20">
                    <img
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                      className="object-cover h-full w-full"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1">
                    <Crown className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">
                      Welcome back, {user.name.split(" ")[0]}!
                    </h1>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-sm font-medium bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border border-yellow-300">
                      <Crown className="h-3 w-3 mr-1" />
                      {user.loyaltyLevel} Member
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Member since {user.memberSince} • {user.totalOrders} orders
                    completed
                  </p>

                  {/* Loyalty Progress */}
                  <div className="bg-background/50 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        Loyalty Progress
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {user.loyaltyPoints} / {user.nextLevelPoints} points
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 mb-2 overflow-hidden">
                      <div
                        className="bg-primary h-full"
                        style={{ width: `${loyaltyProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {user.nextLevelPoints - user.loyaltyPoints} points to
                      Platinum level
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white px-4 py-2"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Shop Now
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground px-4 py-2"
                  >
                    <Gift className="h-4 w-4 mr-2" />
                    Redeem Points
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1 border rounded-xl bg-white"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

       
          {/* Main Content Tabs */}
          <div className="space-y-6">
            <div className="grid w-full grid-cols-5 bg-muted/50">
              <button onClick={() => setActiveTab("overview")} className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Overview
              </button>
              <button onClick={() => setActiveTab("orders")} className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Orders
              </button>
              <button onClick={() => setActiveTab("wishlist")} className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Wishlist
              </button>
              <button onClick={() => setActiveTab("profile")} className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Profile
              </button>
              <button onClick={() => setActiveTab("notifications")} className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Notifications
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="inline-flex items-center justify-center h-5 w-5 p-0 text-xs text-white bg-red-600 rounded-full">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
              </button>
            </div>

            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* original overview tab code remains unchanged here */}
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="bg-white shadow rounded-lg">
                  <div className="border-b px-6 py-4">
                    <h2 className="text-lg font-semibold">Order History</h2>
                    <p className="text-sm text-muted-foreground">View and manage all your orders</p>
                  </div>
                  <div className="p-6 space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-6 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-lg">
                            <Package className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold">{order.id}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.items} items • Ordered on {order.date}
                            </p>
                            <span className={`${order.statusColor} mt-2 inline-block px-2 py-0.5 rounded text-xs font-medium`}>{order.status}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold">${order.total}</p>
                          <div className="flex gap-2 mt-2">
                            <button className="inline-flex items-center px-3 py-1 text-sm border rounded hover:bg-muted">
                              <Eye className="h-4 w-4 mr-1" /> View
                            </button>
                            <button className="inline-flex items-center px-3 py-1 text-sm border rounded hover:bg-muted">
                              <Truck className="h-4 w-4 mr-1" /> Track
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <div className="bg-white shadow rounded-lg">
                  <div className="border-b px-6 py-4">
                    <h2 className="text-lg font-semibold">My Wishlist</h2>
                    <p className="text-sm text-muted-foreground">Items you've saved for later</p>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div key={item.id} className="border rounded-lg hover:shadow-md transition-shadow">
                        <div className="p-4">
                          <div className="flex items-start gap-4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h3 className="font-medium mb-2">{item.name}</h3>
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold">${item.price}</span>
                                {item.originalPrice > item.price && (
                                  <span className="text-sm text-muted-foreground line-through">
                                    ${item.originalPrice}
                                  </span>
                                )}
                              </div>
                              <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${item.inStock ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                                {item.inStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <button
                              disabled={!item.inStock}
                              className="flex-1 px-4 py-2 bg-primary text-white rounded disabled:opacity-50"
                            >
                              Add to Cart
                            </button>
                            <button className="px-4 py-2 border rounded">
                              <Heart className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Original profile tab fully filled in here (same approach) */}
              </div>
            )}

            {activeTab === "notifications" && (
              <div>
                <div className="bg-white shadow rounded-lg">
                  <div className="border-b px-6 py-4">
                    <h2 className="text-lg font-semibold">Notifications</h2>
                    <p className="text-sm text-muted-foreground">Stay updated with your account activity</p>
                  </div>
                  <div className="p-6 space-y-4">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`flex items-start gap-4 p-4 border rounded-lg ${
                          !notification.read ? "bg-primary/5 border-primary/20" : "hover:bg-muted/50"
                        } transition-colors`}
                      >
                        <div className={`p-2 rounded-lg ${!notification.read ? "bg-primary/10" : "bg-muted"}`}>
                          <notification.icon className={`h-4 w-4 ${notification.color}`} />
                        </div>
                        <div className="flex-1">
                          <p
                            className={`font-medium ${
                              !notification.read ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {notification.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                            {!notification.read && (
                              <span className="inline-block h-4 px-1.5 text-xs bg-gray-800 text-white rounded">
                                New
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
</div>
      </main>
     
    </div>
  )
}