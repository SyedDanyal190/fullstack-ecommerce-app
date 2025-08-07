"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
// import Header from "../../../components/header"
// import Footer from "../../../components/footer"
import ProductImageGallery from "../../../components/productImageGallery"
import RelatedProducts from "../../../components/relatedProducts"
import { ShoppingCart, Heart, Share2, Star, Truck, Shield, RotateCcw } from "lucide-react"
import { getProducts } from "../../../lib/products"
import type { Product } from "../../../lib/types"

// Redux import
import { useDispatch } from "react-redux"
import { addItem } from "@/redux/cartSlice"
import type { AppDispatch } from "@/redux/store"

export default function ProductDetailPage() {
  const params = useParams()
  const dispatch = useDispatch<AppDispatch>()
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [isLiked, setIsLiked] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const products = await getProducts()
        const foundProduct = products.find((p) => p.id === params.id)

        if (foundProduct) {
          setProduct(foundProduct)
          const related = products
            .filter((p) => p.category === foundProduct.category && p.id !== foundProduct.id)
            .slice(0, 4)
          setRelatedProducts(related)
        }
      } catch (error) {
        console.error("Error fetching product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.id])

  const handleAddToCart = () => {
    if (product) {
      dispatch(addItem({ ...product, quantity }))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        {/* <Header /> */}
        <main className="container mx-auto px-4 py-12 animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-gray-200 rounded-lg h-96"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              <div className="h-20 bg-gray-200 rounded"></div>
            </div>
          </div>
        </main>
        {/* <Footer /> */}
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        {/* <Header /> */}
        <main className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-500">The product you're looking for doesn't exist.</p>
        </main>
        {/* <Footer /> */}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* <Header /> */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ProductImageGallery images={[product.image, product.image, product.image]} />
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 border rounded text-sm text-gray-700 capitalize">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="px-2 py-1 bg-gray-200 text-gray-800 rounded text-sm">
                    {product.badge}
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">({product.rating}/5)</span>
                </div>
              )} */}


{product.rating && (
  <div className="flex items-center gap-2 mb-4">
    <div className="flex items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(product.rating ?? 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
    <span className="text-sm text-gray-500">({product.rating}/5)</span>
  </div>
)}


              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button
                    className="h-10 w-10 text-lg font-bold"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                  <button
                    className="h-10 w-10 text-lg font-bold"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-lg flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
                </button>
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-2 border rounded-lg ${isLiked ? "text-red-500 border-red-500" : "text-gray-600"}`}
                >
                  <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
                </button>
                <button className="p-2 border rounded-lg text-gray-600">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[{
                icon: <Truck className="h-5 w-5 text-blue-600" />,
                title: "Free Shipping",
                desc: "On orders over $50"
              }, {
                icon: <Shield className="h-5 w-5 text-blue-600" />,
                title: "Warranty",
                desc: "1 year guarantee"
              }, {
                icon: <RotateCcw className="h-5 w-5 text-blue-600" />,
                title: "Easy Returns",
                desc: "30-day return policy"
              }].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-gray-100 rounded-lg">
                  {item.icon}
                  <div>
                    <div className="font-medium text-sm">{item.title}</div>
                    <div className="text-xs text-gray-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="my-12" />

        <div className="mb-16 border rounded-lg">
          <div className="p-8">
            <h3 className="text-xl font-bold mb-4">Product Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-3">Specifications</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span className="capitalize">{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">In Stock:</span>
                    <span className={product.inStock ? "text-green-600" : "text-red-600"}>
                      {product.inStock ? "Yes" : "No"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">SKU:</span>
                    <span>{product.id}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Features</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>• High-quality materials</li>
                  <li>• Durable construction</li>
                  <li>• Easy to use</li>
                  <li>• Great value for money</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <RelatedProducts products={relatedProducts} currentCategory={product.category} />
        )}
      </main>
      {/* <Footer /> */}
    </div>
  )
}
