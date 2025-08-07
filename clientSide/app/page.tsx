// import Comp1 from "@/components/comp1"
// import Comp2 from "@/components/comp2"
// import Hero from "@/components/hero"


// export default function  Home (){
//      return (
//           <>
//             <div>This  is our Home  Page</div>
//             <div>We are  been  working  on next.js  project</div>
//               <Hero />
//                <Comp1  />
//                <Comp2  />
//           </>
           
//      )
// }


"use client"

import { useEffect, useState } from "react"
import ProductGrid from "@/components/productGrid"
import { getProducts } from "@/lib/products" // adjust the path if needed
import type { Product } from "@/lib/types"
import Hero from "@/components/hero"
// import Comp1 from "@/components/comp1"
// import Comp2 from "@/components/comp2"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    getProducts().then(setProducts)
  }, [])

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h1 className="text-2xl font-bold">This is our Home Page</h1>
        <p>We are working on a Next.js project</p>
      </div>

      <Hero />
      {/* <Comp1 />
      <Comp2 /> */}

      {/* Render Product Grid */}
      <section className="px-4 md:px-8 lg:px-16">
        <h2 className="text-xl font-semibold mb-4">Our Products</h2>
        <ProductGrid products={products} />
      </section>
    </div>
  )
}
