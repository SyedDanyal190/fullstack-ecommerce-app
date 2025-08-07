// "use client"

// import Image from "next/image"
// import { useState } from "react"
// import { ShoppingCart, Heart } from "lucide-react"
// // import { useCart } from "../context/cardContext"
// import type { Product } from "../lib/types"


// import { useDispatch } from "react-redux"
// import { addItem } from "@/redux/cartSlice"
// import type { AppDispatch } from "@/redux/store"




// interface ProductCardProps {
//   product: Product
// }

// export default function ProductCard({ product }: ProductCardProps) {
//   // const { addItem } = useCart()

// const dispatch = useDispatch<AppDispatch>()

//   const [isLiked, setIsLiked] = useState(false)

//   return (
//     <div className="group rounded-lg shadow hover:shadow-lg transition duration-300 border bg-white overflow-hidden">
//       <div className="relative">
//         <Image
//           src={product.image || "/placeholder.svg"}
//           alt={product.name}
//           width={300}
//           height={300}
//           className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//         <button
//           className={`absolute top-2 right-2 p-1 rounded-full text-sm ${
//             isLiked ? "text-red-500" : "text-gray-400 hover:text-red-500"
//           }`}
//           onClick={() => setIsLiked(!isLiked)}
//         >
//           <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
//         </button>

//         {product.badge && (
//           <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs px-2 py-1 rounded">
//             {product.badge}
//           </span>
//         )}
//       </div>

//       <div className="p-4 space-y-2">
//         <span className="text-xs text-gray-600 border px-2 py-0.5 rounded">{product.category}</span>
//         <h3 className="font-semibold text-lg group-hover:text-blue-600 transition">{product.name}</h3>
//         <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>

//         <div className="flex items-center justify-between mt-2">
//           <div className="flex items-center gap-2">
//             <span className="text-xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
//             {product.originalPrice && (
//               <span className="text-sm line-through text-gray-400">${product.originalPrice.toFixed(2)}</span>
//             )}
//           </div>
//           {product.rating && (
//             <div className="text-sm flex items-center gap-1 text-yellow-500">
//               <span>{product.rating}</span> ★
//             </div>
//           )}
//         </div>

//         {/* <button
//           onClick={() => addItem(product)}
//           className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
//         >
//           <ShoppingCart className="h-4 w-4" />
//           Add to Cart
//         </button> */}

// <button
//   onClick={() => dispatch(addItem(product))}
//   className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
// >
//   <ShoppingCart className="h-4 w-4" />
//   Add to Cart
// </button>

//       </div>
//     </div>
//   )
// }










"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import type { Product } from "../lib/types"
import { useDispatch } from "react-redux"
import { addItem } from "@/redux/cartSlice"
import type { AppDispatch } from "@/redux/store"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>()
  const [isLiked, setIsLiked] = useState(false)

  // const handleAddToCart = (e: React.MouseEvent) => {
  //   e.preventDefault()
  //   e.stopPropagation()
  //   dispatch(addItem(product))
  // }


const handleAddToCart = (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()
  dispatch(addItem({ ...product, quantity: 1 })) // ✅ Add quantity field
}


  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="rounded-lg border overflow-hidden shadow hover:shadow-lg transition duration-300 bg-white cursor-pointer">
        <div className="relative overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Action Buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleLike}
              className={`p-1 rounded-full bg-white/90 hover:bg-white text-sm ${
                isLiked ? "text-red-500" : "text-gray-400 hover:text-red-500"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
            </button>
            <button className="p-1 rounded-full bg-white/90 hover:bg-white text-gray-500">
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {product.badge && (
            <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs px-2 py-1 rounded">
              {product.badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <span className="text-xs text-gray-600 border px-2 py-0.5 rounded">{product.category}</span>

          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-blue-600 transition">
            {product.name}
          </h3>

          <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm line-through text-gray-400">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {product.rating && (
              <div className="text-sm flex items-center gap-1 text-yellow-500">
                <span>{product.rating}</span> ★
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  )
}
