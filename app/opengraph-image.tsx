import { ImageResponse } from 'next/og';

export const alt = 'Stridemind. Train your body and your mind on the same walk.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#1F3A1B',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          padding: '80px',
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            left: -100,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 50,
            padding: '8px 24px',
            marginBottom: 40,
          }}
        >
          {/* "44-study meta-analysis" is the verified Khan et al. 2025 EGM
              figure used across the site; the old "30+ clinical studies" badge
              here was a stale leftover the hero already corrected. */}
          <span style={{ color: '#FCEFD2', fontSize: 18, fontFamily: 'sans-serif' }}>
            Backed by a 44-study meta-analysis
          </span>
        </div>

        {/* Headline. Satori (next/og) refuses divs with multiple children and
            no explicit display, which is why this image failed to prerender
            under Next 16; an explicit flex column of one span per line is the
            supported way to stack the three lines. */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            fontSize: 66,
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.1,
            marginBottom: 32,
          }}
        >
          <span>Train your body and your mind</span>
          <span style={{ color: '#E2A93A' }}>on the same walk.</span>
        </div>

        {/* Subtext */}
        <div
          style={{
            fontSize: 28,
            color: '#E6EFDF',
            textAlign: 'center',
            maxWidth: 800,
            lineHeight: 1.5,
            fontFamily: 'sans-serif',
          }}
        >
          Audio-guided dual-task training for adults 55+
        </div>

        {/* Bottom brand */}
        <div
          style={{
            position: 'absolute',
            bottom: 48,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ color: '#E2A93A', fontSize: 24, fontWeight: 700, fontFamily: 'sans-serif' }}>
            Stridemind
          </span>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 24 }}>•</span>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 20, fontFamily: 'sans-serif' }}>
            Free to download on iOS
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
