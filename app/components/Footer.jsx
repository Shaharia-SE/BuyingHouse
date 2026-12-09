import Link from 'next/link';
import Year from './Year';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo footer-logo" aria-label="Tarkhan SCL home">
              <img src="/images/logo.png" alt="Tarkhan SCL" className="logo-img" />
            </Link>
            <p style={{ marginTop: '12px' }}>
              TARKHAN SOURCING LIMITED — Connecting Global Buyers with Reliable Manufacturing.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/products">Products</Link>
              </li>
              <li>
                <Link href="/quality">Quality &amp; Compliance</Link>
              </li>
              <li>
                <Link href="/sustainability">Sustainability</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>What We Do</h4>
            <ul>
              <li>
                <Link href="/services">Garment Sourcing</Link>
              </li>
              <li>
                <Link href="/services">Product Development</Link>
              </li>
              <li>
                <Link href="/services">Production Management</Link>
              </li>
              <li>
                <Link href="/services">Quality Assurance</Link>
              </li>
              <li>
                <Link href="/services">Export Support</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="contact-line">
              <i className="fas fa-map-marker-alt"></i> Dhaka, Bangladesh
            </p>
            <p className="contact-line">
              <i className="fas fa-envelope"></i> info@tarkhanscl.com
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; <Year /> Tarkhan Sourcing Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
