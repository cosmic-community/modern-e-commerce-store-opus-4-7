// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);
  const description = category.metadata?.description;
  const image = category.metadata?.image;

  return (
    <div>
      {/* Hero */}
      <div className="relative h-64 sm:h-80 bg-gray-900">
        {image && (
          <img
            src={`${image.imgix_url}?w=2000&h=600&fit=crop&auto=format,compress`}
            alt={category.title}
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <nav className="text-sm text-white/80 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/categories" className="hover:text-white">Categories</Link>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">{category.title}</h1>
          {description && (
            <p className="mt-3 text-lg text-white/90 max-w-2xl">{getMetafieldValue(description)}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {products.length} {products.length === 1 ? 'Product' : 'Products'}
        </h2>

        {products.length === 0 ? (
          <p className="text-gray-500">No products in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}