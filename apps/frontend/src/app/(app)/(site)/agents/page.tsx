import { BRAND_NAME } from '@gitroom/react/brand.config';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: `${BRAND_NAME} - Agente`,
  description: '',
};

export default async function Page() {
  return redirect('/agents/new');
}
