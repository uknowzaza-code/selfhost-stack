import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'SelfHost Stack — 48 Self-Hosted Open-Source SaaS Alternatives';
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
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 55%, #064e3b 100%)',
          padding: '64px',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '2px solid rgba(52, 211, 153, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 800,
              color: '#34d399',
            }}
          >
            &gt;_
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              SelfHost Stack
            </span>
            <span style={{ fontSize: '16px', color: '#94a3b8' }}>
              selfhost-stack.vercel.app
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            Replace Expensive SaaS With Software You Own
          </div>
          <div style={{ fontSize: '26px', color: '#cbd5e1', lineHeight: 1.4 }}>
            Compare 48+ verified open-source alternatives to Zapier, ChatGPT, Google Photos,
            Notion, Datadog &amp; Vercel.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '20px',
              fontWeight: 700,
              color: '#6ee7b7',
            }}
          >
            48+ Open-Source Tools
          </div>
          <div
            style={{
              background: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid rgba(71, 85, 105, 0.8)',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '20px',
              fontWeight: 700,
              color: '#e2e8f0',
            }}
          >
            6 Curated Stacks
          </div>
          <div
            style={{
              background: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid rgba(71, 85, 105, 0.8)',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '20px',
              fontWeight: 700,
              color: '#34d399',
            }}
          >
            Save $1,000+/yr
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
