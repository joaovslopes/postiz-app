import { BRAND_NAME } from '@gitroom/react/brand.config';
export const dynamic = 'force-dynamic';
import { LaunchesComponent } from '@gitroom/frontend/components/launches/launches.component';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Calendário`,
  description: '',
};
export default async function Index() {
  return <LaunchesComponent />;
}
