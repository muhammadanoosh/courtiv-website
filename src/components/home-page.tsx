import { CONTACT_INFO } from '@/lib/contact-info'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'

const features = [
  {
    title: 'Court booking',
    description:
      'Live calendars, conflict prevention, and public booking pages so players reserve courts without phone calls.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <rect x='3' y='4' width='18' height='18' rx='2'></rect>
        <path d='M16 2v4M8 2v4M3 10h18'></path>
      </svg>
    ),
  },
  {
    title: 'Tournaments',
    description:
      'Create events, manage registrations, and run fixtures with sport-specific rules your staff can trust.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <path d='M8 21h8M12 17v4M7 4h10l1 5H6L7 4z'></path>
        <path d='M6 9c0 3 2.5 5 6 5s6-2 6-5'></path>
      </svg>
    ),
  },
  {
    title: 'Memberships',
    description:
      'Plans, renewals, and member status in one place — so your club always knows who can play.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2'></path>
        <circle cx='9' cy='7' r='4'></circle>
        <path d='M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'></path>
      </svg>
    ),
  },
  {
    title: 'Club CRM',
    description:
      'Track members, staff roles, and venue activity in a secure multi-tenant workspace built for operators.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'></path>
      </svg>
    ),
  },
  {
    title: 'Analytics',
    description:
      'See booking trends, court utilization, and membership health so you can grow with confidence.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <path d='M18 20V10M12 20V4M6 20v-6'></path>
      </svg>
    ),
  },
  {
    title: 'Payments',
    description:
      'Collect booking and membership payments securely, with clear records for your club and your players.',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
        <rect x='2' y='5' width='20' height='14' rx='2'></rect>
        <path d='M2 10h20'></path>
      </svg>
    ),
  },
]

const aboutPoints = [
  {
    title: 'Multi-tenant by design',
    description: 'Each club runs in its own secure workspace with clear data boundaries.',
  },
  {
    title: 'Roles your team can trust',
    description: 'Invite staff and control who manages courts, members, and bookings.',
  },
  {
    title: 'Ready for players & clubs',
    description: 'Public booking for players and a full dashboard for venue operators.',
  },
]

const steps = [
  {
    num: '01',
    title: 'Set up your courts',
    description: 'Add clubs by sport, define availability, and keep your venue inventory current.',
  },
  {
    num: '02',
    title: 'Open online bookings',
    description: 'Publish live slot calendars so players book online and staff avoid double-bookings.',
  },
  {
    num: '03',
    title: 'Manage members & growth',
    description: 'Run memberships, tournaments, and analytics from one club workspace.',
  },
]

export function HomePage() {
  return (
    <main>
      <section className='hero'>
        <div className='hero__media' aria-hidden='true'></div>
        <div className='container hero__content'>
          <Image
            className='hero__brand'
            src='/courtiv-logo.png'
            alt='Courtiv'
            width={224}
            height={70}
            priority
          />
          <h1 className='hero__title'>
            Run every court. <span>Grow every club.</span>
          </h1>
          <p className='hero__desc'>
            Courtiv is the all-in-one platform that helps sports clubs manage court
            bookings, tournaments, memberships, and operations from one place.
          </p>
          <div className='hero__actions'>
            <Link className='btn btn--primary btn--lg' href='/#features'>
              Explore features
            </Link>
            <Link className='btn btn--outline btn--lg' href='/#contact'>
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      <section className='section section--panel' id='features'>
        <div className='container'>
          <Reveal className='section-head section-head--center'>
            <div className='section-bar section-bar--center'></div>
            <p className='section-label'>Features</p>
            <h2 className='section-title'>Everything your venue needs</h2>
            <p className='section-desc section-desc--center'>
              From front-desk bookings to tournaments and member CRM — built for
              badminton, tennis, padel, and multi-sport clubs.
            </p>
          </Reveal>
          <div className='features-grid'>
            {features.map((feature) => (
              <Reveal key={feature.title}>
                <article className='feature'>
                  <div className='feature__icon' aria-hidden='true'>
                    {feature.icon}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className='section' id='about'>
        <div className='container'>
          <div className='about'>
            <Reveal>
              <div className='about__media' role='img' aria-label='Sports club courts'>
                <div className='about__caption'>
                  <p>Our mission</p>
                  <p>One platform for every court</p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className='section-bar'></div>
              <p className='section-label'>About Courtiv</p>
              <h2 className='section-title'>Built for sports club operators</h2>
              <p className='section-desc'>
                Courtiv replaces spreadsheets, WhatsApp threads, and front-desk chaos
                with a single system for courts, bookings, members, and staff — across
                football, tennis, padel, cricket, badminton, and more.
              </p>
              <div className='about__points'>
                {aboutPoints.map((point) => (
                  <div className='about__point' key={point.title}>
                    <span className='about__point-mark' aria-hidden='true'></span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className='section section--light' id='how-it-works'>
        <div className='container'>
          <Reveal className='section-head'>
            <div className='section-bar'></div>
            <p className='section-label'>How it works</p>
            <h2 className='section-title'>Go live in three steps</h2>
            <p className='section-desc'>
              Set up your venue once — then let Courtiv handle the daily rhythm of
              bookings and members.
            </p>
          </Reveal>
          <div className='steps'>
            {steps.map((step) => (
              <Reveal key={step.num}>
                <article className='step'>
                  <div className='step__num'>{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className='section section--panel' id='contact'>
        <div className='container'>
          <Reveal className='section-head'>
            <div className='section-bar'></div>
            <p className='section-label'>Contact</p>
            <h2 className='section-title'>We&apos;d love to hear from you</h2>
            <p className='section-desc'>
              Questions about Courtiv, demos, partnerships, or account support —
              reach us anytime.
            </p>
          </Reveal>
          <Reveal className='contact-panel'>
            <div>
              <a className='contact-email' href={`mailto:${CONTACT_INFO.supportEmail}`}>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                  <rect x='2' y='4' width='20' height='16' rx='2'></rect>
                  <path d='m22 7-10 7L2 7'></path>
                </svg>
                {CONTACT_INFO.supportEmail}
              </a>
              <p className='contact-meta'>
                Phone: <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
              </p>
              <p className='contact-meta'>We typically respond within one business day.</p>
            </div>
            <div className='contact-aside'>
              <h3>Legal</h3>
              <p>
                Review our <Link href='/privacy'>Privacy Policy</Link> and{' '}
                <Link href='/terms'>Terms of Service</Link>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className='cta'>
        <div className='container'>
          <Reveal className='cta__inner'>
            <h2>Ready to run your club on Courtiv?</h2>
            <p>
              Join sports venues using Courtiv to manage courts, bookings, tournaments,
              and members in one CRM.
            </p>
            <div className='cta__actions'>
              <a className='btn btn--primary btn--lg' href={`mailto:${CONTACT_INFO.supportEmail}`}>
                Email {CONTACT_INFO.supportEmail}
              </a>
              <Link className='btn btn--outline btn--lg' href='/#features'>
                See features
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
