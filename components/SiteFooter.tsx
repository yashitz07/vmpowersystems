export default function SiteFooter({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
    <>
{/* ========= FOOTER ========= */}
<footer className="footer">
  <div className="footer-main container">
    <div className="footer-brand">
      <a href={`${base}#home`} className="logo">
        <div className="logo-icon">
          <img src="/images/logo.png" alt="VM Power Systems" />
        </div>
        <div className="logo-text">
          <span className="logo-main">VM Power Systems</span>
          <span className="logo-sub">Sales &amp; Services</span>
        </div>
      </a>
      <p>Powering Industries. Empowering India.<br />Your trusted partner for all industrial electrical needs in Gujarat.</p>
      <a href="https://wa.me/916358287101" target="_blank" rel="noopener noreferrer" className="footer-wa">
        <i className="fab fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
      </a>
    </div>

    <div className="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href={`${base}#home`}>Home</a></li>
        <li><a href={`${base}#about`}>About Us</a></li>
        <li><a href={`${base}#services`}>Services</a></li>
        <li><a href={`${base}#products`}>Products</a></li>
        <li><a href={`${base}#catalog`}>Catalog</a></li>
        <li><a href="/free-electrical-panel-design">Free Panel Design</a></li>
        <li><a href={`${base}#contact`}>Contact</a></li>
      </ul>
    </div>

    <div className="footer-col">
      <h4>Products</h4>
      <ul>
        <li><a href={`${base}#products`}>Electric Control Panels</a></li>
        <li><a href={`${base}#products`}>Cables &amp; Wires</a></li>
        <li><a href={`${base}#products`}>Earthing Products</a></li>
        <li><a href={`${base}#products`}>LED Lighting</a></li>
        <li><a href={`${base}#products`}>Flameproof Products</a></li>
        <li><a href={`${base}#products`}>CCTV &amp; Security</a></li>
        <li><a href={`${base}#products`}>Cable Tray &amp; Accessories</a></li>
      </ul>
    </div>

    <div className="footer-col footer-contact-col">
      <h4>Contact</h4>
      <div className="footer-info">
        <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
        <span>Shop No-5, Plot No-490-494,<br />Sanjali, Panoli, Ta-Panoli,<br />Dist-Bharuch – 394115</span>
      </div>
      <div className="footer-info">
        <i className="fas fa-phone" aria-hidden="true"></i>
        <span>
          <a href="tel:+916358287101">+91 63582 87101</a><br />
          <a href="tel:+916358287102">+91 63582 87102</a><br />
          <a href="tel:+916358287103">+91 63582 87103</a>
        </span>
      </div>
      <div className="footer-info">
        <i className="fas fa-envelope" aria-hidden="true"></i>
        <a href="mailto:vmpowersystems9@gmail.com">vmpowersystems9@gmail.com</a>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <div className="container">
      <p>&copy; {new Date().getFullYear()} VM Power Systems. All Rights Reserved.</p>
      <p>Designed by <a href="https://www.linkedin.com/in/yash-patel-882307252/" target="_blank" rel="noopener noreferrer" className="designer-link">Yash Patel</a></p>
    </div>
  </div>
</footer>

{/* Floating Buttons */}
<a href="https://wa.me/916358287101" className="float-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
  <i className="fab fa-whatsapp" aria-hidden="true"></i>
</a>
<button id="backToTop" className="back-to-top" aria-label="Back to top">
  <i className="fas fa-chevron-up" aria-hidden="true"></i>
</button>

    </>
  );
}
