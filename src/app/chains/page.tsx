import { IndustryPageTemplate } from '@/components/marketing/IndustryPageTemplate';
import { industryMetadata, industryPages } from '@/components/marketing/industryPages';

export const metadata = industryMetadata.chains;

export default function ChainsPage() {
  return <IndustryPageTemplate {...industryPages.chains} />;
}
