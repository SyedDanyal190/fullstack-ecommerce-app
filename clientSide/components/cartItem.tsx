"use client"

import Image from "next/image"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { Minus, Plus, Trash2, Heart } from "lucide-react"
import { removeItem, updateQuantity } from "@/redux/cartSlice"

interface CartItemProps {
  item: {
    id: string
    name: string
    description: string
    price: number
    originalPrice?: number
    image: string
    category: string
    badge?: string
    rating?: number
    inStock: boolean
    quantity: number
  }
}

export default function CartItem({ item }: CartItemProps) {
  const [isLiked, setIsLiked] = useState(false)
  const dispatch = useDispatch()

  const handleQuantityChange = (newQty: number) => {
    if (newQty <= 0) {
      dispatch(removeItem(item.id))
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: newQty }))
    }
  }

  const handleRemove = () => {
    dispatch(removeItem(item.id))
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg bg-white">
      {/* Image */}
      <div className="flex-shrink-0 relative w-24 h-24 sm:w-32 sm:h-32">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover rounded-lg" />
        {item.badge && (
          <span className="absolute -top-2 -right-2 bg-gray-200 px-2 py-0.5 text-xs rounded-md">
            {item.badge}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <span className="inline-block border px-2 py-0.5 text-xs rounded">{item.category}</span>
            <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
            {item.rating && (
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium">{item.rating}</span>
                <span className="text-yellow-400 text-sm">★</span>
              </div>
            )}
          </div>

          {/* Like & Delete */}
          <div className="flex sm:flex-col items-center sm:items-end gap-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full ${isLiked ? "text-red-500" : "text-gray-400"} hover:text-red-500`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
            </button>
            <button
              onClick={handleRemove}
              className="p-2 rounded-full text-red-500 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Price & Quantity */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-black">${item.price.toFixed(2)}</span>
            {item.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${item.originalPrice.toFixed(2)}</span>
            )}
            <span className="text-sm text-gray-500">each</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="h-8 w-8 flex items-center justify-center text-sm hover:bg-gray-100 disabled:text-gray-300"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="px-3 text-sm font-medium text-center">{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                className="h-8 w-8 flex items-center justify-center text-sm hover:bg-gray-100"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center pt-2 border-t">
          <span className="text-sm text-gray-500">Item Total:</span>
          <span className="text-lg font-bold text-black">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  )
}
