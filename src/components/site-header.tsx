'use client'

import { CONTACT_INFO } from '@/lib/contact-info'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type SiteHeaderProps = {
  solid?: boolean
}

const homeLinks = [
  { href: '/#features', label: 'Features' },
  { href: '/#about', label: 'About' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#contact', label: 'Contact' },
]

export function SiteHeader({ solid = false }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isSolid = solid || scrolled || menuOpen

  return (
    <header className={`site-header${isSolid ? ' is-solid' : ''}`}>
      <div className='container'>
        <div className='site-header__inner'>
          <Link className='brand' href='/' aria-label='Courtiv home'>
            <Image
              src='/courtiv-logo.png'
              alt='Courtiv'
              width={168}
              height={52}
              priority
            />
          </Link>
          <nav className='nav' aria-label='Primary'>
            {homeLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className='header-actions'>
            <Link className='btn btn--outline' href='/#contact'>
              Contact
            </Link>
            <a className='btn btn--primary' href={`mailto:${CONTACT_INFO.supportEmail}`}>
              Get in touch
            </a>
          </div>
          <button
            className='menu-btn'
            type='button'
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls='mobile-nav'
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
              <path d='M4 7h16M4 12h16M4 17h16'></path>
            </svg>
          </button>
        </div>
        <div className={`mobile-nav${menuOpen ? ' is-open' : ''}`} id='mobile-nav'>
          {homeLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className='mobile-nav__cta'>
            <a className='btn btn--primary btn--block' href={`mailto:${CONTACT_INFO.supportEmail}`}>
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
