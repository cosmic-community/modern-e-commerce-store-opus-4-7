import Link from 'next/link';
import { Product, Category } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ProductCard({ product }: { product: Product }) {
  const featuredImage = product.metadata?.featured_image;
  const price = product.metadata?.price;
  const inStock = product.metadata?.in_stock;
  const category = product.metadata?.category as Category | undefined;

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <article className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              width={400}
              height={400}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
          {!inStock && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-red-500 text-white text-xs font-semibold rounded">
              Out of Stock
            </div>
          )}
        </div>
        <div className="p-4">
          {category && typeof category === 'object' && (
            <p className="text-xs font-medium text-brand-600 uppercase tracking-wide mb-1">
              {category.title}
            </p>
          )}
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1">
            {product.title}
          </h3>
          {price !== undefined && (
            <p className="mt-2 text-lg font-bold text-gray-900">
              ${typeof price === 'number' ? price.toFixed(2) : getMetafieldValue(price)}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}