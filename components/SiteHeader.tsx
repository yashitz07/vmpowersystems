export default function SiteHeader({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
    <>
{/* ========= HEADER ========= */}
<header id="header">
  <nav className="navbar container">
    <a href={`${base}#home`} className="logo">
      <div className="logo-icon">
        <img src="/images/logo.png" alt="VM Power Systems" />
      </div>
      <div className="logo-text">
        <span className="logo-main">VM Power Systems</span>
        <span className="logo-sub">Sales &amp; Services</span>
      </div>
    </a>

    <button className="hamburger" id="hamburger" aria-label="Toggle navigation" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>

    <ul className="nav-links" id="navLinks" role="list">
      <li><a href={`${base}#home`} className="nav-link">Home</a></li>
      <li><a href={`${base}#about`} className="nav-link">About</a></li>
      <li><a href={`${base}#services`} className="nav-link">Services</a></li>
      <li><a href={`${base}#products`} className="nav-link">Products</a></li>
      <li><a href={`${base}#catalog`} className="nav-link">Catalog</a></li>
      <li><a href={home ? '#panel-design' : '/free-electrical-panel-design'} className="nav-link">Panel Design</a></li>
      <li><a href={`${base}#contact`} className="nav-link">Contact</a></li>
      <li><a href="tel:+916358287101" className="nav-cta"><i className="fas fa-phone" aria-hidden="true"></i> Call Now</a></li>
    </ul>
  </nav>
</header>

    </>
  );
}
