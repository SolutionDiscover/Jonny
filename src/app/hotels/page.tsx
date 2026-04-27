import { IndustryPageTemplate } from '@/components/marketing/IndustryPageTemplate';
import { industryMetadata, industryPages } from '@/components/marketing/industryPages';

export const metadata = industryMetadata.hotels;

export default function HotelsPage() {
  return <IndustryPageTemplate {...industryPages.hotels} />;
}
