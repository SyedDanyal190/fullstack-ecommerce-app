// export default   function  Categories (){
//       return (
//         <>
//              This is Categories Pages
//           </>
//       )
// }


// import Header from "../../components/header"
// import Footer from "../../components/footer"
import Link from "next/link"
import { getProducts } from "../../lib/products"
import { Smartphone, Shirt, Home, Coffee, Dumbbell, Camera } from "lucide-react"

export default async function CategoriesPage() {
  const products = await getProducts()

  const categoryData = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = 0
    }
    acc[product.category]++
    return acc
  }, {} as Record<string, number>)

  const categoryIcons = {
    electronics: Smartphone,
    fashion: Shirt,
    home: Home,
    food: Coffee,
    sports: Dumbbell,
    photography: Camera,
  }

  const categoryDescriptions = {
    electronics: "Latest gadgets, smartphones, and tech accessories",
    fashion: "Trendy clothing and accessories for all styles",
    home: "Beautiful home decor and furniture pieces",
    food: "Gourmet food items and kitchen essentials",
    sports: "Fitness equipment and sports accessories",
    photography: "Professional cameras and photography gear",
  }

  return (
    <div className="min-h-screen bg-white">
      {/* <Header /> */}
      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-amber-100 via-white to-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Shop by Categories</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse our carefully curated categories to find exactly what you're looking for
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(categoryData).map(([category, count]) => {
              const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || Smartphone
              return (
                <Link key={category} href={`/categories/${category}`}>
                  <div className="group bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition-all cursor-pointer border">
                    <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gradient-to-r from-amber-100 to-amber-200 group-hover:scale-110 transition-transform">
                      <IconComponent className="h-10 w-10 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 capitalize group-hover:text-amber-600 transition-colors">
                      {category}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{categoryDescriptions[category as keyof typeof categoryDescriptions]}</p>
                    <div className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full mb-4">
                      {count} {count === 1 ? "Product" : "Products"}
                    </div>
                    <div className="text-amber-600 text-sm font-medium group-hover:underline">Shop Now →</div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Featured Categories */}
        <section className="bg-gray-100 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Popular Categories</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Explore our most popular product categories</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(categoryData)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 4)
                .map(([category, count]) => (
                  <Link key={category} href={`/categories/${category}`}>
                    <div className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="text-2xl font-bold text-amber-600 mb-1">{count}</div>
                      <div className="text-sm text-gray-600 capitalize">{category}</div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </div>
  )
}
