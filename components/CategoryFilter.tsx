import Link from 'next/link';
import { Category } from '@/types';

export default function CategoryFilter({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <span className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full">
        All Products
      </span>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/categories/${category.slug}`}
          className="px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-full border border-gray-200 hover:border-gray-900 hover:text-gray-900 transition-colors"
        >
          {category.title}
        </Link>
      ))}
    </div>
  );
}