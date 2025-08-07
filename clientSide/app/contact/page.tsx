// export default  function Contact (){
//      return  (
//         <>
//               <h1>This  is contact page</h1>
//            </>
//      )  
// }



"use client"

import type React from "react"
import { useState } from "react"
// import Header from "../components/Header"
// import Footer from "../components/Footer"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", subject: "", category: "", message: "" })
    alert("Thank you for your message! We'll get back to you soon.")
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* <Header /> */}
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-100 via-blue-50 to-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're here to help! Get in touch with our team for any questions or support.
            </p>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="border rounded-lg p-6 shadow-sm">
                  <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Name *</label>
                        <input type="text" required value={formData.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="Your full name" className="w-full border rounded px-4 py-2" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Email *</label>
                        <input type="email" required value={formData.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="your.email@example.com" className="w-full border rounded px-4 py-2" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Subject *</label>
                        <input type="text" required value={formData.subject} onChange={(e) => handleChange("subject", e.target.value)} placeholder="What is this about?" className="w-full border rounded px-4 py-2" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <select value={formData.category} onChange={(e) => handleChange("category", e.target.value)} className="w-full border rounded px-4 py-2">
                          <option value="">Select a category</option>
                          <option value="general">General Inquiry</option>
                          <option value="support">Customer Support</option>
                          <option value="orders">Order Issues</option>
                          <option value="returns">Returns & Refunds</option>
                          <option value="technical">Technical Support</option>
                          <option value="partnership">Partnership</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Message *</label>
                      <textarea required rows={6} value={formData.message} onChange={(e) => handleChange("message", e.target.value)} placeholder="Tell us how we can help you..." className="w-full border rounded px-4 py-2"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 flex items-center justify-center">
                      <Send className="h-4 w-4 mr-2" /> Send Message
                    </button>
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <Mail className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Email</h4>
                        <p className="text-sm text-gray-600">support@ecoshop.com</p>
                        <p className="text-sm text-gray-600">sales@ecoshop.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Phone</h4>
                        <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
                        <p className="text-sm text-gray-600">+1 (555) 987-6543</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Address</h4>
                        <p className="text-sm text-gray-600">123 Commerce Street<br />Suite 100<br />New York, NY 10001</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">Business Hours</h4>
                        <p className="text-sm text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM</p>
                        <p className="text-sm text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
                        <p className="text-sm text-gray-600">Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Quick Help</h3>
                  <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                    <li>Order tracking and status</li>
                    <li>Return and refund policy</li>
                    <li>Shipping information</li>
                    <li>Product availability</li>
                  </ul>
                  <button className="mt-4 w-full border border-gray-300 py-2 px-4 rounded hover:bg-gray-100">View FAQ</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Response Time */}
        <section className="py-12 bg-gray-100">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-2xl font-bold mb-4">We're Here to Help</h2>
            <p className="text-gray-600 mb-6">Our customer support team typically responds within 24 hours during business days. For urgent matters, please call us directly.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-2xl font-bold text-blue-600 mb-1">&lt; 24h</div>
                <div className="text-sm text-gray-600">Email Response</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600 mb-1">&lt; 2min</div>
                <div className="text-sm text-gray-600">Phone Response</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
                <div className="text-sm text-gray-600">Online Support</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </div>
  )
}
