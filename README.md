# BuyingHouse - Tarkhan Sourcing Limited (Next.js, JavaScript)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- Pages: `app/` (home, about, services, products, quality, sustainability, contact)
- Shared parts: `app/components/` (Topbar, Header, Footer, ProductGallery, InquiryForm ...)
- Styles: `app/globals.css` (same CSS as before)
- Images: `public/images/`
- Product list: `app/components/products-data.ts`
- Old `*.html` URLs redirect to the new routes (see `next.config.mjs`).
