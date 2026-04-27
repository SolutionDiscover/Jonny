import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata['collection-point'];

export default function CollectionPointPage() {
  return <ProductPageTemplate {...productPages['collection-point']} />;
}
