"use client"


import { Truck, Clock, Globe, Shield, Package, MapPin } from "lucide-react"

export default function ShippingPage() {
  const shippingOptions = [
    {
      name: "Standard Shipping",
      time: "3-5 Business Days",
      cost: "Free on orders $50+",
      description: "Our most popular shipping option with reliable delivery times.",
      icon: Package,
    },
    {
      name: "Express Shipping",
      time: "1-2 Business Days",
      cost: "$9.99",
      description: "Fast delivery for when you need your items quickly.",
      icon: Truck,
    },
    {
      name: "Overnight Shipping",
      time: "Next Business Day",
      cost: "$19.99",
      description: "Get your order the next business day by 6 PM.",
      icon: Clock,
    },
    {
      name: "International Shipping",
      time: "7-14 Business Days",
      cost: "Varies by location",
      description: "We ship to over 50 countries worldwide.",
      icon: Globe,
    },
  ]

  const shippingZones = [
    {
      zone: "Zone 1 - Local",
      regions: ["Same city/metropolitan area"],
      time: "1-2 business days",
      cost: "$4.99",
    },
    {
      zone: "Zone 2 - Regional",
      regions: ["Same state/province"],
      time: "2-3 business days",
      cost: "$6.99",
    },
    {
      zone: "Zone 3 - National",
      regions: ["Same country"],
      time: "3-5 business days",
      cost: "$8.99",
    },
    {
      zone: "Zone 4 - International",
      regions: ["Other countries"],
      time: "7-14 business days",
      cost: "$15.99+",
    },
  ]

  return (
    <div className="min-h-screen bg-white text-black">
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Shipping Information</h1>
            <p className="text-xl text-gray-600">
              Fast, reliable shipping options to get your orders delivered safely
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Shipping Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {shippingOptions.map((option, index) => (
                <div key={index} className="border rounded-lg shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <option.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 font-semibold">
                        {option.name}
                        {option.name === "Standard Shipping" && (
                          <span className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded-full">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">{option.time}</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Cost:</span>
                      <span className="font-semibold text-blue-600">{option.cost}</span>
                    </div>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Shipping Zones & Rates</h2>
            <div className="overflow-x-auto border rounded-lg">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 font-semibold">Zone</th>
                    <th className="p-4 font-semibold">Regions</th>
                    <th className="p-4 font-semibold">Delivery Time</th>
                    <th className="p-4 font-semibold">Starting Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {shippingZones.map((zone, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-4 font-medium">{zone.zone}</td>
                      <td className="p-4 text-gray-600">{zone.regions.join(", ")}</td>
                      <td className="p-4">{zone.time}</td>
                      <td className="p-4 font-semibold text-blue-600">{zone.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-green-600" />
                <h3 className="text-lg font-semibold">Shipping Protection</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Package Insurance</p>
                    <p className="text-sm text-gray-600">
                      All orders are insured against loss or damage during transit
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Tracking Included</p>
                    <p className="text-sm text-gray-600">
                      Real-time tracking for all shipments with email updates
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Secure Packaging</p>
                    <p className="text-sm text-gray-600">
                      Professional packaging to ensure items arrive safely
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold">Delivery Information</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Address Verification</p>
                    <p className="text-sm text-gray-600">
                      We verify all addresses to prevent delivery issues
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Delivery Attempts</p>
                    <p className="text-sm text-gray-600">
                      Up to 3 delivery attempts before returning to depot
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Safe Drop-off</p>
                    <p className="text-sm text-gray-600">
                      Secure delivery to your doorstep or designated safe place
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Important Shipping Notes</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Processing Time</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Orders placed before 2 PM EST ship the same day</li>
                  <li>• Custom or personalized items may take 1-3 additional days</li>
                  <li>• Large items may require special handling and extra time</li>
                  <li>• Holiday seasons may extend processing times</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Delivery Requirements</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Someone must be available to receive the package</li>
                  <li>• Valid ID may be required for high-value items</li>
                  <li>• Apartment deliveries require buzzer/unit numbers</li>
                  <li>• Business deliveries only during business hours</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-8 text-center mt-8">
            <h3 className="text-xl font-semibold mb-2">Questions about shipping?</h3>
            <p className="text-gray-600 mb-6">
              Our customer service team is here to help with any shipping questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <div>
                <p className="font-medium">Email Support</p>
                <p className="text-sm text-gray-600">shipping@ecoshop.com</p>
              </div>
              <div>
                <p className="font-medium">Phone Support</p>
                <p className="text-sm text-gray-600">1-800-ECOSHOP</p>
              </div>
              <div>
                <p className="font-medium">Live Chat</p>
                <p className="text-sm text-gray-600">Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </main>
     
    </div>
  )
}
