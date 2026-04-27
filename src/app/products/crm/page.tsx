import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata.crm;

export default function CRMPage() {
  return <ProductPageTemplate {...productPages.crm} />;
}
