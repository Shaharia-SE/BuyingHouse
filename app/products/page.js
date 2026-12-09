import Link from 'next/link';
import ProductGallery from '../components/ProductGallery';
export const metadata = {
  title: 'Products | Tarkhan Sourcing Limited',
  description:
    'Jackets and outerwear, woven garments, knitwear, bags and accessories, and customized apparel sourcing from Bangladesh.',
  openGraph: {
    title: 'Products | Tarkhan Sourcing Limited',
    description:
      'Jackets and outerwear, woven garments, knitwear, bags and accessories, and customized apparel sourcing from Bangladesh.',
  },
};
export default function ProductsPage() {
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
        <div className="container"></div>
      </section>
      <section>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Product Categories</span>
            <h2>What We Source</h2>
            <p className="section-sub">
              Explore the product categories we source from reliable manufacturers in Bangladesh.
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
      <section id="products" className="bg-light">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-label">Product Showcase</span>
            <h2>Our Product Portfolio</h2>
            <p className="section-sub">
              A selection of outerwear, activewear and bags we can source. Have your own design? We also handle
              customized sourcing.
            </p>
          </div>
          <ProductGallery />
          <p className="note">
            Images shown are for illustration. Contact us with your product requirements for specific sourcing options.
          </p>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <h2>Ready to Start Your Sourcing Journey?</h2>
          <p>Tell us what you need — we will connect you with the right manufacturing partner.</p>
          <Link href="/contact" className="btn">
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
