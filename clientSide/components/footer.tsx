import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-bold text-xl text-gray-800">EcoShop</span>
            </div>
            <p className="text-sm text-gray-600">
              Your trusted online shopping destination for quality products at amazing prices.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-pink-600">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-600 hover:text-green-600">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/" className="block text-gray-600 hover:text-blue-600">Home</Link>
              <Link href="/products" className="block text-gray-600 hover:text-blue-600">Products</Link>
              <Link href="/categories" className="block text-gray-600 hover:text-blue-600">Categories</Link>
              <Link href="/about" className="block text-gray-600 hover:text-blue-600">About Us</Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Customer Service</h3>
            <div className="space-y-2 text-sm">
              <Link href="/contact" className="block text-gray-600 hover:text-blue-600">Contact Us</Link>
              <Link href="/shipping" className="block text-gray-600 hover:text-blue-600">Shipping Info</Link>
              <Link href="/returns" className="block text-gray-600 hover:text-blue-600">Returns</Link>
              <Link href="/faq" className="block text-gray-600 hover:text-blue-600">FAQ</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800">Stay Updated</h3>
            <p className="text-sm text-gray-600">
              Subscribe to our newsletter for the latest deals and updates.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-white"
              />
              <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2024 EcoShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
