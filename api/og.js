import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

const h = (type, style, children, extra = {}) => ({ type, props: { style, children, ...extra } });

export default function handler() {
  return new ImageResponse(
    h('div', { width: '100%', height: '100%', display: 'flex', background: '#14213d', color: '#fbf8f1', fontFamily: 'sans-serif' }, [
      h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 64px', width: '760px' }, [
        h('div', { fontSize: 26, letterSpacing: 4, color: '#f0a273', fontWeight: 700 }, 'TECHNOLOGY TRANSFORMATION EXECUTIVE'),
        h('div', { fontSize: 76, fontWeight: 700, marginTop: 18, lineHeight: 1.05 }, 'Bernedette Atong'),
        h('div', { fontSize: 32, marginTop: 24, color: '#dde3ef', lineHeight: 1.35 }, 'Finance, ERP & risk programs · PMO leadership · Doctoral research'),
        h('div', { display: 'flex', marginTop: 40, height: 6, width: 120, background: '#c4561a' }, ''),
      ]),
      h('div', { display: 'flex', width: '440px', height: '100%' }, [
        h('img', { width: '440px', height: '630px', objectFit: 'cover', objectPosition: 'center 20%' }, undefined,
          { src: 'https://bernedette-atong-portfolio.vercel.app/assets/Headshot.jpeg', width: 440, height: 630 }),
      ]),
    ]),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } }
  );
}
