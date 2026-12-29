import { ImageResponse } from 'next/og';

// iOS home-screen icon (180×180 PNG), generated at build time from the Arch mark.
// iOS rounds the corners itself, so the background is a full square.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0f1b2d' }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M17 50V30a15 15 0 0 1 30 0v20" fill="none" stroke="#f7f3ec" strokeWidth="2.6" />
          <path d="M28.6 10.5h6.8l-1.3 7.5h-4.2z" fill="#c4a57a" />
          <path d="M12 50.5h40" stroke="#f7f3ec" strokeWidth="2.6" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
