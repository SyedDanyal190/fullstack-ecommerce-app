// export  default function  Page(){
//       return (
//          <>
//             <h1>This is Products Page</h1>
//          </>
//       )
// }


import { Suspense } from "react"
// import Header from "../../components/header"
import ProductGrid from "../../components/productGrid"
// import Footer from "../../components/footer";
import { getProducts } from "../../lib/products"

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Header /> */}
      <main>
        {/* Page Header */}
        <section className="bg-gray-100 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight mb-4">All Products</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our complete collection of amazing products at unbeatable prices
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="container mx-auto px-4 py-12">
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductGrid products={products} />
          </Suspense>
        </section>
      </main>
      {/* <Footer /> */}
    </div>
  )
}

function ProductGridSkeleton() {
  return (
    <div className="space-y-6">
      {/* Filter skeleton */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="h-10 bg-gray-200 rounded w-64"></div>
        <div className="flex gap-4">
          <div className="h-10 bg-gray-200 rounded w-32"></div>
          <div className="h-10 bg-gray-200 rounded w-32"></div>
        </div>
      </div>

      {/* Products skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow animate-pulse">
            <div className="bg-gray-200 h-64 rounded-t-lg"></div>
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              <div className="h-6 bg-gray-300 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
