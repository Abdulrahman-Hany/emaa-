import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="body-overlay"></div>

      {/* back to top start */}
      <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn">
          <span className="back_to_top_icon">
            <i className="tji-arrow-up-4"></i>
          </span>
          <span className="back_to_top_text">Scroll Top</span>
        </button>
      </div>
      {/* back to top end */}

      {/* start: Search Popup */}
      <div className="search_popup">
        <div className="search_close">
          <button type="button" className="search_close_btn">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 1L1 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M1 1L17 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
                      <h4 className="title">
                        Search rides, zones or service types.
                      </h4>
                      <div className="search-box">
                        <input
                          className="search-input-field"
                          type="search"
                          placeholder="Find what you need..."
                          required=""
                        />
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
                  <img src="assets/images/logo/logo.png" alt="Logo" />
                </Link>
              </div>
              <div className="hamburger_close">
                <button className="hamburger_close_btn">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17 1L1 17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1 1L17 17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="offcanvas-text">
              <p>
                Empowering seamless customer journeys with an intuitive app
                designed for faster booking and higher satisfaction.
              </p>
            </div>
            <div className="hamburger-search-area">
              <h5 className="hamburger-title">Start Searching</h5>
              <div className="hamburger_search">
                <form method="get" action="/">
                  <button type="submit">
                    <i className="tji-search"></i>
                  </button>
                  <input
                    type="search"
                    autoComplete="off"
                    name="s"
                    defaultValue=""
                    placeholder="Find what you need..."
                  />
                </form>
              </div>
            </div>
            <div className="hamburger-infos">
              <h5 className="hamburger-title">Get in Touch</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="subtitle">Phone</span>
                  <Link className="contact-link" href="tel:+1-302-466-5644">
                    +1 (302) 466-5644
                  </Link>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Email</span>
                  <Link className="contact-link" href="mailto:support@emaa.app">
                    support@emaa.app
                  </Link>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Location</span>
                  <span className="contact-link">
                    Sultanate of Oman – Muscat – Al Seeb State Al Khoudh
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="hamburger-socials">
            <h5 className="hamburger-title">Follow Us</h5>
            <div className="social-links style-2">
              <ul>
                <li>
                  <Link href="https://www.facebook.com/" target="_blank">
                    <i className="tji-facebook"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.linkedin.com/" target="_blank">
                    <i className="tji-linkedin"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.instagram.com/" target="_blank">
                    <i className="tji-instagram"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://x.com/" target="_blank">
                    <i className="tji-x-twitter"></i>
                  </Link>
                </li>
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
                  <img src="assets/images/logo/logo.png" alt="Logo" />
                </Link>
              </div>
              <div className="hamburger_close">
                <button className="hamburger_close_btn">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17 1L1 17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1 1L17 17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="hamburger_menu">
              <div className="mobile_menu"></div>
            </div>
            <div className="hamburger-infos">
              <h5 className="hamburger-title">Get in Touch</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="subtitle">Phone</span>
                  <Link className="contact-link" href="tel:8089091313">
                    808-909-1313
                  </Link>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Email</span>
                  <Link className="contact-link" href="mailto:support@emaa.app">
                    support@emaa.app
                  </Link>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Location</span>
                  <span className="contact-link">
                    993 Renner Burg, West Rond, MT 94251-030
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="hamburger-socials">
            <h5 className="hamburger-title">Follow Us</h5>
            <div className="social-links style-2">
              <ul>
                <li>
                  <Link href="https://www.facebook.com/" target="_blank">
                    <i className="tji-facebook"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.linkedin.com/" target="_blank">
                    <i className="tji-linkedin"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.instagram.com/" target="_blank">
                    <i className="tji-instagram"></i>
                  </Link>
                </li>
                <li>
                  <Link href="https://x.com/" target="_blank">
                    <i className="tji-x-twitter"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* end: Hamburger Menu */}

      {/* start: Header Area */}
      <header className="header-area header-2 header-absolute">
        <div className="header-bottom">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="header-wrapper">
                  {/* site logo */}
                  <div className="site_logo">
                    <Link className="logo" href="/">
                      <img src="assets/images/logo/logo.png" alt="Logo" />
                    </Link>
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
                        <span className="btn-text">
                          <span>Try for free</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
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
      <header className="header-area header-2 header-duplicate header-sticky">
        <div className="header-bottom">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="header-wrapper">
                  {/* site logo */}
                  <div className="site_logo">
                    <Link className="logo" href="/">
                      <img src="assets/images/logo/logo.png" alt="Logo" />
                    </Link>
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
                      <Link className="tj-primary-btn" href="/contact">
                        <span className="btn-text">
                          <span>Get Started</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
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

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="primary" className="site-main">
            <div className="top-space-30"></div>
            {/* start: Banner Section */}
            <section className="tj-banner-section fix">
              <div
                className="hero-bg"
                data-bg-image="assets/images/hero/hero-bg.webp"
              ></div>
              <div className="container">
                <div className="row">
                  <div className="col-xxl-6 col-xl-5 col-lg-6">
                    <div className="banner-content">
                      <span
                        className="sub-title tj-fade-anim"
                        data-duration="0.5"
                      >
                        [ Smart Mobility ]
                      </span>
                      <h1 className="banner-title tj-split-text-4">
                        Taxi booking software to grow your local business.
                      </h1>
                      <div className="btn-area tj-fade-anim" data-delay=".6">
                        <Link className="tj-primary-btn" href="/features">
                          <span className="btn-text">
                            <span>Try Customer App for free</span>
                          </span>
                          <span className="btn-icon">
                            <i className="tji-arrow-right-2"></i>
                          </span>
                        </Link>
                        <Link className="number" href="tel:+1302-466-5644">
                          <i className="tji-phone-2"></i>
                          <span>(+1) 302-466-5644</span>
                        </Link>
                      </div>
                      <div
                        className="list-area tj-fade-anim"
                        data-delay=".6"
                        data-duration="1"
                        data-direction="left"
                      >
                        <ul className="list-style-1">
                          <li>
                            <span>
                              <i className="tji-check"></i>
                            </span>
                            Try features.
                          </li>
                          <li>
                            <span>
                              <i className="tji-check"></i>
                            </span>
                            See it live.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-6 col-xl-7 col-lg-6">
                    <div className="banner-img-area">
                      <div
                        className="banner-img tj-fade-anim"
                        data-delay="0.3"
                        data-direction="right"
                      >
                        <img
                          src="assets/images/hero/hero-img.png"
                          alt="Image"
                        />
                      </div>
                      <div
                        className="trusted tj-bounce tj-fade-anim"
                        data-delay="1"
                        data-direction="left"
                      >
                        <span className="icon">
                          <i className="tji-shield"></i>
                        </span>
                        <span className="text">
                          Trusted by global mobility brands.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="banner-scroll tj-fade-anim"
                data-delay="1.2"
                data-direction="top"
              >
                <Link href="#client" className="scroll-down">
                  <span className="text">Explore more</span>
                  <span className="icon">
                    <i className="tji-arrow-down-2"></i>
                  </span>
                </Link>
              </div>
            </section>
            {/* end: Banner Section */}

            {/* start: Client Section */}

            {/* end: Client Section */}

            {/* start: Choose Section */}
            <section className="tj-choose-section fix section-gap">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="sec-heading">
                      <span className="sub-title tj-fade-anim">
                        [ Why Choose emaa ]
                      </span>
                      <div className="sec-heading-inner">
                        <h2 className="sec-title tj-split-text-1">
                          A powerful customer app built for seamless mobility.
                        </h2>
                        <div className="tj-fade-anim" data-delay="0.1">
                          <p className="desc">
                            Designed to help you attract more riders, boost
                            retention, and scale faster.
                          </p>
                        </div>
                        <div className="tj-fade-anim" data-delay="0.3">
                          <Link
                            className="tj-primary-btn d-none d-lg-inline-flex"
                            href="/features"
                          >
                            <span className="btn-text">
                              <span>Discover Features</span>
                            </span>
                            <span className="btn-icon">
                              <i className="tji-arrow-right-2"></i>
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row rg-30">
                  <div className="col-xl-3 col-md-6">
                    <div
                      className="choose-box tj-fade-anim"
                      data-delay=".3"
                      data-duration="1"
                      data-direction="top"
                    >
                      <div className="choose-inner">
                        <div className="choose-icon">
                          <i className="tji-thumbs-up"></i>
                        </div>
                        <div className="choose-content">
                          <h4 className="title">Seamless Booking Experience</h4>
                          <p className="desc">
                            Let riders book rides instantly with a clean,
                            intuitive interface designed for higher conversions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-md-6">
                    <div
                      className="choose-box tj-fade-anim"
                      data-delay=".3"
                      data-duration="1"
                      data-direction="bottom"
                    >
                      <div className="choose-inner">
                        <div className="choose-icon">
                          <i className="tji-idea"></i>
                        </div>
                        <div className="choose-content">
                          <h4 className="title">Real-Time Order Tracking</h4>
                          <p className="desc">
                            Riders can track their driver on the map, get ETA
                            updates, and stay informed at every step.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-md-6">
                    <div
                      className="choose-box tj-fade-anim"
                      data-delay=".3"
                      data-duration="1"
                      data-direction="top"
                    >
                      <div className="choose-inner">
                        <div className="choose-icon">
                          <i className="tji-rocket"></i>
                        </div>
                        <div className="choose-content">
                          <h4 className="title">Smart In-App Features</h4>
                          <p className="desc">
                            Safety tools, promocodes, saved locations, digital
                            payments — all built into one modern app.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-md-6">
                    <div
                      className="choose-box tj-fade-anim"
                      data-delay=".3"
                      data-duration="1"
                      data-direction="bottom"
                    >
                      <div className="choose-inner">
                        <div className="choose-icon">
                          <i className="tji-hand-2"></i>
                        </div>
                        <div className="choose-content">
                          <h4 className="title">24/7 Support</h4>
                          <p className="desc">
                            We provide continuous support to keep your customer
                            app running smoothly at all times.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-lg-none text-center mt-40">
                  <Link className="tj-primary-btn" href="/features">
                    <span className="btn-text">
                      <span>Discover More</span>
                    </span>
                    <span className="btn-icon">
                      <i className="tji-arrow-right-2"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </section>
            {/* end: Choose Section */}

            {/* start: About Section */}
            <section className="tj-about-section fix section-gap section-gap-x">
              <div
                className="bg-img"
                data-bg-image="assets/images/bg/common-bg.webp"
              ></div>
              <div className="container">
                <div className="row rg-30">
                  <div className="col-lg-6 order-lg-1 order-2">
                    <div
                      className="about-left tj-fade-anim"
                      data-delay=".1"
                      data-direction="left"
                    >
                      <div className="about-img">
                        <img src="assets/images/hero/h1_1.png" alt="Image" />
                      </div>
                      <div className="about-left-bottom">
                        <div
                          className="experience-area tj-fade-anim"
                          data-delay=".2"
                        >
                          <span className="exp-badge">EXPERIENCE</span>
                          <div className="countup-item">
                            <div className="inline-content">
                              <span className="counter">20</span>
                              <span className="count-plus">
                                <sup>+</sup>
                              </span>
                            </div>
                            <span className="count-text">
                              Delivering Seamless Mobility Solutions Years of
                              empowering businesses with intuitive ride-hailing
                              apps.
                            </span>
                          </div>
                        </div>
                        <div
                          className="author-area tj-fade-anim"
                          data-delay=".3"
                        >
                          <div className="author-info">
                            <div className="author-img">
                              <img
                                src="assets/images/testimonial/client-1.webp"
                                alt="Image"
                              />
                            </div>
                            <div className="author-text">
                              <h6 className="author-name">Emaa Founders</h6>
                              <span>
                                Passionate Leaders in Mobility Innovation
                              </span>
                            </div>
                          </div>
                          <div className="signature">
                            <img
                              src="assets/images/shapes/signature.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 order-lg-2 order-1">
                    <div
                      className="about-content-area tj-fade-anim"
                      data-delay=".1"
                      data-direction="right"
                    >
                      <div className="sec-heading">
                        <span className="sub-title tj-fade-anim">
                          [ About emaa ]
                        </span>
                        <h2 className="sec-title tj-split-text-1">
                          Creating Customer-Centric Ride-Hailing Experiences.
                        </h2>
                      </div>
                      <p className="desc">
                        We are a dedicated team of mobility experts designing
                        apps that connect riders and drivers effortlessly. Our
                        solutions help businesses scale, streamline operations,
                        and delight customers every day.
                      </p>
                      <div className="about-funfact">
                        <div className="countup-item">
                          <div className="inline-content">
                            <span className="counter">2</span>
                            <span className="count-plus">
                              M<sup>+</sup>
                            </span>
                          </div>
                          <span className="count-text">
                            Rides Processed Daily.
                          </span>
                        </div>
                        <div className="countup-item">
                          <div className="inline-content">
                            <span className="counter">400</span>
                            <span className="count-plus">
                              <sup>+</sup>
                            </span>
                          </div>
                          <span className="count-text">
                            Companies Powered by emaa.
                          </span>
                        </div>
                      </div>
                      <Link
                        className="tj-primary-btn style-2 mt-25"
                        href="/features"
                      >
                        <span className="btn-text">
                          <span>Discover More</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
                      </Link>
                      <div
                        className="circle-text-wrap award-circle"
                        data-bg-image="assets/images/shapes/award-circle-bg.png"
                      >
                        <span
                          className="circle-text"
                          data-bg-image="assets/images/shapes/award-circle-text.png"
                        ></span>
                        <span className="circle-icon">
                          <span>
                            <i className="tji-award"></i>
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: About Section */}

            {/* start: Service Section */}
            <div className="tj-service-section section-gap">
              <div className="container">
                <div className="row rg-30">
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="sec-heading mt-30 mb-0 tj-fade-anim"
                      data-delay=".1"
                      data-direction="bottom"
                    >
                      <span className="sub-title tj-fade-anim">
                        [ Explore Features ]
                      </span>
                      <h2 className="sec-title tj-split-text-1">
                        Empowering Your Ride-Hailing Business
                      </h2>
                      <p className="desc">
                        Discover how emaa Customer App helps you attract more
                        riders, boost revenue, and ensure seamless rides.
                      </p>
                      <Link
                        className="tj-primary-btn mt-20 d-md-inline-flex d-none"
                        href="/features"
                      >
                        <span className="btn-text">
                          <span>Discover More</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="service-item tj-fade-anim"
                      data-delay="0.3"
                      data-direction="bottom"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-computer"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            <Link href="/service-types">
                              Instant & Pre-Orders
                            </Link>
                          </h4>
                          <p className="desc">
                            Allow customers to book rides instantly or schedule
                            in advance.
                          </p>
                        </div>
                        <div className="service-list">
                          <ul className="list-style-2">
                            <li>
                              <i className="tji-check-2"></i>Quick booking
                              interface
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Favorite addresses
                              saved
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Easy order
                              management
                            </li>
                          </ul>
                        </div>
                      </div>
                      <span className="item-count">01.</span>
                      <div className="service-btn">
                        <Link
                          className="tj-text-btn"
                          href="/service-types"
                        >
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Discover More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="service-item tj-fade-anim"
                      data-delay="0.5"
                      data-direction="bottom"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-cloud"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            <Link href="/service-types">
                              Driver Bonuses & Faster Rides
                            </Link>
                          </h4>
                          <p className="desc">
                            Offer incentives for drivers to prioritize orders
                            and reduce waiting times.
                          </p>
                        </div>
                        <div className="service-list">
                          <ul className="list-style-2">
                            <li>
                              <i className="tji-check-2"></i>Dynamic pricing for
                              urgent rides
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Happy drivers,
                              happy riders
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Efficient order
                              assignment
                            </li>
                          </ul>
                        </div>
                      </div>
                      <span className="item-count">02.</span>
                      <div className="service-btn">
                        <Link
                          className="tj-text-btn"
                          href="/service-types"
                        >
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Discover More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="service-item tj-fade-anim"
                      data-delay="0.1"
                      data-direction="bottom"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-cybersecurity"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            <Link href="/service-types">
                              Secure Communication
                            </Link>
                          </h4>
                          <p className="desc">
                            Keep your passengers and drivers connected safely.
                          </p>
                        </div>
                        <div className="service-list">
                          <ul className="list-style-2">
                            <li>
                              <i className="tji-check-2"></i>In-app chat and
                              call
                            </li>
                            <li>
                              <i className="tji-check-2"></i>No personal phone
                              numbers exposed
                            </li>
                            <li>
                              <i className="tji-check-2"></i>SOS button for
                              emergencies
                            </li>
                          </ul>
                        </div>
                      </div>
                      <span className="item-count">03.</span>
                      <div className="service-btn">
                        <Link
                          className="tj-text-btn"
                          href="/service-types"
                        >
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Discover More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="service-item tj-fade-anim"
                      data-delay="0.3"
                      data-direction="bottom"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-consulting"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            <Link href="/service-types">
                              Notifications, Coupons & Referrals
                            </Link>
                          </h4>
                          <p className="desc">
                            Engage users and grow loyalty with promotions and
                            rewards.
                          </p>
                        </div>
                        <div className="service-list">
                          <ul className="list-style-2">
                            <li>
                              <i className="tji-check-2"></i>Push notifications
                              for updates
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Referral bonuses
                              for new users
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Coupons and
                              discount campaigns
                            </li>
                          </ul>
                        </div>
                      </div>
                      <span className="item-count">04.</span>
                      <div className="service-btn">
                        <Link
                          className="tj-text-btn"
                          href="/service-types"
                        >
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Discover More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div
                      className="service-item tj-fade-anim"
                      data-delay="0.5"
                      data-direction="bottom"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-network"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            <Link href="/service-types">
                              Multi-Service Support
                            </Link>
                          </h4>
                          <p className="desc">
                            Expand your offerings with multiple ride types and
                            on-demand services.
                          </p>
                        </div>
                        <div className="service-list">
                          <ul className="list-style-2">
                            <li>
                              <i className="tji-check-2"></i>Limousines, EVs,
                              Tuk-Tuks
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Roadside assistance
                              & babysitting
                            </li>
                            <li>
                              <i className="tji-check-2"></i>Flexible service
                              setup
                            </li>
                          </ul>
                        </div>
                      </div>
                      <span className="item-count">05.</span>
                      <div className="service-btn">
                        <Link
                          className="tj-text-btn"
                          href="/service-types"
                        >
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Discover More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-md-none text-center mt-40">
                  <Link className="tj-primary-btn" href="/features">
                    <span className="btn-text">
                      <span>Discover More</span>
                    </span>
                    <span className="btn-icon">
                      <i className="tji-arrow-right-2"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            {/* end: Service Section */}

            {/* start: Video Section */}
            <div className="tj-video-section">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="video-content-area">
                      <div className="video-bg img-parallax">
                        <img src="assets/images/bg/video-bg.png" alt="Image" />
                      </div>
                      <div className="video-wrap">
                        <div className="btn-hover-wrapper">
                          <div className="btn-hover-inner">
                            <Link
                              className="video-btn circle-ripple video-popup"
                              data-autoplay="true"
                              data-vbtype="video"
                              data-maxwidth="1200px"
                              href="https://www.youtube.com/watch?v=MLpWrANjFbI&ab_channel=eidelchteinadvogados"
                            >
                              <span className="video-icon">
                                <i className="tji-play"></i>
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* end: Video Section */}

            {/* start: Testimonial Section */}
            <div className="tj-testimonial-section section-gap-x">
              <div className="marquee-area">
                <div className="scroll-slider">
                  <div className="scroll-wrapper">
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                  </div>
                  <div className="scroll-wrapper">
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                    <div className="marquee-item">
                      <h3 className="marquee-text">
                        <span>/</span>Clients Feedback
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-area gap-top">
                <div className="container-fluid">
                  <div className="row">
                    <div className="col-12">
                      <div className="testimonial-wrapper tj-fade-anim">
                        <div className="swiper client-thumb">
                          <div className="swiper-wrapper">
                            <div className="swiper-slide thumb-item">
                              <div className="thumb-img">
                                <img
                                  src="assets/images/testimonial/client-1.webp"
                                  alt="Image"
                                />
                              </div>
                              <div className="author-header">
                                <h4 className="title">Dhikayos</h4>
                                <span className="designation">Co. Founder</span>
                              </div>
                            </div>
                            <div className="swiper-slide thumb-item">
                              <div className="thumb-img">
                                <img
                                  src="assets/images/testimonial/client-2.webp"
                                  alt="Image"
                                />
                              </div>
                              <div className="author-header">
                                <h4 className="title">Ahmed</h4>
                                <span className="designation">Co. Founder</span>
                              </div>
                            </div>
                            <div className="swiper-slide thumb-item">
                              <div className="thumb-img">
                                <img
                                  src="assets/images/testimonial/client-3.webp"
                                  alt="Image"
                                />
                              </div>
                              <div className="author-header">
                                <h4 className="title">Tafarel</h4>
                                <span className="designation">Co. Founder</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="testimonial-navigation d-none d-md-inline-flex">
                          <div className="slider-prev">
                            <span className="anim-icon">
                              <i className="tji-arrow-left-3"></i>
                              <i className="tji-arrow-left-3"></i>
                            </span>
                          </div>
                          <div className="slider-next">
                            <span className="anim-icon">
                              <i className="tji-arrow-right-3"></i>
                              <i className="tji-arrow-right-3"></i>
                            </span>
                          </div>
                        </div>
                        <div className="swiper testimonial-slider">
                          <div className="swiper-wrapper">
                            <div className="swiper-slide">
                              <div className="testimonial-item">
                                <div className="rating-area">
                                  <div className="star-ratings">
                                    <div
                                      className="fill-ratings"
                                      style={{ width: "90%" }}
                                    >
                                      <span>★★★★★</span>
                                    </div>
                                    <div className="empty-ratings">
                                      <span>★★★★★</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="desc">
                                  <p>
                                    "Working with emaа Customer App has been an
                                    excellent experience. The app is extremely
                                    user-friendly, making it simple to book
                                    rides quickly. The in-app chat, SOS button,
                                    and Follow My Ride feature made me feel very
                                    safe while using the service. I also
                                    appreciated the variety of payment options
                                    and the instant order feature that saved me
                                    a lot of time. Highly recommended!"
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="swiper-slide">
                              <div className="testimonial-item">
                                <div className="rating-area">
                                  <div className="star-ratings">
                                    <div
                                      className="fill-ratings"
                                      style={{ width: "90%" }}
                                    >
                                      <span>★★★★★</span>
                                    </div>
                                    <div className="empty-ratings">
                                      <span>★★★★★</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="desc">
                                  <p>
                                    "I have been using emaа Customer App for
                                    several weeks and it has completely
                                    transformed my ride-hailing experience. The
                                    interface is intuitive and lightweight, and
                                    booking a ride has never been faster. The
                                    app also provides helpful notifications,
                                    coupons, and referral rewards which make
                                    using it even more enjoyable. I highly
                                    recommend it to anyone looking for a
                                    reliable ride service."
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="swiper-slide">
                              <div className="testimonial-item">
                                <div className="rating-area">
                                  <div className="star-ratings">
                                    <div
                                      className="fill-ratings"
                                      style={{ width: "90%" }}
                                    >
                                      <span>★★★★★</span>
                                    </div>
                                    <div className="empty-ratings">
                                      <span>★★★★★</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="desc">
                                  <p>
                                    "emaа Customer App is truly a game-changer.
                                    It allows me to preorder rides or request
                                    instant pickups effortlessly. The app also
                                    saves my favorite addresses for quick
                                    booking, and the driver prioritization
                                    feature ensures faster rides when I'm in a
                                    hurry. Overall, it’s efficient, safe, and
                                    incredibly convenient for daily use."
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="swiper-pagination-area"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* end: Testimonial Section */}

            {/* start: Team Section */}

            {/* end: Team Section */}

            {/* start: Technologies Section */}
            <div className="tj-technologies-section section-gap section-separator">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="sec-heading sec-heading-centered">
                      <span className="sub-title tj-fade-anim">
                        [ Our Technologies & Tools]
                      </span>
                      <h2 className="sec-title tj-split-text-1">
                        Effortless App Management for Your Ride-Hailing
                        Business.
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="technologies-item-wrap">
                      <div className="scroll-slider">
                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Customer App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Customer App</h5>
                              <p className="desc">
                                Modern design for quick, safe booking.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Driver-App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Driver App</h5>
                              <p className="desc">
                                Driver tools for easy trip handling.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Operator-App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Operator App</h5>
                              <p className="desc">
                                Operator dashboard for managing requests.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/My-Hub.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">My Hub</h5>
                              <p className="desc">
                                Admin system for full platform control.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Web_App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Web App</h5>
                              <p className="desc">
                                Live tracking with safety tools.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Super_App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Super App</h5>
                              <p className="desc">
                                Modern design for quick, safe booking.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Real-Time.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Real-Time Tracking</h5>
                              <p className="desc">
                                Driver tools for easy trip handling.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Notifications.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">
                                Notifications & Promotions
                              </h5>
                              <p className="desc">
                                Send alerts, offers, and rewards.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* RTL SLIDER */}
                      <div className="scroll-slider" dir="rtl">
                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Web_App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Web App</h5>
                              <p className="desc">
                                Live tracking with safety tools.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Super_App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Super App</h5>
                              <p className="desc">
                                Modern design for quick, safe booking.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Real-Time.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Real-Time Tracking</h5>
                              <p className="desc">
                                Driver tools for easy trip handling.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Web_App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Web App</h5>
                              <p className="desc">
                                Operator dashboard for managing requests.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Customer App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Customer App</h5>
                              <p className="desc">
                                Admin system for full platform control.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Driver-App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Driver App</h5>
                              <p className="desc">
                                Web portal for simple service requests.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Operator-App.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Operator App</h5>
                              <p className="desc">
                                All-in-one app for rides and delivery.
                              </p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/My-Hub.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">My Hub</h5>
                              <p className="desc">
                                Secure in-app chat and calling.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* end: Technologies Section */}

            {/* start: Project Section */}
            <section className="tj-project-section section-gap section-gap-x fix">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="sec-heading">
                      <span className="sub-title tj-fade-anim">
                        [ Customer App ]
                      </span>
                      <div className="sec-heading-inner">
                        <h2 className="sec-title tj-split-text-1">
                          Experience seamless mobility with emaa.
                        </h2>
                        <div className="tj-fade-anim" data-delay="0.1">
                          <p className="desc">
                            A modern, fast, and intuitive app designed to give
                            customers full control over their rides — from
                            booking to arrival.
                          </p>
                        </div>
                        <div
                          className="slider-navigation d-none d-md-inline-flex tj-fade-anim"
                          data-delay="0.3"
                        >
                          <div className="slider-prev">
                            <span className="anim-icon">
                              <i className="tji-arrow-left-3"></i>
                              <i className="tji-arrow-left-3"></i>
                            </span>
                          </div>
                          <div className="slider-next">
                            <span className="anim-icon">
                              <i className="tji-arrow-right-3"></i>
                              <i className="tji-arrow-right-3"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-fluid px-0">
                <div className="row">
                  <div className="col-12">
                    <div
                      className="project-wrapper tj-fade-anim"
                      data-delay="0.2"
                    >
                      <div className="swiper project-slider">
                        <div className="swiper-wrapper">
                          <div className="swiper-slide">
                            <div className="project-item">
                              <div className="project-img img-reveal-2">
                                <img
                                  src="assets/images/project/project-1.png"
                                  alt=""
                                />
                              </div>
                              <div className="project-content">
                                <div className="content-inner">
                                  <span className="categories">
                                    <Link href="/features">
                                      Feature
                                    </Link>
                                  </span>
                                  <h4 className="title">
                                    <Link href="/features">
                                      Real-time ride tracking with live location
                                      updates.
                                    </Link>
                                  </h4>
                                </div>
                                <Link
                                  className="tj-icon-btn"
                                  href="/features"
                                >
                                  <i className="tji-arrow-right-3"></i>
                                </Link>
                              </div>
                            </div>
                          </div>
                          <div className="swiper-slide">
                            <div className="project-item">
                              <div className="project-img img-reveal-2">
                                <img
                                  src="assets/images/project/project-2.png"
                                  alt=""
                                />
                              </div>
                              <div className="project-content">
                                <div className="content-inner">
                                  <span className="categories">
                                    <Link href="/features">
                                      Feature
                                    </Link>
                                  </span>
                                  <h4 className="title">
                                    <Link href="/features">
                                      Simple and fast booking flow for
                                      effortless requests.
                                    </Link>
                                  </h4>
                                </div>
                                <Link
                                  className="tj-icon-btn"
                                  href="/features"
                                >
                                  <i className="tji-arrow-right-3"></i>
                                </Link>
                              </div>
                            </div>
                          </div>
                          <div className="swiper-slide">
                            <div className="project-item">
                              <div className="project-img img-reveal-2">
                                <img
                                  src="assets/images/project/project-3.png"
                                  alt=""
                                />
                              </div>
                              <div className="project-content">
                                <div className="content-inner">
                                  <span className="categories">
                                    <Link href="/features">
                                      Feature
                                    </Link>
                                  </span>
                                  <h4 className="title">
                                    <Link href="/features">
                                      Multiple secure payment options for smooth
                                      transactions.
                                    </Link>
                                  </h4>
                                </div>
                                <Link
                                  className="tj-icon-btn"
                                  href="/features"
                                >
                                  <i className="tji-arrow-right-3"></i>
                                </Link>
                              </div>
                            </div>
                          </div>
                          <div className="swiper-slide">
                            <div className="project-item">
                              <div className="project-img img-reveal-2">
                                <img
                                  src="assets/images/project/project-4.png"
                                  alt=""
                                />
                              </div>
                              <div className="project-content">
                                <div className="content-inner">
                                  <span className="categories">
                                    <Link href="/features">
                                      Feature
                                    </Link>
                                  </span>
                                  <h4 className="title">
                                    <Link href="/features">
                                      Instant ride requests with minimized
                                      waiting time.
                                    </Link>
                                  </h4>
                                </div>
                                <Link
                                  className="tj-icon-btn"
                                  href="/features"
                                >
                                  <i className="tji-arrow-right-3"></i>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-pagination-area"></div>
                      </div>
                      <div className="d-md-none text-center mt-30">
                        <div className="slider-navigation d-inline-flex">
                          <div className="slider-prev">
                            <span className="anim-icon">
                              <i className="tji-arrow-left-3"></i>
                              <i className="tji-arrow-left-3"></i>
                            </span>
                          </div>
                          <div className="slider-next">
                            <span className="anim-icon">
                              <i className="tji-arrow-right-3"></i>
                              <i className="tji-arrow-right-3"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: Project Section */}

            {/* start: Working Process Section */}
            <section className="tj-working-process-section section-gap fix">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="sec-heading sec-heading-centered">
                      <span className="sub-title tj-fade-anim">
                        [ How emaa Works ]
                      </span>
                      <h2 className="sec-title tj-split-text-1">
                        A Seamless Experience Designed for Modern Mobility.
                      </h2>
                      <p className="desc">
                        From booking to arrival — everything is optimized for
                        speed, clarity, and comfort.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="process-area">
                <div
                  className="process-border tj-fade-anim"
                  data-delay="1"
                  data-direction="left"
                ></div>
                <div className="container">
                  <div className="row">
                    <div className="col-12">
                      <div className="process-wrap tj-slide-wrap">
                        <div className="process-item tj-slide-left">
                          <span className="process-step">01.</span>
                          <div className="process-content">
                            <h4 className="title">Easy Setup & Quick Start</h4>
                            <p className="desc">
                              Users download the emaa app, create an account,
                              and instantly access all mobility services with a
                              smooth and intuitive interface.
                            </p>
                          </div>
                        </div>
                        <div className="process-item tj-slide-left">
                          <span className="process-step">02.</span>
                          <div className="process-content">
                            <h4 className="title">
                              Smart Booking & Real-Time Tracking
                            </h4>
                            <p className="desc">
                              Request a ride, choose the service you need, and
                              track your driver live — all within seconds and
                              without any complexity.
                            </p>
                          </div>
                        </div>
                        <div className="process-item tj-slide-left">
                          <span className="process-step">03.</span>
                          <div className="process-content">
                            <h4 className="title">
                              Secure Payment & Continuous Support
                            </h4>
                            <p className="desc">
                              Complete your trip with multiple safe payment
                              options and get instant help anytime through the
                              in-app support center.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: Working Process Section */}

            {/* start: Contact Section */}

            {/* end: Contact Section */}

            {/* start: Blog Section */}
            <section className="tj-blog-section section-gap fix">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="sec-heading sec-heading-centered">
                      <span className="sub-title tj-fade-anim">
                        [ Insights & Innovation ]
                      </span>
                      <h2 className="sec-title tj-split-text-1">
                        Discover Latest Trends & Practical Tips to Grow Your
                        Mobility Business with emaa.
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="row rg-30">
                  <div className="col-lg-4 col-md-6">
                    <div className="blog-item tj-fade-anim" data-delay="0.1">
                      <div className="blog-thumb img-reveal-2">
                        <Link href="/blog-details">
                          <img src="assets/images/blog/blog-1.png" alt="" />
                        </Link>
                        <div className="blog-date">
                          <span className="date">28</span>
                          <span className="month">Feb</span>
                        </div>
                      </div>
                      <div className="blog-content">
                        <div className="blog-meta">
                          <span className="categories">
                            <Link href="/blog-details">
                              Service Optimization
                            </Link>
                          </span>
                          <span>
                            By <Link href="/blog-details">Emaa Team</Link>
                          </span>
                        </div>
                        <h4 className="title">
                          <Link href="/blog-details">
                            How to Maximize Your Customer App Engagement
                          </Link>
                        </h4>
                        <Link className="tj-text-btn" href="/blog-details">
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Read More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="blog-item tj-fade-anim" data-delay="0.2">
                      <div className="blog-thumb img-reveal-2">
                        <Link href="/blog-details">
                          <img src="assets/images/blog/blog-2.png" alt="" />
                        </Link>
                        <div className="blog-date">
                          <span className="date">28</span>
                          <span className="month">Feb</span>
                        </div>
                      </div>
                      <div className="blog-content">
                        <div className="blog-meta">
                          <span className="categories">
                            <Link href="/blog-details">
                              Business Growth
                            </Link>
                          </span>
                          <span>
                            By <Link href="/blog-details">Emaa Team</Link>
                          </span>
                        </div>
                        <h4 className="title">
                          <Link href="/blog-details">
                            Strategies to Improve Operational Efficiency with
                            emaa Platform
                          </Link>
                        </h4>
                        <Link className="tj-text-btn" href="/blog-details">
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Read More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6">
                    <div className="blog-item tj-fade-anim" data-delay="0.3">
                      <div className="blog-thumb img-reveal-2">
                        <Link href="/blog-details">
                          <img src="assets/images/blog/blog-3.png" alt="" />
                        </Link>
                        <div className="blog-date">
                          <span className="date">28</span>
                          <span className="month">Feb</span>
                        </div>
                      </div>
                      <div className="blog-content">
                        <div className="blog-meta">
                          <span className="categories">
                            <Link href="/blog-details">
                              Digital Solutions
                            </Link>
                          </span>
                          <span>
                            By <Link href="/blog-details">Emaa Team</Link>
                          </span>
                        </div>
                        <h4 className="title">
                          <Link href="/blog-details">
                            Boost Your Service Reach with Smart App Features
                          </Link>
                        </h4>
                        <Link className="tj-text-btn" href="/blog-details">
                          <span className="btn-inner">
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                            <span className="btn-text">
                              <span>Read More</span>
                            </span>
                            <span className="btn-icon">
                              <span>
                                <i className="tji-arrow-right-4"></i>
                              </span>
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: Blog Section */}

            {/* start: Cta Section */}
            <div className="zq_cta-area">
              <div className="container">
                <div className="zq_cta-wrapper">
                  <h2 className="zq_cta-title">
                    Let’s Get Started with emaa <br />
                    Call Us Anytime!
                  </h2>
                  <div className="zq_cta-action">
                    <img src="assets/images/bg/call.png" alt="" />
                    <div className="zq_cta-action-info">
                      <span>Toll-Free Support</span>
                      <Link href="tel:+302-466-5644">(+1) 302-466-5644</Link>
                    </div>
                  </div>
                  <div className="zq_cta-shape-1">
                    <svg
                      width="320"
                      height="135"
                      viewBox="0 0 320 135"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.48873 267.853C9.84073 271.725 7.23273 269.613 154.945 319.181C158.227 320.274 161.775 320.274 165.057 319.181C304.001 271.997 308.545 273.165 314.529 267.853C316.39 266.113 317.866 264.004 318.865 261.661C319.584 259.857 319.969 257.938 320.001 255.997V63.9968C319.969 62.0555 319.584 60.1362 318.865 58.3328C317.866 55.9893 316.39 53.8803 314.529 52.1408C308.721 46.9888 305.457 48.3008 165.057 0.812773C161.775 -0.280364 158.227 -0.280364 154.945 0.812773C110.401 15.7408 12.5607 47.9968 8.67273 49.9968C7.51955 50.573 6.44427 51.2934 5.47273 52.1408C3.61112 53.883 2.1295 55.9911 1.12073 58.3328C0.407022 60.1372 0.0275118 62.0565 0.000732422 63.9968V255.997C0.0326085 257.938 0.41755 259.857 1.13673 261.661C2.14183 264.004 3.62395 266.113 5.48873 267.853ZM288.001 233.789L229.057 214.157C225.025 212.816 220.627 213.131 216.828 215.034C213.029 216.936 210.142 220.269 208.801 224.301C207.46 228.332 207.775 232.731 209.678 236.53C211.58 240.328 214.913 243.216 218.945 244.557L253.409 255.997L176.001 281.789V123.533L288.001 86.2048V233.789ZM160.001 32.8608L253.409 63.9968L160.001 95.1328L66.5927 63.9968L160.001 32.8608ZM32.0007 86.2048L144.001 123.533V281.789L66.5927 255.997L101.057 244.509C105.088 243.168 108.422 240.28 110.324 236.482C112.226 232.683 112.542 228.284 111.201 224.253C109.86 220.221 106.972 216.888 103.174 214.986C99.3749 213.083 94.976 212.768 90.9447 214.109L32.0007 233.789V86.2048Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div className="zq_cta-shape-2">
                    <svg
                      width="103"
                      height="74"
                      viewBox="0 0 103 74"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.03453 52.2535C4.77987 53.8064 3.73395 52.9594 62.9726 72.8382C64.2888 73.2766 65.7117 73.2766 67.0279 72.8382C122.75 53.9154 124.573 54.3839 126.972 52.2535C127.719 51.5559 128.311 50.7101 128.711 49.7703C129 49.047 129.154 48.2773 129.167 47.4988V-29.5012C129.154 -30.2798 129 -31.0495 128.711 -31.7727C128.311 -32.7125 127.719 -33.5584 126.972 -34.256C124.643 -36.3221 123.334 -35.796 67.0279 -54.8406C65.7117 -55.279 64.2888 -55.279 62.9726 -54.8406C45.1086 -48.8539 5.8707 -35.9179 4.31145 -35.1158C3.84898 -34.8847 3.41775 -34.5958 3.02812 -34.256C2.28154 -33.5573 1.68734 -32.7118 1.28278 -31.7727C0.996557 -31.0491 0.844358 -30.2794 0.833618 -29.5012V47.4988C0.846402 48.2773 1.00078 49.047 1.2892 49.7703C1.69229 50.7102 2.28668 51.5559 3.03453 52.2535ZM116.334 38.5924L92.6946 30.7192C91.0779 30.1814 89.3138 30.3079 87.7903 31.0708C86.2669 31.8338 85.1089 33.1706 84.5711 34.7874C84.0333 36.4041 84.1598 38.1682 84.9228 39.6917C85.6857 41.2151 87.0226 42.3731 88.6393 42.9109L102.461 47.4988L71.4169 57.8424V-5.62481L116.334 -20.5949V38.5924ZM65.0003 -41.9881L102.461 -29.5012L65.0003 -17.0144L27.5398 -29.5012L65.0003 -41.9881ZM13.667 -20.5949L58.5836 -5.62481V57.8424L27.5398 47.4988L41.3613 42.8916C42.978 42.3538 44.3149 41.1959 45.0778 39.6724C45.8407 38.149 45.9672 36.3848 45.4295 34.7681C44.8917 33.1514 43.7337 31.8145 42.2102 31.0516C40.6868 30.2887 38.9227 30.1622 37.306 30.6999L13.667 38.5924V-20.5949Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {/* end: Cta Section */}
          </main>

          {/* start: Footer Section */}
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
          {/* end: Footer Section */}
        </div>
      </div>
    </>
  );
}
