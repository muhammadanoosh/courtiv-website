import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { CONTACT_INFO, LEGAL_UPDATED_AT } from '@/lib/contact-info'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Courtiv, the court and club management platform.',
}

export default function TermsPage() {
  return (
    <>
      <SiteHeader solid />
      <main className='legal-page'>
        <div className='container'>
          <div className='legal-hero'>
            <div className='section-bar'></div>
            <p className='section-label'>Legal</p>
            <h1>Terms of Service</h1>
            <p>Last Updated: {LEGAL_UPDATED_AT}</p>
          </div>

          <article className='legal-content'>
            <h2>1. Agreement</h2>
            <p>
              This website is owned and operated by <strong>{CONTACT_INFO.companyName}</strong>{' '}
              (“Courtiv”, “we”, “us” or “our”), its legal owner and operator.
            </p>
            <p>
              Legal business name: <strong>{CONTACT_INFO.companyName}</strong>
              <br />
              Registered office address and principal place of business: {CONTACT_INFO.address}
            </p>
            <p>
              These Terms of Service (“Terms”) govern your access to and use of the Courtiv
              website, applications, and platform (the “Service”). By creating an account,
              accessing, or using Courtiv, you agree to these Terms. If you are using the
              Service on behalf of a club, company, or other organization, you represent
              that you have authority to bind that organization.
            </p>

            <h2>2. The Service</h2>
            <p>
              Courtiv provides tools for sports clubs and venues to manage courts, bookings,
              tournaments, memberships, CRM, analytics, payments, and related operations.
              Features may vary by plan and may change over time as we improve the product.
            </p>

            <h2>3. Accounts &amp; eligibility</h2>
            <p>
              You must provide accurate registration information and keep your credentials
              secure. You are responsible for activity under your account. Club
              administrators are responsible for managing staff access and for the accuracy
              of data entered in their workspace.
            </p>

            <h2>4. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Service for unlawful, fraudulent, or harmful purposes</li>
              <li>Attempt to access another tenant’s data or disrupt Service security</li>
              <li>Reverse engineer, scrape, or abuse the platform beyond normal use</li>
              <li>Upload malicious code or content that infringes others’ rights</li>
              <li>Misrepresent your identity or affiliation when using Courtiv</li>
            </ul>
            <p>We may suspend or terminate access for violations of these Terms.</p>

            <h2>5. Club content &amp; data</h2>
            <p>
              Clubs and users retain ownership of the content and operational data they
              submit to Courtiv (“Customer Data”). You grant Courtiv a limited license to
              host, process, and display Customer Data solely to provide and improve the
              Service. You represent that you have the rights needed to submit Customer
              Data, including member and player information.
            </p>

            <h2>6. Bookings, memberships &amp; payments</h2>
            <p>
              Clubs are responsible for their pricing, availability, cancellation policies,
              and fulfillment of bookings, memberships, and tournaments. Payments may be
              processed by third-party payment providers. Fees for Courtiv subscriptions, if
              any, are described at the time of purchase or in a separate order form. Unless
              stated otherwise, fees are non-refundable except where required by law.
            </p>

            <h2>7. Third-party services</h2>
            <p>
              The Service may integrate with third-party tools (for example payment
              processors or maps). Your use of those services may be subject to their own
              terms and privacy policies. Courtiv is not responsible for third-party
              services outside our control.
            </p>

            <h2>8. Intellectual property</h2>
            <p>
              Courtiv, including its software, branding, logos, and design, is owned by
              Courtiv and its licensors. These Terms do not grant you any right to use
              Courtiv trademarks except as needed to identify your legitimate use of the
              Service.
            </p>

            <h2>9. Privacy</h2>
            <p>
              Our collection and use of personal information is described in our{' '}
              <Link href='/privacy'>Privacy Policy</Link>. By using the Service, you
              acknowledge that policy.
            </p>

            <h2>10. Availability &amp; changes</h2>
            <p>
              We aim to keep Courtiv reliable but do not guarantee uninterrupted or
              error-free operation. We may modify, suspend, or discontinue features with
              reasonable notice when practicable. We may update these Terms by posting a
              revised version on this page. Continued use after the effective date
              constitutes acceptance.
            </p>

            <h2>11. Disclaimers</h2>
            <p>
              THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY
              KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A
              PARTICULAR PURPOSE, AND NON-INFRINGEMENT, TO THE MAXIMUM EXTENT PERMITTED BY
              LAW.
            </p>

            <h2>12. Limitation of liability</h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, COURTIV AND ITS AFFILIATES WILL NOT
              BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
              DAMAGES, OR FOR LOST PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITIES. OUR
              TOTAL LIABILITY FOR CLAIMS ARISING OUT OF OR RELATED TO THE SERVICE WILL NOT
              EXCEED THE AMOUNTS YOU PAID TO COURTIV FOR THE SERVICE IN THE TWELVE (12)
              MONTHS BEFORE THE CLAIM.
            </p>

            <h2>13. Indemnity</h2>
            <p>
              You agree to defend and indemnify Courtiv against claims arising from your use
              of the Service, your Customer Data, or your violation of these Terms or
              applicable law.
            </p>

            <h2>14. Termination</h2>
            <p>
              You may stop using the Service at any time. We may suspend or terminate access
              if you breach these Terms or if required for security or legal reasons. Upon
              termination, your right to use the Service ends. Provisions that by nature
              should survive (including intellectual property, disclaimers, and liability
              limits) will survive.
            </p>

            <h2>15. Governing Law and Jurisdiction</h2>
            <p>
              These Terms and Conditions shall be governed by and interpreted in accordance
              with the laws of the Islamic Republic of Pakistan.
            </p>
            <p>
              You agree that the competent courts of Islamabad, Pakistan, including the
              competent consumer courts, shall have jurisdiction over any disputes, claims
              or matters arising out of or relating to these Terms and Conditions or your
              use of our services.
            </p>

            <h2>16. Contact</h2>
            <p>
              Questions about these Terms:
              <br />
              Email: <a href={`mailto:${CONTACT_INFO.supportEmail}`}>{CONTACT_INFO.supportEmail}</a>
              <br />
              Phone: <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
              <br />
              {CONTACT_INFO.companyName}, {CONTACT_INFO.address}
            </p>
          </article>
        </div>
      </main>
    </>
  )
}
