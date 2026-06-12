import { useState, type ReactNode } from 'react'
import AnimatedSection from './AnimatedSection'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

//thx ai for sorting ts
const ROWS: { icon: ReactNode; free: string; paid: string; premium: string }[] = [
  {
    icon: <img src="/icons/api-calls.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: '1,000 calls / month', paid: '50,000 calls / month', premium: 'Unlimited calls',
  },
  {
    icon: <img src="/icons/providers.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: 'Basic providers', paid: 'Extended providers', premium: 'All providers',
  },
  {
    icon: <img src="/icons/docs.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: 'Standard docs', paid: 'Advanced docs', premium: 'Advanced docs',
  },
  {
    icon: <img src="/icons/support.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: 'Community support', paid: 'Email support', premium: 'Priority support',
  },
  {
    icon: <img src="/icons/rate-limit.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: '10 req / minute', paid: '100 req / minute', premium: '750 req / minute',
  },
  {
    icon: <img src="/icons/analytics.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: '—', paid: 'Usage analytics', premium: 'Detailed analytics',
  },
  {
    icon: <img src="/icons/integrations.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: '—', paid: '—', premium: 'Custom integrations',
  },
  {
    icon: <img src="/icons/account-manager.svg" width="24" height="24" alt="" style={{ filter: 'brightness(0) invert(1)', opacity: 0.7 }} />,
    free: '—', paid: '—', premium: 'Dedicated account manager',
  },
]

const PLANS = [
  {
    name: 'Free', price: '$0', period: '/month',
    desc: 'The only plan you might need to start.',
    cta: 'Get', key: 'free' as const,
    specs: [
      'Rate limit: 10 requests/minute',
      'Basic anime/manga sources only',
      'No priority support',
    ],
  },
  {
    name: 'Paid', price: '$5', period: '/month',
    desc: 'More calls, more sources.',
    cta: 'Buy', key: 'paid' as const,
    specs: [
      'Rate limit: 100 requests/minute',
      'Most anime/manga/novel sources',
      'Support response: 24–48h',
    ],
  },
  {
    name: 'Premium', price: '$10', period: '/month',
    desc: 'The full suite, no limits.',
    cta: 'Buy', key: 'premium' as const,
    specs: [
      'Rate limit: 750 requests/minute',
      'All sources including premium',
      'Priority support: 1–24h response',
    ],
  },
]

const COMPARISON_ROWS = [
  { feature: 'API Calls',           free: '1,000/month',  paid: '50,000/month',   premium: 'Unlimited' },
  { feature: 'Rate Limit',          free: '10 req/min',   paid: '100 req/min',    premium: '750 req/min' },
  { feature: 'Provider Access',     free: 'Basic',        paid: 'Extended',       premium: 'All sources' },
  { feature: 'Support',             free: 'Community',    paid: 'Email (24-48h)', premium: 'Priority (1-24h)' },
  { feature: 'Analytics',           free: '—',            paid: 'Usage',          premium: 'Detailed' },
  { feature: 'Custom integrations', free: '—',            paid: '—',              premium: 'Yes' },
  { feature: 'Account manager',     free: '—',            paid: '—',              premium: 'Dedicated' },
]

const FAQS = [
  { q: 'What happens if I exceed my rate limits?',  a: 'Requests will be throttled or rejected with a 429 status code. Upgrade for higher limits.' },
  { q: 'Can I change my plan anytime?',             a: 'Yes, upgrade or downgrade at any time. Changes take effect immediately and billing is prorated.' },
  { q: 'What providers are included?',              a: 'Free covers basic anime/manga. Paid adds light novels and more sources. Premium unlocks everything.' },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
        padding: '1.2rem 0', background: 'none', border: 'none', cursor: 'pointer',
        color: '#fff', textAlign: 'left', fontFamily: SF,
      }}>
        <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em' }}>{q}</span>
        <span style={{
          fontSize: 20, color: 'rgba(255,255,255,0.3)', display: 'inline-block', flexShrink: 0,
          transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s ease',
        }}>+</span>
      </button>
      <div style={{ overflow: 'hidden', maxHeight: open ? 200 : 0, transition: 'max-height 0.3s ease' }}>
        <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, paddingBottom: '1.2rem', fontFamily: SF, margin: 0 }}>{a}</p>
      </div>
    </div>
  )
}

