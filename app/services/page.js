import Link from 'next/link';
export const metadata = {
  title: 'Services | Tarkhan Sourcing Limited',
  description:
    'Garment sourcing, product development, supplier coordination, production management, quality assurance and export support.',
  openGraph: {
    title: 'Services | Tarkhan Sourcing Limited',
    description:
      'Garment sourcing, product development, supplier coordination, production management, quality assurance and export support.',
  },
};
export default function ServicesPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: "linear-gradient(rgba(16,42,67,0.82), rgba(16,42,67,0.86)), url('/images/img1.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container"></div>
      </section>
      <section>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">What We Do</span>
            <h2>Our Product &amp; Sourcing Capabilities</h2>
            <p className="section-sub">
              Our product and sourcing capabilities cover a wide range of apparel and accessories.
            </p>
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
        </div>
      </section>
      <section className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Our Services</span>
            <h2>How We Support You</h2>
            <p className="section-sub">
              Dependable solutions that meet your product requirements, quality expectations, and business objectives.
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card reveal">
              <i className="fas fa-search-dollar"></i>
              <h3>Garment Sourcing</h3>
              <p>Connecting you with reliable apparel manufacturers and suppliers in Bangladesh.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-vial"></i>
              <h3>Product Development</h3>
              <p>Turning your product requirements into samples ready for approval.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-people-arrows"></i>
              <h3>Supplier Coordination</h3>
              <p>Clear, timely communication between buyers and manufacturing partners.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-industry"></i>
              <h3>Production Management</h3>
              <p>Bulk production follow-up to keep your order on track.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-check-double"></i>
              <h3>Quality Assurance</h3>
              <p>Working to meet your product requirements and quality expectations.</p>
            </div>
            <div className="service-card reveal">
              <i className="fas fa-truck"></i>
              <h3>Export Support</h3>
              <p>Shipment coordination and export support for smooth delivery.</p>
            </div>
          </div>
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
