"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

import { useSelector, useDispatch } from "react-redux"
import { RootState } from "@/redux/store"
import { clearCart } from "@/redux/cartSlice"
import Link from "next/link"
import { ArrowLeft, CreditCard, Lock, Truck } from "lucide-react"

export default function CheckoutPage() {
  const dispatch = useDispatch()
  const router = useRouter()
  const { items, total } = useSelector((state: RootState) => state.cart)
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
  })

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingZip: "",
    sameAsShipping: true,
  })

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    dispatch(clearCart())
    router.push("/order-confirmation")
  }

  const subtotal = total
  const shipping = 0
  const tax = total * 0.08
  const finalTotal = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
       
        <main className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-8">Add some items to your cart before checking out.</p>
          <Link href="/products" className="inline-block bg-green-600 text-white px-6 py-2 rounded">
            Continue Shopping
          </Link>
        </main>
        
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
     
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8 flex justify-center items-center space-x-8">
          <div className={`flex items-center ${step >= 1 ? "text-green-600" : "text-gray-400"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? "bg-green-600 text-white" : "bg-gray-200"}`}>
              1
            </div>
            <span className="ml-2 font-medium">Shipping</span>
          </div>
          <div className={`w-16 h-0.5 ${step >= 2 ? "bg-green-600" : "bg-gray-200"}`}></div>
          <div className={`flex items-center ${step >= 2 ? "text-green-600" : "text-gray-400"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? "bg-green-600 text-white" : "bg-gray-200"}`}>
              2
            </div>
            <span className="ml-2 font-medium">Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <form onSubmit={handleShippingSubmit} className="bg-white border rounded-lg p-6 space-y-4">
                <h2 className="text-lg font-semibold flex items-center gap-2"><Truck className="h-5 w-5" /> Shipping Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name *</label>
                    <input required className="w-full border rounded px-3 py-2" value={shippingInfo.firstName} onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name *</label>
                    <input required className="w-full border rounded px-3 py-2" value={shippingInfo.lastName} onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input type="email" required className="w-full border rounded px-3 py-2" value={shippingInfo.email} onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input className="w-full border rounded px-3 py-2" value={shippingInfo.phone} onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Address *</label>
                  <input required className="w-full border rounded px-3 py-2" value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">City *</label>
                    <input required className="w-full border rounded px-3 py-2" value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">State *</label>
                    <select className="w-full border rounded px-3 py-2" value={shippingInfo.state} onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}>
                      <option value="">Select state</option>
                      <option value="CA">California</option>
                      <option value="NY">New York</option>
                      <option value="TX">Texas</option>
                      <option value="FL">Florida</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ZIP Code *</label>
                    <input required className="w-full border rounded px-3 py-2" value={shippingInfo.zipCode} onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })} />
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Link href="/cart" className="text-sm flex items-center gap-1 border px-4 py-2 rounded">
                    <ArrowLeft className="h-4 w-4" /> Back to Cart
                  </Link>
                  <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded">Continue to Payment</button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="bg-white border rounded-lg p-6 space-y-4">
                <h2 className="text-lg font-semibold flex items-center gap-2"><CreditCard className="h-5 w-5" /> Payment Information</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Card Number *</label>
                  <input required className="w-full border rounded px-3 py-2" placeholder="1234 5678 9012 3456" value={paymentInfo.cardNumber} onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date *</label>
                    <input required className="w-full border rounded px-3 py-2" placeholder="MM/YY" value={paymentInfo.expiryDate} onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">CVV *</label>
                    <input required className="w-full border rounded px-3 py-2" placeholder="123" value={paymentInfo.cvv} onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Name on Card *</label>
                    <input required className="w-full border rounded px-3 py-2" value={paymentInfo.nameOnCard} onChange={(e) => setPaymentInfo({ ...paymentInfo, nameOnCard: e.target.value })} />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input id="sameAsShipping" type="checkbox" checked={paymentInfo.sameAsShipping} onChange={(e) => setPaymentInfo({ ...paymentInfo, sameAsShipping: e.target.checked })} />
                  <label htmlFor="sameAsShipping" className="text-sm">Billing address same as shipping</label>
                </div>

                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(1)} className="text-sm flex items-center gap-1 border px-4 py-2 rounded">
                    <ArrowLeft className="h-4 w-4" /> Back to Shipping
                  </button>
                  <button type="submit" disabled={loading} className="bg-green-600 text-white px-6 py-2 rounded flex items-center gap-2">
                    <Lock className="h-4 w-4" /> {loading ? "Processing..." : `Pay $${finalTotal.toFixed(2)}`}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="sticky top-4 h-fit bg-white border rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-base">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-3 text-center text-xs text-gray-500">
              <Lock className="h-4 w-4 mx-auto mb-2 text-green-600" />
              Your payment information is secure and encrypted
            </div>
          </div>
        </div>
      </main>
      
    </div>
  )
}