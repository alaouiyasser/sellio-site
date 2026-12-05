import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Share image used by app/opengraph-image.jsx and app/twitter-image.jsx.
export const alt = 'Sellio : Confirmation COD automatique sur WhatsApp';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BLUE = '#1800AD';
const YELLOW = '#FFDE59';
const GEAR = 'M19.80 2.40 L28.20 2.40 L27.39 7.34 L33.38 9.82 L36.30 5.76 L42.24 11.70 L38.18 14.62 L40.66 20.61 L45.60 19.80 L45.60 28.20 L40.66 27.39 L38.18 33.38 L42.24 36.30 L36.30 42.24 L33.38 38.18 L27.39 40.66 L28.20 45.60 L19.80 45.60 L20.61 40.66 L14.62 38.18 L11.70 42.24 L5.76 36.30 L9.82 33.38 L7.34 27.39 L2.40 28.20 L2.40 19.80 L7.34 20.61 L9.82 14.62 L5.76 11.70 L11.70 5.76 L14.62 9.82 L20.61 7.34 Z';

const font = (file) => readFile(join(process.cwd(), 'lib/og', file));

export async function renderShareImage() {
  const [extraBold, bold] = await Promise.all([font('Poppins-ExtraBold.ttf'), font('Poppins-Bold.ttf')]);

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: BLUE, color: '#fff', fontFamily: 'Poppins' }}>
        <div style={{ display: 'flex', fontSize: 190, fontWeight: 800, lineHeight: 1, letterSpacing: '0.02em', marginTop: 40 }}>
          <span>SELL</span>
          <div style={{ display: 'flex', position: 'relative' }}>
            <span>I</span>
            <div style={{ position: 'absolute', left: 0, right: 0, top: -54, display: 'flex', justifyContent: 'center' }}>
              <svg width="76" height="76" viewBox="0 0 48 48">
                <path fill={YELLOW} d={GEAR} />
                <circle cx="24" cy="24" r="6.5" fill={BLUE} />
              </svg>
            </div>
          </div>
          <span>O</span>
        </div>
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, marginTop: 26 }}>Confirmation COD automatique sur WhatsApp</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Poppins', data: extraBold, weight: 800, style: 'normal' },
        { name: 'Poppins', data: bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
