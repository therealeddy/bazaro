import { ImageResponse } from 'next/og';

import { APP_NAME } from '@bazaro/shared';
import { LogoMark } from '@bazaro/ui';

import { brandColors } from '../config';

export const alt = APP_NAME;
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
        background: brandColors.navy,
      }}
    >
      <LogoMark
        width={240}
        height={240}
        viewBox="4 4 40 40"
        cutoutColor={brandColors.navy}
        style={{ color: brandColors.blue }}
      />
    </div>,
    size,
  );
}
