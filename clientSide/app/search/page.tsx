"use client"

import { useState, useEffect, SetStateAction } from "react"
import { useSearchParams } from "next/navigation"

import ProductCard from "../../components/productCard"
import { Search, Filter, X, Clock, TrendingUp } from "lucide-react"

import { Product } from "@/lib/types"
import { getProducts } from "@/lib/products"


export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [sortBy, setSortBy] = useState("relevance")
  const [priceRange, setPriceRange] = useState([0, 1000])
  
  const [inStockOnly, setInStockOnly] = useState(false)



const [selectedCategories, setSelectedCategories] = useState<string[]>([])
const [searchHistory, setSearchHistory] = useState<string[]>([])

  const [products, setProducts] = useState<Product[]>([])

useEffect(() => {
  getProducts().then(setProducts)
}, [])




  
  const trendingSearches = ["wireless headphones", "smart watch", "laptop", "gaming chair", "bluetooth speaker"]
  const categories = Array.from(new Set(products.map((p) => p.category)))

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesStock = !inStockOnly || product.inStock

    return matchesSearch && matchesCategory && matchesPrice && matchesStock
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price
      case "price-high": return b.price - a.price
      case "name": return a.name.localeCompare(b.name)
      case "rating": return (b.rating || 0) - (a.rating || 0)
      default: return 0
    }
  })

const handleSearch = (query: string) => {
  if (query.trim() && !searchHistory.includes(query.trim())) {
    setSearchHistory((prev) => [query.trim(), ...prev.slice(0, 4)])
  }
  setSearchQuery(query)
}


  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setPriceRange([0, 1000])
    setInStockOnly(false)
    setSortBy("relevance")
  }

  useEffect(() => {
    if (initialQuery) handleSearch(initialQuery)
  }, [initialQuery])

  return (
    <div className="min-h-screen bg-gray-100">
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-6">
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="search"
                    placeholder="Search products..."
                    className="pl-10 pr-4 text-lg h-12 w-full border rounded-md"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch(searchQuery)}
                  />
                </div>
              </div>
              <button
                onClick={() => handleSearch(searchQuery)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-lg"
              >
                Search
              </button>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold">
                  {searchQuery ? `Search Results for "${searchQuery}"` : "All Products"}
                </h1>
                <p className="text-gray-500">{sortedProducts.length} products found</p>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border rounded-md p-2"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white p-4 rounded shadow sticky top-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 font-semibold">
                    <Filter className="h-5 w-5" /> Filters
                  </div>
                  <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-red-600 flex items-center gap-1">
                    <X className="h-4 w-4" /> Clear
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Categories</h3>
                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2 mb-1">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                      />
                      <label className="capitalize text-sm">{category}</label>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Price Range</h3>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Availability</h3>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={() => setInStockOnly(!inStockOnly)}
                    />
                    <label className="text-sm">In Stock Only</label>
                  </div>
                </div>
              </div>

              {!searchQuery && (
                <div className="mt-6 space-y-6">
                  {searchHistory.length > 0 && (
                    <div className="bg-white p-4 rounded shadow">
                      <h4 className="font-semibold mb-2 flex items-center gap-2 text-base">
                        <Clock className="h-4 w-4" /> Recent Searches
                      </h4>
                      <div className="space-y-2">
                        {searchHistory.map((query, index) => (
                          <button
                            key={index}
                            className="text-sm text-left w-full p-1 text-blue-600 hover:underline"
                            onClick={() => handleSearch(query)}
                          >
                            {query}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-white p-4 rounded shadow">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-base">
                      <TrendingUp className="h-4 w-4" /> Trending Searches
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {trendingSearches.map((query, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-200 rounded cursor-pointer hover:bg-blue-600 hover:text-white"
                          onClick={() => handleSearch(query)}
                        >
                          {query}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-3">
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 text-center rounded shadow">
                  <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No products found</h3>
                  <p className="text-gray-500 mb-6">Try adjusting your search terms or filters.</p>
                  <div className="space-y-2">
                    <button
                      onClick={clearFilters}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                    >
                      Clear All Filters
                    </button>
                    <button
                      onClick={() => setSearchQuery("")}
                      className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded"
                    >
                      Browse All Products
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
     
    </div>
  )
}
