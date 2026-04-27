import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#09090b',
          color: 'white',
          padding: 72,
          fontFamily: 'Arial, Helvetica, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 12% 10%, rgba(99,102,241,0.42), transparent 36%), radial-gradient(circle at 88% 20%, rgba(16,185,129,0.32), transparent 34%), linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0))',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, position: 'relative' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: 'white',
              color: '#09090b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            C
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Choise</div>
        </div>
        <div
          style={{
            position: 'relative',
            maxWidth: 920,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              fontSize: 76,
              lineHeight: 0.95,
              letterSpacing: -4,
              fontWeight: 800,
            }}
          >
            The operating system for modern restaurants.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              lineHeight: 1.35,
              color: '#d4d4d8',
              maxWidth: 760,
            }}
          >
            QR ordering, pay-at-table, delivery, reservations, loyalty, and marketing in one premium platform.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, position: 'relative' }}>
          {['0% marketplace commission', '14-day trial', 'Launch in under an hour'].map((item) => (
            <div
              key={item}
              style={{
                border: '1px solid rgba(255,255,255,0.18)',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: 999,
                padding: '12px 18px',
                color: '#e4e4e7',
                fontSize: 20,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
