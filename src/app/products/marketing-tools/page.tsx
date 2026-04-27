import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata['marketing-tools'];

export default function MarketingToolsPage() {
  return <ProductPageTemplate {...productPages['marketing-tools']} />;
}
