import { ImageResponse } from 'next/og';

export const alt = 'DailyCards by Varnex Solutions: Learn and apply each day.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96, background: '#172554', color: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 38, fontWeight: 700, marginBottom: 40 }}>
          <div style={{ width: 30, height: 40, borderRadius: 6, background: '#4F46E5', marginRight: 26, boxShadow: '8px 8px 0 #06B6D4' }} />
          DailyCards
        </div>
        <div style={{ fontSize: 92, lineHeight: 1.06, fontWeight: 700, display: 'flex', flexWrap: 'wrap', letterSpacing: -2 }}>
          Learn and apply <span style={{ color: '#67E8F9', marginLeft: 22 }}>each day.</span>
        </div>
        <div style={{ fontSize: 32, color: '#C7D2FE', marginTop: 36 }}>Lessons, hands-on practice and assessments. By Varnex Solutions.</div>
      </div>
    ),
    size,
  );
}
