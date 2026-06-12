import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SF = "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using Crysoline's API service ("Service"), you agree to these Terms of Service ("Terms"). If you do not agree, do not use the Service.\n\nThese Terms are the deal between you and Crysoline for using the API.`,
  },
  {
    title: '2. Description of Service',
    content: 'Crysoline provides an API for anime, manga, light novels, and related content. The goal is simple: make scraped data easier for developers to use. Our Service includes:',
    items: [
      'REST API endpoints for fetching data',
      'Multiple data sources stitched together in one place',
      'Rate-limited access based on subscription tier',
      'Docs and developer resources',
    ],
  },
  {
    title: '3. Account Registration',
    content: 'To use the Service, you need an account. You agree to:',
    items: [
      'Provide accurate account and billing information',
      'Maintain the security of your account credentials',
      'Accept responsibility for activity under your account',
      'Tell us quickly if you think someone got into your account',
    ],
  },
  {
    title: '4. API Usage and Restrictions',
    subsections: [
      {
        title: '4.1 Permitted Use',
        content: 'You may use our API to:',
        items: [
          'Use anime, manga, and light novel data in your apps and tools',
          'Access data within your subscription limits',
          'Cache responses for reasonable periods if it helps performance',
        ],
      },
      {
        title: '4.2 Prohibited Use',
        content: 'You may not:',
        items: [
          'Bypass rate limits or try to dodge them',
          'Resell, redistribute, or sublicense API access',
          'Use the Service for illegal, harmful, or malicious purposes',
          'Try to reverse engineer, decompile, or hack our systems',
          'Use automated tools to scrape beyond API limits',
          'Share your API keys with people who should not have them',
        ],
      },
    ],
  },
  {
    title: '5. Payment Terms',
    content: 'Subscriptions are billed monthly in advance. We only use the billing info needed to make that work and keep the books correct. Please note:',
    items: [
      'All fees are non-refundable except as required by law',
      'We may change pricing with 30 days notice',
      'Failed payments may result in service suspension',
    ],
  },
  {
    title: '6. Rate Limits and Fair Use',
    content: 'Our Service uses rate limits based on your subscription tier. They exist so people do not hammer the API into the ground. If you go over them, it may result in:',
    items: [
      'Request throttling or rejection',
      'Temporary account suspension',
      'Required upgrade to higher tier',
    ],
  },
  {
    title: '7. Intellectual Property',
    content: `The Service and its infrastructure are protected by intellectual property laws. We do not claim ownership of the data returned by the API. That data belongs to the original providers or rights holders.\n\nIf we get a DMCA or copyright-related request, we will pass it on to the relevant provider. We are just the middle layer and do not host the returned content ourselves.`,
  },
  {
    title: '8. Data Accuracy and Availability',
    content: 'We try to keep the data accurate and current, but we do not promise perfection. Things can change at the source, and that is part of the deal. If something breaks, it may cause:',
    items: [
      'Missing or stale data',
      'Source outages or changes without notice',
      'Temporary downtime for maintenance or fixes',
    ],
  },
  {
    title: '9. Privacy and Data Protection',
    content: 'Check our Privacy Policy for the details, but the short version is: we keep basic account and billing info, we keep API logs when we need to debug the service, and we do not run user analytics. We also do not sell your data or share it for ad stuff.',
  },
  {
    title: '10. Termination',
    content: 'Either side can end the agreement at any time:',
    items: [
      'You may cancel your subscription at any time',
      'We may suspend or terminate accounts for Terms violations',
      'Termination does not remove payment obligations for services already provided',
      'Once terminated, your access to the Service stops',
    ],
  },
  {
    title: '11. Disclaimers and Limitation of Liability',
    content: `The Service is provided "as is" without warranties of any kind. That includes implied warranties of merchantability, fitness for a particular purpose, and non-infringement.\n\nTo the maximum extent allowed by law, Crysoline is not liable for direct, indirect, incidental, special, consequential, or exemplary damages, including loss of profits, data, or other intangible losses, arising from your use of the Service.`,
  },
  {
    title: '12. Changes to Terms',
    content: 'We may update these Terms when needed. If something important changes, we will post the new version on the website. If you keep using the Service after that, it means you accept the update.',
  },
  {
    title: '13. Contact Information',
    content: 'For questions about these Terms of Service, contact us:\n\nEmail: legal@crysoline.moe\nResponse time: Within 5 business days',
  },
]

export default function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff', fontFamily: SF }}>
      <Navbar />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '100px 2rem 80px' }}>
        <div style={{ marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.75rem', color: '#fff' }}>Terms of Service</h1>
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
                      <span style={{ color: 'rgba(255,255,255,0.25)', marginTop: 2, flexShrink: 0 }}>·</span>{item}
                    </li>
                  ))}
                </ul>
              )}
              {section.subsections && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: section.content ? '0.5rem' : 0 }}>
                  {section.subsections.map((sub, j) => (
                    <div key={j} style={{ paddingLeft: '1rem', borderLeft: '2px solid rgba(255,255,255,0.08)' }}>
                      <h3 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.03em', color: '#fff', marginBottom: '0.6rem' }}>{sub.title}</h3>
                      {sub.content && <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: sub.items ? '0.5rem' : 0 }}>{sub.content}</p>}
                      {sub.items && (
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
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
