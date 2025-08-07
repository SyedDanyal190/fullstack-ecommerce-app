import { Suspense } from "react"
// import Header from "../../../components/header"
import ProductGrid from "../../../components/productGrid"
// import Footer from "../../../components/footer"
import { getProducts } from "../../../lib/products"
import { notFound } from "next/navigation"

interface CategoryPageProps {
  params: {
    category: string
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const products = await getProducts()
  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === params.category.toLowerCase(),
  )

  if (categoryProducts.length === 0) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      {/* <Header /> */}
      <main>
        {/* Page Header */}
        <section className="bg-gray-100 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight mb-4 capitalize">
                {params.category} Products
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our amazing collection of {params.category} products
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="container mx-auto px-4 py-12">
          <Suspense fallback={<ProductGridSkeleton />}>
            <ProductGrid products={categoryProducts} />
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
      {/* Filter Skeleton */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="h-10 bg-gray-200 rounded w-64"></div>
        <div className="flex gap-4">
          <div className="h-10 bg-gray-200 rounded w-32"></div>
          <div className="h-10 bg-gray-200 rounded w-32"></div>
        </div>
      </div>

      {/* Product Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse border rounded-lg overflow-hidden shadow-sm"
          >
            <div className="bg-gray-200 h-64 w-full"></div>
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
