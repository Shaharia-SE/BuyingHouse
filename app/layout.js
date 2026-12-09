import './globals.css';
import Topbar from './components/Topbar';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Reveal from './components/Reveal';
export const metadata = {
  icons: { icon: '/images/favicon.png' },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700&family=Poppins:wght@400;500;600;700&family=Barlow+Condensed:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Topbar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <Reveal />
      </body>
    </html>
  );
}
