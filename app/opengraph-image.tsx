import { ImageResponse } from 'next/og';
import fs from 'node:fs';
import path from 'node:path';

export const alt = 'TrueNet IT Solutions — Your Digital Growth Partner';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logoPath = path.join(
    process.cwd(),
    'public',
    'images',
    'truenet-logo-badge.png'
  );
  let logoSrc = '';
  try {
    const logoBuffer = fs.readFileSync(logoPath);
    logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;
  } catch {
    logoSrc = '';
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 76px',
          background:
            'linear-gradient(135deg, #F8FAFF 0%, #FFFFFF 52%, #EFF6FF 100%)',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
          }}
        >
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt="TrueNet IT Solutions logo"
              width={64}
              height={64}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
              }}
            />
          ) : null}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                fontSize: '26px',
                fontWeight: 700,
                color: '#111827',
                letterSpacing: '-0.02em',
              }}
            >
              TrueNet IT Solutions
            </span>
            <span
              style={{
                fontSize: '16px',
                fontWeight: 500,
                color: '#2563EB',
              }}
            >
              Your Digital Growth Partner
            </span>
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              fontSize: '74px',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
              color: '#111827',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>
              <span style={{ color: '#2563EB' }}>Dikhenge</span> Tabhi,
            </span>
            <span style={{ color: '#1D4ED8' }}>Bikenge!</span>
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#475569',
              maxWidth: '780px',
              lineHeight: 1.4,
            }}
          >
            Websites, Mobile Apps, Custom CRM/ERP Software &amp;
            Performance-Driven Digital Marketing.
          </div>
        </div>

        {/* Bottom 4 Service Verticals Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E5E7EB',
            paddingTop: '24px',
            fontSize: '17px',
            fontWeight: 600,
            color: '#334155',
          }}
        >
          <div style={{ display: 'flex', gap: '28px' }}>
            <span>Website Dev</span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span>App Dev</span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span>Software &amp; CRM</span>
            <span style={{ color: '#CBD5E1' }}>•</span>
            <span>Marketing &amp; SEO</span>
          </div>
          <span style={{ color: '#2563EB', fontWeight: 700 }}>
            truenetitsolution.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
