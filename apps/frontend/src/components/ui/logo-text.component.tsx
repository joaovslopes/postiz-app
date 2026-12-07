import React from 'react';
import { Logo } from '@gitroom/frontend/components/new-layout/logo';
import { BRAND_NAME } from '@gitroom/react/brand.config';

export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-[8px]">
      <Logo size={36} className="min-w-[36px] min-h-[36px]" />
      <span className="text-[24px] font-[700] leading-none">{BRAND_NAME}</span>
    </div>
  );
};
