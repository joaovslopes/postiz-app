import { BRAND_NAME } from '@gitroom/react/brand.config';
import { LifetimeDeal } from '@gitroom/frontend/components/billing/lifetime.deal';
export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Plano vitalício`,
  description: '',
};
export default async function Page() {
  return <LifetimeDeal />;
}
