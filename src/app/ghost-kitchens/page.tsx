import { IndustryPageTemplate } from '@/components/marketing/IndustryPageTemplate';
import { industryMetadata, industryPages } from '@/components/marketing/industryPages';

export const metadata = industryMetadata['ghost-kitchens'];

export default function GhostKitchensPage() {
  return <IndustryPageTemplate {...industryPages['ghost-kitchens']} />;
}
