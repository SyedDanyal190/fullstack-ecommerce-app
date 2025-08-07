
// export default  function  About (){
//     return (
//         <>
//            <div>
//                 This  is our About Page 
//            </div>
//         </>
//     )   
// }

// import Header from "../components/Header"
// import Footer from "../components/Footer"
import Link from "next/link"
import Image from "next/image"
import { Shield, Truck, Award, Users, Heart, Globe, Star, CheckCircle, Mail, Phone, MapPin } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "50,000+" },
    { icon: Award, label: "Products Sold", value: "100,000+" },
    { icon: Globe, label: "Countries Served", value: "25+" },
    { icon: Star, label: "Average Rating", value: "4.8/5" },
  ]

  const values = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Every product is carefully selected and tested to meet our high standards of quality and durability.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our priority. We're committed to providing exceptional service and support.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to get your products to you as fast as possible, anywhere you are.",
    },
    {
      icon: Award,
      title: "Best Prices",
      description: "Competitive pricing without compromising on quality. Great value for money, always.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=200&width=200",
      description: "Passionate about bringing quality products to customers worldwide.",
    },
    {
      name: "Michael Chen",
      role: "Head of Operations",
      image: "/placeholder.svg?height=200&width=200",
      description: "Ensures smooth operations and exceptional customer experience.",
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      image: "/placeholder.svg?height=200&width=200",
      description: "Curates our product selection to meet customer needs and trends.",
    },
  ]

  const milestones = [
    {
      year: "2020",
      event: "EcoShop Founded",
      description: "Started with a vision to make quality products accessible",
    },
    { year: "2021", event: "10,000 Customers", description: "Reached our first major milestone of happy customers" },
    { year: "2022", event: "International Expansion", description: "Expanded shipping to 25+ countries worldwide" },
    { year: "2023", event: "50,000+ Products", description: "Grew our catalog to over 50,000 quality products" },
    { year: "2024", event: "Award Winner", description: "Recognized as 'Best E-commerce Platform' by Industry Awards" },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* <Header /> */}
      <main>
        <section className="bg-gradient-to-r from-green-100 via-green-50 to-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About EcoShop</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We're passionate about bringing you the best products at unbeatable prices, with exceptional service.
            </p>
            <Link href="/products" className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700">
              Shop Our Products
            </Link>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-gray-600 text-lg">How we started and where we're going</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">Building Something Special</h3>
                <div className="space-y-4 text-gray-600">
                  <p>EcoShop was founded in 2020 with a mission to make high-quality products accessible globally.</p>
                  <p>We believe shopping should be easy, enjoyable, and reliable, with strong customer service.</p>
                  <p>We've proudly served over 50,000 happy customers across 25+ countries and continue to grow.</p>
                </div>
              </div>
              <div>
                <Image src="/placeholder.svg?height=400&width=500" alt="Our team working" width={500} height={400} className="rounded-lg shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">The principles that guide everything we do</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center p-8 border rounded-lg shadow-sm hover:shadow-md transition">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-4">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <p className="text-gray-600 text-lg">Key milestones in our growth</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8 px-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  {milestone.year.slice(-2)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{milestone.event}</h3>
                    <span className="px-2 py-1 text-sm border rounded">{milestone.year}</span>
                  </div>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-gray-600 text-lg">The people behind EcoShop</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center p-8 border rounded-lg shadow-sm hover:shadow-md transition">
                  <Image src={member.image} alt={member.name} width={120} height={120} className="rounded-full mx-auto mb-6" />
                  <h3 className="font-bold text-lg mb-2">{member.name}</h3>
                  <div className="inline-block mb-4 px-3 py-1 text-sm rounded bg-gray-200">{member.role}</div>
                  <p className="text-sm text-gray-600">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why Choose EcoShop?</h2>
              <p className="text-gray-600 text-lg">What makes us different</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[...Array(6)].map((_, i) => {
                const titles = [
                  "Curated Product Selection",
                  "Fast & Free Shipping",
                  "30-Day Returns",
                  "24/7 Customer Support",
                  "Secure Payments",
                  "Price Match Guarantee",
                ]
                const descriptions = [
                  "Every product is hand-picked by our team to ensure quality and value.",
                  "Free shipping on all orders with fast delivery to your doorstep.",
                  "Not satisfied? Return any item within 30 days for a full refund.",
                  "Our support team is always here to help with any questions or issues.",
                  "Your payment information is protected with industry-standard encryption.",
                  "Found a lower price elsewhere? We'll match it and beat it by 5%.",
                ]
                return (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">{titles[i]}</h3>
                      <p className="text-sm text-gray-600">{descriptions[i]}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="mb-8 text-white/80">Have questions about our products or services? We'd love to hear from you!</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5" />
                <span>support@ecoshop.com</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin className="h-5 w-5" />
                <span>New York, NY</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
                Contact Us
              </Link>
              <Link href="/products" className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-green-700">
                Start Shopping
              </Link>
            </div>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </div>
  )
}
