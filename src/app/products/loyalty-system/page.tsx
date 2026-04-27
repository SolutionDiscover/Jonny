import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata['loyalty-system'];

export default function LoyaltySystemPage() {
  return <ProductPageTemplate {...productPages['loyalty-system']} />;
}
