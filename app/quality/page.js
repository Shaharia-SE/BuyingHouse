import Link from 'next/link';
export const metadata = {
  title: 'Quality & Compliance | Tarkhan Sourcing Limited',
  description:
    'Tarkhan Sourcing Limited focuses on quality assurance and international business standards in garment sourcing.',
  openGraph: {
    title: 'Quality & Compliance | Tarkhan Sourcing Limited',
    description:
      'Tarkhan Sourcing Limited focuses on quality assurance and international business standards in garment sourcing.',
  },
};
export default function QualityPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: "linear-gradient(rgba(16,42,67,0.82), rgba(16,42,67,0.86)), url('/images/img3.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container"> </div>
      </section>
      <section>
        <div className="container">
          <div className="split">
            <div className="split-media reveal">
              <img src="/images/img3.jpg" alt="Quality inspector checking a shirt on a garment production floor" />
            </div>
            <div className="split-text reveal">
              <span className="section-label">Quality Assurance</span>
              <h2>Quality You Can Rely On</h2>
              <p>
                Quality assurance is a core part of what we do. We work to deliver dependable solutions that meet our
                clients&apos; product requirements and quality expectations.
              </p>
              <p>
                With a focus on international business standards, we coordinate closely with suppliers from sample
                development through bulk production follow-up, so your products are made the way you expect.
              </p>
              <ul className="check-list">
                <li>
                  <i className="fas fa-check-circle"></i> Product requirements
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Quality expectations
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> International standards
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Timely communication
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Our Approach</span>
            <h2>Quality at Every Stage</h2>
          </div>
          <div className="features-grid">
            <div className="feature-item reveal">
              <i className="fas fa-clipboard-check"></i>
              <h4>Quality Assurance</h4>
              <p>Quality checks aligned with your product requirements.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-vial"></i>
              <h4>Sample Approval</h4>
              <p>Samples developed and reviewed before bulk production.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-industry"></i>
              <h4>Production Follow-up</h4>
              <p>Close follow-up of bulk production through to completion.</p>
            </div>
            <div className="feature-item reveal">
              <i className="fas fa-people-arrows"></i>
              <h4>Supplier Coordination</h4>
              <p>Working closely with manufacturers to resolve issues early.</p>
            </div>
          </div>
          <p className="note">
            Need specific compliance or testing requirements for your market? Tell us and we will coordinate them with
            the manufacturing partner.
          </p>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Our Process</span>
            <h2>Seamless Sourcing in 5 Steps</h2>
            <p className="section-sub">
              From initial inquiry and sample development to bulk production follow-up and shipment coordination.
            </p>
          </div>
          <div className="process-steps">
            <div className="process-step reveal">
              <h4>Initial Inquiry</h4>
              <p>Understand your product requirements and business objectives.</p>
            </div>
            <div className="process-step reveal">
              <h4>Sample Development</h4>
              <p>Develop samples to match your specifications.</p>
            </div>
            <div className="process-step reveal">
              <h4>Bulk Production Follow-up</h4>
              <p>Coordinate with suppliers and follow production closely.</p>
            </div>
            <div className="process-step reveal">
              <h4>Quality Assurance</h4>
              <p>Check that your quality expectations are met.</p>
            </div>
            <div className="process-step reveal">
              <h4>Shipment Coordination</h4>
              <p>Export support and shipment coordination.</p>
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
