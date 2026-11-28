import { ImageResponse } from 'next/og';

export const alt = 'Bazaro: sua loja de produtos digitais';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const NAVY = '#0a1324';
const BLUE = '#5b8cff';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: NAVY,
      }}
    >
      <svg width="240" height="240" viewBox="4 4 40 40" fill="none">
        <rect x="4" y="4" width="40" height="40" rx="12" fill={BLUE} />
        <g
          transform="translate(2 1.5)"
          stroke={NAVY}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 10v20" />
          <path d="M11.5 24.5 17 30l5.5-5.5" />
          <path d="M21 20.5a7.5 7.5 0 1 1 0 12" />
        </g>
      </svg>
    </div>,
    size,
  );
}
