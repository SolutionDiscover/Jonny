import { ProductPageTemplate } from '@/components/marketing/ProductPageTemplate';
import { productMetadata, productPages } from '@/components/marketing/productPages';

export const metadata = productMetadata['reservation-system'];

export default function ReservationSystemPage() {
  return <ProductPageTemplate {...productPages['reservation-system']} />;
}
