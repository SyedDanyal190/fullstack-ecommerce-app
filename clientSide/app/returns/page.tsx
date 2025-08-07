
import { RotateCcw, Package, CreditCard, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

export default function ReturnsPage() {
  const returnSteps = [
    {
      step: 1,
      title: "Initiate Return",
      description: "Log into your account and select the item you want to return",
      icon: Package,
    },
    {
      step: 2,
      title: "Print Label",
      description: "Download and print the prepaid return shipping label",
      icon: RotateCcw,
    },
    {
      step: 3,
      title: "Pack & Ship",
      description: "Pack the item securely and drop it off at any authorized location",
      icon: Package,
    },
    {
      step: 4,
      title: "Get Refund",
      description: "Receive your refund within 5-7 business days after we receive the item",
      icon: CreditCard,
    },
  ]

  const returnableItems = [
    {
      category: "Returnable",
      icon: CheckCircle,
      color: "text-green-600",
      items: [
        "Clothing and accessories (with tags)",
        "Electronics in original packaging",
        "Home goods and furniture",
        "Books and media",
        "Unopened beauty products",
        "Unused sporting goods",
      ],
    },
    {
      category: "Non-Returnable",
      icon: XCircle,
      color: "text-red-600",
      items: [
        "Personalized or custom items",
        "Perishable goods",
        "Opened beauty/health products",
        "Digital downloads",
        "Gift cards",
        "Final sale items",
      ],
    },
    {
      category: "Special Conditions",
      icon: AlertCircle,
      color: "text-yellow-600",
      items: [
        "Large appliances (special pickup required)",
        "Mattresses (within 100 nights)",
        "Electronics (within 15 days)",
        "Jewelry (with certificate)",
        "Watches (with warranty card)",
        "Automotive parts (unused only)",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
   
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Returns & Refunds</h1>
            <p className="text-xl text-gray-500">Easy returns with our 30-day satisfaction guarantee</p>
          </div>

          <div className="mb-12 border rounded-lg shadow-sm">
            <div className="flex items-center gap-2 p-6 border-b">
              <RotateCcw className="h-6 w-6 text-blue-600" />
              <h2 className="text-lg font-semibold">Our Return Policy</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">30-Day Window</h3>
                <p className="text-sm text-gray-500">Return items within 30 days of delivery for a full refund</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Free Returns</h3>
                <p className="text-sm text-gray-500">We provide prepaid return labels for most items</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Quick Refunds</h3>
                <p className="text-sm text-gray-500">Refunds processed within 5-7 business days</p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">How to Return an Item</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {returnSteps.map((step) => (
                <div key={step.step} className="border rounded-lg shadow-sm text-center p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 border rounded text-xs text-gray-700">Step {step.step}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12 bg-blue-50 border rounded-lg p-8 text-center">
            <h3 className="text-xl font-semibold mb-2">Ready to return an item?</h3>
            <p className="text-gray-500 mb-6">Log into your account to start the return process</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium">Start Return Process</button>
              <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium">View My Orders</button>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Return Eligibility</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {returnableItems.map((category, index) => (
                <div key={index} className="border rounded-lg shadow-sm">
                  <div className={`flex items-center gap-2 p-6 border-b ${category.color}`}>
                    <category.icon className="h-5 w-5" />
                    <h3 className="font-semibold">{category.category}</h3>
                  </div>
                  <ul className="p-6 space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-sm flex items-start gap-2 text-gray-700">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 ${category.color === "text-green-600" ? "bg-green-600" : category.color === "text-red-600" ? "bg-red-600" : "bg-yellow-600"}`}></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
<div className="text-center text-muted-foreground my-8">
  <p>Refund Info, FAQs, and Contact sections coming soon...</p>
</div>

        </div>
      </main>
  
    </div>
  )
}
