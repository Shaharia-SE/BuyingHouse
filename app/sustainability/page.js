import Link from 'next/link';
export const metadata = {
  title: 'Sustainability | Tarkhan Sourcing Limited',
  description: 'Responsible, long-term sourcing partnerships built on integrity, transparency and reliability.',
  openGraph: {
    title: 'Sustainability | Tarkhan Sourcing Limited',
    description: 'Responsible, long-term sourcing partnerships built on integrity, transparency and reliability.',
  },
};
export default function SustainabilityPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: "linear-gradient(rgba(16,42,67,0.82), rgba(16,42,67,0.86)), url('/images/img4.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container"></div>
      </section>
      <section>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Our Approach</span>
            <h2>Responsible, Long-Term Partnerships</h2>
            <p className="section-sub">
              We aim to build lasting relationships with buyers and manufacturing partners, grounded in business
              integrity and reliability.
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-item reveal">
              <i className="fas fa-seedling"></i>
              <h4>Long-Term Partnerships</h4>
              <p>Relationships built to last with buyers across Europe, the USA, Asia and beyond.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-balance-scale"></i>
              <h4>Business Integrity</h4>
              <p>Honest, transparent and ethical business practices.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-industry"></i>
              <h4>Reliable Manufacturing</h4>
              <p>Dependable manufacturing resources in Bangladesh.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-smile"></i>
              <h4>Customer Satisfaction</h4>
              <p>Efficient, competitive and customer-focused solutions.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="banner" aria-label="Connecting global buyers with reliable manufacturing">
        <div className="banner-overlay">
          <div className="container">
            <h2>Connecting Global Buyers with Reliable Manufacturing.</h2>
            <p>Building trust through transparency, quality and timely communication.</p>
          </div>
        </div>
      </section>
      <section className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Our Commitment</span>
            <h2>Trust, Transparency, Quality</h2>
          </div>
          <div className="vm-grid">
            <div className="vm-card reveal">
              <i className="fas fa-handshake"></i>
              <h3>Trust &amp; Transparency</h3>
              <p>
                We believe successful business relationships are built on trust, transparency, quality, and timely
                communication.
              </p>
            </div>
            <div className="vm-card reveal">
              <i className="fas fa-globe"></i>
              <h3>Global Outlook</h3>
              <p>
                With a focus on international business standards, we build partnerships that serve global buyers for the
                long term.
              </p>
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
