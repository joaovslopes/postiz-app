import { BRAND_NAME } from '@gitroom/react/brand.config';
export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { PlatformAnalytics } from '@gitroom/frontend/components/platform-analytics/platform.analytics';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Análises`,
  description: '',
};
export default async function Index() {
  return <PlatformAnalytics />;
}
