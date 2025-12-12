import Image from "next/image";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <>
     <div className="driver-app-page">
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
                          Search Projects, Service or Blog.
                        </h4>
                        <div className="search-box">
                          <input
                            className="search-input-field"
                            type="search"
                            placeholder="Search here..."
                            required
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
              <div className="offcanvas-text">
                <p>
                  Developing personalize our customer journeys to increase
                  satisfaction & loyalty of our expansion recognized by industry
                  leaders.
                </p>
              </div>
              <div className="hamburger-search-area">
                <h5 className="hamburger-title">Search Now!</h5>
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
                      placeholder="Search here..."
                    />
                  </form>
                </div>
              </div>
              <div className="hamburger-infos">
                <h5 className="hamburger-title">Contact Info</h5>
                <div className="contact-info">
                  <div className="contact-item">
                    <span className="subtitle">Phone</span>
                    <Link className="contact-link" href="tel:10095447818">
                      +1 (009) 544-7818
                    </Link>
                  </div>
                  <div className="contact-item">
                    <span className="subtitle">Email</span>
                    <Link
                      className="contact-link"
                      href="mailto:info@tekmino.com"
                    >
                      info@tekmino.com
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
                <h5 className="hamburger-title">Contact Info</h5>
                <div className="contact-info">
                  <div className="contact-item">
                    <span className="subtitle">Phone</span>
                    <Link className="contact-link" href="tel:8089091313">
                      808-909-1313
                    </Link>
                  </div>
                  <div className="contact-item">
                    <span className="subtitle">Email</span>
                    <Link
                      className="contact-link"
                      href="mailto:info@tekmino.com"
                    >
                      info@tekmino.com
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
                        <Link className="tj-primary-btn" href="/sign-up">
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
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="body-wrapper">
 
            <main>
              {/*  {/* <!-- hero area start --> */}
              <section className="zq_h2_hero-area">
                <img
                  src="assets/images/hero/h2_shape.png"
                  alt=""
                  className="zq_h2_hero-shape"
                />
                <div className="container">
                  <div className="row justify-content-between">
                    <div className="col-xl-6 col-lg-6">
                      <div className="zq_h2_hero-wrap mb-lg-0 mb-50">
                        <div className="zq_h2_hero-content">
                          <h1 className="zq_h2_hero-content-title">
                            Digital IT{" "}
                            <span>
                              Management
                              <img
                                src="assets/images/bg/brown-line-single.svg"
                                alt=""
                              />
                            </span>
                            Solution
                          </h1>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi. <br /> Aliquam in hendrerit
                            urna. Pellentesque sit amet sapien.
                          </p>
                          <Link href="#" className="zq_theme-btn">
                            Explore More
                          </Link>
                        </div>
                        <div className="zq_h2_hero-brand">
                          <span>COMPANIES THAT TRUST US:</span>
                          <div className="swiper client-slider prod">
                            <div className="swiper-wrapper">
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-1.png" alt="Image"/>
                      </div>
                    </div>
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-2.png" alt="Image"/>
                      </div>
                    </div>
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-3.png" alt="Image"/>
                      </div>
                    </div>
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-4.png" alt="Image"/>
                      </div>
                    </div>
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-5.png" alt="Image"/>
                      </div>
                    </div>
                    <div className="swiper-slide client-item">
                      <div className="client-logo">
                        <img src="assets/images/brand/brand-6.png" alt="Image"/>
                      </div>
                    </div>
                  </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-5 col-lg-6">
                      <div className="zq_h2_hero-right">
                        <div className="zq_h2_hero-form">
                          <h4 className="zq_h2_hero-form-title">
                            Get a Free Quote
                          </h4>
                          <img
                            src="assets/images/hero/products.png"
                            alt=""
                            className="zq_h2_hero-form-shape"
                          />
                        </div>
                        <div className="zq_h2_hero-bottom">
                          <div className="zq_h2_hero-bottom-item">
                            <h2>180</h2>
                            <p>People work with us</p>
                            <img
                              src="assets/images/icons/mobile-app-icon.png"
                              alt=""
                            />
                          </div>
                          <div className="zq_h2_hero-bottom-item">
                            <h2>220k+</h2>
                            <p>People trust us</p>
                            <img src="assets/images/icons/trusted-icon.png" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/*  {/* <!-- hero area end --> */}

              {/*  {/* <!-- service area start --> */}
              <section className="zq_h2_service-area pt-100 pb-70">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                      <div className="zq_h2_section-area text-center">
                        <span className="zq_h2_section-subtitle bg-text">
                          {" "}
                          <img src="assets/images/bg/brown-line-single.svg" />{" "}
                          Smart Mobility Services
                        </span>
                        <h2 className="zq_h2_section-title mb-40">
                          Empowering Excellence: Our IT Solutions Story”
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_821)">
                              <path
                                d="M15.9061 26.0327C14.2217 25.3509 12.6174 24.7092 11.0132 24.0475C9.1082 23.2654 8.74725 21.6411 10.171 20.1973C11.5346 18.8137 12.9182 17.4702 14.2818 16.0865C14.9436 15.4047 15.6855 15.1641 16.628 15.3045C17.8111 15.4849 19.0143 15.6253 20.2174 15.6855C20.5583 15.7055 20.9794 15.525 21.2201 15.2844C22.343 14.1815 23.4459 13.0786 24.5087 11.9155C27.8375 8.22582 32.1488 6.70181 36.9414 6.20049C38.2248 6.06013 39.5483 6.02002 40.8317 6.02002C42.857 6.04007 44.1203 7.20313 44 9.18836C43.8596 11.7351 43.6591 14.3219 43.1578 16.8285C42.5161 20.057 40.9319 22.8844 38.4855 25.1704C37.2422 26.3335 35.999 27.5166 34.8359 28.7398C34.5552 29.0406 34.3747 29.582 34.3747 30.0031C34.4148 31.1662 34.7156 32.3293 34.6955 33.4923C34.6755 34.2343 34.4549 35.1166 33.9937 35.658C32.6502 37.182 31.1662 38.5857 29.7024 40.0095C28.419 41.2327 26.7546 40.8717 26.0528 39.2274C25.4713 37.8438 24.8897 36.4601 24.4085 35.0364C24.1478 34.2543 23.7467 34.114 23.0048 34.2543C21.2602 34.5952 19.5156 34.8559 17.771 35.1567C15.6454 35.5377 14.5224 34.3947 14.8834 32.249C15.2443 30.2037 15.5652 28.1783 15.9061 26.0327ZM28.1383 38.5857C29.542 37.162 30.7852 35.8585 32.0887 34.6153C32.5699 34.1541 32.6502 33.7129 32.5699 33.1113C32.3895 31.7277 32.209 30.324 32.0887 28.9403C32.0686 28.6195 32.2491 28.1783 32.4897 27.9377C34.0338 26.4137 35.618 24.9298 37.1821 23.4258C38.7662 21.9219 39.8691 20.1171 40.591 18.0717C41.5937 15.2042 41.9346 12.2364 41.8744 9.20841C41.8544 8.42635 41.4934 8.12556 40.7515 8.16567C39.3478 8.24588 37.9441 8.22582 36.5604 8.4063C33.0512 8.84746 29.7425 9.83005 27.1356 12.3767C25.4312 14.001 23.847 15.7857 22.1625 17.4702C21.8818 17.7509 21.3805 17.9715 20.9995 17.9314C19.5757 17.8311 18.152 17.6105 16.7282 17.4702C16.4275 17.4501 16.0064 17.4702 15.8058 17.6506C14.362 19.0142 12.9383 20.438 11.4343 21.9219C12.9984 22.5435 14.3821 23.105 15.7657 23.6665C17.9916 24.5688 18.2723 25.1103 17.8512 27.4765C17.5304 29.3013 17.2496 31.1461 16.9288 33.0512C17.2697 33.0311 17.4903 33.0311 17.7108 33.011C19.4554 32.7103 21.2 32.4295 22.9446 32.1287C24.7895 31.8079 25.5114 32.1889 26.2132 33.9134C26.8348 35.3773 27.4364 36.9013 28.1383 38.5857Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M17.5504 43.9997C17.2897 43.7992 16.8887 43.6388 16.7884 43.3781C16.6681 43.0573 16.6481 42.4958 16.8285 42.2952C18.3926 40.6509 19.9768 39.0467 21.6412 37.5227C21.8618 37.3222 22.6839 37.4224 22.9246 37.6831C23.1652 37.9438 23.2254 38.7459 23.0048 38.9865C21.5008 40.6309 19.8966 42.1749 18.2924 43.739C18.152 43.8393 17.8713 43.8594 17.5504 43.9997Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M12.838 27.6772C12.5773 28.0783 12.437 28.4191 12.1963 28.6798C10.8127 30.0835 9.42905 31.4672 8.02536 32.8508C7.50399 33.3722 6.94251 33.5727 6.36098 33.0313C5.77945 32.4899 5.93987 31.8883 6.46124 31.3669C7.90504 29.9231 9.30873 28.4593 10.7926 27.0756C11.0734 26.8149 11.6549 26.7347 12.0359 26.8149C12.3367 26.8951 12.5372 27.3564 12.838 27.6772Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M13.8002 34.9961C14.8229 35.0763 15.3042 36.0388 14.7026 36.7006C13.1786 38.3249 11.5944 39.889 9.95011 41.413C9.72953 41.6336 8.8472 41.5533 8.66673 41.3127C8.4261 40.9919 8.36594 40.1898 8.58652 39.9291C10.0704 38.3048 11.6546 36.7808 13.2187 35.2568C13.3992 35.0763 13.7 35.0362 13.8002 34.9961Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M38.024 16.3071C38.004 18.6533 36.0789 20.5783 33.7327 20.5583C31.4066 20.5382 29.4615 18.5931 29.4615 16.267C29.4615 13.9008 31.4467 11.9356 33.8129 11.9757C36.1792 12.0359 38.0441 13.9609 38.024 16.3071ZM35.8784 16.287C35.8984 15.1039 35.0161 14.1815 33.833 14.1615C32.6298 14.1213 31.6472 15.0638 31.6272 16.2469C31.6071 17.4301 32.6098 18.4126 33.7929 18.3926C34.9559 18.3725 35.8583 17.4702 35.8784 16.287Z"
                                fill="currentColor"
                              />
                              <path
                                d="M28.4992 30.5645C28.2586 30.8252 28.038 31.2463 27.7372 31.3265C27.3763 31.4068 26.895 31.2664 26.5742 31.0659C26.3335 30.9054 26.2333 30.5244 26.0929 30.2236C24.7694 27.3561 22.6839 25.2506 19.7963 23.9471C19.6359 23.8469 19.4354 23.7867 19.2749 23.6864C18.7135 23.3656 18.4127 22.9044 18.6934 22.2827C18.9742 21.621 19.4955 21.4806 20.1773 21.7614C22.4633 22.7039 24.4887 24.0474 25.9926 26.0326C26.8348 27.1355 27.4565 28.3988 28.1784 29.602C28.2987 29.8426 28.3588 30.1434 28.4992 30.5645Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Instant Entry</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_830)">
                              <path
                                d="M8.26909 33.0672C8.26909 32.6891 8.26909 32.3109 8.26909 32.0588C8.26909 26.0084 8.26909 20.084 8.26909 14.0336C8.26909 11.2605 9.65565 10 12.4288 10C20.496 10 28.5632 10 36.6304 10C39.4035 10 40.6641 11.2605 40.7901 14.0336C40.7901 14.1597 40.7901 14.2857 40.7901 14.5378C41.2943 14.5378 41.7985 14.5378 42.3027 14.6639C44.0674 14.7899 45.454 16.1765 45.454 17.9412C45.454 24.1176 45.454 30.4202 45.454 36.5966C45.454 38.3613 44.0674 39.7479 42.3027 39.874C42.0506 39.874 41.7985 39.874 41.4204 39.874C30.9582 39.874 20.496 39.874 10.0338 39.874C8.01699 39.874 6.50438 38.9916 6.25228 37.2269C6.00018 36.2185 6.00018 35.084 6.00018 33.9496C6.00018 33.4454 6.50438 33.0672 7.13464 33.0672C7.51279 33.0672 7.89094 33.0672 8.26909 33.0672ZM29.1935 33.0672C29.1935 32.6891 29.1935 32.437 29.1935 32.1849C29.1935 27.521 29.1935 22.9832 29.1935 18.3193C29.1935 16.6807 30.2019 15.2941 31.7145 14.916C32.2187 14.7899 32.7229 14.7899 33.2271 14.7899C34.9918 14.7899 36.6304 14.7899 38.3951 14.7899C38.7733 13.0252 38.2691 12.521 36.6304 12.521C28.5632 12.521 20.496 12.521 12.4288 12.521C11.0422 12.521 10.7901 12.8992 10.7901 14.1597C10.7901 20.2101 10.7901 26.2605 10.7901 32.3109C10.7901 32.563 10.7901 32.8151 10.7901 33.1933C16.8405 33.0672 22.8909 33.0672 29.1935 33.0672ZM43.059 27.2689C43.059 24.3697 43.059 21.3445 43.059 18.4454C43.059 17.3109 42.6809 16.9328 41.5464 16.9328C38.6472 16.9328 35.8741 16.9328 32.975 16.9328C31.8405 16.9328 31.4624 17.3109 31.4624 18.4454C31.4624 24.3697 31.4624 30.1681 31.4624 36.0924C31.4624 37.2269 31.8405 37.605 32.975 37.605C35.8741 37.605 38.6472 37.605 41.5464 37.605C42.6809 37.605 43.059 37.2269 43.059 36.0924C43.059 33.1933 43.059 30.1681 43.059 27.2689ZM29.1935 35.4622C22.2607 35.4622 15.3279 35.4622 8.39514 35.4622C8.26909 37.3529 8.52119 37.7311 10.2859 37.7311C16.3363 37.7311 22.3867 37.7311 28.4372 37.7311C28.8153 37.7311 29.0674 37.7311 29.3195 37.7311C29.1935 36.8487 29.1935 36.0924 29.1935 35.4622Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.2609 33.0674C37.6391 33.0674 38.1433 33.0674 38.5214 33.0674C39.1517 33.1934 39.5298 33.5716 39.5298 34.2018C39.5298 34.8321 39.1517 35.2102 38.6475 35.3363C37.7651 35.3363 36.8828 35.3363 36.0004 35.3363C35.3702 35.3363 34.992 34.8321 34.992 34.2018C34.992 33.5716 35.3702 33.1934 35.8744 33.0674C36.3786 33.0674 36.8828 33.0674 37.2609 33.0674Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.2609 19.2017C37.8911 19.2017 38.3953 19.7059 38.3953 20.3361C38.3953 20.9664 37.8911 21.4706 37.2609 21.4706C36.6306 21.4706 36.1264 20.9664 36.1264 20.3361C36.1264 19.7059 36.6306 19.2017 37.2609 19.2017Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Multi-Platform</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_836)">
                              <path
                                d="M15.1794 23.4925C15.1794 22.5544 15.1794 21.7504 15.1794 20.8124C13.7054 20.8124 12.2314 20.8124 10.7573 20.8124C7.47425 20.8124 6.00021 19.3384 6.00021 16.0553C6.00021 13.8442 6.00021 11.6332 6.00021 9.42211C6.00021 6.54104 7.60825 5 10.4223 5C14.5094 5 18.5965 5 22.6836 5C25.4977 5 27.1057 6.60804 27.1057 9.48911C27.1057 11.8342 27.1057 14.1122 27.1057 16.4573C27.1057 19.2714 25.4977 20.8794 22.6166 20.8794C21.0756 20.8794 19.6016 20.8794 17.9935 20.8794C17.9935 21.7504 17.9935 22.6214 17.9935 23.5595C18.8645 23.5595 19.6686 23.5595 20.4726 23.5595C21.3436 23.5595 21.8796 23.9615 21.9466 24.8325C22.0136 25.6365 21.4776 26.2395 20.4726 26.2395C17.8595 26.2395 15.1794 26.2395 12.5664 26.2395C11.6284 26.2395 11.0253 25.6365 11.0923 24.8325C11.1593 23.9615 11.6954 23.5595 12.5664 23.5595C13.4374 23.4925 14.3084 23.4925 15.1794 23.4925ZM16.5195 18.1323C18.6635 18.1323 20.7406 18.1323 22.8846 18.1323C24.0237 18.1323 24.4257 17.7303 24.4927 16.5913C24.4927 14.1792 24.4927 11.7672 24.4927 9.28811C24.4927 8.08208 24.0907 7.68007 22.8846 7.68007C18.6635 7.68007 14.5094 7.68007 10.3553 7.68007C9.14929 7.68007 8.68028 8.14908 8.68028 9.28811C8.68028 11.7002 8.68028 14.0452 8.68028 16.4573C8.68028 17.7303 9.14929 18.1323 10.4223 18.1323C12.4324 18.1993 14.4424 18.1323 16.5195 18.1323Z"
                                fill="currentColor"
                              />
                              <path
                                d="M45.7322 37.2276C45.7322 38.4336 45.7322 39.6397 45.7322 40.8457C45.6652 43.3918 44.0572 44.9328 41.5111 44.9328C40.3721 44.9328 39.233 44.9328 38.094 44.9328C35.8829 44.8658 34.2079 43.1908 34.2079 41.0467C34.1409 38.5006 34.1409 36.0216 34.2079 33.4755C34.2079 31.2645 35.8829 29.5894 38.094 29.5224C39.367 29.4554 40.6401 29.4554 41.9131 29.5224C43.9231 29.5894 45.5312 31.0635 45.7322 33.0735C45.7992 34.4805 45.6652 35.8206 45.7322 37.2276ZM36.821 37.1606C36.821 38.3666 36.821 39.5057 36.821 40.7117C36.821 41.9177 37.223 42.3197 38.496 42.3197C39.501 42.3197 40.5061 42.3197 41.5111 42.3197C42.5831 42.3197 43.0521 41.8507 43.1191 40.8457C43.1191 38.4336 43.1191 36.0886 43.1191 33.6765C43.1191 32.8055 42.6501 32.2695 41.7121 32.2025C40.5731 32.2025 39.434 32.2025 38.295 32.2025C37.357 32.2025 36.888 32.7385 36.888 33.6095C36.821 34.8156 36.821 35.9546 36.821 37.1606Z"
                                fill="currentColor"
                              />
                              <path
                                d="M41.1095 21.6165C41.1095 22.8895 41.1095 24.0955 41.1095 25.3686C41.1095 26.3066 40.5735 26.9096 39.7695 26.9096C38.8314 26.8426 38.4294 26.2396 38.4294 25.3686C38.4294 23.1575 38.4294 21.0134 38.4294 18.8024C38.4294 15.9213 36.8884 14.3803 34.0073 14.3803C33.1363 14.3803 32.1983 14.3803 31.3272 14.3803C30.3892 14.3133 29.8532 13.8443 29.8532 13.0402C29.8532 12.2362 30.3892 11.7672 31.3943 11.7672C32.9353 11.7672 34.4763 11.7002 35.9504 11.9682C38.9654 12.5712 41.0425 15.1843 41.1095 18.2664C41.1095 19.2714 41.1095 20.4774 41.1095 21.6165Z"
                                fill="currentColor"
                              />
                              <path
                                d="M25.5649 38.5682C24.2249 38.5682 22.8849 38.6352 21.5448 38.5682C18.1277 38.4342 15.3137 35.6201 15.2467 32.203C15.2467 31.533 15.2467 30.796 15.2467 30.126C15.3137 29.3219 15.7827 28.9199 16.5197 28.9199C17.2567 28.9199 17.7257 29.2549 17.8597 29.9919C17.9267 30.595 17.9267 31.265 17.9267 31.868C17.9937 34.3471 19.5348 35.8881 22.0808 35.9551C24.5599 36.0221 27.039 35.9551 29.585 35.9551C30.054 35.9551 30.5901 35.9551 30.8581 36.2231C31.1931 36.5581 31.5281 37.2281 31.4611 37.6301C31.3271 38.0321 30.6571 38.5682 30.255 38.6352C28.647 38.6352 27.106 38.5682 25.5649 38.5682Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Handy Integration</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_843)">
                              <path
                                d="M26.8691 45C26.0848 45 25.3005 45 24.5162 45C24.5162 44.7386 24.5162 44.2157 24.5162 43.9543C24.5162 33.7582 24.5162 23.5621 24.5162 13.366C24.5162 12.8431 24.5162 12.3203 23.7319 12.0588C22.1632 11.2745 21.3789 9.44444 21.9018 7.61438C22.4247 6.04575 23.9933 5 25.5619 5C27.392 5 28.9606 6.30719 29.2221 7.87582C29.7449 9.70588 28.9606 11.2745 27.392 12.0588C26.8691 12.5817 26.8691 12.8431 26.8691 13.366C26.8691 23.5621 26.8691 33.4967 26.8691 43.6928C26.8691 44.2157 26.8691 44.4771 26.8691 45ZM25.5619 7.35294C24.7776 7.35294 23.9933 8.13725 23.9933 8.92157C23.9933 9.70588 24.7776 10.2288 25.5619 10.2288C26.3462 10.2288 27.1306 9.70588 27.1306 8.66013C27.1306 8.13725 26.3462 7.35294 25.5619 7.35294Z"
                                fill="currentColor"
                              />
                              <path
                                d="M21.3789 45C20.5946 45 19.8103 45 19.026 45C19.026 44.7386 19.026 44.4772 19.026 44.2157C19.026 38.7255 19.026 33.2353 19.026 27.7451C19.026 27.4837 18.7645 26.9608 18.5031 26.6994C17.1959 24.8693 15.6273 23.3007 14.0587 21.7321C13.7972 21.4706 13.7972 21.2092 13.7972 20.9478C13.7972 19.902 13.7972 18.5948 13.7972 17.5491C13.7972 17.0262 13.5358 16.7648 13.0129 16.2419C11.4443 15.4576 10.66 13.8889 11.1828 12.0589C11.4443 10.4902 12.7515 9.18305 14.3201 8.92161C16.1502 8.66017 17.4574 9.44449 18.2417 11.0131C19.026 12.8432 18.7645 14.6732 17.4574 15.719L17.1959 15.9804C15.8887 16.2419 16.1502 17.2876 16.1502 18.0719C15.8887 19.902 16.4116 20.9478 17.7188 22.2549C19.026 23.3007 19.8103 24.3465 20.856 25.3922C21.1175 25.6536 21.3789 25.9151 21.3789 26.1765C21.3789 32.451 21.3789 38.4641 21.3789 45C21.3789 44.7386 21.3789 44.7386 21.3789 45ZM14.843 14.4118C15.6273 14.4118 16.4116 13.6275 16.4116 12.8432C16.4116 12.0589 15.6273 11.2746 14.843 11.2746C14.0587 11.2746 13.2743 12.0589 13.2743 12.8432C13.2743 13.6275 14.0587 14.4118 14.843 14.4118Z"
                                fill="currentColor"
                              />
                              <path
                                d="M32.0979 44.9999C31.3136 44.9999 30.5292 44.9999 29.7449 44.9999C29.7449 44.7385 29.7449 44.477 29.7449 44.2156C29.7449 38.4639 29.7449 32.4509 29.7449 26.6992C29.7449 26.1764 30.0064 25.9149 30.2678 25.3921C31.8364 23.8234 33.1436 22.5162 34.7123 20.9476C34.9737 20.6862 35.2351 20.1633 35.2351 19.9019C35.2351 19.1175 35.2351 18.0718 35.2351 17.2875C35.2351 16.7646 34.9737 16.5032 34.7123 16.2417C32.8822 15.4574 32.0979 13.3659 32.8822 11.2744C33.6665 9.44434 35.758 8.39859 37.5881 9.1829C38.8953 9.70578 39.941 10.7515 40.2025 12.3202C40.4639 13.8888 39.6796 15.4574 38.3724 16.2417C37.8495 16.5032 37.5881 16.7646 37.5881 17.5489C37.5881 18.5947 37.5881 19.6404 37.5881 20.9476C37.5881 21.4705 37.3266 21.7319 37.0652 22.2548C35.4966 23.3006 34.1894 24.8692 32.6208 26.1764C32.3593 26.6992 32.0979 26.9607 32.0979 27.4836C32.0979 32.9738 32.0979 38.4639 32.0979 43.9541C32.0979 44.2156 32.0979 44.477 32.0979 44.9999ZM36.2809 14.4117C37.0652 14.4117 37.8495 13.6273 37.8495 12.843C37.8495 12.0587 37.0652 11.2744 36.2809 11.5358C35.4966 11.5358 34.7123 12.3202 34.7123 13.1045C34.7123 13.6273 35.4966 14.4117 36.2809 14.4117Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.5881 45.0002C36.8038 45.0002 36.0195 45.0002 35.2351 45.0002C35.2351 43.1701 35.2351 41.3401 35.2351 39.51C35.2351 39.2486 35.4966 38.9871 35.758 38.9871C36.8038 37.9414 37.8495 36.8956 38.8953 35.8499C39.1567 35.5884 39.1567 35.327 39.4181 34.8041C39.4181 34.2812 39.4181 34.0198 39.4181 33.4969C39.4181 32.4512 39.4181 31.4054 38.111 30.6211C36.5423 29.8368 36.2809 27.7453 37.0652 26.1767C37.5881 24.608 39.1567 23.5623 40.9868 23.8237C42.5554 23.8237 44.124 25.1309 44.3855 26.6995C44.6469 28.2682 44.124 30.0982 42.5554 30.8826C42.0325 31.144 41.7711 31.4054 41.7711 32.1897C41.7711 33.4969 42.0325 35.0656 41.5096 36.1113C40.9868 37.1571 39.941 37.9414 38.8953 38.9871C37.8495 39.7714 37.5881 40.8172 37.5881 42.1244C37.5881 42.9087 37.5881 43.9544 37.5881 45.0002ZM41.7711 27.7453C41.7711 26.961 41.2482 26.1767 40.2025 26.1767C39.4181 26.1767 38.6338 26.961 38.6338 27.7453C38.6338 28.5296 39.4181 29.3139 40.2025 29.3139C41.2482 29.0525 41.7711 28.5296 41.7711 27.7453Z"
                                fill="currentColor"
                              />
                              <path
                                d="M16.1502 45.0002C15.3659 45.0002 14.5815 45.0002 13.7972 45.0002C13.7972 43.693 13.7972 42.3858 13.7972 41.0786C13.7972 40.5558 13.5358 40.0329 13.2744 39.7714C12.2286 38.7257 11.1828 37.9414 10.3985 36.8956C9.87566 36.3727 9.61422 35.8499 9.61422 35.5884C9.61422 34.5427 9.61422 33.2355 9.61422 32.1897C9.61422 31.6669 9.61422 31.4054 9.09134 31.144C6.99984 30.0982 6.47696 27.7453 7.52272 25.9152C8.56847 23.8237 11.1828 23.3009 13.0129 24.3466C14.843 25.3924 15.3659 28.0067 14.0587 29.8368C13.5358 30.3597 13.0129 30.6211 12.49 31.144C12.2286 31.4054 12.2286 31.6669 11.9672 31.9283C11.9672 31.9283 11.9672 31.9283 11.9672 32.1897C11.9672 33.2355 11.7057 34.5427 11.9672 35.327C12.2286 36.1113 13.2743 36.8956 14.0587 37.6799C15.6273 38.7257 16.1502 40.2943 15.8887 41.8629C15.8887 42.6473 16.1502 43.693 16.1502 45.0002ZM10.9214 29.0525C11.7057 29.0525 12.49 28.5296 12.2286 27.4839C12.2286 26.6995 11.4443 25.9152 10.66 26.1767C9.87566 26.1767 9.09134 26.961 9.09134 27.7453C9.35278 28.5296 10.1371 29.0525 10.9214 29.0525Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Latest Technology</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/*  {/* <!-- service area end --> */}
              {/*  {/* <!-- service area start --> */}
              <section className="zq_h2_service-area pb-70">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                      <div className="zq_h2_section-area text-center">
                        <span className="zq_h2_section-subtitle bg-text">
                          {" "}
                          <img src="assets/images/bg/brown-line-single.svg" />{" "}
                          Smart Mobility Services
                        </span>
                        <h2 className="zq_h2_section-title mb-40">
                          Empowering Excellence: Our IT Solutions Story”
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_821)">
                              <path
                                d="M15.9061 26.0327C14.2217 25.3509 12.6174 24.7092 11.0132 24.0475C9.1082 23.2654 8.74725 21.6411 10.171 20.1973C11.5346 18.8137 12.9182 17.4702 14.2818 16.0865C14.9436 15.4047 15.6855 15.1641 16.628 15.3045C17.8111 15.4849 19.0143 15.6253 20.2174 15.6855C20.5583 15.7055 20.9794 15.525 21.2201 15.2844C22.343 14.1815 23.4459 13.0786 24.5087 11.9155C27.8375 8.22582 32.1488 6.70181 36.9414 6.20049C38.2248 6.06013 39.5483 6.02002 40.8317 6.02002C42.857 6.04007 44.1203 7.20313 44 9.18836C43.8596 11.7351 43.6591 14.3219 43.1578 16.8285C42.5161 20.057 40.9319 22.8844 38.4855 25.1704C37.2422 26.3335 35.999 27.5166 34.8359 28.7398C34.5552 29.0406 34.3747 29.582 34.3747 30.0031C34.4148 31.1662 34.7156 32.3293 34.6955 33.4923C34.6755 34.2343 34.4549 35.1166 33.9937 35.658C32.6502 37.182 31.1662 38.5857 29.7024 40.0095C28.419 41.2327 26.7546 40.8717 26.0528 39.2274C25.4713 37.8438 24.8897 36.4601 24.4085 35.0364C24.1478 34.2543 23.7467 34.114 23.0048 34.2543C21.2602 34.5952 19.5156 34.8559 17.771 35.1567C15.6454 35.5377 14.5224 34.3947 14.8834 32.249C15.2443 30.2037 15.5652 28.1783 15.9061 26.0327ZM28.1383 38.5857C29.542 37.162 30.7852 35.8585 32.0887 34.6153C32.5699 34.1541 32.6502 33.7129 32.5699 33.1113C32.3895 31.7277 32.209 30.324 32.0887 28.9403C32.0686 28.6195 32.2491 28.1783 32.4897 27.9377C34.0338 26.4137 35.618 24.9298 37.1821 23.4258C38.7662 21.9219 39.8691 20.1171 40.591 18.0717C41.5937 15.2042 41.9346 12.2364 41.8744 9.20841C41.8544 8.42635 41.4934 8.12556 40.7515 8.16567C39.3478 8.24588 37.9441 8.22582 36.5604 8.4063C33.0512 8.84746 29.7425 9.83005 27.1356 12.3767C25.4312 14.001 23.847 15.7857 22.1625 17.4702C21.8818 17.7509 21.3805 17.9715 20.9995 17.9314C19.5757 17.8311 18.152 17.6105 16.7282 17.4702C16.4275 17.4501 16.0064 17.4702 15.8058 17.6506C14.362 19.0142 12.9383 20.438 11.4343 21.9219C12.9984 22.5435 14.3821 23.105 15.7657 23.6665C17.9916 24.5688 18.2723 25.1103 17.8512 27.4765C17.5304 29.3013 17.2496 31.1461 16.9288 33.0512C17.2697 33.0311 17.4903 33.0311 17.7108 33.011C19.4554 32.7103 21.2 32.4295 22.9446 32.1287C24.7895 31.8079 25.5114 32.1889 26.2132 33.9134C26.8348 35.3773 27.4364 36.9013 28.1383 38.5857Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M17.5504 43.9997C17.2897 43.7992 16.8887 43.6388 16.7884 43.3781C16.6681 43.0573 16.6481 42.4958 16.8285 42.2952C18.3926 40.6509 19.9768 39.0467 21.6412 37.5227C21.8618 37.3222 22.6839 37.4224 22.9246 37.6831C23.1652 37.9438 23.2254 38.7459 23.0048 38.9865C21.5008 40.6309 19.8966 42.1749 18.2924 43.739C18.152 43.8393 17.8713 43.8594 17.5504 43.9997Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M12.838 27.6772C12.5773 28.0783 12.437 28.4191 12.1963 28.6798C10.8127 30.0835 9.42905 31.4672 8.02536 32.8508C7.50399 33.3722 6.94251 33.5727 6.36098 33.0313C5.77945 32.4899 5.93987 31.8883 6.46124 31.3669C7.90504 29.9231 9.30873 28.4593 10.7926 27.0756C11.0734 26.8149 11.6549 26.7347 12.0359 26.8149C12.3367 26.8951 12.5372 27.3564 12.838 27.6772Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M13.8002 34.9961C14.8229 35.0763 15.3042 36.0388 14.7026 36.7006C13.1786 38.3249 11.5944 39.889 9.95011 41.413C9.72953 41.6336 8.8472 41.5533 8.66673 41.3127C8.4261 40.9919 8.36594 40.1898 8.58652 39.9291C10.0704 38.3048 11.6546 36.7808 13.2187 35.2568C13.3992 35.0763 13.7 35.0362 13.8002 34.9961Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                              <path
                                d="M38.024 16.3071C38.004 18.6533 36.0789 20.5783 33.7327 20.5583C31.4066 20.5382 29.4615 18.5931 29.4615 16.267C29.4615 13.9008 31.4467 11.9356 33.8129 11.9757C36.1792 12.0359 38.0441 13.9609 38.024 16.3071ZM35.8784 16.287C35.8984 15.1039 35.0161 14.1815 33.833 14.1615C32.6298 14.1213 31.6472 15.0638 31.6272 16.2469C31.6071 17.4301 32.6098 18.4126 33.7929 18.3926C34.9559 18.3725 35.8583 17.4702 35.8784 16.287Z"
                                fill="currentColor"
                              />
                              <path
                                d="M28.4992 30.5645C28.2586 30.8252 28.038 31.2463 27.7372 31.3265C27.3763 31.4068 26.895 31.2664 26.5742 31.0659C26.3335 30.9054 26.2333 30.5244 26.0929 30.2236C24.7694 27.3561 22.6839 25.2506 19.7963 23.9471C19.6359 23.8469 19.4354 23.7867 19.2749 23.6864C18.7135 23.3656 18.4127 22.9044 18.6934 22.2827C18.9742 21.621 19.4955 21.4806 20.1773 21.7614C22.4633 22.7039 24.4887 24.0474 25.9926 26.0326C26.8348 27.1355 27.4565 28.3988 28.1784 29.602C28.2987 29.8426 28.3588 30.1434 28.4992 30.5645Z"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="0.4"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Instant Entry</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_830)">
                              <path
                                d="M8.26909 33.0672C8.26909 32.6891 8.26909 32.3109 8.26909 32.0588C8.26909 26.0084 8.26909 20.084 8.26909 14.0336C8.26909 11.2605 9.65565 10 12.4288 10C20.496 10 28.5632 10 36.6304 10C39.4035 10 40.6641 11.2605 40.7901 14.0336C40.7901 14.1597 40.7901 14.2857 40.7901 14.5378C41.2943 14.5378 41.7985 14.5378 42.3027 14.6639C44.0674 14.7899 45.454 16.1765 45.454 17.9412C45.454 24.1176 45.454 30.4202 45.454 36.5966C45.454 38.3613 44.0674 39.7479 42.3027 39.874C42.0506 39.874 41.7985 39.874 41.4204 39.874C30.9582 39.874 20.496 39.874 10.0338 39.874C8.01699 39.874 6.50438 38.9916 6.25228 37.2269C6.00018 36.2185 6.00018 35.084 6.00018 33.9496C6.00018 33.4454 6.50438 33.0672 7.13464 33.0672C7.51279 33.0672 7.89094 33.0672 8.26909 33.0672ZM29.1935 33.0672C29.1935 32.6891 29.1935 32.437 29.1935 32.1849C29.1935 27.521 29.1935 22.9832 29.1935 18.3193C29.1935 16.6807 30.2019 15.2941 31.7145 14.916C32.2187 14.7899 32.7229 14.7899 33.2271 14.7899C34.9918 14.7899 36.6304 14.7899 38.3951 14.7899C38.7733 13.0252 38.2691 12.521 36.6304 12.521C28.5632 12.521 20.496 12.521 12.4288 12.521C11.0422 12.521 10.7901 12.8992 10.7901 14.1597C10.7901 20.2101 10.7901 26.2605 10.7901 32.3109C10.7901 32.563 10.7901 32.8151 10.7901 33.1933C16.8405 33.0672 22.8909 33.0672 29.1935 33.0672ZM43.059 27.2689C43.059 24.3697 43.059 21.3445 43.059 18.4454C43.059 17.3109 42.6809 16.9328 41.5464 16.9328C38.6472 16.9328 35.8741 16.9328 32.975 16.9328C31.8405 16.9328 31.4624 17.3109 31.4624 18.4454C31.4624 24.3697 31.4624 30.1681 31.4624 36.0924C31.4624 37.2269 31.8405 37.605 32.975 37.605C35.8741 37.605 38.6472 37.605 41.5464 37.605C42.6809 37.605 43.059 37.2269 43.059 36.0924C43.059 33.1933 43.059 30.1681 43.059 27.2689ZM29.1935 35.4622C22.2607 35.4622 15.3279 35.4622 8.39514 35.4622C8.26909 37.3529 8.52119 37.7311 10.2859 37.7311C16.3363 37.7311 22.3867 37.7311 28.4372 37.7311C28.8153 37.7311 29.0674 37.7311 29.3195 37.7311C29.1935 36.8487 29.1935 36.0924 29.1935 35.4622Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.2609 33.0674C37.6391 33.0674 38.1433 33.0674 38.5214 33.0674C39.1517 33.1934 39.5298 33.5716 39.5298 34.2018C39.5298 34.8321 39.1517 35.2102 38.6475 35.3363C37.7651 35.3363 36.8828 35.3363 36.0004 35.3363C35.3702 35.3363 34.992 34.8321 34.992 34.2018C34.992 33.5716 35.3702 33.1934 35.8744 33.0674C36.3786 33.0674 36.8828 33.0674 37.2609 33.0674Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.2609 19.2017C37.8911 19.2017 38.3953 19.7059 38.3953 20.3361C38.3953 20.9664 37.8911 21.4706 37.2609 21.4706C36.6306 21.4706 36.1264 20.9664 36.1264 20.3361C36.1264 19.7059 36.6306 19.2017 37.2609 19.2017Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Multi-Platform</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_836)">
                              <path
                                d="M15.1794 23.4925C15.1794 22.5544 15.1794 21.7504 15.1794 20.8124C13.7054 20.8124 12.2314 20.8124 10.7573 20.8124C7.47425 20.8124 6.00021 19.3384 6.00021 16.0553C6.00021 13.8442 6.00021 11.6332 6.00021 9.42211C6.00021 6.54104 7.60825 5 10.4223 5C14.5094 5 18.5965 5 22.6836 5C25.4977 5 27.1057 6.60804 27.1057 9.48911C27.1057 11.8342 27.1057 14.1122 27.1057 16.4573C27.1057 19.2714 25.4977 20.8794 22.6166 20.8794C21.0756 20.8794 19.6016 20.8794 17.9935 20.8794C17.9935 21.7504 17.9935 22.6214 17.9935 23.5595C18.8645 23.5595 19.6686 23.5595 20.4726 23.5595C21.3436 23.5595 21.8796 23.9615 21.9466 24.8325C22.0136 25.6365 21.4776 26.2395 20.4726 26.2395C17.8595 26.2395 15.1794 26.2395 12.5664 26.2395C11.6284 26.2395 11.0253 25.6365 11.0923 24.8325C11.1593 23.9615 11.6954 23.5595 12.5664 23.5595C13.4374 23.4925 14.3084 23.4925 15.1794 23.4925ZM16.5195 18.1323C18.6635 18.1323 20.7406 18.1323 22.8846 18.1323C24.0237 18.1323 24.4257 17.7303 24.4927 16.5913C24.4927 14.1792 24.4927 11.7672 24.4927 9.28811C24.4927 8.08208 24.0907 7.68007 22.8846 7.68007C18.6635 7.68007 14.5094 7.68007 10.3553 7.68007C9.14929 7.68007 8.68028 8.14908 8.68028 9.28811C8.68028 11.7002 8.68028 14.0452 8.68028 16.4573C8.68028 17.7303 9.14929 18.1323 10.4223 18.1323C12.4324 18.1993 14.4424 18.1323 16.5195 18.1323Z"
                                fill="currentColor"
                              />
                              <path
                                d="M45.7322 37.2276C45.7322 38.4336 45.7322 39.6397 45.7322 40.8457C45.6652 43.3918 44.0572 44.9328 41.5111 44.9328C40.3721 44.9328 39.233 44.9328 38.094 44.9328C35.8829 44.8658 34.2079 43.1908 34.2079 41.0467C34.1409 38.5006 34.1409 36.0216 34.2079 33.4755C34.2079 31.2645 35.8829 29.5894 38.094 29.5224C39.367 29.4554 40.6401 29.4554 41.9131 29.5224C43.9231 29.5894 45.5312 31.0635 45.7322 33.0735C45.7992 34.4805 45.6652 35.8206 45.7322 37.2276ZM36.821 37.1606C36.821 38.3666 36.821 39.5057 36.821 40.7117C36.821 41.9177 37.223 42.3197 38.496 42.3197C39.501 42.3197 40.5061 42.3197 41.5111 42.3197C42.5831 42.3197 43.0521 41.8507 43.1191 40.8457C43.1191 38.4336 43.1191 36.0886 43.1191 33.6765C43.1191 32.8055 42.6501 32.2695 41.7121 32.2025C40.5731 32.2025 39.434 32.2025 38.295 32.2025C37.357 32.2025 36.888 32.7385 36.888 33.6095C36.821 34.8156 36.821 35.9546 36.821 37.1606Z"
                                fill="currentColor"
                              />
                              <path
                                d="M41.1095 21.6165C41.1095 22.8895 41.1095 24.0955 41.1095 25.3686C41.1095 26.3066 40.5735 26.9096 39.7695 26.9096C38.8314 26.8426 38.4294 26.2396 38.4294 25.3686C38.4294 23.1575 38.4294 21.0134 38.4294 18.8024C38.4294 15.9213 36.8884 14.3803 34.0073 14.3803C33.1363 14.3803 32.1983 14.3803 31.3272 14.3803C30.3892 14.3133 29.8532 13.8443 29.8532 13.0402C29.8532 12.2362 30.3892 11.7672 31.3943 11.7672C32.9353 11.7672 34.4763 11.7002 35.9504 11.9682C38.9654 12.5712 41.0425 15.1843 41.1095 18.2664C41.1095 19.2714 41.1095 20.4774 41.1095 21.6165Z"
                                fill="currentColor"
                              />
                              <path
                                d="M25.5649 38.5682C24.2249 38.5682 22.8849 38.6352 21.5448 38.5682C18.1277 38.4342 15.3137 35.6201 15.2467 32.203C15.2467 31.533 15.2467 30.796 15.2467 30.126C15.3137 29.3219 15.7827 28.9199 16.5197 28.9199C17.2567 28.9199 17.7257 29.2549 17.8597 29.9919C17.9267 30.595 17.9267 31.265 17.9267 31.868C17.9937 34.3471 19.5348 35.8881 22.0808 35.9551C24.5599 36.0221 27.039 35.9551 29.585 35.9551C30.054 35.9551 30.5901 35.9551 30.8581 36.2231C31.1931 36.5581 31.5281 37.2281 31.4611 37.6301C31.3271 38.0321 30.6571 38.5682 30.255 38.6352C28.647 38.6352 27.106 38.5682 25.5649 38.5682Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Handy Integration</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-sm-6">
                      <div className="zq_h2_service-item mb-30">
                        <div className="zq_h2_service-item-icon">
                          <svg
                            width="51"
                            height="51"
                            viewBox="0 0 51 51"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_235_843)">
                              <path
                                d="M26.8691 45C26.0848 45 25.3005 45 24.5162 45C24.5162 44.7386 24.5162 44.2157 24.5162 43.9543C24.5162 33.7582 24.5162 23.5621 24.5162 13.366C24.5162 12.8431 24.5162 12.3203 23.7319 12.0588C22.1632 11.2745 21.3789 9.44444 21.9018 7.61438C22.4247 6.04575 23.9933 5 25.5619 5C27.392 5 28.9606 6.30719 29.2221 7.87582C29.7449 9.70588 28.9606 11.2745 27.392 12.0588C26.8691 12.5817 26.8691 12.8431 26.8691 13.366C26.8691 23.5621 26.8691 33.4967 26.8691 43.6928C26.8691 44.2157 26.8691 44.4771 26.8691 45ZM25.5619 7.35294C24.7776 7.35294 23.9933 8.13725 23.9933 8.92157C23.9933 9.70588 24.7776 10.2288 25.5619 10.2288C26.3462 10.2288 27.1306 9.70588 27.1306 8.66013C27.1306 8.13725 26.3462 7.35294 25.5619 7.35294Z"
                                fill="currentColor"
                              />
                              <path
                                d="M21.3789 45C20.5946 45 19.8103 45 19.026 45C19.026 44.7386 19.026 44.4772 19.026 44.2157C19.026 38.7255 19.026 33.2353 19.026 27.7451C19.026 27.4837 18.7645 26.9608 18.5031 26.6994C17.1959 24.8693 15.6273 23.3007 14.0587 21.7321C13.7972 21.4706 13.7972 21.2092 13.7972 20.9478C13.7972 19.902 13.7972 18.5948 13.7972 17.5491C13.7972 17.0262 13.5358 16.7648 13.0129 16.2419C11.4443 15.4576 10.66 13.8889 11.1828 12.0589C11.4443 10.4902 12.7515 9.18305 14.3201 8.92161C16.1502 8.66017 17.4574 9.44449 18.2417 11.0131C19.026 12.8432 18.7645 14.6732 17.4574 15.719L17.1959 15.9804C15.8887 16.2419 16.1502 17.2876 16.1502 18.0719C15.8887 19.902 16.4116 20.9478 17.7188 22.2549C19.026 23.3007 19.8103 24.3465 20.856 25.3922C21.1175 25.6536 21.3789 25.9151 21.3789 26.1765C21.3789 32.451 21.3789 38.4641 21.3789 45C21.3789 44.7386 21.3789 44.7386 21.3789 45ZM14.843 14.4118C15.6273 14.4118 16.4116 13.6275 16.4116 12.8432C16.4116 12.0589 15.6273 11.2746 14.843 11.2746C14.0587 11.2746 13.2743 12.0589 13.2743 12.8432C13.2743 13.6275 14.0587 14.4118 14.843 14.4118Z"
                                fill="currentColor"
                              />
                              <path
                                d="M32.0979 44.9999C31.3136 44.9999 30.5292 44.9999 29.7449 44.9999C29.7449 44.7385 29.7449 44.477 29.7449 44.2156C29.7449 38.4639 29.7449 32.4509 29.7449 26.6992C29.7449 26.1764 30.0064 25.9149 30.2678 25.3921C31.8364 23.8234 33.1436 22.5162 34.7123 20.9476C34.9737 20.6862 35.2351 20.1633 35.2351 19.9019C35.2351 19.1175 35.2351 18.0718 35.2351 17.2875C35.2351 16.7646 34.9737 16.5032 34.7123 16.2417C32.8822 15.4574 32.0979 13.3659 32.8822 11.2744C33.6665 9.44434 35.758 8.39859 37.5881 9.1829C38.8953 9.70578 39.941 10.7515 40.2025 12.3202C40.4639 13.8888 39.6796 15.4574 38.3724 16.2417C37.8495 16.5032 37.5881 16.7646 37.5881 17.5489C37.5881 18.5947 37.5881 19.6404 37.5881 20.9476C37.5881 21.4705 37.3266 21.7319 37.0652 22.2548C35.4966 23.3006 34.1894 24.8692 32.6208 26.1764C32.3593 26.6992 32.0979 26.9607 32.0979 27.4836C32.0979 32.9738 32.0979 38.4639 32.0979 43.9541C32.0979 44.2156 32.0979 44.477 32.0979 44.9999ZM36.2809 14.4117C37.0652 14.4117 37.8495 13.6273 37.8495 12.843C37.8495 12.0587 37.0652 11.2744 36.2809 11.5358C35.4966 11.5358 34.7123 12.3202 34.7123 13.1045C34.7123 13.6273 35.4966 14.4117 36.2809 14.4117Z"
                                fill="currentColor"
                              />
                              <path
                                d="M37.5881 45.0002C36.8038 45.0002 36.0195 45.0002 35.2351 45.0002C35.2351 43.1701 35.2351 41.3401 35.2351 39.51C35.2351 39.2486 35.4966 38.9871 35.758 38.9871C36.8038 37.9414 37.8495 36.8956 38.8953 35.8499C39.1567 35.5884 39.1567 35.327 39.4181 34.8041C39.4181 34.2812 39.4181 34.0198 39.4181 33.4969C39.4181 32.4512 39.4181 31.4054 38.111 30.6211C36.5423 29.8368 36.2809 27.7453 37.0652 26.1767C37.5881 24.608 39.1567 23.5623 40.9868 23.8237C42.5554 23.8237 44.124 25.1309 44.3855 26.6995C44.6469 28.2682 44.124 30.0982 42.5554 30.8826C42.0325 31.144 41.7711 31.4054 41.7711 32.1897C41.7711 33.4969 42.0325 35.0656 41.5096 36.1113C40.9868 37.1571 39.941 37.9414 38.8953 38.9871C37.8495 39.7714 37.5881 40.8172 37.5881 42.1244C37.5881 42.9087 37.5881 43.9544 37.5881 45.0002ZM41.7711 27.7453C41.7711 26.961 41.2482 26.1767 40.2025 26.1767C39.4181 26.1767 38.6338 26.961 38.6338 27.7453C38.6338 28.5296 39.4181 29.3139 40.2025 29.3139C41.2482 29.0525 41.7711 28.5296 41.7711 27.7453Z"
                                fill="currentColor"
                              />
                              <path
                                d="M16.1502 45.0002C15.3659 45.0002 14.5815 45.0002 13.7972 45.0002C13.7972 43.693 13.7972 42.3858 13.7972 41.0786C13.7972 40.5558 13.5358 40.0329 13.2744 39.7714C12.2286 38.7257 11.1828 37.9414 10.3985 36.8956C9.87566 36.3727 9.61422 35.8499 9.61422 35.5884C9.61422 34.5427 9.61422 33.2355 9.61422 32.1897C9.61422 31.6669 9.61422 31.4054 9.09134 31.144C6.99984 30.0982 6.47696 27.7453 7.52272 25.9152C8.56847 23.8237 11.1828 23.3009 13.0129 24.3466C14.843 25.3924 15.3659 28.0067 14.0587 29.8368C13.5358 30.3597 13.0129 30.6211 12.49 31.144C12.2286 31.4054 12.2286 31.6669 11.9672 31.9283C11.9672 31.9283 11.9672 31.9283 11.9672 32.1897C11.9672 33.2355 11.7057 34.5427 11.9672 35.327C12.2286 36.1113 13.2743 36.8956 14.0587 37.6799C15.6273 38.7257 16.1502 40.2943 15.8887 41.8629C15.8887 42.6473 16.1502 43.693 16.1502 45.0002ZM10.9214 29.0525C11.7057 29.0525 12.49 28.5296 12.2286 27.4839C12.2286 26.6995 11.4443 25.9152 10.66 26.1767C9.87566 26.1767 9.09134 26.961 9.09134 27.7453C9.35278 28.5296 10.1371 29.0525 10.9214 29.0525Z"
                                fill="currentColor"
                              />
                            </g>
                          </svg>
                        </div>
                        <div className="zq_h2_service-item-content">
                          <h4>
                            <Link href="#">Latest Technology</Link>
                          </h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipiscing
                            elit Ut et massa mi.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/*  {/* <!-- service area end --> */}

              {/*  {/* <!-- project area start --> */}
              <section className="zq_project-area">
                <div className="zq_common_width-2">
                  <div className="zq_common_width-2_inner pt-100 pb-100">
                    <div className="container">
                      <div className="row justify-content-center">
                        <div className="col-xl-5 col-lg-6 col-md-8">
                          <div className="zq_section-area text-center">
                            <span className="zq_section-subtitle mb-20 bg-text">
                              {" "}
                              <img src="assets/images/bg/brown-line-single.svg" />
                              Our Projects
                            </span>
                            <h2 className="zq_section-title titel-project mb-40">
                              Elevating Tomorrow's IT Landscape
                            </h2>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-Customer-app.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Grow user base</span>
                              <h3>
                                <Link href="#">Customer app</Link>
                              </h3>
                              <p>
                                Launch iOS and Android Customer apps with your
                                branding to attract and retain passengers.
                              </p>
                              <ul className="features">
                                <li>Intuitive, easy-to-use design</li>
                                <li>Any language, any location</li>
                                <li>Simple ordering process</li>
                                <li>In-app chat</li>
                                <li>App stability in any condition</li>
                                <li>Maintained and updated every month</li>
                                <li>
                                  All payment options: cash, card, terminal, 10+
                                  payment gateways
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-Driver_app.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Get more loyal drivers</span>
                              <h3>
                                <Link href="#">Driver app</Link>
                              </h3>
                              <p>
                                Launch iOS and Android Driver apps with your branding to make sure your drivers have everything to get the job done.
                              </p>
                              <ul className="features">
                                <li>Easy online registration</li>
                                <li>Obvious workflow</li>
                                <li>Intelligent algorithm to assign orders</li>
                                <li>All payment options</li>
                                <li>Automated driver billing</li>
                                <li>Passenger ratings</li>
                                <li>
                                 In-app chat
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-My-hub.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Find growth points to scale.</span>
                              <h3>
                                <Link href="#">Company management system (My hub)</Link>
                              </h3>
                              <p>
                                Take control of your business with a powerful Onde company management system.
                              </p>
                              <ul className="features">
                                <li>Manage drivers and operators</li>
                                <li>Choose billing plans</li>
                                <li>Simple ordering process</li>
                                <li>Get business performance reports</li>
                                <li>Make data-driven decisions with analytics</li>
                                <li>Create discount and referral programs to increase user acquisition</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-Operator-app.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Simplify order management.</span>
                              <h3>
                                <Link href="#">Dispatch system (Operator app)</Link>
                              </h3>
                              <p>
                                Let operators provide a quicker and more efficient service by collecting all orders on one dashboard, listed and sorted by relevancy.
                              </p>
                              <ul className="features">
                                <li>Keep track of drivers’ activities and availability</li>
                                <li>Find any order in seconds</li>
                                <li>Enjoy efficient address search and world geocoding</li>
                                <li>Track all order events and details</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-Web-app.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Expand customer base.</span>
                              <h3>
                                <Link href="#">Web booking app</Link>
                              </h3>
                              <p>
                                For hotels, restaurants, bars and receptions.
                                Partner with other businesses and get the most out of these partnerships with Web app.
                              </p>
                              <ul className="features">
                                <li>Manage your business on tablet, desktop, and mobile</li>
                                <li>Allow to order a service with one click</li>
                                <li>Offer both instant orders and pre-orders</li>
                                <li>Make your services available to Huawei, Windows Phone, and laptop users</li>
                                <li>Let your drivers work as couriers</li>
                                                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                          <div className="zq_h2_project-item mb-30">
                            <div className="zq_h2_project-item-img">
                              <Link href="#">
                                <img
                                  src="assets/images/project/project-Super-App.png"
                                  alt=""
                                />
                              </Link>
                              <Link
                                href="#"
                                className="zq_h2_project-item-img-icon"
                              >
                                <i className="fa-light fa-arrow-up-right"></i>
                              </Link>
                            </div>
                            <div className="zq_h2_project-item-content">
                              <span>Super App</span>
                              <h3>
                                <Link href="#">Super App Ride-hailing & Delivery app</Link>
                              </h3>
                              <p>
                                Launch a new revenue vertical connecting Delivery app to your taxi service.
                              </p>
                              <ul className="features">
                                <li>Partner with local restaurants and shops</li>
                                <li>Let your drivers work as couriers</li>
                                <li>Cheaper customer acquisition for both companies</li>
                                <li>Ability to launch both ride-hailing and delivery apps from a single platform at an affordable cost</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="zq_project-btn text-center pt-20">
                        <Link href="#" className="zq_h2_theme-btn">
                          Learn more
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/*  {/* <!-- project area end --> */}

            {/* <!-- start: Working Process Section  */}
