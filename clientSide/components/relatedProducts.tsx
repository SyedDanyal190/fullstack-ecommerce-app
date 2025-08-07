import ProductCard from "../components/productCard"
import type { Product } from "../lib/types"

interface RelatedProductsProps {
  products: Product[]
  currentCategory: string
}

export default function RelatedProducts({ products, currentCategory }: RelatedProductsProps) {
  return (
    <section className="mt-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Related Products</h2>
        <p className="text-gray-500">More great products from the {currentCategory} category</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
