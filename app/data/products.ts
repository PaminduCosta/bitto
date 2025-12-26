export interface StaticProductData {
  id: string; // Matches the MongoDB _id or a unique slug
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  images: string[];
  category: string; // Category name or ID
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  specs?: Record<string, string>;
}

export const products: Record<string, StaticProductData> = {
  // Example Product
  'sample-premium-product': {
    id: 'sample-product-id',
    name: 'Sample Premium Product',
    slug: 'sample-premium-product',
    description: `
            <p>This is a detailed description of the premium product. It is stored statically to save database space.</p>
            <p>You can use HTML here for formatting.</p>
            <ul>
                <li>Feature 1</li>
                <li>Feature 2</li>
                <li>Feature 3</li>
            </ul>
        `,
    shortDescription: 'A brief overview of this amazing product.',
    images: [
      '/images/products/sample-1.jpg',
      '/images/products/sample-2.jpg'
    ],
    category: 'Electronics',
    tags: ['premium', 'electronics', 'new'],
    seoTitle: 'Sample Premium Product | Shop',
    seoDescription: 'Buy the best sample product online.',
    specs: {
      'Material': 'Aluminum',
      'Weight': '1.2kg',
      'Warranty': '2 Years'
    }
  }
};

export function getStaticProduct(slug: string): StaticProductData | null {
  return products[slug] || null;
}

export function getAllStaticProducts(): StaticProductData[] {
  return Object.values(products);
}
