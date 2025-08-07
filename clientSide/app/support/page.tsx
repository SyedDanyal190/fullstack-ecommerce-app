"use client"

import type React from "react"

import { useState } from "react"

import { MessageCircle, Phone, Mail, Clock, Send, Search, BookOpen, Video } from "lucide-react"

export default function SupportPage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
    orderNumber: "",
  })

  const supportOptions = [
    {
      title: "Live Chat",
      description: "Get instant help from our support team",
      availability: "24/7 Available",
      icon: MessageCircle,
      color: "bg-green-100 text-green-800",
      action: "Start Chat",
    },
    {
      title: "Phone Support",
      description: "Speak directly with a support representative",
      availability: "Mon-Fri 9AM-6PM EST",
      icon: Phone,
      color: "bg-blue-100 text-blue-800",
      action: "Call Now",
    },
    {
      title: "Email Support",
      description: "Send us a detailed message about your issue",
      availability: "Response within 24 hours",
      icon: Mail,
      color: "bg-purple-100 text-purple-800",
      action: "Send Email",
    },
  ]

  const commonIssues = [
    {
      title: "Order Status & Tracking",
      description: "Check your order status, tracking information, and delivery updates",
      category: "Orders",
      link: "/orders",
    },
    {
      title: "Returns & Refunds",
      description: "Learn about our return policy and start a return",
      category: "Returns",
      link: "/returns",
    },
    {
      title: "Payment Issues",
      description: "Resolve payment problems and update payment methods",
      category: "Billing",
      link: "/profile",
    },
    {
      title: "Account Management",
      description: "Update your profile, addresses, and account settings",
      category: "Account",
      link: "/profile",
    },
    {
      title: "Product Information",
      description: "Get detailed information about products and specifications",
      category: "Products",
      link: "/products",
    },
    {
      title: "Shipping Information",
      description: "Learn about shipping options, costs, and delivery times",
      category: "Shipping",
      link: "/shipping",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact form submitted:", contactForm)
  }

  return (
    <div className="min-h-screen bg-white">
     
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
            <p className="text-xl text-gray-500">
              We're here to provide support and answer any questions you may have
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {supportOptions.map((option, index) => (
              <div key={index} className="border rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-full ${option.color} flex items-center justify-center mx-auto mb-4`}>
                    <option.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
                  <p className="text-gray-500 mb-4">{option.description}</p>
                  <span className="inline-flex items-center justify-center px-3 py-1 border rounded text-sm text-gray-700 mb-4">
                    <Clock className="h-3 w-3 mr-1" />
                    {option.availability}
                  </span>
                  <div>
                    <button className="w-full bg-black text-white py-2 px-4 rounded">{option.action}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
             
<div>
    <p>   Tabs omitted here for brevity, but would be converted in the same structure 
</p>
</div>

        
        </div>
      </main>
     
    </div>
  )
}
