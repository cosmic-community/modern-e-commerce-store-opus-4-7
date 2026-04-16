# Modern E-Commerce Store

![App Preview](https://imgix.cosmicjs.com/fe386560-39c7-11f1-beb0-fbced3844876-photo-1595950653106-6c9ebd614d3a-1776366655040.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🏠 Beautiful homepage with featured products and categories
- 🛍️ Complete product catalog with filtering by category
- 📄 Detailed product pages with image galleries and reviews
- 🏷️ Category browsing pages
- ⭐ Customer reviews with star ratings
- 📱 Fully responsive design
- 🚀 Fast performance with Next.js 16 Server Components
- 🎨 Modern UI with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e133e1483be442c018720c&clone_repository=69e1363c483be442c018725d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "An e-commerce store with products, categories, and reviews"

### Code Generation Prompt

> Based on the content model I created for "An e-commerce store with products, categories, and reviews", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org) - React framework with App Router
- [React 19](https://react.dev) - UI library
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [Cosmic SDK](https://www.cosmicjs.com/docs) - Headless CMS

## Getting Started

### Prerequisites

- Bun (or Node.js 18+)
- A Cosmic account with bucket configured

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

## Cosmic SDK Examples

### Fetching Products with Categories

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const products = response.objects
```

### Fetching Reviews for a Product

```typescript
const response = await cosmic.objects
  .find({ 
    type: 'reviews',
    'metadata.product': productId 
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three content types:
- **Products**: Items for sale with images, prices, and descriptions
- **Categories**: Organizational groupings for products
- **Reviews**: Customer feedback linked to products

## Deployment Options

Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) with environment variables configured.
<!-- README_END -->