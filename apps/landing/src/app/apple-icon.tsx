import { ImageResponse } from 'next/og';

import { LogoMark } from '@bazaro/ui';

import { brandColors } from '../config';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: brandColors.navy,
      }}
    >
      <LogoMark
        width={132}
        height={132}
        viewBox="4 4 40 40"
        cutoutColor={brandColors.navy}
        style={{ color: brandColors.blue }}
      />
    </div>,
    size,
  );
}
