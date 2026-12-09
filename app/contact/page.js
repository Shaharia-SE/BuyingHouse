import InquiryForm from '../components/InquiryForm';
export const metadata = {
  title: 'Contact | Tarkhan Sourcing Limited',
  description:
    'Contact Tarkhan Sourcing Limited for garment sourcing, product development and export support from Bangladesh.',
  openGraph: {
    title: 'Contact | Tarkhan Sourcing Limited',
    description:
      'Contact Tarkhan Sourcing Limited for garment sourcing, product development and export support from Bangladesh.',
  },
};
export default function ContactPage() {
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
      <section id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info reveal">
              <span className="section-label">Get in Touch</span>
              <h2>Let&apos;s Start Your Sourcing Journey</h2>
              <p style={{ color: 'var(--gray-600)', marginBottom: '28px' }}>
                Share your product requirements, target markets and timelines, and our team will get back to you.
              </p>
              <div className="info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Address</h4>
                  <p>Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:info@tarkhanscl.com">info@tarkhanscl.com</a>
                </div>
              </div>
              <div className="info-item">
                <i className="fas fa-globe"></i>
                <div>
                  <h4>Markets</h4>
                  <p>Europe, USA, Asia and other global markets</p>
                </div>
              </div>
            </div>
            <div className="form-card reveal">
              <h3 style={{ marginBottom: '20px' }}>Send an Inquiry</h3>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
