import { IndustryPageTemplate } from '@/components/marketing/IndustryPageTemplate';
import { industryMetadata, industryPages } from '@/components/marketing/industryPages';

export const metadata = industryMetadata.cafes;

export default function CafesPage() {
  return <IndustryPageTemplate {...industryPages.cafes} />;
}
