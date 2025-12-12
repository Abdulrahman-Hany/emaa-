"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function whatsappForTaxiAndRideHailingBusinesses() {
  useEffect(() => {
    // Initialize Swiper and other JavaScript functionality
    if (typeof window !== "undefined") {
      // Suite slider initialization
      const initSuiteSlider = async () => {
        const Swiper = (await import("swiper")).default;
        new Swiper(".suite-slider", {
          slidesPerView: 1,
          spaceBetween: 28,
          loop: true,
          speed: 700,
          navigation: {
            nextEl: ".suite-next",
            prevEl: ".suite-prev",
          },
          autoplay: {
            delay: 6000,
            disableOnInteraction: false,
          },
          breakpoints: {
            768: { slidesPerView: 1.1 },
            1024: { slidesPerView: 1.2 },
          },
        });
      };

      initSuiteSlider();
    }
  }, []);
  return (
    <>
     <div className="body-overlay"></div>

    {/* back to top start */}
    <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn">
            <span className="back_to_top_icon"><i className="tji-arrow-up-4"></i></span>
            <span className="back_to_top_text">Scroll Top</span>
        </button>
    </div>
    {/* back to top end */}

    <div className="search_popup">
        <div className="search_close">
            <button type="button" className="search_close_btn">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                        strokeLinejoin="round" />
                    <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                        strokeLinejoin="round" />
                </svg>
            </button>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-xxl-12">
                    <div className="tj_search_wrapper">
                        <div className="search_form">
                            <form action="#">
                                <div className="search_input">
                                    <h4 className="title">Search Projects, Service or Blog.</h4>
                                    <div className="search-box">
                                        <input className="search-input-field" type="search" placeholder="Search here..."
                                            required=""/>
                                        <button type="submit">
                                            <i className="tji-search"></i>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="search-popup-overlay"></div>
    {/* end: Search Popup */}

    {/* start: Offcanvas Menu */}
   <div className="tj-offcanvas-area d-none d-lg-block">
    <div className="hamburger_bg"></div>
    <div className="hamburger_wrapper">
      <div className="hamburger_inner">
        <div className="hamburger_top d-flex align-items-center justify-content-between">
          <div className="hamburger_logo">
            <Link href="#" className="mobile_logo">
              <img src="assets/images/logo/logo.png" alt="Logo"/>
            </Link>
          </div>
          <div className="hamburger_close">
            <button className="hamburger_close_btn">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                  strokeLinejoin="round" />
                <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                  strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
        <div className="offcanvas-text">
          <p>Empowering seamless customer journeys with an intuitive app designed for faster booking and higher
            satisfaction.</p>
        </div>
        <div className="hamburger-search-area">
          <h5 className="hamburger-title">Start Searching</h5>
          <div className="hamburger_search">
            <form method="get" action="/">
              <button type="submit"><i className="tji-search"></i></button>
              <input type="search" autoComplete="off" name="s" defaultValue="" placeholder="Find what you need..."/>
            </form>
          </div>
        </div>
        <div className="hamburger-infos">
          <h5 className="hamburger-title">Get in Touch</h5>
          <div className="contact-info">
            <div className="contact-item">
              <span className="subtitle">Phone</span>
              <Link className="contact-link" href="tel:+1-302-466-5644">+1 (302) 466-5644</Link>
            </div>
            <div className="contact-item">
              <span className="subtitle">Email</span>
              <Link className="contact-link" href="mailto:support@emaa.app">support@emaa.app</Link>
            </div>
            <div className="contact-item">
              <span className="subtitle">Location</span>
              <span className="contact-link">Sultanate of Oman – Muscat – Al Seeb State Al Khoudh</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hamburger-socials">
        <h5 className="hamburger-title">Follow Us</h5>
        <div className="social-links style-2">
          <ul>
            <li><Link href="https://www.facebook.com/" target="_blank"><i className="tji-facebook"></i></Link></li>
            <li><Link href="https://www.linkedin.com/" target="_blank"><i className="tji-linkedin"></i></Link></li>
            <li><Link href="https://www.instagram.com/" target="_blank"><i className="tji-instagram"></i></Link></li>
            <li><Link href="https://x.com/" target="_blank"><i className="tji-x-twitter"></i></Link></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
    {/* end: Offcanvas Menu */}

    {/* start: Hamburger Menu */}
    <div className="hamburger-area d-lg-none">
        <div className="hamburger_bg"></div>
        <div className="hamburger_wrapper">
            <div className="hamburger_inner">
                <div className="hamburger_top d-flex align-items-center justify-content-between">
                    <div className="hamburger_logo">
                        <Link href="/" className="mobile_logo">
                            <img src="assets/images/logo/logo.png" alt="Logo"/>
                        </Link>
                    </div>
                    <div className="hamburger_close">
                        <button className="hamburger_close_btn">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                                    strokeLinejoin="round" />
                                <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeinecap="round"
                                    strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="hamburger_menu">
                    <div className="mobile_menu"></div>
                </div>
                <div className="hamburger-infos">
                    <h5 className="hamburger-title">Contact Info</h5>
                    <div className="contact-info">
                        <div className="contact-item">
                            <span className="subtitle">Phone</span>
                            <Link className="contact-link" href="tel:8089091313">808-909-1313</Link>
                        </div>
                        <div className="contact-item">
                            <span className="subtitle">Email</span>
                            <Link className="contact-link" href="mailto:info@tekmino.com">info@tekmino.com</Link>
                        </div>
                        <div className="contact-item">
                            <span className="subtitle">Location</span>
                            <span className="contact-link">993 Renner Burg, West Rond, MT 94251-030</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hamburger-socials">
                <h5 className="hamburger-title">Follow Us</h5>
                <div className="social-links style-2">
                    <ul>
                        <li><Link href="https://www.facebook.com/" target="_blank"><i className="tji-facebook"></i></Link></li>
                        <li><Link href="https://www.linkedin.com/" target="_blank"><i className="tji-linkedin"></i></Link></li>
                        <li><Link href="https://www.instagram.com/" target="_blank"><i className="tji-instagram"></i></Link></li>
                        <li><Link href="https://x.com/" target="_blank"><i className="tji-x-twitter"></i></Link></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
    {/* end: Hamburger Menu */}


    {/* start: Header Area */}
    <header className="header-area header-3 header-absolute">
        <div className="header-bottom">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="header-wrapper">
                            {/* site logo */}
                            <div className="site_logo">
                                <Link className="logo" href="/"><img src="assets/images/logo/logo.png" alt="Logo"/></Link>
                            </div>

                            {/* navigation */}
                            <div className="menu-area d-none d-lg-inline-flex align-items-center">
                                <nav id="mobile-menu" className="mainmenu">
                             <ul>
                          <li className="has-dropdown current-menu-ancestor">
                            <Link href="#">Platform</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <p className="menu-title">Products</p>
                                <Link href="/products">Platform overview</Link>
                                <Link href="/customer-app">Customer app</Link>
                                <Link href="/driver-app">Driver app</Link>
                                <Link href="/my-hub">My hub</Link>
                                <Link href="/operator-app">
                                  Dispatch system
                                </Link>
                                <Link href="/web-app">Web app</Link>
                                <Link href="/super-app">Delivery app</Link>
                                <p className="menu-title two">Products</p>
                                <Link href="/Emaa.Light">Emaa.Light</Link>
                                <Link href="/mobile-app-marketing-agency">
                                  Marketing agency
                                </Link>
                                <Link href="/switch-emaa">
                                  Migration to Emaa
                                </Link>
                              </li>

                              <li className="sub-menu-column">
                                <p className="menu-title">Features</p>
                                <Link href="/features">Features overview</Link>
                                <Link href="/service-types">Service types</Link>
                                <p className="menu-title two">API</p>
                                <Link href="/payment-gateways">
                                  Payment gateways
                                </Link>
                              </li>

                                <li className="sub-menu-column">
                                <p className="menu-title">Compare</p>
                                <Link href="/top-ride-hailing-platforms">Ride-hailing apps overview</Link>
                                <Link href="/alternatives">All alternatives</Link>
                                <Link href="/emaa-vs-moovs">vs. Moovs</Link>
                                <Link href="/emaa-vs-moovs">vs. Atom Mobility</Link>
                                <Link href="/emaa-vs-moovs">vs. TaxiCaller</Link>
                                <Link href="/emaa-vs-moovs">vs. Jugnoo</Link>
                                <Link href="/emaa-vs-moovs">vs. Mobility Infotech</Link>
                                <Link href="/emaa-vs-moovs">vs. Yelowsoft</Link>
                                <Link href="/emaa-vs-moovs">vs. Autocab</Link>
                                <Link href="/emaa-vs-moovs">vs. iCabbi</Link>
                                <Link href="/emaa-vs-moovs">vs. Autofleet</Link>
                                <Link href="/whatsapp-for-taxi-and-ride-hailing-businesses">vs. WhatsApp</Link>
                                <Link href="/emaa-vs-emaaLight">Emaa vs. Onde.Light</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <Link href="#">Solutions</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <p className="menu-title">Business niche</p>
                                <Link href="/taxi-dispatch-software-for-airport-transfer">
                                  Airport transfer
                                </Link>
                                <Link href="/launch-limo-ride-hailing-service">
                                  Limousine & Chauffeur
                                </Link>
                                <Link href="/ride-hailing-services">
                                  Ride-hailing
                                </Link>
                                <Link href="/grow-your-taxi-business">
                                  Taxi service
                                </Link>
                                <Link href="/launch-ev-based-ride-service">
                                  EV fleets
                                </Link>
                              </li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <Link href="#">Resources</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <Link href="/faq-page">FAQ</Link>
                                <Link href="/ride-hailing-taxi-business-glossary">
                                  Glossary
                                </Link>
                                <Link href="/event">Events</Link>
                                <Link href="/blog">Blog</Link>
                                <Link href="/cases">Case Studies</Link>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <Link href="/pricing">Pricing</Link>
                          </li>
                          <li>
                            <Link href="#">Help center</Link>
                          </li>
                          <li>
                            <Link href="/contact">Contact</Link>
                          </li>
                        </ul>
                                </nav>
                            </div>

                            {/* header right info */}
                            <div className="header-right-item d-none d-lg-inline-flex">
                                <div className="header-search">
                                    <button className="search">
                                        <i className="tji-search"></i>
                                    </button>
                                </div>
                                <div className="header-button d-xl-block d-none">
                                    <Link className="tj-primary-btn" href="/sign-up">
                                        <span className="btn-text"><span>Get Started</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                                {/* menu bar */}
                                <button className="menu_btn menu_offcanvas d-none d-lg-block">
                                    <span className="cubes">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                </button>
                            </div>

                            {/* menu bar */}
                            <button className="menu_btn mobile_menu_bar d-lg-none">
                                <span className="cubes">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
    {/* end: Header Area */}

    {/* start: Header Area */}
    <header className="header-area header-3 header-duplicate header-sticky">
        <div className="header-bottom">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="header-wrapper">
                            {/* site logo */}
                            <div className="site_logo">
                                <Link className="logo" href="/"><img src="assets/images/logo/logo.png" alt="Logo"/></Link>
                            </div>

                            {/* navigation */}
                            <div className="menu-area d-none d-lg-inline-flex align-items-center">
                                <nav className="mainmenu">
                                   <ul>
                          <li className="has-dropdown current-menu-ancestor">
                            <Link href="#">Platform</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <p className="menu-title">Products</p>
                                <Link href="/products">Platform overview</Link>
                                <Link href="/customer-app">Customer app</Link>
                                <Link href="/driver-app">Driver app</Link>
                                <Link href="/my-hub">My hub</Link>
                                <Link href="/operator-app">
                                  Dispatch system
                                </Link>
                                <Link href="/web-app">Web app</Link>
                                <Link href="/super-app">Delivery app</Link>
                                <p className="menu-title two">Products</p>
                                <Link href="/Emaa.Light">Emaa.Light</Link>
                                <Link href="/mobile-app-marketing-agency">
                                  Marketing agency
                                </Link>
                                <Link href="/switch-emaa">
                                  Migration to Emaa
                                </Link>
                              </li>

                              <li className="sub-menu-column">
                                <p className="menu-title">Features</p>
                                <Link href="/features">Features overview</Link>
                                <Link href="/service-types">Service types</Link>
                                <p className="menu-title two">API</p>
                                <Link href="/payment-gateways">
                                  Payment gateways
                                </Link>
                              </li>

                                <li className="sub-menu-column">
                                <p className="menu-title">Compare</p>
                                <Link href="/top-ride-hailing-platforms">Ride-hailing apps overview</Link>
                                <Link href="/alternatives">All alternatives</Link>
                                <Link href="/emaa-vs-moovs">vs. Moovs</Link>
                                <Link href="/emaa-vs-moovs">vs. Atom Mobility</Link>
                                <Link href="/emaa-vs-moovs">vs. TaxiCaller</Link>
                                <Link href="/emaa-vs-moovs">vs. Jugnoo</Link>
                                <Link href="/emaa-vs-moovs">vs. Mobility Infotech</Link>
                                <Link href="/emaa-vs-moovs">vs. Yelowsoft</Link>
                                <Link href="/emaa-vs-moovs">vs. Autocab</Link>
                                <Link href="/emaa-vs-moovs">vs. iCabbi</Link>
                                <Link href="/emaa-vs-moovs">vs. Autofleet</Link>
                                <Link href="/whatsapp-for-taxi-and-ride-hailing-businesses">vs. WhatsApp</Link>
                                <Link href="/emaa-vs-emaaLight">Emaa vs. Onde.Light</Link>
                              </li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <Link href="#">Solutions</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <p className="menu-title">Business niche</p>
                                <Link href="/taxi-dispatch-software-for-airport-transfer">
                                  Airport transfer
                                </Link>
                                <Link href="/launch-limo-ride-hailing-service">
                                  Limousine & Chauffeur
                                </Link>
                                <Link href="/ride-hailing-services">
                                  Ride-hailing
                                </Link>
                                <Link href="/grow-your-taxi-business">
                                  Taxi service
                                </Link>
                                <Link href="/launch-ev-based-ride-service">
                                  EV fleets
                                </Link>
                              </li>
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <Link href="#">Resources</Link>
                            <ul className="sub-menu">
                              <li className="sub-menu-column">
                                <Link href="/faq-page">FAQ</Link>
                                <Link href="/ride-hailing-taxi-business-glossary">
                                  Glossary
                                </Link>
                                <Link href="/event">Events</Link>
                                <Link href="/blog">Blog</Link>
                                <Link href="/cases">Case Studies</Link>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <Link href="/pricing">Pricing</Link>
                          </li>
                          <li>
                            <Link href="#">Help center</Link>
                          </li>
                          <li>
                            <Link href="/contact">Contact</Link>
                          </li>
                        </ul>
                                </nav>
                            </div>

                            {/* header right info */}
                            <div className="header-right-item d-none d-lg-inline-flex">
                                <div className="header-search">
                                    <button className="search">
                                        <i className="tji-search"></i>
                                    </button>
                                </div>
                                <div className="header-button d-xl-block d-none">
                                    <Link className="tj-primary-btn" href="/sign-up">
                                        <span className="btn-text"><span>Get Started</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                                {/* menu bar */}
                                <button className="menu_btn menu_offcanvas d-none d-lg-block">
                                    <span className="cubes">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                </button>
                            </div>

                            {/* menu bar */}
                            <button className="menu_btn mobile_menu_bar d-lg-none">
                                <span className="cubes">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
    {/* end: Header Area */}

    {/* end: Header Area */}
    <main id="primary" className="site-main">

        {/* hero area start */}
        <section className="zq_h3_hero-area">
            <div className="zq_h3_hero-single">
                <img className="hero-img" src="assets/images/hero/h3_1.png" alt="hero" />

                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xxl-8 col-xl-8 col-lg-10">
                            <div className="zq_h3_hero-content">
                                <h1 className="switch-title">WhatsApp for taxi and ride-hailing businesses</h1>
                                <p>Compare WhatsApp to other tools for managing taxi orders. Take control of your
                                    mobility business and stop losing orders due to poor efficiency. </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* hero area end */}

        <section className="emaa-whatsapp-pros-cons">
            <div className="emaa-container">
                <h2 className="emaa-title">
                    <span className="green-text">Pros</span> and <span className="red-text">Cons</span> of WhatsApp for taxi
                    companies
                </h2>

                <p className="emaa-subtext">
                    WhatsApp is cost-effective and helps to launch a taxi business quickly.
                    It also limits your business growth and results in daily lost revenue.
                </p>

                <div className="emaa-grid">

                    {/* Benefits */}
                    <div className="emaa-column">
                        <h3 className="emaa-heading">Benefits</h3>
                        <p className="emaa-mini-text">of using WhatsApp for your mobility service</p>

                        <ul className="emaa-list">
                            <li><span className="icon-check">✔</span> Easy to use - no installations required</li>
                            <li><span className="icon-check">✔</span> Cost-effective with real-time location sharing</li>
                            <li><span className="icon-check">✔</span> Familiar interface for drivers and customers</li>
                            <li><span className="icon-check">✔</span> Marketing in WhatsApp groups is available</li>
                        </ul>
                    </div>

                    {/* Risks */}
                    <div className="emaa-column">
                        <h3 className="emaa-heading">Risks</h3>
                        <p className="emaa-mini-text">of using WhatsApp for your mobility service</p>

                        <ul className="emaa-list">
                            <li><span className="icon-alert">⚠</span> Lost orders due to the lack of a convenient app-based
                                booking system</li>
                            <li><span className="icon-alert">⚠</span> Difficulty in managing multiple bookings</li>
                            <li><span className="icon-alert">⚠</span> Increased idle time for drivers due to the lack of a
                                smart distribution algorithm</li>
                            <li><span className="icon-alert">⚠</span> Very limited scalability</li>
                            <li><span className="icon-alert">⚠</span> No branding, which makes promotion online and in app
                                stores impossible</li>
                            <li><span className="icon-alert">⚠</span> No payment tracking and order history</li>
                            <li><span className="icon-alert">⚠</span> No safety features</li>
                            <li><span className="icon-alert">⚠</span> High risk of fraudulent activity</li>
                            <li><span className="icon-alert">⚠</span> Functionality depends on WhatsApp's stability and
                                security</li>
                            <li><span className="icon-alert">⚠</span> User data is stored in WhatsApp with no way to
                                download it, which makes later migration harder</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>

        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5"><i className="tji-subtitle-2"></i>Book
                a free demo
            </span>
            <h2 className="sec-title tj-split-text-3">Discover a better way to automate mobility service</h2>
            <p>At Emaa, we know exactly what a daring startup — or an established traditional taxi company willing to
                automate — needs to become a market leader. Check out the vitally-important features for a ride-hailing
                service. </p>
        </div>

        <div className="emaa-section-wrapper">
            <div className="emaa-header-zone">
                <h1 className="emaa-main-headline">Alternatives to WhatsApp account for your ride-hailing business</h1>
                <p className="emaa-sub-description">Compare tech options for taxi business automation. Learn how they differ
                    in helping you attract new customers, track drivers, oversee cash flow and make informed business
                    decisions</p>
            </div>

            <div className="emaa-table-container">
                <table className="emaa-comparison-grid">
                    <thead className="emaa-grid-header">
                        <tr>
                            <th></th>
                            <th>WhatsApp for business</th>
                            <th className="emaa-highlighted-column">SaaS ride-hailing platform (e.g., Emaa)</th>
                            <th>Custom app development</th>
                            <th>Taxi clone apps</th>
                        </tr>
                    </thead>
                    <tbody className="emaa-grid-body">
                        <tr>
                            <td className="emaa-row-label">Time to launch</td>
                            <td>1-2 days</td>
                            <td className="emaa-cell-highlight">3-5 weeks</td>
                            <td>6-9 months</td>
                            <td>4 weeks</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Developer on your side required</td>
                            <td>no</td>
                            <td className="emaa-cell-highlight">no</td>
                            <td><span className="emaa-icon-warning">✓</span></td>
                            <td><span className="emaa-icon-warning">✓</span></td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Hidden payments</td>
                            <td>no</td>
                            <td className="emaa-cell-highlight">no</td>
                            <td><span className="emaa-icon-warning">✓</span></td>
                            <td><span className="emaa-icon-warning">✓</span></td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Built-in payment gateways</td>
                            <td><span className="emaa-icon-cross">✕</span></td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td>by request</td>
                            <td>for extra cost</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Stability</td>
                            <td>mostly stable</td>
                            <td className="emaa-cell-highlight">99.98% uptime</td>
                            <td>depends on end-result</td>
                            <td>unstable</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">App updates & maintenance</td>
                            <td>not required</td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td>for extra cost</td>
                            <td>for extra cost</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Apps' branding</td>
                            <td><span className="emaa-icon-cross">✕</span></td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td><span className="emaa-icon-check">✓</span></td>
                            <td>for extra cost</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Backend built-in</td>
                            <td>not required</td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td>for extra cost</td>
                            <td>no</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">Marketing assistance</td>
                            <td>not required</td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td>for extra cost</td>
                            <td>for extra cost</td>
                        </tr>
                        <tr>
                            <td className="emaa-row-label">App stores launch support</td>
                            <td>no</td>
                            <td className="emaa-cell-highlight"><span className="emaa-icon-check">✓</span></td>
                            <td>for extra cost</td>
                            <td>no</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="emaa-cta-zone">
                <Link href="/sign-up" className="emaa-action-button">Try Emaa for free</Link>
            </div>
        </div>

        <section className="h3-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="services_wrap tj-fade-anim" data-delay="0.75">
                            <div className="services_tabs" role="tablist">
                                <button className="service_tab_item active" data-bs-toggle="tab"
                                    data-bs-target="#serviceTab-1" type="button" role="tab" aria-selected="true">
                                    <span className="button_inner">
                                        <span>01</span>
                                        White-Label Ride-Hailing Apps
                                    </span>
                                </button>
                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-2"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>02</span>
                                        Free App Store Distribution
                                    </span>
                                </button>
                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-3"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>03</span>
                                        Operator Dashboards
                                    </span>
                                </button>
                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-4"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>04</span>
                                        Seamless Card Payments
                                    </span>
                                </button>
                                <div className="active-bg"></div>
                            </div>

                            <div className="tab-content services_content_wrap">

                                {/* Tab 01 */}
                                <div className="tab-pane fade show active" id="serviceTab-1" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-computer"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">White-Label Ride-Hailing Apps</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Launch your own branded apps for customers and drivers to accelerate
                                                growth and user adoption.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image img-reveal-2">
                                            <img src="./assets/images/project/whatsapp-1.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 02 */}
                                <div className="tab-pane fade" id="serviceTab-2" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-cloud"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Free App Store Distribution</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Distribute your apps on iOS and Android for free, reaching smartphone
                                                users worldwide.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-2.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 03 */}
                                <div className="tab-pane fade" id="serviceTab-3" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-development"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Operator Dashboards</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Monitor orders, track history, and manage your business transparently
                                                and efficiently.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-3.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 04 */}
                                <div className="tab-pane fade" id="serviceTab-4" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-network"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Seamless Card Payments</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Accept secure card payments for both incoming and outgoing transactions
                                                effortlessly.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-4.png" alt=""/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row d-md-none mt-40">
                    <div className="col">
                        <div className="explore_more_btn text-center">
                            <Link className="tj-primary-btn" href="#">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="h3-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col">

                        <div className="services_wrap tj-fade-anim" data-delay="0.75">
                            <div className="services_tabs" role="tablist">

                                <button className="service_tab_item active" data-bs-toggle="tab"
                                    data-bs-target="#serviceTab-a" type="button" role="tab" aria-selected="true">
                                    <span className="button_inner">
                                        <span>01</span>
                                        Smart Order Distribution
                                    </span>
                                </button>

                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-b"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>02</span>
                                        In-App Marketing Tools
                                    </span>
                                </button>

                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-c"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>03</span>
                                        Advanced Map Integration
                                    </span>
                                </button>

                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-d"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>04</span>
                                        Performance Analytics
                                    </span>
                                </button>

                                <div className="active-bg"></div>
                            </div>

                            <div className="tab-content services_content_wrap">

                                {/* Tab 01 */}
                                <div className="tab-pane fade show active" id="serviceTab-a" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-network"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Smart Order Distribution</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Empower your fleet with an intelligent dispatching system that reduces
                                                idle time and increases driver efficiency.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image img-reveal-2">
                                            <img src="./assets/images/project/whatsapp-5.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 02 */}
                                <div className="tab-pane fade" id="serviceTab-b" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-cloud"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">In-App Marketing Tools</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Run targeted promotions, referral programs, and personalized campaigns
                                                directly inside the app to grow your user base.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-6.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 03 */}
                                <div className="tab-pane fade" id="serviceTab-c" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-development"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Advanced Map Integration</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Benefit from real-time location sharing, precise routing, and optimized
                                                map technology for smooth ride operations.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-7.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 04 */}
                                <div className="tab-pane fade" id="serviceTab-d" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-computer"></i></span>
                                            <h3 className="service_title">
                                                <Link href="#">Performance Analytics</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Monitor your app’s activity with advanced reporting, insights, and AI
                                                recommendations to enhance operations.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="#">
                                                <span className="btn-text"><span>Get a demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="./assets/images/project/whatsapp-8.png" alt=""/>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                <div className="row d-md-none mt-40">
                    <div className="col">
                        <div className="explore_more_btn text-center">
                            <Link className="tj-primary-btn" href="#">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>



        <section className="tj-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2">
                            <span className="sub-title tj-fade-anim"><span>//</span>Explore Services</span>
                            <div className="sec-heading-inner">
                                <h2 className="sec-title tj-split-text-5">Switch from WhatsApp to Emaa in <span>5 easy
                                        steps.</span></h2>
                                <div className="tj-fade-anim d-lg-inline-flex d-none" data-delay="0.1">
                                    <Link className="tj-primary-btn mt-20" href="#">
                                        <span className="btn-text"><span>Book a demo</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row rg-30">

                    {/* Step 01 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon"><i className="tji-computer"></i></div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Book a demo</Link></h4>
                                    <p className="desc">Get a full walkthrough of the Customer App, Driver App, Operator
                                        panel, and MyHub to see how your business will operate on Emaa.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Book a demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">01.</span>
                        </div>
                    </div>

                    {/* Step 02 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon"><i className="tji-cloud"></i></div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Set up & test demo apps</Link></h4>
                                    <p className="desc">Install demo applications and test real scenarios with guidance from
                                        your personal onboarding manager.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Book a demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">02.</span>
                        </div>
                    </div>

                    {/* Step 03 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.5">
                            <div className="service-inner">
                                <div className="service-icon"><i className="tji-cybersecurity"></i></div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Calculate unit economics</Link></h4>
                                    <p className="desc">Use Emaa’s unique calculation tool to evaluate profitability,
                                        operational cost, and potential growth.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Book a demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">03.</span>
                        </div>
                    </div>

                    {/* Step 04 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon"><i className="tji-consulting"></i></div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Get the Super App platform</Link></h4>
                                    <p className="desc">Launch your branded Customer & Driver apps across all app stores
                                        within 4 weeks — including the full admin panel.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Book a demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">04.</span>
                        </div>
                    </div>

                    {/* Step 05 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon"><i className="tji-development"></i></div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Make your first order</Link></h4>
                                    <p className="desc">Your system is live. Start receiving bookings and managing
                                        operations in real time with Emaa’s performance tools.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Book a demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">05.</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>


        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Customer app</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Grow user base. Launch iOS and Android Customer apps with your branding to
                                        attract and retain passengers.</h4>
                                    <p>Intuitive, easy-to-use design
                                        Any language, any location
                                        Simple ordering process
                                        In-app chat
                                        App stability in any condition
                                        Maintained and updated every month
                                        All payment options: cash, card, terminal, 10+ payment gateways</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-Customer-app.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}

        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Driver app</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Launch iOS and Android Driver apps with your branding to make sure your drivers
                                        have everything to get the job done.</h4>
                                    <p>Easy online registration
                                        Obvious workflow
                                        Intelligent algorithm to assign orders
                                        All payment options
                                        Automated driver billing
                                        Passenger ratings
                                        In-app chat</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>

                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-Driver_app.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}
        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Company management system (My hub)</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Take control of your business with a powerful Emaa company management system.
                                    </h4>
                                    <p>Manage drivers and operators
                                        Choose billing plans
                                        Get business performance reports
                                        Make data-driven decisions with analytics
                                        Create discount and referral programs to increase user acquisition.</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-My-hub.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}
        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Dispatch system (Operator app)</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Let operators provide a quicker and more efficient service by collecting all
                                        orders on one dashboard, listed and sorted by relevancy.</h4>
                                    <p>Keep track of drivers’ activities and availability
                                        Find any order in seconds
                                        Enjoy efficient address search and world geocoding
                                        Track all order events and details.</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-Operator-app.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}
        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Web booking app</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>For hotels, restaurants, bars and receptions. Partner with other businesses and
                                        get the most out of these partnerships with Web app.</h4>
                                    <p>Manage your business on tablet, desktop, and mobile
                                        Allow to order a service with one click
                                        Offer both instant orders and pre-orders
                                        Make your services available to Huawei, Windows Phone, and laptop users</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn More</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-Web-app.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}
        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Super App Ride-hailing & Delivery app</h2>
                        </div>
                        <div className="zq_h3_choose-content">
                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_352)">
                                            <path
                                                d="M27.7774 8.61111C26.6663 8.61111 25.6478 8.61111 24.7219 8.61111C22.7774 8.61111 21.3885 7.22222 21.3885 5.27778C21.3885 4.25926 21.3885 3.24074 21.3885 2.22222C21.1108 2.22222 20.9256 2.22222 20.7404 2.22222C17.1293 2.22222 13.6108 2.22222 9.99966 2.22222C8.88855 2.22222 8.51818 2.59259 8.51818 3.7037C8.51818 4.25926 8.51818 4.81482 8.51818 5.37037C8.51818 6.01852 8.05522 6.48148 7.40707 6.48148C6.85151 6.38889 6.48114 5.92593 6.38855 5.27778C6.38855 4.53704 6.38855 3.7963 6.38855 3.05556C6.48114 1.38889 7.87003 0 9.5367 0C13.796 0 18.0552 0 22.4071 0C22.7774 0 23.1478 0.185185 23.4256 0.462963C25.4626 2.5 27.4997 4.53704 29.5367 6.57407C29.8145 6.85185 29.9997 7.31481 29.9997 7.59259C29.9997 13.9815 29.9997 20.2778 29.9997 26.6667C29.9997 28.5185 28.6108 29.9074 26.7589 29.9074C22.5923 29.9074 18.333 29.9074 14.1663 29.9074C13.4256 29.9074 12.87 29.4444 12.87 28.7963C12.87 28.1481 13.333 27.6852 14.1663 27.6852C18.2404 27.6852 22.3145 27.6852 26.3885 27.6852C27.4997 27.6852 27.87 27.3148 27.87 26.2037C27.87 20.463 27.87 14.8148 27.87 9.07407C27.7774 9.07407 27.7774 8.88889 27.7774 8.61111ZM23.6108 3.88889C23.4256 6.2037 23.8885 6.66667 26.1108 6.38889C25.2774 5.55556 24.4441 4.72222 23.6108 3.88889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M6.38855 27.2222C5.55522 28.0555 4.81448 28.7962 4.07374 29.537C3.70337 29.9074 3.333 30.1851 2.77744 29.9074C2.22189 29.7222 2.0367 29.2592 2.0367 28.7036C2.0367 25.9259 2.0367 23.1481 2.0367 20.3703C2.0367 20.0925 1.85152 19.7222 1.66633 19.537C-0.370706 17.3148 -0.741076 14.1666 0.925591 11.6666C2.49966 9.16661 5.55522 8.0555 8.333 8.98143C11.1108 9.90735 12.9626 12.5925 12.7774 15.5555C12.6848 17.037 12.0367 18.4259 11.0182 19.537C10.833 19.8148 10.6478 20.1851 10.6478 20.5555C10.6478 23.2407 10.6478 26.0185 10.6478 28.7036C10.6478 29.2592 10.5552 29.8148 9.90707 30.0925C9.25892 30.3703 8.88855 29.9999 8.51818 29.6296C7.87003 28.7036 7.22189 27.9629 6.38855 27.2222ZM10.7404 14.9999C10.7404 12.5925 8.79596 10.7407 6.38855 10.7407C4.07374 10.7407 2.12929 12.6851 2.12929 15.0925C2.12929 17.4074 4.07374 19.3518 6.38855 19.3518C8.79596 19.2592 10.7404 17.3148 10.7404 14.9999ZM4.35152 26.1111C4.44411 26.1111 4.44411 26.2036 4.5367 26.2036C4.72189 26.0185 4.90707 25.7407 5.09226 25.5555C5.18485 25.3703 5.37003 25.1851 5.55522 24.9999C6.20337 24.4444 6.66633 24.4444 7.31448 24.9999C7.68485 25.3703 8.05522 25.7407 8.51818 26.2962C8.51818 24.4444 8.51818 22.7777 8.51818 21.0185C7.12929 21.4814 5.7404 21.4814 4.35152 21.0185C4.35152 22.7777 4.35152 24.4444 4.35152 26.1111Z"
                                                fill="currentColor" />
                                            <path
                                                d="M19.2589 24.6296C17.4997 24.6296 15.833 24.6296 14.0738 24.6296C13.2404 24.6296 12.7775 24.2593 12.7775 23.6111C12.7775 22.963 13.2404 22.5 13.9812 22.5C17.4071 22.5 20.9256 22.5 24.3515 22.5C24.9071 22.5 25.4627 22.6852 25.5552 23.2407C25.6478 23.6111 25.4627 24.0741 25.1849 24.3519C24.9997 24.537 24.6293 24.6296 24.2589 24.6296C22.6849 24.6296 20.9256 24.6296 19.2589 24.6296Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.3704 13.8889C18.9815 13.8889 17.6852 13.8889 16.2963 13.8889C15.463 13.8889 15 13.4259 15 12.7778C15 12.1296 15.463 11.7593 16.2963 11.7593C18.9815 11.7593 21.7593 11.7593 24.4444 11.7593C25.1852 11.7593 25.7407 12.2222 25.7407 12.8704C25.7407 13.5185 25.2778 13.9815 24.4444 13.9815C23.0556 13.8889 21.6667 13.8889 20.3704 13.8889Z"
                                                fill="currentColor" />
                                            <path
                                                d="M20.2778 19.2593C18.9815 19.2593 17.5926 19.2593 16.2963 19.2593C15.463 19.2593 15 18.8889 15 18.2408C15 17.5926 15.463 17.1296 16.2963 17.1296C18.9815 17.1296 21.6667 17.1296 24.3519 17.1296C25.1852 17.1296 25.6481 17.5 25.6481 18.2408C25.6481 18.8889 25.1852 19.2593 24.3519 19.2593C22.963 19.2593 21.6667 19.2593 20.2778 19.2593Z"
                                                fill="currentColor" />
                                            <path
                                                d="M15.5553 8.61108C14.7219 8.61108 13.8886 8.61108 13.0553 8.61108C12.3145 8.61108 11.8516 8.14811 11.8516 7.59256C11.8516 6.94441 12.3145 6.48145 13.0553 6.48145C14.7219 6.48145 16.4812 6.48145 18.1479 6.48145C18.8886 6.48145 19.3516 6.94441 19.3516 7.59256C19.3516 8.2407 18.8886 8.61108 18.2405 8.61108C17.2219 8.61108 16.3886 8.61108 15.5553 8.61108Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Launch a new revenue vertical connecting Delivery app to your taxi service.</h4>
                                    <p>Partner with local restaurants and shops
                                        Let your drivers work as couriers
                                        Cheaper customer acquisition for both companies
                                        Ability to launch both ride-hailing and delivery apps from a single platform at
                                        an affordable cost</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>

                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/project/project-Super-App.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}

        {/* start: Project Section */}
        <section className="tj-project-section-2 section-gap tj-sticky-container">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4">
                        <div className="sec-heading style-2 tj-sticky-item">
                            <span className="sub-title tj-fade-anim"><span>//</span>You're not alone</span>
                            <h2 className="sec-title tj-split-text-5">
                                Hear from those who switched to Emaa and became <span>local market leaders.</span>
                            </h2>
                            <div className="tj-fade-anim" data-delay="0.3">
                                <p className="desc">Real success stories from fast-growing mobility companies powered by
                                    Emaa.</p>
                            </div>
                            <div className="tj-fade-anim" data-delay="0.5">
                                <Link className="tj-primary-btn" href="#">
                                    <span className="btn-text"><span>Explore More</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="project-wrapper project-wrapper-2">

                            {/* Item 01 */}
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="#"> <img src="assets/images/choose/choose-2.png" alt=""/></Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="#">Success Story</Link></span>
                                        <h3 className="title"><Link href="#">Kaiian — Leading the Market in Saudi Arabia</Link>
                                        </h3>
                                        <p className="desc">
                                            Kaiian became one of the top ride-hailing companies in Saudi Arabia,
                                            competing directly with Uber and Careem after switching to Emaa.
                                        </p>
                                    </div>
                                    <Link className="tj-icon-btn" href="#"><i className="tji-arrow-right-3"></i></Link>
                                </div>
                            </div>

                            {/* Item 02 */}
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="#"> <img src="assets/images/choose/choose-3.png" alt=""/></Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="#">Success Story</Link></span>
                                        <h3 className="title"><Link href="#">TaxiBit — Fastest-Growing in Central America</Link>
                                        </h3>
                                        <p className="desc">
                                            TaxiBit scaled rapidly and became the fastest-growing ride-hailing platform
                                            in Central America using Emaa’s technology.
                                        </p>
                                    </div>
                                    <Link className="tj-icon-btn" href="#"><i className="tji-arrow-right-3"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        {/* end: Project Section */}

        {/* start: FAQ Section */}
        <section className="tj-faq-section-2 section-gap section-gap-x fix">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="faq-left">
                            <div className="sec-heading style-2">
                                <span className="sub-title tj-fade-anim"><span>//</span>Read FAQS</span>
                                <h2 className="sec-title tj-split-text-5">Quick Answers For Your Important
                                    <span>Questions</span>
                                </h2>
                                <div className="tj-fade-anim">
                                    <Link className="tj-primary-btn" href="/contact">
                                        <span className="btn-text"><span>Contact Us</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                            <div className="faq-contact tj-fade-anim">
                                <h5 className="title">
                                    Getting started is easy! Simply reach out us through our contact form or give us a
                                    call & we’ll schedule.
                                </h5>
                                <div className="faq-contact-item">
                                    <ul className="faq-contact-list">
                                        <li>
                                            <img src="./assets/images/testimonial/client-1.webp" alt=""/>
                                        </li>
                                        <li>
                                            <i className="tji-phone-2"></i>
                                        </li>
                                    </ul>
                                    <div className="faq-contact-number-wrapper">
                                        <p className="desc">Call us now</p>
                                        <h5 className="faq-contact-number"><Link href="tel:+18883338181">+1 (888) 333-8181</Link>
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="tj_accordion tj_accordion_2" id="tjAccordion01">

                            {/* FAQ 1 */}
                            <div className="accordion_item active tj-fade-anim">
                                <button className="accordion_title" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-1" aria-expanded="true">
                                    What is a white-label app/solution?
                                </button>
                                <div id="accordion-1" className="collapse show" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        A white-label solution is a fully developed software product that your company
                                        can brand as its own. It allows you to launch your mobility service quickly
                                        without building the technology from scratch. You get a complete, ready-to-use
                                        system—maintained and upgraded by the original provider—while showcasing your
                                        branding and identity.
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 2 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-2" aria-expanded="false">
                                    What is a ready-made/ready-to-use solution?
                                </button>
                                <div id="accordion-2" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        A ready-made solution is a pre-built platform designed to work immediately
                                        without long development time. It helps businesses launch fast, reduce costs,
                                        and operate with essential features like customer apps, driver apps,
                                        dispatching, and automated billing already integrated.
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 3 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-3" aria-expanded="false">
                                    What are ride-hailing app clones?
                                </button>
                                <div id="accordion-3" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Ride-hailing app clones are solutions inspired by successful apps like Uber,
                                        Careem, and Bolt. They replicate core features such as booking, tracking,
                                        payments, and driver management—while allowing branding and customization to fit
                                        your business model and market.
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 4 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-4" aria-expanded="false">
                                    What are customizable software solutions?
                                </button>
                                <div id="accordion-4" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Customizable software solutions allow you to modify workflows, features,
                                        branding, and overall system behavior to match your business needs. This is
                                        perfect for companies needing unique features or operations beyond standard
                                        ready-made apps.
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 5 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-5" aria-expanded="false">
                                    What is WhatsApp for business?
                                </button>
                                <div id="accordion-5" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        WhatsApp Business is a communication tool that helps companies manage customer
                                        interactions efficiently. It supports automated responses, notifications,
                                        booking confirmations, driver communication, and customer support—making
                                        engagement easier and more professional.
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* end: FAQ Section */}


        {/* start: Cta Section */}
        <div className="zq_cta-area">
            <div className="container">
                <div className="zq_cta-wrapper">
                    <h2 className="zq_cta-title">Let’s Get Started with emaa <br />
                        Call Us Anytime!</h2>
                    <div className="zq_cta-action">
                        <img src="assets/images/bg/call.png" alt="" />
                        <div className="zq_cta-action-info">
                            <span>Toll-Free Support</span>
                            <Link href="tel:+302-466-5644">(+1) 302-466-5644</Link>
                        </div>
                    </div>
                    <div className="zq_cta-shape-1">
                        <svg width="320" height="135" viewBox="0 0 320 135" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M5.48873 267.853C9.84073 271.725 7.23273 269.613 154.945 319.181C158.227 320.274 161.775 320.274 165.057 319.181C304.001 271.997 308.545 273.165 314.529 267.853C316.39 266.113 317.866 264.004 318.865 261.661C319.584 259.857 319.969 257.938 320.001 255.997V63.9968C319.969 62.0555 319.584 60.1362 318.865 58.3328C317.866 55.9893 316.39 53.8803 314.529 52.1408C308.721 46.9888 305.457 48.3008 165.057 0.812773C161.775 -0.280364 158.227 -0.280364 154.945 0.812773C110.401 15.7408 12.5607 47.9968 8.67273 49.9968C7.51955 50.573 6.44427 51.2934 5.47273 52.1408C3.61112 53.883 2.1295 55.9911 1.12073 58.3328C0.407022 60.1372 0.0275118 62.0565 0.000732422 63.9968V255.997C0.0326085 257.938 0.41755 259.857 1.13673 261.661C2.14183 264.004 3.62395 266.113 5.48873 267.853ZM288.001 233.789L229.057 214.157C225.025 212.816 220.627 213.131 216.828 215.034C213.029 216.936 210.142 220.269 208.801 224.301C207.46 228.332 207.775 232.731 209.678 236.53C211.58 240.328 214.913 243.216 218.945 244.557L253.409 255.997L176.001 281.789V123.533L288.001 86.2048V233.789ZM160.001 32.8608L253.409 63.9968L160.001 95.1328L66.5927 63.9968L160.001 32.8608ZM32.0007 86.2048L144.001 123.533V281.789L66.5927 255.997L101.057 244.509C105.088 243.168 108.422 240.28 110.324 236.482C112.226 232.683 112.542 228.284 111.201 224.253C109.86 220.221 106.972 216.888 103.174 214.986C99.3749 213.083 94.976 212.768 90.9447 214.109L32.0007 233.789V86.2048Z"
                                fill="currentColor" />
                        </svg>
                    </div>
                    <div className="zq_cta-shape-2">
                        <svg width="103" height="74" viewBox="0 0 103 74" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M3.03453 52.2535C4.77987 53.8064 3.73395 52.9594 62.9726 72.8382C64.2888 73.2766 65.7117 73.2766 67.0279 72.8382C122.75 53.9154 124.573 54.3839 126.972 52.2535C127.719 51.5559 128.311 50.7101 128.711 49.7703C129 49.047 129.154 48.2773 129.167 47.4988V-29.5012C129.154 -30.2798 129 -31.0495 128.711 -31.7727C128.311 -32.7125 127.719 -33.5584 126.972 -34.256C124.643 -36.3221 123.334 -35.796 67.0279 -54.8406C65.7117 -55.279 64.2888 -55.279 62.9726 -54.8406C45.1086 -48.8539 5.8707 -35.9179 4.31145 -35.1158C3.84898 -34.8847 3.41775 -34.5958 3.02812 -34.256C2.28154 -33.5573 1.68734 -32.7118 1.28278 -31.7727C0.996557 -31.0491 0.844358 -30.2794 0.833618 -29.5012V47.4988C0.846402 48.2773 1.00078 49.047 1.2892 49.7703C1.69229 50.7102 2.28668 51.5559 3.03453 52.2535ZM116.334 38.5924L92.6946 30.7192C91.0779 30.1814 89.3138 30.3079 87.7903 31.0708C86.2669 31.8338 85.1089 33.1706 84.5711 34.7874C84.0333 36.4041 84.1598 38.1682 84.9228 39.6917C85.6857 41.2151 87.0226 42.3731 88.6393 42.9109L102.461 47.4988L71.4169 57.8424V-5.62481L116.334 -20.5949V38.5924ZM65.0003 -41.9881L102.461 -29.5012L65.0003 -17.0144L27.5398 -29.5012L65.0003 -41.9881ZM13.667 -20.5949L58.5836 -5.62481V57.8424L27.5398 47.4988L41.3613 42.8916C42.978 42.3538 44.3149 41.1959 45.0778 39.6724C45.8407 38.149 45.9672 36.3848 45.4295 34.7681C44.8917 33.1514 43.7337 31.8145 42.2102 31.0516C40.6868 30.2887 38.9227 30.1622 37.306 30.6999L13.667 38.5924V-20.5949Z"
                                fill="currentColor" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
        {/* end: Cta Section */}

    </main>

            <footer className="zq_footer-area">
              <div className="zq_footer-top pt-205">
                <div className="container">
                  <div className="row justify-content-between">
                    <div className="col-lg-4 col-md-6">
                      <div className="zq_footer-widget mr-85 mb-40">
                        <h4 className="zq_footer-widget-title bg-text">
                          <img
                            src="assets/images/bg/brown-line-single.svg"
                            alt=""
                          />
                          Newsletter
                        </h4>
                        <p className="zq_footer-widget-text">
                          Stay updated with the latest features, product
                          updates, and business insights from emaa. Subscribe
                          now and never miss an update.
                        </p>
                        <div className="zq_footer-widget-mail">
                          <i className="fa-sharp fa-light fa-envelope"></i>
                          <Link href="mailto:support@emaa.app">
                            support@emaa.app
                          </Link>
                        </div>
                        <form action="#">
                          <input type="email" placeholder="Email Address" />
                          <button type="submit">
                            <i className="tji-arrow-up-4"></i>
                          </button>
                        </form>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-4">
                      <div className="zq_footer-widget ml-25 mb-35">
                        <h4 className="zq_footer-widget-title bg-text">
                          <img
                            src="assets/images/bg/brown-line-single.svg"
                            alt=""
                          />
                          Platform
                        </h4>
                        <ul>
                          <li>
                            <Link href="/products">Platform overview</Link>
                          </li>
                          <li>
                            <Link href="/customer-app">Customer App</Link>
                          </li>
                          <li>
                            <Link href="/driver-app">Driver App</Link>
                          </li>
                          <li>
                            <Link href="/my-hub">My Hub</Link>
                          </li>
                          <li>
                            <Link href="/operator-app">Dispatch System</Link>
                          </li>
                          <li>
                            <Link href="/web-app">Web App</Link>
                          </li>
                          <li>
                            <Link href="/mobile-app-marketing-agency">
                              Marketing Services
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-2 col-md-4 order-lg-3 order-md-4 order-3">
                      <div className="zq_footer-widget ml-15 mb-35">
                        <h4 className="zq_footer-widget-title bg-text">
                          <img
                            src="assets/images/bg/brown-line-single.svg"
                            alt=""
                          />
                          Solutions
                        </h4>
                        <ul>
                          <li>
                            <Link href="/top-ride-hailing-platforms">
                              Ride-Hailing
                            </Link>
                          </li>
                          <li>
                            <Link href="/grow-your-taxi-business">
                              Taxi Companies
                            </Link>
                          </li>
                          <li>
                            <Link href="/launch-limo-ride-hailing-service">
                              Delivery & Couriers
                            </Link>
                          </li>
                          <li>
                            <Link href="/features">Features</Link>
                            <span>New</span>
                          </li>
                          <li>
                            <Link href="/ride-hailing-services">
                              Ride-hailing
                            </Link>
                          </li>
                          <li>
                            <Link href="/alternatives">All alternatives </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 order-lg-4 order-md-3 order-4">
                      <div className="zq_footer-widget ml-45 mb-40">
                        <h4 className="zq_footer-widget-title bg-text">
                          <img
                            src="assets/images/bg/brown-line-single.svg"
                            alt=""
                          />
                          Resources
                        </h4>
                        <div className="zq_footer-widget-post">
                          <h5>
                            <Link href="/pricing">Pricing</Link>
                          </h5>
                          <h5>
                            <Link href="#">Help Center</Link>
                          </h5>
                          <h5>
                            <Link href="/blog">Blog</Link>
                          </h5>
                          <h5>
                            <Link href="/event">Events</Link>
                          </h5>
                          <h5>
                            <Link href="/contact">Contact</Link>
                          </h5>
                        </div>
                        <div className="zq_footer-widget-post">
                          <h4 className="zq_footer-widget-title bg-text">
                            {" "}
                            <img
                              src="assets/images/bg/brown-line-single.svg"
                              alt=""
                            />{" "}
                            Address
                          </h4>
                          <h5>
                            <Link href="https://maps.app.goo.gl/fQsMSiUJp6uggcZKA">
                              131 Continental Dr, Suite 305, Newark, DE 19713,
                              United States
                            </Link>
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="zq_footer-bottom">
                <div className="container">
                  <div className="zq_footer-bottom-wrap">
                    <div className="zq_footer-logo">
                      <Link href="/">
                        <img src="assets/images/logo/logo.png" alt="" />
                      </Link>
                    </div>
                    <div className="zq_footer-copyright">
                      <p>
                        Copyright © 2026 <Link href="/">Emaa</Link> All Rights
                        Reserved
                      </p>
                    </div>
                    <div className="zq_footer-social">
                      <ul>
                        <li>
                          <Link href="#">
                            <i className="tji-facebook"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="tji-x-twitter"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="tji-linkedin"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="tji-instagram"></i>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </footer>

    </>
  );
}