export default function PricingSection() {
  return (
    <section id="pricing" style={{ background: '#000', borderTop: '1px solid rgba(255,255,255,0.06)', color: '#fff', fontFamily: SF }}>
      <div style={{ padding: '100px 0' }}>

        <AnimatedSection style={{ textAlign: 'center', marginBottom: '4rem', padding: '0 2rem' }}>
          <h2 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.0, color: '#fff', margin: '0 0 1rem' }}>
            Find your plan.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, maxWidth: 440, margin: '0 auto', lineHeight: 1.65 }}>
            Heartbreaking, we know but this gives us support to continue Crysoline as the way it is!
          </p>
        </AnimatedSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: 860, margin: '0 auto' }} className="pricing-grid">
          {PLANS.map((plan) => (
            <div key={plan.name} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '1.25rem 1.25rem', textAlign: 'center',
              position: 'relative',
            }}>
              {plan.key === 'paid' && (
                <div style={{
                  position: 'absolute',
                  top: -1,
                  left: '50%',
                  transform: 'translateX(-50%) translateY(-50%)',
                  background: '#1a1a1a',
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  borderRadius: 9999,
                  padding: '6px 18px',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: 'rgba(255,255,255,0.65)',
                  whiteSpace: 'nowrap',
                }}>
                  MOST POPULAR
                </div>
              )}

              <div style={{ minHeight: 148, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                <h3 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.035em', color: '#fff', margin: '0 0 6px' }}>
                  {plan.name}
                </h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: '0 0 16px', lineHeight: 1.5, width: 180, minHeight: 38 }}>
                  {plan.desc}
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', margin: '0 0 12px' }}>
                  {plan.price}<span style={{ fontSize: 11, marginLeft: 1 }}>{plan.period}</span>
                </p>
                <a href="/pricing" style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  padding: '7px 24px', borderRadius: 9999,
                  fontSize: 13.5, fontWeight: 600,
                  background: 'rgba(255,255,255,0.14)', color: '#fff',
                  textDecoration: 'none', transition: 'background 0.15s ease',
                  fontFamily: SF, cursor: 'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)' }}
                >
                  {plan.cta}
                </a>
              </div>

              <div style={{ width: '100%', margin: '16px 0', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 14 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.3)', margin: '0 0 10px' }}>
                  Specifications
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {plan.specs.map(s => (
                    <li key={s} style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', alignItems: 'center' }}>
                {ROWS.map((row, ri) => {
                  const label = row[plan.key]
                  const isUnavail = label === '—'
                  return (
                    <div key={ri} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, height: 54, justifyContent: 'center' }}>
                      {isUnavail ? (
                        <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 18, lineHeight: 1 }}>—</span>
                      ) : (
                        <>
                          <span style={{ color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', height: 24 }}>{row.icon}</span>
                          <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)', lineHeight: 1.35 }}>{label}</span>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: 860, margin: '80px auto 0', padding: '0 2rem' }}>
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', margin: 0 }}>
              Feature Comparison
            </h2>
          </AnimatedSection>
          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <div style={{ minWidth: 480, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '11px 14px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Feature</div>
                {['Free','Paid','Premium'].map(h => (
                  <div key={h} style={{ padding: '11px 10px', fontSize: 12, fontWeight: 700, color: '#fff', textAlign: 'center' }}>{h}</div>
                ))}
              </div>
              {COMPARISON_ROWS.map((row, i) => (
                <div key={row.feature} style={{
                  display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
                  borderBottom: i < COMPARISON_ROWS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                }}>
                  <div style={{ padding: '11px 14px', fontSize: 13, fontWeight: 500, color: '#fff' }}>{row.feature}</div>
                  {[row.free, row.paid, row.premium].map((val, j) => (
                    <div key={j} style={{ padding: '11px 10px', fontSize: 12, color: val === '—' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.55)', textAlign: 'center' }}>{val}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 640, margin: '72px auto 0', padding: '0 2rem' }}>
          <AnimatedSection style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', margin: 0 }}>
              Frequently Asked Questions
            </h2>
          </AnimatedSection>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 680px) {
          .pricing-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
