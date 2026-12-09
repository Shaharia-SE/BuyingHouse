import Link from 'next/link';
export const metadata = {
  title: 'Tarkhan Sourcing Limited | Garments Trading & Sourcing Partner in Bangladesh',
  description:
    'Tarkhan Sourcing Limited is a Bangladesh-based garments trading house connecting international buyers with reliable apparel manufacturers and suppliers.',
  openGraph: {
    title: 'Tarkhan Sourcing Limited | Garments Trading & Sourcing Partner in Bangladesh',
    description:
      'Tarkhan Sourcing Limited is a Bangladesh-based garments trading house connecting international buyers with reliable apparel manufacturers and suppliers.',
  },
};
export default function HomePage() {
  return (
    <>
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="hero-badge">Tarkhan Sourcing Limited</span>
              <h1>Your Strategic Garments Trading &amp; Sourcing Partner in Bangladesh.</h1>
              <p>Connecting global buyers with reliable manufacturing.</p>
              <div className="hero-buttons">
                <Link href="/services" className="btn">
                  Explore Services
                </Link>{' '}
                <Link href="/contact" className="btn btn-outline">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>Europe</h3>
              <p>Long-term buyer partnerships</p>
            </div>
            <div className="stat-item">
              <h3>USA</h3>
              <p>Long-term buyer partnerships</p>
            </div>
            <div className="stat-item">
              <h3>Asia</h3>
              <p>Long-term buyer partnerships</p>
            </div>
            <div className="stat-item">
              <h3>Global</h3>
              <p>Other international markets</p>
            </div>
          </div>
        </div>
      </section>
      <section id="about">
        <div className="container">
          <div className="split">
            <div className="split-text reveal">
              <span className="section-label">About Tarkhan Sourcing Limited</span>
              <h2>Who We Are</h2>
              <p className="lead">Your trusted garments trading &amp; sourcing partner in Bangladesh.</p>
              <p>
                TARKHAN SOURCING LIMITED is a Bangladesh-based garments trading house dedicated to connecting
                international buyers with reliable apparel manufacturers and suppliers.
              </p>
              <p>
                We specialize in garment sourcing, product development, supplier coordination, production management,
                quality assurance, and export support.
              </p>
              <Link href="/about" className="link-arrow">
                Learn more about us <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="split-media reveal">
              <img src="/images/img2.jpg" alt="Sourcing team reviewing fabric samples and garment designs" />
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">What We Do</span>
            <h2>Our Product &amp; Sourcing Capabilities</h2>
            <p className="section-sub">From garments to accessories — one partner for your sourcing needs.</p>
          </div>
          <div className="services-grid">
            <div className="service-card reveal">
              <i className="fas fa-vest"></i>
              <h3>Jackets &amp; Outerwear</h3>
              <p>Outerwear sourced from dependable manufacturing partners.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-tshirt"></i>
              <h3>Woven Garments</h3>
              <p>Shirts, trousers and more in woven fabrics.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-socks"></i>
              <h3>Knitwear</h3>
              <p>Knit garments for a wide range of buyer requirements.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-shopping-bag"></i>
              <h3>Bags &amp; Accessories</h3>
              <p>Bags and accessories to complete your range.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-pencil-ruler"></i>
              <h3>Customized Apparel Sourcing</h3>
              <p>Sourcing tailored to your own designs and specifications.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-handshake"></i>
              <h3>International Trading Solutions</h3>
              <p>Smooth trading support for buyers across the globe.</p>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '36px' }}>
            <Link href="/services" className="btn">
              View All Services
            </Link>
          </div>
        </div>
      </section>
      <section id="commitment">
        <div className="container">
          <div className="split reverse">
            <div className="split-text reveal">
              <span className="section-label">Our Commitment</span>
              <h2>Built on Trust, Transparency &amp; Quality</h2>
              <p>
                We believe successful business relationships are built on trust, transparency, quality, and timely
                communication.
              </p>
              <p>
                From initial inquiry and sample development to bulk production follow-up and shipment coordination, we
                strive to provide a smooth and professional sourcing experience.
              </p>
              <ul className="check-list">
                <li>
                  <i className="fas fa-check-circle"></i> Trust
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Transparency
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Quality
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Timely communication
                </li>
              </ul>
            </div>
            <div className="split-media reveal">
              <img src="/images/img3.jpg" alt="Quality inspector checking a shirt on a garment production floor" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Vision &amp; Mission</span>
            <h2>Where We Are Heading</h2>
          </div>
          <div className="vm-grid">
            <div className="vm-card reveal">
              <i className="fas fa-eye"></i>
              <h3>Our Vision</h3>
              <p>
                To become a trusted global sourcing and trading partner, recognized for reliability, business integrity,
                product quality, and customer satisfaction.
              </p>
            </div>
            <div className="vm-card reveal">
              <i className="fas fa-bullseye"></i>
              <h3>Our Mission</h3>
              <p>
                To connect global buyers with dependable manufacturing resources in Bangladesh and deliver efficient,
                competitive, and customer-focused sourcing solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="banner" aria-label="Connecting global buyers with reliable manufacturing">
        <div className="banner-overlay">
          <div className="container">
            <h2>Connecting Global Buyers with Reliable Manufacturing.</h2>
            <p>From Bangladesh to Europe, the USA, Asia and other global markets.</p>
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <h2>Ready to Start Your Sourcing Journey?</h2>
          <p>Let&apos;s discuss how we can support your brand with reliable garment sourcing from Bangladesh.</p>
          <Link href="/contact" className="btn">
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
