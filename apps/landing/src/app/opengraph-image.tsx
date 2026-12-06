import { ImageResponse } from 'next/og';

import { LogoMark } from '@bazaro/ui';

import { brandColors } from '../config';

export const alt = 'Bazaro';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 48,
        background: brandColors.navy,
      }}
    >
      <LogoMark
        width={200}
        height={200}
        viewBox="4 4 40 40"
        cutoutColor={brandColors.navy}
        style={{ color: brandColors.blue }}
      />
      <span
        style={{
          color: brandColors.white,
          fontSize: 168,
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
        bazaro
      </span>
    </div>,
    size,
  );
}
