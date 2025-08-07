// import Link from "next/link"

// export default function Hero() {
//   return (
//     <section className="relative bg-gradient-to-r from-amber-100 via-amber-50 to-white py-20 md:py-32">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="max-w-4xl mx-auto text-center">
//           <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gray-800">
//             Discover Amazing Products
//           </h1>
//           <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
//             Shop the latest trends and find everything you need in one place. Quality products, unbeatable prices, and
//             exceptional service.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               href="#products"
//               className="inline-block px-6 py-3 text-lg font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-md transition"
//             >
//               Shop Now
//             </Link>
//             <Link
//               href="/categories"
//               className="inline-block px-6 py-3 text-lg font-medium text-amber-600 border border-amber-600 hover:bg-amber-50 rounded-md transition"
//             >
//               Browse Categories
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }














import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-green-100 via-green-50 to-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Discover Amazing Products</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Shop the latest trends and find everything you need in one place. Quality products, unbeatable prices, and
            exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-medium py-3 px-6 rounded-md text-center transition"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="inline-block border border-green-600 text-green-600 hover:bg-green-600 hover:text-white text-lg font-medium py-3 px-6 rounded-md text-center transition"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
