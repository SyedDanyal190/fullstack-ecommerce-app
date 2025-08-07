"use client"

import { useState } from "react"

import { User, MapPin, CreditCard, Bell, Shield, Camera, Save, Plus, Trash2 } from "lucide-react"

export default function ProfilePage() {
  const [user, setUser] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1990-01-15",
    avatar: "/placeholder.svg?height=120&width=120",
    memberSince: "January 2024",
    loyaltyLevel: "Gold",
  })

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "John Doe",
      street: "123 Main Street",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
      isDefault: true,
    },
    {
      id: 2,
      type: "Work",
      name: "John Doe",
      street: "456 Business Ave",
      city: "New York",
      state: "NY",
      zipCode: "10002",
      country: "United States",
      isDefault: false,
    },
  ])

  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: "Visa",
      last4: "4242",
      expiryMonth: "12",
      expiryYear: "2025",
      isDefault: true,
    },
    {
      id: 2,
      type: "Mastercard",
      last4: "8888",
      expiryMonth: "06",
      expiryYear: "2026",
      isDefault: false,
    },
  ])

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotionalEmails: false,
    newProductAlerts: true,
    priceDropAlerts: true,
    newsletterSubscription: true,
  })

  const handleSaveProfile = () => {
    console.log("Profile saved:", user)
  }

  const handleNotificationChange = (key: any, value: any) => {
    setNotifications((prev) => ({ ...prev, [key]: value }))
  }

  return <div className="min-h-screen bg-gray-100">
 
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <img
              src={user.avatar || "/placeholder.svg"}
              alt={`${user.firstName} ${user.lastName}`}
              className="rounded-full w-24 h-24 object-cover"
            />
            <button className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
            <p className="text-gray-500">Member since {user.memberSince}</p>
            <span className="inline-block mt-2 px-2 py-1 bg-yellow-300 text-yellow-900 text-xs rounded">
              {user.loyaltyLevel} Member
            </span>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-4 gap-2 border-b mb-6">
            <button className="py-2 px-4 border-b-2 border-blue-600 font-semibold">Personal Info</button>
            <button className="py-2 px-4 text-gray-500">Addresses</button>
            <button className="py-2 px-4 text-gray-500">Payment Methods</button>
            <button className="py-2 px-4 text-gray-500">Preferences</button>
          </div>

          <div className="bg-white shadow rounded p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input type="text" value={user.firstName} onChange={(e) => setUser({ ...user, firstName: e.target.value })} className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input type="text" value={user.lastName} onChange={(e) => setUser({ ...user, lastName: e.target.value })} className="w-full border p-2 rounded" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input type="email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input type="text" value={user.phone} onChange={(e) => setUser({ ...user, phone: e.target.value })} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date of Birth</label>
              <input type="date" value={user.dateOfBirth} onChange={(e) => setUser({ ...user, dateOfBirth: e.target.value })} className="w-full border p-2 rounded" />
            </div>
            <button onClick={handleSaveProfile} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center">
              <Save className="h-4 w-4 mr-2" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </main>
   
  </div>
} 
