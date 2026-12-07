import { BRAND_NAME } from '@gitroom/react/brand.config';
import { Metadata } from 'next';
import { Agent } from '@gitroom/frontend/components/agents/agent';
import { AgentChat } from '@gitroom/frontend/components/agents/agent.chat';
export const metadata: Metadata = {
  title: `${BRAND_NAME} - Agente`,
  description: '',
};
export default async function Page() {
  return (
    <AgentChat />
  );
}
