'use client';

import { useState } from 'react';
import { Product } from '@/types';

export default function ProductGallery({ product }: { product: Product }) {
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery;

  const allImages = [
    ...(featuredImage ? [featuredImage] : []),
    ...(gallery && Array.isArray(gallery) ? gallery : []),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = allImages[activeIndex];

  if (allImages.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
        No image available
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
        {activeImage && (
          <img
            src={`${activeImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
            alt={product.title}
            className="w-full h-full object-cover"
            width={600}
            height={600}
          />
        )}
      </div>

      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                index === activeIndex ? 'border-brand-500 ring-2 ring-brand-200' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img
                src={`${image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={`${product.title} - View ${index + 1}`}
                className="w-full h-full object-cover"
                width={150}
                height={150}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}