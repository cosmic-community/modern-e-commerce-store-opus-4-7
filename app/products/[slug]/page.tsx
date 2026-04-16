// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import StarRating from '@/components/StarRating';
import ProductGallery from '@/components/ProductGallery';
import { Category } from '@/types';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);
  const category = product.metadata?.category as Category | undefined;
  const inStock = product.metadata?.in_stock;
  const price = product.metadata?.price;
  const description = product.metadata?.description;

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + parseInt(getMetafieldValue(r.metadata?.rating) || '0'), 0) / reviews.length
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <ProductGallery product={product} />

        {/* Product Info */}
        <div>
          {category && typeof category === 'object' && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-sm font-medium text-brand-600 hover:text-brand-700 mb-3"
            >
              {category.title}
            </Link>
          )}

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={avgRating} />
              <span className="text-sm text-gray-600">
                {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {price !== undefined && (
            <p className="text-3xl font-bold text-gray-900 mb-6">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </p>
          )}

          <div className="mb-6">
            {inStock ? (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                In Stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Out of Stock
              </span>
            )}
          </div>

          {description && (
            <div className="prose max-w-none mb-8">
              <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                {getMetafieldValue(description)}
              </div>
            </div>
          )}

          <button
            disabled={!inStock}
            className="w-full sm:w-auto px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {inStock ? 'Add to Cart' : 'Currently Unavailable'}
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Customer Reviews ({reviews.length})
        </h2>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet for this product.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}