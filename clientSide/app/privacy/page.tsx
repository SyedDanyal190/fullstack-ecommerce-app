
import { Shield, Eye, Lock, Users, Mail, Phone } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
   
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-gray-500 mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            {/* Section Template */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="h-5 w-5 text-green-600" />
                <h2 className="text-lg font-semibold">Introduction</h2>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                EcoShop ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
              <p className="text-sm text-gray-600">
                By using our website, you consent to the data practices described in this policy. If you do not agree with the practices described in this policy, please do not use our website.
              </p>
            </div>

            {/* Repeat this section block pattern for each Card in the original layout */}

            {/* Contact Us */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold">Contact Us</h2>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-green-600" />
                  <span className="text-sm">privacy@ecoshop.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-green-600" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="text-sm text-gray-600">
                  EcoShop Privacy Team<br />
                  123 Commerce Street, Suite 100<br />
                  New York, NY 10001
                </div>
              </div>
            </div>

            {/* Add more sections as needed following this structure */}

          </div>
        </div>
      </main>
  
    </div>
  )
}