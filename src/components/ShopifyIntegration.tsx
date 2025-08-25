import React from 'react';

interface ShopifyProductData {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: string;
  compare_at_price?: string;
  available: boolean;
  featured_image: string;
  images: string[];
  tags: string[];
  product_type: string;
  vendor: string;
  variants: ShopifyVariant[];
}

interface ShopifyVariant {
  id: string;
  title: string;
  price: string;
  available: boolean;
  sku?: string;
  weight?: number;
  option1?: string;
  option2?: string;
  option3?: string;
}

const ShopifyIntegration: React.FC = () => {
  return (
    <div className="bg-gray-100 p-8 rounded-lg">
      <h2 className="text-2xl font-bold text-friends-purple mb-4">
        Shopify Integration Guide
      </h2>
      
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">1. Product Data Structure</h3>
          <p className="text-gray-600 mb-3">
            Our Product interface aligns with Shopify's product schema:
          </p>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
{`interface Product {
  id: string;           // Shopify product ID
  title: string;        // Product title
  description: string;  // Product description
  price: number;        // Price in cents
  image: string;        // Featured image URL
  category: string;     // Product type
  friendsTheme: string; // Custom tag for Friends themes
}`}
          </pre>
        </div>
        
        <div className="bg-white p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">2. Component Migration</h3>
          <p className="text-gray-600 mb-3">
            To integrate with Shopify, convert these React components to Liquid templates:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li><strong>ProductCard.tsx</strong> → <code>product-card.liquid</code></li>
            <li><strong>ProductGrid.tsx</strong> → <code>collection-grid.liquid</code></li>
            <li><strong>Header.tsx</strong> → <code>header.liquid</code></li>
            <li><strong>Footer.tsx</strong> → <code>footer.liquid</code></li>
          </ul>
        </div>
        
        <div className="bg-white p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">3. TailwindCSS Integration</h3>
          <p className="text-gray-600 mb-3">
            Compile TailwindCSS and include in your Shopify theme:
          </p>
          <pre className="bg-gray-100 p-4 rounded text-sm">
{`npm run build
# Copy built CSS to assets/application.css
# Reference in theme.liquid:
{{ 'application.css' | asset_url | stylesheet_tag }}`}
          </pre>
        </div>
        
        <div className="bg-white p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">4. Friends Theme Tags</h3>
          <p className="text-gray-600 mb-3">
            Add these tags to your Shopify products for theme filtering:
          </p>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-friends-yellow text-friends-purple p-3 rounded">central-perk</div>
            <div className="bg-friends-red text-white p-3 rounded">lobster</div>
            <div className="bg-friends-blue text-white p-3 rounded">pivot</div>
            <div className="bg-friends-green text-white p-3 rounded">smelly-cat</div>
            <div className="bg-friends-purple text-white p-3 rounded">how-you-doin</div>
            <div className="bg-friends-orange text-white p-3 rounded">general</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopifyIntegration;