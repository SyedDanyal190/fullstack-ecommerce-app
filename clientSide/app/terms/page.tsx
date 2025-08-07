"use client"


import { FileText, Scale, ShoppingCart, CreditCard, Truck, RotateCcw } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
     
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Scale className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-500">
              Please read these terms carefully before using our services.
            </p>
            <p className="text-sm text-gray-400 mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            {/* Section Block */}
            {[
              {
                icon: <FileText className="h-5 w-5" />, title: "Agreement to Terms",
                content: (
                  <p className="text-sm text-gray-500">
                    By accessing and using EcoShop's website and services, you accept and agree to be bound by the terms
                    and provision of this agreement. If you do not agree to abide by the above, please do not use this
                    service.
                  </p>
                )
              },
              {
                title: "Use License",
                content: (
                  <>
                    <p className="text-sm text-gray-500">
                      Permission is granted to temporarily download one copy of the materials on EcoShop's website for
                      personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of
                      title, and under this license you may not:
                    </p>
                    <ul className="text-sm text-gray-500 list-disc pl-5 space-y-1">
                      <li>Modify or copy the materials</li>
                      <li>Use the materials for any commercial purpose or for any public display</li>
                      <li>Attempt to reverse engineer any software contained on the website</li>
                      <li>Remove any copyright or other proprietary notations from the materials</li>
                    </ul>
                    <p className="text-sm text-gray-500">
                      This license shall automatically terminate if you violate any of these restrictions and may be
                      terminated by EcoShop at any time.
                    </p>
                  </>
                )
              },
              // Additional sections like Account Terms, Orders and Payments, etc.
            ].map(({ icon, title, content }, idx) => (
              <div key={idx} className="border rounded-lg p-6">
                {title && (
                  <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
                    {icon} {title}
                  </h2>
                )}
                <div>{content}</div>
              </div>
            ))}

            {/* Contact Section Example */}
            <div className="border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
              <p className="text-sm text-gray-500 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p>Email: legal@ecoshop.com</p>
                <p>Phone: +1 (555) 123-4567</p>
                <p>Address: 123 Commerce Street, Suite 100, New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    
    </div>
  )
}
