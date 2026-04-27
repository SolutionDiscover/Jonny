import { IndustryPageTemplate } from '@/components/marketing/IndustryPageTemplate';
import { industryMetadata, industryPages } from '@/components/marketing/industryPages';

export const metadata = industryMetadata.restaurants;

export default function RestaurantsPage() {
  return <IndustryPageTemplate {...industryPages.restaurants} />;
}
