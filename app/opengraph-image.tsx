import { ImageResponse } from 'next/og';

export const alt = 'DailyCards by Varnex Solutions: Learn and apply each day.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96, background: '#FAF9F5', color: '#141413' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, marginBottom: 40 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: '#D97757', marginRight: 16 }} />
          DailyCards
        </div>
        <div style={{ fontSize: 88, lineHeight: 1.08, fontFamily: 'Georgia, serif', display: 'flex', flexWrap: 'wrap' }}>
          Learn and apply <span style={{ color: '#D97757', marginLeft: 20 }}>each day.</span>
        </div>
        <div style={{ fontSize: 30, color: '#5E5D59', marginTop: 36 }}>by Varnex Solutions</div>
      </div>
    ),
    size,
  );
}
