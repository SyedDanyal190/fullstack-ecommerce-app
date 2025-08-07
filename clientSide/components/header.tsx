// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { Search, ShoppingCart, Menu, X } from "lucide-react"

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const totalItems = 3 // Static example, replace with your logic

//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex h-16 items-center justify-between">
//           {/* Logo */}
//           <Link href="/" className="flex items-center space-x-2">
//             <div className="h-8 w-8 bg-amber-700 rounded-lg flex items-center justify-center">
//               <span className="text-white font-bold text-lg">E</span>
//             </div>
//             <span className="font-bold text-xl text-amber-950">EcoShop</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-6">
//             {["Home", "Products", "Categories", "About"].map((item, i) => (
//               <Link
//                 key={i}
//                 href={`/${item === "Home" ? "" : item.toLowerCase()}`}
//                 className="text-sm font-medium text-gray-700 hover:text-amber-700 transition"
//               >
//                 {item}
//               </Link>
//             ))}
//           </nav>

//           {/* Search Bar */}
//           <div className="hidden md:flex items-center max-w-md w-full mx-6">
//             <div className="relative w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="search"
//                 placeholder="Search products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-amber-300"
//               />
//             </div>
//           </div>

//           {/* Cart and Mobile Menu */}
//           <div className="flex items-center space-x-4">
//             <button className="relative text-gray-600 hover:text-amber-700">
//               <ShoppingCart className="h-5 w-5" />
//               {totalItems > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs h-5 w-5 flex items-center justify-center">
//                   {totalItems}
//                 </span>
//               )}
//             </button>

//             {/* Hamburger */}
//             <button
//               className="md:hidden text-gray-600 hover:text-amber-700"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden border-t py-4 space-y-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="search"
//                 placeholder="Search products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md"
//               />
//             </div>

//             <nav className="flex flex-col space-y-2">
//               {["Home", "Products", "Categories", "About"].map((item, i) => (
//                 <Link
//                   key={i}
//                   href={`/${item === "Home" ? "" : item.toLowerCase()}`}
//                   className="text-sm font-medium text-gray-700 hover:text-amber-700 transition py-2"
//                 >
//                   {item}
//                 </Link>
//               ))}
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }













"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingCart, Menu, X } from "lucide-react"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const items = useSelector((state: RootState) => state.cart.items)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white backdrop-blur">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-amber-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl text-amber-950">EcoShop</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {["Home", "Products", "Categories", "About"].map((item) => (
              <Link
                key={item}
                href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                className="text-sm font-medium text-gray-700 hover:text-amber-700 transition"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center max-w-md w-full mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-amber-300"
              />
            </div>
          </div>

          {/* Cart and Hamburger */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative text-gray-600 hover:text-amber-700">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-600 hover:text-amber-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md"
              />
            </div>

            <nav className="flex flex-col space-y-2">
              {["Home", "Products", "Categories", "About"].map((item) => (
                <Link
                  key={item}
                  href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-700 hover:text-amber-700 transition py-2"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
