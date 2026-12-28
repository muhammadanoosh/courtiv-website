import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { CONTACT_INFO, LEGAL_UPDATED_AT } from '@/lib/contact-info'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Courtiv, the court and club management platform.',
}

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader solid />
      <main className='legal-page'>
        <div className='container'>
          <div className='legal-hero'>
            <div className='section-bar'></div>
            <p className='section-label'>Legal</p>
            <h1>Privacy Policy</h1>
            <p>Last Updated: {LEGAL_UPDATED_AT}</p>
          </div>

          <article className='legal-content'>
            <h2>1. Who we are</h2>
            <p>
              {CONTACT_INFO.companyName} (“Courtiv”, “we”, “us”, or “our”) provides a multi-tenant court and
              club management platform for sports venues, including booking, tournaments,
              memberships, CRM, analytics, and related services (the “Service”).
            </p>
            <p>
              For privacy questions, contact us at{' '}
              <a href={`mailto:${CONTACT_INFO.supportEmail}`}>{CONTACT_INFO.supportEmail}</a>.
            </p>

            <h2>2. Information we collect</h2>
            <p>Depending on how you use Courtiv, we may collect:</p>
            <ul>
              <li>
                <strong>Account information</strong> — name, email address, phone number,
                club or organization details, and login credentials.
              </li>
              <li>
                <strong>Club &amp; operational data</strong> — court inventory, schedules,
                bookings, memberships, tournament registrations, staff roles, and related
                venue records.
              </li>
              <li>
                <strong>Payment information</strong> — billing details and transaction
                records processed by our payment partners. We do not store full card
                numbers on our servers.
              </li>
              <li>
                <strong>Usage &amp; device data</strong> — IP address, browser type, device
                identifiers, app version, pages viewed, and approximate location derived
                from IP.
              </li>
              <li>
                <strong>Communications</strong> — messages you send to support or sales,
                including email correspondence.
              </li>
            </ul>

            <h2>3. How we use information</h2>
            <p>We use personal information to:</p>
            <ul>
              <li>Provide, operate, and improve the Service</li>
              <li>Create and manage club and player accounts</li>
              <li>Process bookings, memberships, tournaments, and payments</li>
              <li>Send service notices, security alerts, and support responses</li>
              <li>Analyze usage to improve reliability and product quality</li>
              <li>Comply with legal obligations and enforce our Terms of Service</li>
            </ul>

            <h2>4. How we share information</h2>
            <p>We may share information with:</p>
            <ul>
              <li>
                <strong>Service providers</strong> who help us host, send email, process
                payments, monitor uptime, or provide analytics — under contractual
                confidentiality and security obligations
              </li>
              <li>
                <strong>Club operators</strong> when you book or register through a venue
                using Courtiv (that club controls its own member and booking data)
              </li>
              <li>
                <strong>Legal authorities</strong> when required by law or to protect the
                rights, safety, and security of Courtiv, our users, or the public
              </li>
            </ul>
            <p>We do not sell your personal information.</p>

            <h2>5. Multi-tenant club data</h2>
            <p>
              Courtiv is multi-tenant. Each sports club or venue operates in a separate
              workspace. Club administrators control the member, booking, and operational
              data in their workspace. If you are a player or member of a club, that club
              is typically the controller of your booking and membership records, and
              Courtiv processes that data to provide the Service.
            </p>

            <h2>6. Data retention</h2>
            <p>
              We retain information for as long as needed to provide the Service, fulfill
              the purposes described in this policy, resolve disputes, and meet legal or
              accounting requirements. Clubs may request deletion of their workspace data
              subject to applicable law and outstanding obligations.
            </p>

            <h2>7. Security</h2>
            <p>
              We use administrative, technical, and organizational measures designed to
              protect personal information, including access controls, encryption in
              transit, and tenant isolation. No method of transmission or storage is
              completely secure, and we cannot guarantee absolute security.
            </p>

            <h2>8. Your rights</h2>
            <p>
              Depending on your location, you may have rights to access, correct, delete,
              or export your personal information, or to object to or restrict certain
              processing. To exercise these rights, email{' '}
              <a href={`mailto:${CONTACT_INFO.supportEmail}`}>{CONTACT_INFO.supportEmail}</a>. If you are a club
              member, you may also need to contact your club administrator for data they
              control.
            </p>

            <h2>9. Children’s privacy</h2>
            <p>
              Courtiv is not directed to children under 13 (or the equivalent minimum age
              in your jurisdiction). We do not knowingly collect personal information from
              children without appropriate parental or guardian consent where required.
            </p>

            <h2>10. International transfers</h2>
            <p>
              We may process and store information in countries other than where you live.
              Where required, we use appropriate safeguards for cross-border transfers.
            </p>

            <h2>11. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will post the revised
              version on this page and update the “Last updated” date. Continued use of the
              Service after changes become effective constitutes acceptance of the updated
              policy.
            </p>

            <h2>12. Contact</h2>
            <p>
              {CONTACT_INFO.companyName}
              <br />
              {CONTACT_INFO.address}
              <br />
              Phone: <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
              <br />
              Email: <a href={`mailto:${CONTACT_INFO.supportEmail}`}>{CONTACT_INFO.supportEmail}</a>
            </p>
            <p>
              See also our <Link href='/terms'>Terms of Service</Link>.
            </p>
          </article>
        </div>
      </main>
    </>
  )
}
