import { BRAND_NAME } from '@gitroom/react/brand.config';
export const dynamic = 'force-dynamic';
import { Forgot } from '@gitroom/frontend/components/auth/forgot';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Esqueci a senha`,
  description: '',
};
export default async function Auth() {
  return <Forgot />;
}
