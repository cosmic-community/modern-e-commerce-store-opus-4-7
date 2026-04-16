import Link from 'next/link';
import { Review, Product } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import StarRating from './StarRating';

export default function ReviewCard({ review, showProduct = false }: { review: Review; showProduct?: boolean }) {
  const authorName = getMetafieldValue(review.metadata?.author_name);
  const rating = parseInt(getMetafieldValue(review.metadata?.rating) || '0');
  const comment = getMetafieldValue(review.metadata?.comment);
  const product = review.metadata?.product as Product | undefined;

  return (
    <article className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">{review.title}</h4>
          <p className="text-sm text-gray-500 mt-0.5">by {authorName}</p>
        </div>
        <StarRating rating={rating} />
      </div>

      <p className="text-gray-700 leading-relaxed mb-4">{comment}</p>

      {showProduct && product && typeof product === 'object' && (
        <Link
          href={`/products/${product.slug}`}
          className="flex items-center gap-3 pt-4 border-t border-gray-100 hover:bg-gray-50 -mx-6 px-6 -mb-6 pb-4 rounded-b-xl transition-colors"
        >
          {product.metadata?.featured_image && (
            <img
              src={`${product.metadata.featured_image.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
              alt={product.title}
              className="w-12 h-12 rounded-lg object-cover"
              width={48}
              height={48}
            />
          )}
          <div>
            <p className="text-xs text-gray-500">Reviewed product</p>
            <p className="text-sm font-medium text-gray-900">{product.title}</p>
          </div>
        </Link>
      )}
    </article>
  );
}