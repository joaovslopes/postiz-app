import { BRAND_NAME } from '@gitroom/react/brand.config';
export const dynamic = 'force-dynamic';
import { Login } from '@gitroom/frontend/components/auth/login';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Entrar`,
  description: '',
};
export default async function Auth() {
  return <Login />;
}
