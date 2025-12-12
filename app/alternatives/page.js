"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function alternatives() {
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
                  <Link className="contact-link" href="mailto:info@tekmino.com">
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
      <header className="header-area header-3 header-absolute">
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
      {/* end: Header Area */}

      {/* end: Header Area */}
      <main id="primary" className="site-main">
        {/* hero area start */}
        <section className="zq_h3_hero-area">
          <div className="zq_h3_hero-single">
            <img
              className="hero-img"
              src="assets/images/hero/h3_1.png"
              alt="hero"
            />

            <div className="container">
              <div className="row justify-content-center">
                <div className="col-xxl-8 col-xl-8 col-lg-10">
                  <div className="zq_h3_hero-content">
                    <h1 className="switch-title">
                      Choose the best mobility platform for your business
                    </h1>
                    <p>
                      Find the taxi, ride-hailing, or dispatch solution that
                      automates your operations and helps your mobility company
                      grow with confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* hero area end */}

        <div className="mobility-alt-container">
          <div className="mobility-alt-header">
            <h1>Mobility Platform Alternatives</h1>
            <p>
              Explore the best mobility and taxi dispatch platforms worldwide
            </p>
          </div>

          <div className="mobility-alt-continents">
            <button
              className="mobility-alt-continent-btn mobility-alt-active"
              data-continent="all"
            >
              All words
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="africa"
            >
              Africa
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="central-america"
            >
              Central America
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="asia"
            >
              Asia
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="europe"
            >
              Europe
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="middle-east"
            >
              Middle East
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="oceania"
            >
              Australia and Oceania
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="caribbean"
            >
              Caribbean
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="north-america"
            >
              North America
            </button>
            <button
              className="mobility-alt-continent-btn"
              data-continent="south-america"
            >
              South America
            </button>
          </div>

          <div className="mobility-alt-filters">
            <div className="mobility-alt-filter-group">
              <select id="mobility-alt-niche-filter">
                <option defaultValue="">Niche</option>
                <option value="taxi">Taxi Services</option>
                <option value="ride-hailing">Ride Hailing</option>
                <option value="vehicle-sharing">Vehicle Sharing</option>
                <option value="fleet">Fleet Management</option>
              </select>
            </div>
            <div className="mobility-alt-filter-group">
              <select id="mobility-alt-solution-filter">
                <option defaultValue="">Solution type</option>
                <option value="white-label">White Label</option>
                <option value="dispatch">Dispatch System</option>
                <option value="custom">Custom Development</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
          </div>

          <div className="mobility-alt-note">
            <p>
              You can make the list more tailored by choosing{" "}
              <strong>Niche</strong> or <strong>Solution Type</strong> for your
              search criteria when looking for a software provider
            </p>
          </div>

          <div className="mobility-alt-grid" id="mobility-alt-platforms-grid">
            {/* Emaa */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/onde_logo_Compressify_io_fa1e083844.webp"
                  alt="Emaa"
                />
              </div>
              <h3 className="mobility-alt-card-title">Emaa</h3>
              <div className="mobility-alt-card-description">
                <p>
                  Emaa is a ready-made white-label mobility platform that
                  includes a dispatch system, Customer and Driver apps, web apps
                  and advanced built-in performance analytics.
                </p>
              </div>
              <Link href="/sign-up" className="mobility-alt-card-link">
                Try for free
              </Link>
            </div>

            {/* Apporio */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/apporio_logo_Compressify_io_6d72554453.webp"
                  alt="Apporio"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Apporio<span className="mobility-alt-card-tm">TM1</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  A software development company that makes customizable
                  white-label taxi clone apps. May require more custom work and
                  staged rollouts compared to a ready-to-brand, monthly-updated
                  white-label product.
                </p>
              </div>
              <Link href="Emaa-vs-apporio" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Atom Mobility */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/atommobility_logo_Compressify_io_553cd9f505.webp"
                  alt="Atom Mobility"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Atom Mobility<span className="mobility-alt-card-tm">TM2</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  A white-label platform for vehicle-sharing, ride-hailing and
                  car rental startups. Focuses on quick launches with
                  multi-service support but a more complex and costlier pricing
                  approach. Good for rental/sharing startups.
                </p>
              </div>
              <Link
                href="Emaa-vs-atommobility"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* Autocab */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/autocab_logo_Compressify_io_5ad861d474.webp"
                  alt="Autocab"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Autocab<span className="mobility-alt-card-tm">TM3</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  UK-centric dispatch and booking platform. Made for traditional
                  taxi companies and taxi fleets looking to improve dispatch.
                  Less focused on global scaling or adding more services.
                </p>
              </div>
              <Link href="Emaa-vs-autocab" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Autofleet */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/autofleet_logo_Compressify_io_82911592ea.webp"
                  alt="Autofleet"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Autofleet<span className="mobility-alt-card-tm">TM4</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  A fleet optimization and management platform powered by AI and
                  big data analytics. Best for companies needing large-scale
                  fleet orchestration.
                </p>
              </div>
              <Link href="Emaa-vs-autofleet" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Elluminati */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/elluminati_logo_Compressify_io_9e97149e41.webp"
                  alt="Elluminati"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Elluminati<span className="mobility-alt-card-tm">TM5</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  A software development company's mobility and taxi software
                  for any mobility company. Focuses on tailored deployments and
                  unique feature development.
                </p>
              </div>
              <Link
                href="Emaa-vs-elluminati"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* iCabbi */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/icabbi_logo_Compressify_io_b9cdfd06e9.webp"
                  alt="iCabbi"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                iCabbi<span className="mobility-alt-card-tm">TM6</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  Enterprise booking and dispatch platform built for high-volume
                  taxi operators and dispatch centers, with strong operator
                  workflows and integrations. A powerful choice for large
                  fleets.
                </p>
              </div>
              <Link href="Emaa-vs-icabbi" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Jugnoo */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/jugnoo_logo_Compressify_io_7005d07345.webp"
                  alt="Jugnoo"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Jugnoo<span className="mobility-alt-card-tm">TM7</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  Regionally strong (South Asia) ride-hailing and micro-mobility
                  tech provider offering quick launches and core features for
                  local markets. Good for companies focused on fast deployment
                  in emerging markets.
                </p>
              </div>
              <Link href="Emaa-vs-jugnoo" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Mobility Infotech */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/mobility_infotech_logo_Compressify_io_d35e2aad97.webp"
                  alt="Mobility Infotech"
                />
              </div>
              <h3 className="mobility-alt-card-title">Mobility Infotech</h3>
              <div className="mobility-alt-card-description">
                <p>
                  Booking and fleet management platform for rentals, shuttles
                  and carpooling with flexible custom feature development.
                  Targeted at small-to-mid fleets seeking seat-booking or rental
                  workflows.
                </p>
              </div>
              <Link
                href="Emaa-vs-mobility-infotech"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* Moovs */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/moovs_logo_Compressify_io_8db599bf58.webp"
                  alt="Moovs"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Moovs<span className="mobility-alt-card-tm">TM8</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  Dispatch service software tailored for taxi and ride-hailing
                  operators with an emphasis on operator panels and basic
                  booking flows. Suited to businesses wanting a straightforward
                  dispatch-first solution.
                </p>
              </div>
              <Link href="Emaa-vs-moovs" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* PeppyOcean */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/peppyocean_logo_Compressify_io_4e23d20a7f.webp"
                  alt="PeppyOcean"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                PeppyOcean<span className="mobility-alt-card-tm">TM9</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  White-label taxi clone apps by a software development company.
                  Designed for operators seeking a packaged mobility stack with
                  customization options.
                </p>
              </div>
              <Link
                href="Emaa-vs-peppyocean"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* TaxiCaller */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/taxicaller_logo_Compressify_io_cec95383d9.webp"
                  alt="TaxiCaller"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                TaxiCaller<span className="mobility-alt-card-tm">TM9</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  Cloud-based dispatch and booking system designed for taxis and
                  on-demand transport with strong operator tooling and
                  scheduling. Works well for municipal or regulated taxi fleets
                  that prioritize reliability and scheduling.
                </p>
              </div>
              <Link
                href="Emaa-vs-taxicaller"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* Taximobility */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/taximobility_logo_Compressify_io_9ecf6e017d.webp"
                  alt="Taximobility"
                />
              </div>
              <h3 className="mobility-alt-card-title">
                Taximobility<span className="mobility-alt-card-tm">TM10</span>
              </h3>
              <div className="mobility-alt-card-description">
                <p>
                  A dispatch and booking solution that improves order management
                  for transportation companies, from car rentals to large fleets
                  and NEMT. Perfect for public transport and logistics
                  companies.
                </p>
              </div>
              <Link
                href="Emaa-vs-taximobility"
                className="mobility-alt-card-link"
              >
                Explore
              </Link>
            </div>

            {/* Yelowsoft */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/yelowsoft_logo_Compressify_io_584cbc2516.webp"
                  alt="Yelowsoft"
                />
              </div>
              <h3 className="mobility-alt-card-title">Yelowsoft</h3>
              <div className="mobility-alt-card-description">
                <p>
                  A custom software development company delivering
                  customer/driver apps and dispatch systems. Perfect for taxi
                  dispatch, restaurants, pharma, and other on-demand services.
                </p>
              </div>
              <Link href="Emaa-vs-yelowsoft" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>

            {/* Zoom.taxi */}
            <div className="mobility-alt-card">
              <div className="mobility-alt-card-logo">
                <img
                  src="https://d3j83e26t2bu3f.cloudfront.net/zoom_logo_Compressify_io_4ee7087b59.webp"
                  alt="Zoom.taxi"
                />
              </div>
              <h3 className="mobility-alt-card-title">Zoom.taxi</h3>
              <div className="mobility-alt-card-description">
                <p>
                  A pay-as-you-go dispatch software for managers, drivers and
                  customers. Made for a quick start for a small taxi or private
                  hire company.
                </p>
              </div>
              <Link href="Emaa-vs-zoom-taxi" className="mobility-alt-card-link">
                Explore
              </Link>
            </div>
          </div>
        </div>

        {/* start: FAQ Section */}
        <section className="tj-faq-section-2 section-gap section-gap-x fix">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="faq-left">
                  <div className="sec-heading style-2">
                    <span className="sub-title tj-fade-anim">
                      <span>//</span>Read FAQS
                    </span>
                    <h2 className="sec-title tj-split-text-5">
                      People Also <span>Ask</span>
                    </h2>
                    <div className="tj-fade-anim">
                      <Link className="tj-primary-btn" href="/contact">
                        <span className="btn-text">
                          <span>Contact Us</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="faq-contact tj-fade-anim">
                    <h5 className="title">
                      Getting started is easy! Simply reach out us through our
                      contact form or give us a call & we’ll schedule.
                    </h5>
                    <div className="faq-contact-item">
                      <ul className="faq-contact-list">
                        <li>
                          <img
                            src="./assets/images/testimonial/client-1.webp"
                            alt=""
                          />
                        </li>
                        <li>
                          <i className="tji-phone-2"></i>
                        </li>
                      </ul>
                      <div className="faq-contact-number-wrapper">
                        <p className="desc">Call us now</p>
                        <h5 className="faq-contact-number">
                          <Link href="tel:+1302466-5644">
                            +1 (302) 466-5644
                          </Link>
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE ACCORDION */}
              <div className="col-lg-6">
                <div className="tj_accordion tj_accordion_2" id="tjAccordion01">
                  {/* 1 */}
                  <div className="accordion_item active tj-fade-anim">
                    <button
                      className="accordion_title"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#accordion-1"
                      aria-expanded="true"
                    >
                      What is the difference between custom development and
                      Software-as-a-Service?
                    </button>
                    <div
                      id="accordion-1"
                      className="collapse show"
                      data-bs-parent="#tjAccordion01"
                    >
                      <div className="accordion-body accordion_content">
                        With custom development, every feature is built exactly
                        to your needs — but with high upfront costs (starting
                        from $150,000), long development timelines, and the
                        responsibility of hosting, maintenance, and updates.
                        SaaS lets you launch fast with a ready-made, cloud-based
                        solution that’s affordable, regularly updated, and fully
                        supported.
                      </div>
                    </div>
                  </div>

                  {/* 2 */}
                  <div className="accordion_item tj-fade-anim">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#accordion-2"
                      aria-expanded="false"
                    >
                      How to get apps for my taxi business?
                    </button>
                    <div
                      id="accordion-2"
                      className="collapse"
                      data-bs-parent="#tjAccordion01"
                    >
                      <div className="accordion-body accordion_content">
                        You can follow a step-by-step guide to choosing,
                        launching, and integrating a taxi app solution for your
                        business. It walks you through picking the right
                        platform, onboarding drivers, setting up operations, and
                        going live smoothly.
                      </div>
                    </div>
                  </div>

                  {/* 3 */}
                  <div className="accordion_item tj-fade-anim">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#accordion-3"
                      aria-expanded="false"
                    >
                      What are the best ride-hailing solutions for taxi business
                      automation?
                    </button>
                    <div
                      id="accordion-3"
                      className="collapse"
                      data-bs-parent="#tjAccordion01"
                    >
                      <div className="accordion-body accordion_content">
                        Ride-hailing platforms differ in features, pricing,
                        stability, and scalability. You can compare leading
                        solutions for 2025 to find the best fit for dispatching,
                        automation, business growth, and customer satisfaction.
                      </div>
                    </div>
                  </div>

                  {/* 4 */}
                  <div className="accordion_item tj-fade-anim">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#accordion-4"
                      aria-expanded="false"
                    >
                      What are the best dispatch systems?
                    </button>
                    <div
                      id="accordion-4"
                      className="collapse"
                      data-bs-parent="#tjAccordion01"
                    >
                      <div className="accordion-body accordion_content">
                        If dispatching is your priority, you can compare top
                        systems for ride-hailing, delivery, NEMT, and shuttle
                        services. Comparison includes pricing, features, pros
                        and cons, and best use cases to help you choose the
                        right platform.
                      </div>
                    </div>
                  </div>

                  {/* 5 */}
                  <div className="accordion_item tj-fade-anim">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#accordion-5"
                      aria-expanded="false"
                    >
                      What is the best mobility platform for scaling my
                      business?
                    </button>
                    <div
                      id="accordion-5"
                      className="collapse"
                      data-bs-parent="#tjAccordion01"
                    >
                      <div className="accordion-body accordion_content">
                        The best platform depends on your goals—whether it's
                        automation, multi-service expansion, or reducing
                        operational costs. Top mobility platforms offer tools
                        for dispatching, driver management, analytics, and
                        branded customer apps that support long-term
                        scalability.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* END RIGHT ACCORDION */}
            </div>
          </div>
        </section>
        {/* end: FAQ Section */}

        {/* hero area start */}
        <section
          className="tj-contact-section fix section-gap section-gap-x"
          style={{ marginTop: "100px" }}
        >
          <div
            className="bg-img"
            data-bg-image="assets/images/bg/common-bg-2.webp"
          ></div>
          <div className="container">
            <div className="row">
              <div className="col-xl-6 col-lg-5">
                <div className="contact-left">
                  <div className="sec-heading">
                    <span className="sub-title tj-fade-anim">
                      // Service Inquiry
                    </span>
                    <h2 className="sec-title tj-split-text-1">
                      See your business in action
                    </h2>
                    <p className="tj-fade-anim">
                      Get a personalized demo and access the Customer and Driver
                      apps, My hub, and the Operator app to see how your
                      business would operate.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-xl-6 col-lg-7">
                <div
                  className="contact-form style-2 tj-fade-anim"
                  data-delay="0.3"
                  data-direction="right"
                >
                  <h3 className="title">
                    Stay <span>Connected.</span>
                  </h3>

                  <form id="contact-form-2">
                    <div className="row">
                      {/* Email Only */}
                      <div className="col-sm-12">
                        <div className="form-input">
                          <label className="cf-label">
                            Email <span>*</span>
                          </label>
                          <input
                            type="email"
                            name="cfEmail2"
                            placeholder="Email"
                          />
                          <small
                            className="text-danger"
                            style={{ display: "block", marginTop: "5px" }}
                          >
                            Please, enter a valid email address.
                          </small>
                        </div>
                      </div>

                      {/* Agreements */}
                      <div className="col-sm-12" style={{ marginTop: "10px" }}>
                        <div
                          className="form-check"
                          style={{ marginBottom: "10px" }}
                        >
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="policyAgree"
                            required
                          />
                          <label className="form-check-label" htmlFor="policyAgree">
                            I agree to the terms set forth in Emaa's Privacy
                            Policy
                          </label>
                        </div>

                        <div
                          className="form-check"
                          style={{ marginBottom: "10px" }}
                        >
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="marketingAgree"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="marketingAgree"
                          >
                            I agree to receive marketing communications
                            (optional)
                          </label>
                        </div>

                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="adsAgree"
                          />
                          <label className="form-check-label" htmlFor="adsAgree">
                            I agree to receive personalized ads (optional)
                          </label>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="submit-btn" style={{ marginTop: "20px" }}>
                        <button className="tj-primary-btn" type="submit">
                          <span className="btn-text">
                            <span>Submit</span>
                          </span>
                          <span className="btn-icon">
                            <i className="tji-arrow-right-3"></i>
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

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
                  <Link href="tel:+1302466-5644">+1 (302) 466-5644</Link>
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
