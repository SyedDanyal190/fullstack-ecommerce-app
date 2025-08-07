"use client"

import { useDispatch, useSelector } from "react-redux"
import { clearCart } from "@/redux/cartSlice"
// import Header from "@/components/header"
// import Footer from "@/components/footer"
import CartItem from "@/components/cartItem"
import { ShoppingBag, ArrowLeft, CreditCard } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const dispatch = useDispatch()
  const items = useSelector((state: any) => state.cart.items)
  const total = useSelector((state: any) => state.cart.total)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
       
        <main className="container mx-auto px-4 py-12 text-center">
          <div className="max-w-2xl mx-auto">
            <ShoppingBag className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-gray-500 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link href="/" className="inline-flex items-center px-5 py-3 bg-black text-white rounded-md">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </main>
        
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
     
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold">Shopping Cart</h1>
              <Link href="/" className="inline-flex items-center px-4 py-2 border rounded-md text-sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Continue Shopping
              </Link>
            </div>
            <p className="text-gray-600">
              You have {items.length} {items.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="border rounded-md p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Cart Items</h2>
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-4">
                  {items.map((item: any, index: number) => (
                    <div key={item.id}>
                      <CartItem item={item} />
                      {index < items.length - 1 && <hr className="my-4" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="border rounded-md p-6 space-y-4">
                <h2 className="text-lg font-semibold">Order Summary</h2>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Subtotal ({items.length} items)</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${(total * 0.08).toFixed(2)}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${(total * 1.08).toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-black text-white py-2 rounded-md flex justify-center items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Proceed to Checkout
                  </button>
                  <Link
                    href="/"
                    className="w-full inline-block text-center border py-2 rounded-md text-sm"
                  >
                    Continue Shopping
                  </Link>
                </div>

                <div className="bg-gray-100 rounded-lg p-4 text-sm mt-4">
                  <h4 className="font-medium mb-2">Free Shipping</h4>
                  <p className="text-gray-500">
                    Enjoy free shipping on all orders. Estimated delivery: 3–5 business days.
                  </p>
                </div>
              </div>

              {/* Promo Code */}
              <div className="border rounded-md p-6">
                <h3 className="text-lg font-semibold mb-4">Promo Code</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-1 border px-3 py-2 rounded-md text-sm"
                  />
                  <button className="px-4 py-2 border rounded-md text-sm">Apply</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
    </div>
  )
}
