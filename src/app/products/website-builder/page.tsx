import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata['website-builder'];

export default function WebsiteBuilderPage() {
  return <ProductPageTemplate {...productPages['website-builder']} />;
}
