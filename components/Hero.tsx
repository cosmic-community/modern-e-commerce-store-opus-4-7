import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://imgix.cosmicjs.com/fe386560-39c7-11f1-beb0-fbced3844876-photo-1595950653106-6c9ebd614d3a-1776366655040.jpg?w=2400&h=1200&fit=crop&auto=format,compress"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Discover Premium Products for Modern Living
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-200">
            Curated collection of high-quality items, from cutting-edge electronics
            to beautifully crafted home goods.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="px-8 py-3 bg-white/10 backdrop-blur text-white font-semibold rounded-lg border border-white/30 hover:bg-white/20 transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}