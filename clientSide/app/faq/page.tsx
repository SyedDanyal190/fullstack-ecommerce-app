"use client"

import { useState } from "react"

import { Search, ChevronDown, ChevronUp, HelpCircle, Package, CreditCard, RotateCcw } from "lucide-react"

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openItems, setOpenItems] = useState<string[]>([])

  const faqCategories = [
    {
      id: "orders",
      title: "Orders & Shipping",
      icon: Package,
      color: "bg-blue-100 text-blue-800",
      faqs: [
        {
          id: "order-1",
          question: "How can I track my order?",
          answer:
            "You can track your order by logging into your account and visiting the 'Orders' section. You'll find tracking information and real-time updates on your order status. We also send tracking emails with direct links to track your package.",
        },
        {
          id: "order-2",
          question: "How long does shipping take?",
          answer:
            "Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days. International shipping may take 7-14 business days depending on your location. You'll receive an estimated delivery date when you place your order.",
        },
        {
          id: "order-3",
          question: "Can I change or cancel my order?",
          answer:
            "You can modify or cancel your order within 1 hour of placing it. After that, if the order hasn't shipped yet, please contact our customer service team immediately. Once shipped, orders cannot be cancelled but can be returned.",
        },
        {
          id: "order-4",
          question: "Do you offer international shipping?",
          answer:
            "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. Customs duties and taxes may apply and are the responsibility of the customer.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payment & Billing",
      icon: CreditCard,
      color: "bg-green-100 text-green-800",
      faqs: [
        {
          id: "payment-1",
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through encrypted connections.",
        },
        {
          id: "payment-2",
          question: "Is my payment information secure?",
          answer:
            "We use industry-standard SSL encryption and comply with PCI DSS standards. We never store your complete credit card information on our servers. All transactions are processed through secure payment gateways.",
        },
        {
          id: "payment-3",
          question: "Can I get a refund?",
          answer:
            "Yes, we offer full refunds within 30 days of purchase for unused items in original condition. Refunds are processed to the original payment method within 5-7 business days after we receive the returned item.",
        },
        {
          id: "payment-4",
          question: "Do you offer payment plans?",
          answer:
            "Yes, we partner with Klarna and Afterpay to offer buy-now-pay-later options. You can split your purchase into 4 interest-free payments or choose longer payment plans with competitive rates.",
        },
      ],
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      icon: RotateCcw,
      color: "bg-purple-100 text-purple-800",
      faqs: [
        {
          id: "return-1",
          question: "What is your return policy?",
          answer:
            "We offer a 30-day return policy for most items. Items must be unused, in original packaging, and in the same condition as received. Some items like personalized products or perishables cannot be returned.",
        },
        {
          id: "return-2",
          question: "How do I return an item?",
          answer:
            "Log into your account, go to 'Orders', find the item you want to return, and click 'Return Item'. Print the prepaid return label and drop off the package at any authorized shipping location.",
        },
        {
          id: "return-3",
          question: "Who pays for return shipping?",
          answer:
            "We provide free return shipping for defective items or our mistakes. For other returns, a small return shipping fee may apply, which will be deducted from your refund.",
        },
        {
          id: "return-4",
          question: "Can I exchange an item instead of returning it?",
          answer:
            "Yes! During the return process, you can choose to exchange for a different size, color, or similar item. If there's a price difference, we'll charge or refund the difference accordingly.",
        },
      ],
    },
    {
      id: "account",
      title: "Account & Support",
      icon: HelpCircle,
      color: "bg-orange-100 text-orange-800",
      faqs: [
        {
          id: "account-1",
          question: "How do I create an account?",
          answer:
            "Click 'Sign Up' in the top right corner, enter your email and create a password. You can also sign up using your Google or Facebook account for faster registration.",
        },
        {
          id: "account-2",
          question: "I forgot my password. What should I do?",
          answer:
            "Click 'Forgot Password' on the login page and enter your email address. We'll send you a secure link to reset your password. The link expires after 24 hours for security.",
        },
        {
          id: "account-3",
          question: "How do I update my account information?",
          answer:
            "Log into your account and go to 'Profile' or 'Account Settings'. You can update your personal information, shipping addresses, payment methods, and communication preferences.",
        },
        {
          id: "account-4",
          question: "How can I contact customer support?",
          answer:
            "You can reach us through live chat (available 24/7), email at support@ecoshop.com, or phone at 1-800-ECOSHOP. We typically respond to emails within 24 hours.",
        },
      ],
    },
  ]

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const filteredFAQs = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.faqs.length > 0)

  return (
    <div className="min-h-screen bg-white text-black">
    
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 mb-8">
              Find answers to common questions about shopping, orders, and our services
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="search"
                placeholder="Search FAQs..."
                className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-8">
            {filteredFAQs.map((category) => (
              <div key={category.id} className="border rounded-lg shadow-sm">
                <div className="flex items-center gap-3 p-4 border-b">
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold">{category.title}</h2>
                  <span className="ml-auto text-sm bg-gray-200 text-gray-800 rounded-full px-2 py-1">{category.faqs.length}</span>
                </div>
                <div className="p-4 space-y-4">
                  {category.faqs.map((faq) => (
                    <div key={faq.id} className="border rounded-lg">
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-100"
                      >
                        <span className="font-medium">{faq.question}</span>
                        {openItems.includes(faq.id) ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                      {openItems.includes(faq.id) && (
                        <div className="px-4 pb-4 text-gray-600">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border rounded-lg p-8 text-center">
            <HelpCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
            <p className="text-gray-600 mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md">Start Live Chat</button>
              <button className="border border-gray-300 px-4 py-2 rounded-md">Email Support</button>
              <button className="border border-gray-300 px-4 py-2 rounded-md">Call Us: 1-800-ECOSHOP</button>
            </div>
          </div>
        </div>
      </main>
     
    </div>
  )
}
