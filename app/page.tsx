import ContactForm from '@/components/ContactForm';
import SiteEffects from '@/components/SiteEffects';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export default function HomePage() {
  return (
    <>
      <SiteHeader home />
{/* ========= HERO ========= */}
<section id="home" className="hero">
  <div className="hero-pattern" aria-hidden="true"></div>
  <div className="hero-glow" aria-hidden="true"></div>
  <div className="hero-content container">
    <div className="hero-badge"><i className="fas fa-bolt" aria-hidden="true"></i> 18+ Years of Industrial Excellence</div>
    <h1>Powering Industries.<br /><span className="gold-text">Empowering India.</span></h1>
    <p className="hero-sub">One-stop solution for all industrial electrical sales, services &amp; turnkey project execution across Gujarat and beyond.</p>
    <div className="hero-ctas">
      <a href="#contact" className="btn btn-gold">Get a Free Quote</a>
      <a href="/free-electrical-panel-design#request" className="btn btn-outline-light">Request Free Design</a>
      <a href="#products" className="btn btn-outline-light">View Products</a>
    </div>
    <div className="hero-stats">
      <div className="stat-item">
        <span className="stat-num" data-target="18">0</span><span className="stat-plus">+</span>
        <span className="stat-label">Years Experience</span>
      </div>
      <div className="stat-divider"></div>
      <div className="stat-item">
        <span className="stat-num" data-target="500">0</span><span className="stat-plus">+</span>
        <span className="stat-label">Projects Done</span>
      </div>
      <div className="stat-divider"></div>
      <div className="stat-item">
        <span className="stat-num" data-target="1000">0</span><span className="stat-plus">+</span>
        <span className="stat-label">Products Stocked</span>
      </div>
      <div className="stat-divider"></div>
      <div className="stat-item">
        <span className="stat-num" data-target="20">0</span><span className="stat-plus">+</span>
        <span className="stat-label">Top Brands</span>
      </div>
    </div>
  </div>
  <a href="#about" className="hero-scroll" aria-label="Scroll down">
    <span>Scroll Down</span>
    <i className="fas fa-chevron-down" aria-hidden="true"></i>
  </a>
</section>

{/* ========= ABOUT ========= */}
<section id="about" className="about section-pad">
  <div className="container">
    <div className="about-grid">
      <div className="about-text reveal-left">
        <div className="section-label">Who We Are</div>
        <h2>Gujarat's Trusted <span className="gold-text">Electrical Partner</span></h2>
        <p>VM Power Systems is a leading industrial electrical sales and services company based in Panoli, Bharuch, Gujarat. Led by <strong>Jaimin Patel</strong> (B.E. Electrical), our team brings 18+ years of hands-on expertise to every project — from simple supply to full turnkey electrical execution.</p>
        <p>We serve process industries, chemical plants, manufacturing units, and commercial establishments across Gujarat with end-to-end solutions.</p>
        <div className="feature-grid">
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>B.E. Electrical Qualified Team</span></div>
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>Turnkey Project Execution</span></div>
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>All Top Brands Available</span></div>
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>Flameproof &amp; Hazardous Area</span></div>
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>24/7 Shutdown Support</span></div>
          <div className="feature-item"><i className="fas fa-check-circle" aria-hidden="true"></i><span>AMC &amp; Maintenance Contracts</span></div>
        </div>
        <div className="about-ctas">
          <a href="tel:+916358287101" className="btn btn-navy"><i className="fas fa-phone" aria-hidden="true"></i> +91 63582 87101</a>
          <a href="#contact" className="btn btn-outline-navy">Enquire Now</a>
        </div>
      </div>

      <div className="owner-card reveal-right">
        <div className="owner-avatar"><i className="fas fa-user-tie" aria-hidden="true"></i></div>
        <h3>Jaimin Patel</h3>
        <p className="owner-degree">B.E. Electrical Engineer</p>
        <div className="owner-badge">18+ Years Experience</div>
        <div className="owner-details">
          <a href="tel:+916358287101" className="owner-detail-row">
            <i className="fas fa-phone" aria-hidden="true"></i>
            <span>+91 63582 87101</span>
          </a>
          <a href="tel:+916358287102" className="owner-detail-row">
            <i className="fas fa-phone" aria-hidden="true"></i>
            <span>+91 63582 87102</span>
          </a>
          <a href="tel:+916358287103" className="owner-detail-row">
            <i className="fas fa-phone" aria-hidden="true"></i>
            <span>+91 63582 87103</span>
          </a>
          <a href="mailto:vmpowersystems9@gmail.com" className="owner-detail-row">
            <i className="fas fa-envelope" aria-hidden="true"></i>
            <span>vmpowersystems9@gmail.com</span>
          </a>
          <div className="owner-detail-row">
            <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
            <span>Shop No-5, Plot No-490-494, Sanjali, Panoli, Ta-Panoli, Dist-Bharuch – 394115</span>
          </div>
        </div>
        <a href="https://wa.me/916358287101" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          <i className="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp Us
        </a>
      </div>
    </div>
  </div>
</section>

{/* ========= SERVICES ========= */}
<section id="services" className="services section-pad bg-dark">
  <div className="container">
    <div className="section-header light">
      <div className="section-label">What We Do</div>
      <h2>Our Services</h2>
      <p>Comprehensive electrical services for industries of all sizes, from single supply to full-plant commissioning</p>
    </div>
    <div className="services-grid">
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-store" aria-hidden="true"></i></div>
        <h3>Industrial Electrical Sales</h3>
        <p>Complete range of industrial electrical goods from all major brands — delivered directly to your facility.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-sitemap" aria-hidden="true"></i></div>
        <h3>Electrical Project Execution</h3>
        <p>End-to-end turnkey electrical project execution for greenfield and brownfield industrial plants.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-server" aria-hidden="true"></i></div>
        <h3>HT / LT Panel Manufacturing</h3>
        <p>Custom PCC, MCC, APFC, LDB, VFD and Solar panels manufactured to your exact specifications.</p>
        <p><a href="/free-electrical-panel-design" className="gold-text">Request free panel design &rarr;</a></p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-tools" aria-hidden="true"></i></div>
        <h3>Supply, Installation &amp; Commissioning</h3>
        <p>Professional supply, installation, testing and commissioning of all electrical equipment and systems.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-wrench" aria-hidden="true"></i></div>
        <h3>Shutdown Maintenance &amp; AMC</h3>
        <p>Planned shutdown maintenance and Annual Maintenance Contracts to keep your plant running reliably.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-cogs" aria-hidden="true"></i></div>
        <h3>E &amp; I Maintenance</h3>
        <p>Comprehensive Electrical &amp; Instrumentation maintenance for process industries and manufacturing plants.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-drafting-compass" aria-hidden="true"></i></div>
        <h3>SLD Design &amp; Load Commissioning</h3>
        <p>Single Line Diagram design and detailed load commissioning studies for new and existing installations.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-industry" aria-hidden="true"></i></div>
        <h3>Greenfield Plant Commissioning</h3>
        <p>Complete electrical commissioning from scratch for new greenfield industrial plants across Gujarat.</p>
      </div>
      <div className="service-card reveal-up">
        <div className="service-icon"><i className="fas fa-video" aria-hidden="true"></i></div>
        <h3>Lighting, CCTV &amp; Fire Alarm</h3>
        <p>Industrial lighting design, CCTV surveillance systems, fire alarm installation and government liaisoning.</p>
      </div>
    </div>
  </div>
</section>

{/* ========= PRODUCTS ========= */}
<section id="products" className="products section-pad">
  <div className="container">
    <div className="section-header">
      <div className="section-label">What We Supply</div>
      <h2>Our Product Range</h2>
      <p>A complete inventory of industrial electrical products from the world's leading brands</p>
    </div>
    <div className="products-grid">
      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#1a5fb4'} as React.CSSProperties}><i className="fas fa-server" aria-hidden="true"></i></div>
        <h3>Electric Control Panels</h3>
        <ul>
          <li>PCC | MCC | APFC | LDB | PDB</li>
          <li>AMF Panels | VFD Panels</li>
          <li>Fire Pump &amp; Feeder Pillar Panels</li>
          <li>SCADA | Mimic | C/o Panels</li>
          <li>Busbar JB | TBJBs &amp; All Enclosures</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#c9a227'} as React.CSSProperties}><i className="fas fa-bolt" aria-hidden="true"></i></div>
        <h3>Cables, Wires &amp; Networking</h3>
        <ul>
          <li>FR Flexible Wire &amp; FRLS Cable</li>
          <li>Copper &amp; Aluminium Armoured Cable</li>
          <li>Instrumentation Cable</li>
          <li>Cat5 | Cat6 | Rg6 | Telephone Cable</li>
          <li>Polycab, RR Kabel, KEI, Finolex, LAPP</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#22c55e'} as React.CSSProperties}><i className="fas fa-shield-alt" aria-hidden="true"></i></div>
        <h3>Earthing Products</h3>
        <ul>
          <li>Copper / GI Wire, Plate &amp; Patti</li>
          <li>Earthing Chamber Cover</li>
          <li>Earthing Charcoal &amp; Salt</li>
          <li>Lightning Arrester</li>
          <li>MS / GI / Copper Earthing Rod &amp; Electrode</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#f59e0b'} as React.CSSProperties}><i className="fas fa-lightbulb" aria-hidden="true"></i></div>
        <h3>Industrial &amp; Office LED Lights</h3>
        <ul>
          <li>LED Lamp, Tube Rod, Street Light</li>
          <li>High Bay Fitting &amp; Flood Light</li>
          <li>LED Down Light &amp; All Fittings</li>
          <li>Philips | OSRAM | Wipro</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#ef4444'} as React.CSSProperties}><i className="fas fa-fire-extinguisher" aria-hidden="true"></i></div>
        <h3>Flameproof Products</h3>
        <ul>
          <li>FLP Gland, Well Glass, Bulk Head</li>
          <li>FLP Hand Lamp, Torch, Telephone</li>
          <li>Push Button, Rotary Switch, JB</li>
          <li>FLP Fan &amp; FLP Panel Box</li>
          <li>All Types of Hazardous Area Products</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#8b5cf6'} as React.CSSProperties}><i className="fas fa-video" aria-hidden="true"></i></div>
        <h3>CCTV Camera Solutions</h3>
        <ul>
          <li>All Types of Industrial CCTV</li>
          <li>IP &amp; Analog Surveillance Systems</li>
          <li>DVR / NVR / PTZ Cameras</li>
          <li>Complete Installation &amp; Monitoring</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#06b6d4'} as React.CSSProperties}><i className="fas fa-wind" aria-hidden="true"></i></div>
        <h3>Industrial &amp; Cooling Fans</h3>
        <ul>
          <li>AC/DC Panel Cooling Fan &amp; Drive Fan</li>
          <li>PVC &amp; SS Fan Grill, Fan Filter</li>
          <li>Exhaust, Pedestal, Wall &amp; Ceiling Fan</li>
          <li>Crompton | Havells | Bajaj | Almonard</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#ec4899'} as React.CSSProperties}><i className="fas fa-plug" aria-hidden="true"></i></div>
        <h3>Switch, Socket &amp; Switchgear</h3>
        <ul>
          <li>Switches, Socket, Surface Box, Holder</li>
          <li>Fan Regulator, Bed Switch, Ceiling Rose</li>
          <li>Spike Guard &amp; Modular Accessories</li>
          <li>Anchor by Panasonic | Roma</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#0d9488'} as React.CSSProperties}><i className="fas fa-box" aria-hidden="true"></i></div>
        <h3>Plug-Socket &amp; Panel Box</h3>
        <ul>
          <li>PVC Plug, Wall/Mobile/Panel Socket</li>
          <li>MS / PVC / ABS Panel Box</li>
          <li>BCH Electric | ABB | Controlwell</li>
          <li>IDEC | Schneider | Elcon</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>

      <div className="product-card reveal-up">
        <div className="product-icon" style={{'--ic': '#64748b'} as React.CSSProperties}><i className="fas fa-network-wired" aria-hidden="true"></i></div>
        <h3>Cable Tray &amp; Accessories</h3>
        <ul>
          <li>Perforated / Ladder / Mesh Cable Tray</li>
          <li>Cable Tray Cover, Partition &amp; Clamps</li>
          <li>Push Button, Tower Lamp, PVC Ferrule</li>
          <li>Bus Bar Support, Selector Switch</li>
        </ul>
        <a href="#contact" className="product-cta">Ask for Details <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>
  </div>
</section>

{/* ========= CATALOG SHOWCASE ========= */}
<section id="catalog" className="catalog section-pad bg-dark">
  <div className="container">
    <div className="section-header light">
      <div className="section-label">Browse Our Catalog</div>
      <h2>Product Catalog</h2>
      <p>Click any catalog page to view it in full detail</p>
    </div>
    <div className="catalog-grid">
      <div className="catalog-item reveal-up" data-title="Electric Control Panels – PCC, MCC, APFC & More">
        <img src="/images/product-panels-range.jpg" alt="Electric Control Panels product range catalog" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Electric Panel Installation & Manufacturing">
        <img src="/images/product-electric-panels.jpg" alt="Electric panel installation by VM Power Systems" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="LED Lighting & Switch/Socket Solutions">
        <img src="/images/product-flameproof.jpg" alt="LED Lighting and Switch Socket catalog" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Camera Solutions & Industrial Fans">
        <img src="/images/product-led-lights.jpg" alt="CCTV Camera and Industrial Fan solutions" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Earthing Products – Full Range">
        <img src="/images/product-earthing.jpg" alt="Earthing products catalog" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Cables, Wires & Networking Cables">
        <img src="/images/product-cables.jpg" alt="Cables, wires and networking cables catalog" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Plug-Socket, Panel Box & Cable Tray Accessories">
        <img src="/images/product-plug-socket-cable.jpg" alt="Plug socket panel box and cable tray accessories" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="CCTV & Fan Solutions">
        <img src="/images/product-cctv-fans.jpg" alt="CCTV and fan solutions catalog" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
      <div className="catalog-item reveal-up" data-title="Our Project Gallery">
        <img src="/images/project-gallery.jpg" alt="VM Power Systems project gallery" loading="lazy" />
        <div className="catalog-overlay">
          <span><i className="fas fa-expand" aria-hidden="true"></i> View Full Catalog</span>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ======== LIGHTBOX ======== */}
<div id="lightbox" className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
  <button className="lb-close" id="lbClose" aria-label="Close"><i className="fas fa-times" aria-hidden="true"></i></button>
  <button className="lb-prev" id="lbPrev" aria-label="Previous"><i className="fas fa-chevron-left" aria-hidden="true"></i></button>
  <div className="lb-content">
    <img id="lbImg" src={undefined} alt="" />
    <div className="lb-title" id="lbTitle"></div>
  </div>
  <button className="lb-next" id="lbNext" aria-label="Next"><i className="fas fa-chevron-right" aria-hidden="true"></i></button>
</div>

{/* ========= PANEL DESIGN ========= */}
<section id="panel-design" className="section-pad bg-light">
  <div className="container">
    <div className="section-header">
      <div className="section-label">Free Electrical Panel Design</div>
      <h2>Professional Electrical Design Solutions for Industries</h2>
      <p>Get your electrical panel design prepared by our experienced engineering team.</p>
    </div>
    <div style={{textAlign: 'center'} as React.CSSProperties}>
      <a href="/free-electrical-panel-design#request" className="btn btn-gold">Request Free Design</a>
      <p style={{marginTop: '1rem', fontSize: '.9rem'} as React.CSSProperties}>100% free design enquiry. Scope of design work is confirmed after review.</p>
    </div>
  </div>
</section>

{/* ========= BRANDS ========= */}
<section className="brands section-pad">
  <div className="container">
    <div className="section-header">
      <div className="section-label">Trusted Partners</div>
      <h2>Brands We Supply</h2>
    </div>
    <div className="brands-track-wrapper">
      <div className="brands-track" id="brandsTrack">
        <div className="brand-pill">Philips</div>
        <div className="brand-pill">OSRAM</div>
        <div className="brand-pill">Wipro Lighting</div>
        <div className="brand-pill">Anchor by Panasonic</div>
        <div className="brand-pill">Roma</div>
        <div className="brand-pill">ABB</div>
        <div className="brand-pill">Schneider Electric</div>
        <div className="brand-pill">IDEC</div>
        <div className="brand-pill">BCH Electric</div>
        <div className="brand-pill">Controlwell</div>
        <div className="brand-pill">Polycab</div>
        <div className="brand-pill">RR Kabel</div>
        <div className="brand-pill">KEI Wires &amp; Cables</div>
        <div className="brand-pill">Finolex</div>
        <div className="brand-pill">LAPP</div>
        <div className="brand-pill">Havells</div>
        <div className="brand-pill">Crompton</div>
        <div className="brand-pill">Bajaj Electricals</div>
        <div className="brand-pill">Rexnord</div>
        <div className="brand-pill">Hicool</div>
        <div className="brand-pill">Almonard</div>
        <div className="brand-pill">Elcon</div>
        {/* duplicate for seamless loop */}
        <div className="brand-pill">Philips</div>
        <div className="brand-pill">OSRAM</div>
        <div className="brand-pill">Wipro Lighting</div>
        <div className="brand-pill">Anchor by Panasonic</div>
        <div className="brand-pill">ABB</div>
        <div className="brand-pill">Schneider Electric</div>
        <div className="brand-pill">Polycab</div>
        <div className="brand-pill">Havells</div>
        <div className="brand-pill">Crompton</div>
        <div className="brand-pill">Finolex</div>
      </div>
    </div>
  </div>
</section>

{/* ========= CONTACT ========= */}
<section id="contact" className="contact section-pad bg-dark">
  <div className="container">
    <div className="section-header light">
      <div className="section-label">Get In Touch</div>
      <h2>Contact Us</h2>
      <p>Reach out for product enquiries, project quotations, or to schedule a site visit</p>
    </div>
    <div className="contact-grid">

      {/* Info Side */}
      <div className="contact-info reveal-left">
        <h3>VM Power Systems</h3>
        <p className="contact-tagline"><em>Powering Industries. Empowering India.</em></p>
        <div className="contact-items">
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-phone" aria-hidden="true"></i></div>
            <div className="contact-detail">
              <span className="contact-label">Phone Numbers</span>
              <a href="tel:+916358287101">+91 63582 87101</a>
              <a href="tel:+916358287102">+91 63582 87102</a>
              <a href="tel:+916358287103">+91 63582 87103</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-envelope" aria-hidden="true"></i></div>
            <div className="contact-detail">
              <span className="contact-label">Email</span>
              <a href="mailto:vmpowersystems9@gmail.com">vmpowersystems9@gmail.com</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-map-marker-alt" aria-hidden="true"></i></div>
            <div className="contact-detail">
              <span className="contact-label">Address</span>
              <span>Shop No-5, Plot No-490-494, Sanjali, Panoli,<br />Ta-Panoli, Dist-Bharuch – 394115, Gujarat</span>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-globe" aria-hidden="true"></i></div>
            <div className="contact-detail">
              <span className="contact-label">Website</span>
              <span>www.vmpowersystems.com</span>
            </div>
          </div>
        </div>
        <div className="map-wrapper">
          <iframe
            src="https://maps.google.com/maps?q=Panoli+GIDC+Bharuch+Gujarat+India&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%" height="240" style={{border: '0'} as React.CSSProperties} allowFullScreen loading="lazy"
            title="VM Power Systems – Panoli, Bharuch location map">
          </iframe>
        </div>
      </div>

      {/* Form Side */}
      <div className="contact-form-wrap reveal-right">
        <ContactForm />
      </div>
    </div>
  </div>
</section>

      <SiteFooter home />
      <SiteEffects />
    </>
  );
}
