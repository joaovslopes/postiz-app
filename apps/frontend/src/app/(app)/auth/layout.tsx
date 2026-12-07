import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { BRAND_NAME } from '@gitroom/react/brand.config';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
          </div>
        </div>
        <div className="flex-1 hidden lg:flex flex-col items-center justify-center rounded-[12px] bg-gradient-to-br from-brand/30 via-brand/10 to-transparent px-[40px]">
          <div className="max-w-[520px] flex flex-col gap-[32px]">
            <div className="text-[40px] font-[700] leading-[1.15]">
              Suas redes sociais,
              <br />
              <span className="text-brand-soft">organizadas num só lugar.</span>
            </div>
            <div className="text-[18px] text-white/70">
              Com o {BRAND_NAME} você planeja, agenda e publica seus posts em
              várias redes ao mesmo tempo, sem complicação.
            </div>
            <div className="flex flex-col gap-[16px] text-[17px]">
              {[
                'Agende posts para Instagram, Facebook, TikTok, YouTube e mais',
                'Veja tudo o que vai ao ar num calendário simples',
                'Trabalhe em equipe com aprovação antes de publicar',
              ].map((item) => (
                <div key={item} className="flex items-center gap-[12px]">
                  <span className="flex items-center justify-center min-w-[28px] h-[28px] rounded-full bg-brand text-white text-[14px]">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MantineWrapper>
  );
}
