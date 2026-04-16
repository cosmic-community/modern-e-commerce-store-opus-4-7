import Link from 'next/link';
import { Category } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function CategoryCard({ category }: { category: Category }) {
  const image = category.metadata?.image;
  const description = category.metadata?.description;

  return (
    <Link href={`/categories/${category.slug}`} className="group block">
      <article className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
        {image && (
          <img
            src={`${image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
            alt={category.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={600}
            height={450}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <h3 className="text-2xl font-bold text-white mb-1">{category.title}</h3>
          {description && (
            <p className="text-sm text-white/90 line-clamp-2">{getMetafieldValue(description)}</p>
          )}
          <span className="mt-3 inline-flex items-center text-white text-sm font-medium">
            Shop now
            <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}