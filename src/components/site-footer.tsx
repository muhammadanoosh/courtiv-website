import Image from 'next/image'
import Link from 'next/link'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className='site-footer'>
      <div className='container'>
        <div className='footer-grid'>
          <div>
            <Link className='brand footer-brand' href='/' aria-label='Courtiv home'>
              <Image
                src='/courtiv-logo.png'
                alt='Courtiv'
                width={168}
                height={52}
              />
            </Link>
            <p className='footer-desc'>
              Multi-tenant court CRM for sports clubs, academies, and venue operators.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href='/'>Home</Link></li>
              <li><Link href='/#features'>Features</Link></li>
              <li><Link href='/#about'>About</Link></li>
              <li><Link href='/#contact'>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link href='/privacy'>Privacy Policy</Link></li>
              <li><Link href='/terms'>Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href='mailto:info@courtiv.com'>info@courtiv.com</a>
              </li>
            </ul>
          </div>
        </div>
        <p className='footer-copy'>&copy; {year} Courtiv Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  )
}