<section className="tj-working-process-section section-gap fix">
  <div className="container">
    <div className="row">
      <div className="col-12">
        <div className="sec-heading sec-heading-centered">
          <span className="sub-title tj-fade-anim">[ Our Working Process ]</span>
          <h2 className="sec-title tj-split-text-1">Transform Your Business in 3 Simple Steps.</h2>
        </div>
      </div>
    </div>
  </div>
  <div className="process-area">
    <div className="process-border tj-fade-anim" data-delay="1" data-direction="left"></div>
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="process-wrap tj-slide-wrap">
            <div className="process-item tj-slide-left">
              <span className="process-step">01.</span>
              <div className="process-content">
                <h4 className="title">JI just have to focus on my business</h4>
                <p className="desc">“As a small startup, competing with giants like Uber seemed daunting until I found Emaa app, offering easy payment systems and essential features like custom branding and fixed rate zones. Plus, they handle all updates and maintenance, letting me focus on my business.</p>
              </div>
            </div>
            <div className="process-item tj-slide-left">
              <span className="process-step">02.</span>
              <div className="process-content">
                <h4 className="title">Our switch to Emaa was driven by the app's exceptional handling of high traffic volumes</h4>
                <p className="desc">“I love Emaa; It’s been a game-changer for us, seamlessly handling fluctuating traffic and connecting drivers with passengers, enabling our business to grow beyond expectations thanks to its efficient technology and traffic management capabilities.”</p>
              </div>
            </div>
            <div className="process-item tj-slide-left">
              <span className="process-step">03.</span>
              <div className="process-content">
                <h4 className="title">Start the app with your localization in less than few days</h4>
                <p className="desc">“Emaa helped me quickly launch an affordable, fully-functional ride-hailing app with easy brand customization and localization, getting us started in just a few days.”</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
 {/* <!-- end: Working Process Section  */}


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

            {/*  {/* <!-- footer area start --> */}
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
            {/*  {/* <!-- footer area end --> */}
          </div>
        </div>
      </div>
        </div>
    </>
  );
}
