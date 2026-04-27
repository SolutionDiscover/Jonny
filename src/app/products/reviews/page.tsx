import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata.reviews;

export default function ReviewsPage() {
  return <ProductPageTemplate {...productPages.reviews} />;
}
