import { BRAND_NAME } from '@gitroom/react/brand.config';
export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { AfterActivate } from '@gitroom/frontend/components/auth/after.activate';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Ative sua conta`,
  description: '',
};
export default async function Auth() {
  return <AfterActivate />;
}
