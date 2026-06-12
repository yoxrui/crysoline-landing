import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

const sections = [
  {
    title: '1. Introduction',
    content: `Welcome to Crysoline ("we," "our," or "us"). This page explains what we actually keep, why we keep it, and when we might have to share it.\n\nBy using our service, you agree to the data practices described here.`,
  },
  {
    title: '2. Information We Collect',
    subsections: [
      {
        title: '2.1 Information You Provide',
        items: [
          'Account details like email and username',
          'Billing information needed to process payments',
          'Support messages and anything you send us directly',
        ],
      },
      {
        title: '2.2 Information We Collect Automatically',
        items: [
          'Basic API request logs, such as endpoint, timestamp, status code, and error details',
          'Information needed to keep the service running and catch broken stuff early',
        ],
      },
    ],
  },
  {
    title: '3. How We Use Your Information',
    items: [
      'Run and maintain the API',
      'Process billing and keep accounts in good standing',
      'See when something is broken and fix it',
      'Handle support requests',
      'Keep the service secure and prevent abuse',
      'Meet legal requirements when needed',
    ],
  },
  {
    title: '4. Information Sharing and Disclosure',
    content: 'We do not sell your information, and we do not hand it to ad networks or analytics companies. The only times we share anything are:',
    subsections: [
      {
        title: '4.1 Service Providers',
        content: 'We may share billing information with payment processors when you pay for the service. If we ever need another provider to keep the service working, they only get what is needed for that job.',
      },
      {
        title: '4.2 Legal Requirements',
        content: 'We may disclose information if required by law, court order, or government regulation, or if we need to protect the service or our users.',
      },
    ],
  },
  {
    title: '5. Data Security',
    content: 'We take reasonable steps to keep the little bit of data we hold safe. That includes:',
    items: [
      'Access controls and authentication',
      'Keeping sensitive data out of places it does not need to be',
      'Monitoring for obvious abuse or weird behavior',
    ],
  },
  {
    title: '6. Data Retention',
    content: 'We keep data only as long as we need it. Billing records stay around as long as the law or accounting requires. API logs are kept for a limited time so we can debug issues, then they are removed.',
  },
  {
    title: '7. Your Rights',
    content: 'You have the right to:',
    items: [
      'Ask what information we have about you',
      'Correct billing or account details that are wrong',
      'Delete your account and personal information',
      'Ask us about how your data is being used',
    ],
  },
  {
    title: '8. Analytics',
    content: 'We do not run analytics or tracking tools on our users. We are not trying to profile visitors, build funnels, or collect browsing habits. We only keep the logs needed to spot broken API behavior.',
  },
  {
    title: '9. Changes to This Privacy Policy',
    content: 'We may update this policy from time to time. If something important changes, we will post the new version here and update the date at the top.',
  },
  {
    title: '10. Contact Us',
    content: 'If you have questions about this policy or the data we keep, contact us at:\n\nEmail: privacy@crysoline.moe\nResponse time: Within 48 hours',
  },
]

export default function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff', fontFamily: SF }}>
      <Navbar />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '100px 2rem 80px' }}>
        <div style={{ marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem', color: '#fff' }}>Privacy Policy</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>Last updated: 07 May, 2026</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {sections.map((section, i) => (
            <div key={i}>
              <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '1rem', color: '#fff' }}>{section.title}</h2>
              {section.content && (
                <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: section.items || section.subsections ? '1rem' : 0, whiteSpace: 'pre-line' }}>
                  {section.content}
                </p>
              )}
              {section.items && (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {section.items.map((item, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                      <span style={{ color: 'rgba(255,255,255,0.25)', marginTop: 2, flexShrink: 0 }}>·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.subsections && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: section.content ? '0.5rem' : 0 }}>
                  {section.subsections.map((sub, j) => (
                    <div key={j} style={{ paddingLeft: '1rem', borderLeft: '2px solid rgba(255,255,255,0.08)' }}>
                      <h3 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.03em', color: '#fff', marginBottom: '0.6rem' }}>{sub.title}</h3>
                      {sub.content && <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{sub.content}</p>}
                      {sub.items && (
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: sub.content ? '0.5rem' : 0 }}>
                          {sub.items.map((item, k) => (
                            <li key={k} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                              <span style={{ color: 'rgba(255,255,255,0.25)', flexShrink: 0 }}>·</span>{item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}
