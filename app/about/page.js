import Link from 'next/link';
export const metadata = {
  title: 'About Us | Tarkhan Sourcing Limited',
  description: 'Learn about Tarkhan Sourcing Limited, a Bangladesh-based garments trading and sourcing house.',
  openGraph: {
    title: 'About Us | Tarkhan Sourcing Limited',
    description: 'Learn about Tarkhan Sourcing Limited, a Bangladesh-based garments trading and sourcing house.',
  },
};
export default function AboutPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: "linear-gradient(rgba(16,42,67,0.82), rgba(16,42,67,0.86)), url('/images/img2.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container"></div>
      </section>
      <section>
        <div className="container">
          <div className="split">
            <div className="split-text reveal">
              <span className="section-label">About Tarkhan Sourcing Limited</span>
              <h2>Who We Are</h2>
              <p>
                TARKHAN SOURCING LIMITED is a Bangladesh-based garments trading house dedicated to connecting
                international buyers with reliable apparel manufacturers and suppliers.
              </p>
              <p>
                We specialize in garment sourcing, product development, supplier coordination, production management,
                quality assurance, and export support. Our goal is to simplify the sourcing process by providing
                dependable solutions that meet our clients&apos; product requirements, quality expectations, and
                business objectives.
              </p>
              <p>
                With a focus on international business standards, we aim to build long-term partnerships with buyers
                across Europe, the USA, Asia, and other global markets.
              </p>
            </div>
            <div className="split-media reveal">
              <img src="/images/img2.jpg" alt="Sourcing team reviewing fabric samples and garment designs" />
            </div>
          </div>
          <div className="callout reveal">
            <h4>
              <i className="fas fa-info-circle" style={{ color: 'var(--gold)', marginRight: '8px' }}></i>A Trading &amp;
              Sourcing House
            </h4>
            <p>
              Tarkhan is a professional trading and sourcing house, not a garment manufacturer. We connect you with
              dependable manufacturing partners in Bangladesh and manage the process on your behalf.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Vision &amp; Mission</span>
            <h2>What Drives Us</h2>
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
      <section>
        <div className="container">
          <div className="split reverse">
            <div className="split-text reveal">
              <span className="section-label">Our Commitment</span>
              <h2>A Smooth &amp; Professional Sourcing Experience</h2>
              <p>
                We believe successful business relationships are built on trust, transparency, quality, and timely
                communication.
              </p>
              <p>
                From initial inquiry and sample development to bulk production follow-up and shipment coordination, we
                strive to provide a smooth and professional sourcing experience.
              </p>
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
            <span className="section-label">Markets</span>
            <h2>Serving Buyers Worldwide</h2>
            <p className="section-sub">We aim to build long-term partnerships with buyers across the globe.</p>
          </div>
          <div className="market-grid">
            <div className="market-card reveal">
              <i className="fas fa-globe-europe"></i>
              <h4>Europe</h4>
            </div>
            <div className="market-card reveal">
              <i className="fas fa-flag-usa"></i>
              <h4>USA</h4>
            </div>
            <div className="market-card reveal">
              <i className="fas fa-globe-asia"></i>
              <h4>Asia</h4>
            </div>
            <div className="market-card reveal">
              <i className="fas fa-globe"></i>
              <h4>Other Global Markets</h4>
            </div>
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
