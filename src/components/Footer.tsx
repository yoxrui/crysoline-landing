import faviconUrl from '../../favicon.svg'

const SF      = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
const MUNKEY  = "'Munkeyshine', 'SF Pro Display', -apple-system, sans-serif"

const NAV_GROUPS: { heading: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Documentation', href: 'https://docs.crysoline.moe', external: true },
      { label: 'API Status',    href: 'https://status.crysoline.moe', external: true },
    ],
  },
  {
    heading: 'Team',
    links: [
      { label: 'About',   href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy',   href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
]

const SOCIALS = [
  {
    label: 'Discord',
    href: 'https://discord.gg/crysoline',
    icon: (
      <svg
        width="22" height="22" viewBox="0 0 20 19" fill="currentColor"
        aria-hidden="true"
        style={{ display: 'block', pointerEvents: 'none', userSelect: 'none' }}
      >
        <path d="M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:support@crysoline.moe',
    icon: (
      <svg
        width="22" height="22" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true"
        style={{ display: 'block', pointerEvents: 'none', userSelect: 'none' }}
      >
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#000',
      borderTop: '1px solid rgba(255,255,255,0.08)',
      fontFamily: SF,
      color: '#fff',
      padding: '48px 0 32px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 48px' }}>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 32,
        }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <img
              src={faviconUrl} alt="Crysoline"
              style={{ width: 34, height: 34, userSelect: 'none', pointerEvents: 'none' }}
              draggable={false}
            />
            <span style={{
              fontFamily: MUNKEY,
              fontSize: 22,
              fontWeight: 400,
              color: '#fff',
              letterSpacing: '0.01em',
              lineHeight: 1,
            }}>
              Crysoline
            </span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {SOCIALS.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  color: 'rgba(255,255,255,0.45)',
                  textDecoration: 'none',
                  transition: 'color 0.15s',
                  userSelect: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: 32 }} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
            gap: '2rem',
            marginBottom: 40,
          }}
          className="footer-grid"
        >
          <div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)', lineHeight: 1.7, maxWidth: 240, margin: 0 }}>
              Anime, manga, and light novel data through one simple REST API.
            </p>
          </div>

          {NAV_GROUPS.map(group => (
            <div key={group.heading}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.32)', margin: '0 0 14px', letterSpacing: '0.01em' }}>
                {group.heading}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {group.links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.external ? '_blank' : undefined}
                      rel={l.external ? 'noopener noreferrer' : undefined}
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.15s', fontFamily: SF }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#fff' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, textAlign: 'center' }}>
          <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.28)', margin: 0, fontFamily: SF }}>
            &copy; 2026 Crysoline. All rights reserved.
          </p>
        </div>

      </div>

      <style>{`
        @media (max-width: 680px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
