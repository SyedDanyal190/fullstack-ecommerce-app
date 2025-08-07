"use client"

import { useState } from "react"

import { Heart, ShoppingCart, Trash2, Share2, Eye } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: "1",
      name: "Wireless Bluetooth Headphones",
      description: "Premium quality wireless headphones with noise cancellation and 30-hour battery life.",
      price: 199.99,
      originalPrice: 249.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "electronics",
      badge: "Best Seller",
      rating: 4.8,
      inStock: true,
      dateAdded: "2024-01-10",
    },
    {
      id: "2",
      name: "Smart Fitness Watch",
      description:
        "Track your health and fitness with this advanced smartwatch featuring GPS and heart rate monitoring.",
      price: 299.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "electronics",
      rating: 4.6,
      inStock: true,
      dateAdded: "2024-01-08",
    },
    {
      id: "3",
      name: "Organic Cotton T-Shirt",
      description: "Comfortable and sustainable organic cotton t-shirt available in multiple colors.",
      price: 29.99,
      originalPrice: 39.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "fashion",
      badge: "Eco-Friendly",
      rating: 4.4,
      inStock: false,
      dateAdded: "2024-01-05",
    },
    {
      id: "4",
      name: "Professional Camera Lens",
      description: "85mm f/1.4 portrait lens perfect for professional photography with beautiful bokeh.",
      price: 899.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "electronics",
      rating: 4.9,
      inStock: true,
      dateAdded: "2024-01-03",
    },
  ])

  const removeFromWishlist = (id: string) => {
    setWishlistItems((items) => items.filter((item) => item.id !== id))
  }

  const moveAllToCart = () => {
    const inStockItems = wishlistItems.filter((item) => item.inStock)
    if (inStockItems.length > 0) {
      alert(`Added ${inStockItems.length} items to cart!`)
    }
  }

  const shareWishlist = () => {
    if (navigator.share) {
      navigator.share({
        title: "My EcoShop Wishlist",
        text: "Check out my wishlist on EcoShop!",
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Wishlist link copied to clipboard!")
    }
  }

  const inStockCount = wishlistItems.filter((item) => item.inStock).length
  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="min-h-screen bg-white">
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                  <Heart className="h-8 w-8 text-red-500" /> My Wishlist
                </h1>
                <p className="text-gray-500">
                  {wishlistItems.length} items • ${totalValue.toFixed(2)} total value
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={shareWishlist} className="border px-4 py-2 rounded text-sm flex items-center">
                  <Share2 className="h-4 w-4 mr-2" /> Share
                </button>
                {inStockCount > 0 && (
                  <button
                    onClick={moveAllToCart}
                    className="bg-blue-600 text-white px-4 py-2 rounded text-sm flex items-center"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" /> Add All to Cart ({inStockCount})
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center border rounded p-4">
                <p className="text-2xl font-bold text-blue-600">{wishlistItems.length}</p>
                <p className="text-sm text-gray-500">Total Items</p>
              </div>
              <div className="text-center border rounded p-4">
                <p className="text-2xl font-bold text-green-600">{inStockCount}</p>
                <p className="text-sm text-gray-500">In Stock</p>
              </div>
              <div className="text-center border rounded p-4">
                <p className="text-2xl font-bold text-blue-600">${totalValue.toFixed(2)}</p>
                <p className="text-sm text-gray-500">Total Value</p>
              </div>
            </div>
          </div>

          {wishlistItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="border rounded-lg overflow-hidden group">
                  <div className="relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover"
                    />

                    <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100">
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="bg-white p-1 rounded-full shadow text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <Link href={`/products/${item.id}`} className="bg-white p-1 rounded-full shadow">
                        <Eye className="h-4 w-4 text-gray-500" />
                      </Link>
                    </div>

                    {item.badge && (
                      <span className="absolute top-2 left-2 bg-gray-200 text-xs px-2 py-1 rounded">
                        {item.badge}
                      </span>
                    )}

                    {!item.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-red-600 text-white text-xs px-3 py-1 rounded">Out of Stock</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-xs border px-2 py-1 rounded">{item.category}</span>

                    <h3 className="font-semibold text-lg">
                      <Link href={`/products/${item.id}`} className="hover:text-blue-600">
                        {item.name}
                      </Link>
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-blue-600">${item.price.toFixed(2)}</span>
                        {item.originalPrice && (
                          <span className="text-sm line-through text-gray-400">
                            ${item.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {item.rating && (
                        <span className="text-sm text-yellow-500">★ {item.rating}</span>
                      )}
                    </div>

                    <p className="text-xs text-gray-400">Added {new Date(item.dateAdded).toLocaleDateString()}</p>
                  </div>

                  <div className="p-4 pt-0">
                    <button
                      className={`w-full py-2 rounded text-white flex items-center justify-center text-sm ${
                        item.inStock ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
                      }`}
                      disabled={!item.inStock}
                      onClick={() => {
                        if (item.inStock) {
                          alert(`Added ${item.name} to cart!`)
                        }
                      }}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {item.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border rounded p-12 text-center">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Your wishlist is empty</h3>
              <p className="text-gray-500 mb-6">
                Save items you love by clicking the heart icon on any product
              </p>
              <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded inline-block">
                Start Shopping
              </Link>
            </div>
          )}

          {wishlistItems.length > 0 && (
            <div className="mt-16 border rounded p-6">
              <h3 className="text-xl font-semibold mb-2">You might also like</h3>
              <p className="text-gray-500 mb-4">
                Based on items in your wishlist, here are some recommendations:
              </p>
              <Link
                href="/products"
                className="inline-block border px-4 py-2 rounded text-sm hover:bg-gray-100"
              >
                View Recommendations
              </Link>
            </div>
          )}
        </div>
      </main>
     
    </div>
  )
}