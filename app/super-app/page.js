"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function superApp() {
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
      {/* end: Header Area */}

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="primary" className="site-main">
            <div className="top-space-125"></div>
            {/* start: Banner Section */}
            <section className="tj-banner-section tj-banner-section-2 fix">
              <div
                className="hero-bg"
                data-bg-image="assets/images/hero/h2-hero-bg.webp"
              ></div>
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="banner-content">
                      <h1 className="banner-title">
                        Super App — Your all-in-one
                        <span>ride-hailing & food delivery solution</span>
                      </h1>
                      <p className="desc">
                        emaa: a unified platform to run rides, couriers,
                        groceries, and food delivery — manage everything from
                        one place and grow revenue.
                      </p>
                      <div className="btn-area">
                        <div className="tj-fade-anim" data-delay=".2">
                          <Link className="tj-primary-btn" href="#demo">
                            <span className="btn-text">
                              <span>Book a demo</span>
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
              </div>
           <div className="banner-img-area one tj-fade-anim">
                        <div className="banner-img">
                            <img src="assets/images/hero/h2-hero-banner.png" alt="Image"/>
                            <div className="circle-text-wrap award-circle"
                                data-bg-image="assets/images/shapes/award-circle-bg.png">
                                <span className="circle-text"
                                    data-bg-image="assets/images/shapes/award-circle-text.png"></span>
                                <span className="circle-icon"><span><i className="tji-award"></i></span></span>
                            </div>
                        </div>
                    </div>
              <div
                className="banner-scroll tj-fade-anim"
                data-delay="1"
                data-direction="top"
              >
                <Link href="#client" className="scroll-down">
                  <span className="text">Scroll Down</span>
                  <span className="icon">
                    <i className="tji-arrow-down-2"></i>
                  </span>
                </Link>
              </div>
            </section>
            {/* end: Banner Section */}

            {/* Pricing quick list (inserted based on provided content) */}
            <section id="pricing" className="section-gap two">
              <div className="container">
                <div className="sec-heading style-2 sec-heading-centered">
                  <h2 className="sec-title">Service types & sample prices</h2>
                  <p className="desc">
                    Example rates (USD) for common service types offered via
                    emaa.
                  </p>
                </div>

                <div className="row">
                  <div className="col-12">
                    <div className="technologies-item-wrap">
                      <div className="scroll-slider">
                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Classic.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Classic</h5>
                              <p className="desc">6 USD</p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Delivery.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Business</h5>
                              <p className="desc">8.50 USD</p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Delivery.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Delivery</h5>
                              <p className="desc">11 USD</p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Courier.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Courier</h5>
                              <p className="desc">3 USD</p>
                            </div>
                          </div>
                        </div>

                        <div className="scroll-wrapper">
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Flower Delivery.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Flower Delivery</h5>
                              <p className="desc">8.50 USD</p>
                            </div>
                          </div>

                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Pharmacy Delivery.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Pharmacy Delivery</h5>
                              <p className="desc">5 USD</p>
                            </div>
                          </div>
                                        <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Delivery.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Delivery</h5>
                              <p className="desc">11 USD</p>
                            </div>
                          </div>
          
                          <div className="tech-item">
                            <div className="tech-icon">
                              <img
                                src="assets/images/icons/Courier.png"
                                alt=""
                              />
                            </div>
                            <div className="tech-content">
                              <h5 className="title">Courier</h5>
                              <p className="desc">3 USD</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* start: Client Section */}
            <section
              id="client"
              className="tj-client-section section-gap-top tj-fade-anim"
            >
              <div className="container-fluid">
                <div className="row">
                  <div className="col-12">
                    <div className="client-content tj-fade-anim">
                      <h5 className="sec-title">
                        2M+ daily <span>orders</span> run on the Emaa Web App.
                      </h5>
                    </div>
                    <div className="swiper client-slider">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-1.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-2.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-3.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-4.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-5.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-6.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-7.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-8.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-9.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-10.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                        <div className="swiper-slide client-item">
                          <div className="client-logo">
                            <img
                              src="assets/images/brand/brand-11.png"
                              alt="Image"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: Client Section */}

            {/* start: Choose Section */}
            <section className="tj-choose-section fix section-gap">
              <div className="container">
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
                          <h4 className="title">Get more orders</h4>
                          <p className="desc">
                            Use Web app to get more orders from locals,
                            tourists, and corporations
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
                          <h4 className="title">No installs required</h4>
                          <p className="desc">
                            Let your customers book taxis directly from their
                            browsers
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
                          <h4 className="title">Partner with businesses</h4>
                          <p className="desc">
                            Partner with restaurants, bars, hotels, agencies,
                            etc., and offer rides to their clients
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
                          <h4 className="title">Accessible for everyone</h4>
                          <p className="desc">
                            Make your services available to Huawei, Windows
                            Phone, and laptop users
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* end: Choose Section */}

            <section className="tj-service-section section-gap" id="features">
              <div className="container">
                <div className="sec-heading style-2 sec-heading-centered">
                  <span className="sub-title">
                    <span>//</span>More features to attract even more customers
                  </span>
                  <h2 className="sec-title">
                    Make ordering a taxi a habit for your customers
                  </h2>
                  <p className="desc">
                    Web app offers unique features that help you reach more
                    customers and provide a seamless booking experience.
                  </p>
                </div>
                <div className="row rg-30">
                  <div className="col-xl-4 col-md-6">
                    <div
                      className="service-item service-item-2 tj-fade-anim"
                      data-delay="0.2"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-cloud"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            Promote outside of app stores
                          </h4>
                          <p>
                            Wrap your Web app in an APK mobile application shell
                            to promote it outside app stores and allow direct
                            download. Avoid blocks and lengthy checks!
                          </p>
                        </div>
                      </div>
                      <span className="item-count">01.</span>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div
                      className="service-item service-item-2 tj-fade-anim"
                      data-delay="0.3"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-cybersecurity"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            All trip information on display
                          </h4>
                          <p>
                            Customers can see information about the driver and
                            the vehicle, as well as the status of the order, on
                            the screen. They can also leave comments.
                          </p>
                        </div>
                      </div>
                      <span className="item-count">02.</span>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div
                      className="service-item service-item-2 tj-fade-anim"
                      data-delay="0.4"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-cybersecurity"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            Flexible integration with PWA
                          </h4>
                          <p>
                            Seamlessly integrate Web app into your website or
                            use it as a separate link or let your users save Web
                            app on their home screens and use it as a mobile
                            app.
                          </p>
                        </div>
                      </div>
                      <span className="item-count">03.</span>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div
                      className="service-item service-item-2 tj-fade-anim"
                      data-delay="0.5"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-consulting"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            Multiple trips simultaneously
                          </h4>
                          <p>
                            With Web app, users can make multiple orders
                            straight away. This option is not available anywhere
                            else!
                          </p>
                        </div>
                      </div>
                      <span className="item-count">04.</span>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div
                      className="service-item service-item-2 tj-fade-anim"
                      data-delay="0.6"
                    >
                      <div className="service-inner">
                        <div className="service-icon">
                          <i className="tji-network"></i>
                        </div>
                        <div className="service-content">
                          <h4 className="title">
                            Seamless partner integration
                          </h4>
                          <p>
                            Web app makes it easy for your taxi business to
                            partner with restaurants, business centres, hotels,
                            shopping malls, etc., and offer rides to their
                            clients. Web app is perfect for tourists: it doesn't
                            require much memory space and works even with a weak
                            internet connection.
                          </p>
                        </div>
                      </div>
                      <span className="item-count">05.</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="tj-products-slider__cta section-gap">
              <div className="container">
                <div className="onde-products-cta__container h-hidden h-in-view">
                  <div className="row align-items-center">
                    <div className="col-lg-6">
                      <div className="onde-products-cta__content">
                        <p className="sub-title">
                          <span>//</span>Customer Satisfaction
                        </p>

                        <h2 className="mt-4">
                          Web app: an additional source for taxi orders
                        </h2>
                        <p>
                          Discover if Emaa is right for your business. Take a
                          tour of Emaa's features and capabilities.
                        </p>

                        <div className="cta-actions">
                          <Link className="tj-primary-btn" href="/sign-up">
                            <span className="btn-text">
                              <span>Book a demo</span>
                            </span>
                            <span className="btn-icon">
                              <i className="tji-arrow-right-2"></i>
                            </span>
                          </Link>
                          <Link
                            className="tj-text-btn"
                            href="mailto:support@Emaa.app"
                          >
                            <span className="btn-inner">
                              <span className="btn-icon">
                                <span>
                                  <i className="tji-mail"></i>
                                </span>
                              </span>
                              <span className="btn-text">
                                <span>support@Emaa.app</span>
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
                    <div className="col-lg-6">
                      <picture className="onde-products-cta__picture">
                        <img
                          src="assets/images/hero/products.png"
                          alt="Demo apps"
                          className="w-100 rounded-4"
                        />
                      </picture>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              className="tj-faq-section-2 section-gap section-gap-x"
              id="faq"
            >
              <div className="container">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="sec-heading style-2">
                      <span className="sub-title">
                        <span>//</span>Who will benefit from Emaa's Web app?
                      </span>
                      <h2 className="sec-title">Answers to all questions</h2>
                      <p>Still have questions? Ask a ride-hailing expert.</p>
                    </div>
                    <div className="faq-card tj-fade-anim" data-delay=".3">
                      <h4>Taxi business owners</h4>
                      <p>
                        Provide alternative ways to book a taxi, attract more
                        customers, and cover all markets.
                      </p>
                    </div>
                    <div className="faq-card tj-fade-anim" data-delay=".4">
                      <h4>Business partners</h4>
                      <p>
                        Partner with restaurants, hotels, and other businesses
                        to offer rides to their clients seamlessly.
                      </p>
                    </div>
                  </div>
                  <div className="col-lg-7">
                    <div
                      className="tj_accordion tj_accordion_2"
                      id="webAppAccordion"
                    >
                      <div className="accordion_item active tj-fade-anim">
                        <button
                          className="accordion_title"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq1"
                          aria-expanded="true"
                        >
                          How do I place Web app on my site?
                        </button>
                        <div
                          id="faq1"
                          className="collapse show"
                          data-bs-parent="#webAppAccordion"
                        >
                          <div className="accordion-body accordion_content">
                            To place a Web app on your site, you can copy the
                            solution from the provided link and insert your
                            brand's web app URL into the iframe link. Ensure to
                            enable the current user location for a better user
                            experience. The web app will display in the user's
                            browser language, but additional translations can be
                            requested. For specific languages, append
                            ?lang=(language code) to the URL. For on-demand
                            services, add /service/ at the end of the URL.
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion_item tj-fade-anim"
                        data-delay=".1"
                      >
                        <button
                          className="accordion_title collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq2"
                        >
                          What is the difference between an Operator app and a
                          Web app?
                        </button>
                        <div
                          id="faq2"
                          className="collapse"
                          data-bs-parent="#webAppAccordion"
                        >
                          <div className="accordion-body accordion_content">
                            The Operator app is designed for dispatch teams to
                            manage ride requests from a centralized dashboard,
                            handle phone calls, and assign orders to drivers.
                            The Web app is a customer-facing application that
                            allows end-users to book rides directly from their
                            browsers without installing any app. Both complement
                            each other in the Emaa ecosystem.
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion_item tj-fade-anim"
                        data-delay=".2"
                      >
                        <button
                          className="accordion_title collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq3"
                        >
                          How do I place orders with Web app?
                        </button>
                        <div
                          id="faq3"
                          className="collapse"
                          data-bs-parent="#webAppAccordion"
                        >
                          <div className="accordion-body accordion_content">
                            Users can place orders directly through the Web app
                            by accessing it via a browser. They can enter their
                            pickup and destination locations, select a service
                            type, and confirm the booking. The Web app works
                            seamlessly across all devices and browsers, making
                            it accessible to everyone.
                          </div>
                        </div>
                      </div>
                      <div
                        className="accordion_item tj-fade-anim"
                        data-delay=".3"
                      >
                        <button
                          className="accordion_title collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq4"
                        >
                          What limitations does Web app have?
                        </button>
                        <div
                          id="faq4"
                          className="collapse"
                          data-bs-parent="#webAppAccordion"
                        >
                          <div className="accordion-body accordion_content">
                            Web app is designed to work on all modern browsers
                            and devices. While it offers most features available
                            in native apps, some advanced features like push
                            notifications may have limitations depending on the
                            browser. However, Web app provides excellent
                            functionality for booking rides and managing orders
                            without requiring app store installations.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="tj-countup-section-2 section-gap-bottom pt-90">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="about-funfact funfact-3 tj-fade-anim">
                      <div className="countup-item">
                        <div className="countup-icon">
                          <i className="tji-hand"></i>
                        </div>
                        <div className="inline-content">
                          <span className="counter">2</span>
                          <span className="count-plus"> million</span>
                        </div>
                        <span className="count-text">
                          processed orders daily
                        </span>
                      </div>
                      <div className="countup-item">
                        <div className="countup-icon">
                          <i className="tji-trophy"></i>
                        </div>
                        <div className="inline-content">
                          <span className="counter">99.98</span>
                          <span className="count-plus">%</span>
                        </div>
                        <span className="count-text">system uptime</span>
                      </div>
                      <div className="countup-item">
                        <div className="countup-icon">
                          <i className="tji-team"></i>
                        </div>
                        <div className="inline-content">
                          <span className="counter">400</span>
                          <span className="count-plus">+</span>
                        </div>
                        <span className="count-text">
                          companies powered by Emaa
                        </span>
                      </div>
                      <div className="countup-item">
                        <div className="countup-icon">
                          <i className=" tji-growth"></i>
                        </div>
                        <div className="inline-content">
                          <span className="counter">20</span>
                          <span className="count-plus">+</span>
                        </div>
                        <span className="count-text">
                          market leader partners
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section className="customer-app-feedbacks section-gap">
              <div className="container">
                <div className="sec-heading style-2 sec-heading-centered">
                  <span className="sub-title">
                    <span>//</span>Manage your business effectively
                  </span>
                  <h2 className="sec-title">Trusted by businesses worldwide</h2>
                </div>
                <div className="row">
                  <div className="col-lg-12 mx-auto">
                    <div className="testimonial_slider_2 swiper">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="testimonial_item_3">
                            <div className="testimonial_header">
                              <ul className="author_avatar_wrapper">
                                <li>
                                  <i className="tji-quote"></i>
                                </li>
                                <li className="author_avatar">
                                  <img
                                    src="assets/images/testimonial/client-1.webp"
                                    alt=""
                                  />
                                </li>
                              </ul>
                              <div className="star-ratings">
                                <div
                                  className="fill-ratings"
                                  style={{ width: "100%" }}
                                >
                                  <span>★★★★★</span>
                                </div>
                                <div className="empty-ratings">
                                  <span>★★★★★</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial_content">
                              <p>
                                “User-friendly and easy-to-use application that
                                makes booking rides smooth and convenient.”
                              </p>
                              <h5 className="name">Dhikayos</h5>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="testimonial_item_3">
                            <div className="testimonial_header">
                              <ul className="author_avatar_wrapper">
                                <li>
                                  <i className="tji-quote"></i>
                                </li>
                                <li className="author_avatar">
                                  <img
                                    src="assets/images/testimonial/client-2.webp"
                                    alt=""
                                  />
                                </li>
                              </ul>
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
                            <div className="testimonial_content">
                              <p>
                                “Best app to book a ride, lightweight and
                                intuitive interface makes it very easy to use.”
                              </p>
                              <h5 className="name">Tafarel</h5>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="testimonial_item_3">
                            <div className="testimonial_header">
                              <ul className="author_avatar_wrapper">
                                <li>
                                  <i className="tji-quote"></i>
                                </li>
                                <li className="author_avatar">
                                  <img
                                    src="assets/images/testimonial/client-3.webp"
                                    alt=""
                                  />
                                </li>
                              </ul>
                              <div className="star-ratings">
                                <div
                                  className="fill-ratings"
                                  style={{ width: "95%" }}
                                >
                                  <span>★★★★★</span>
                                </div>
                                <div className="empty-ratings">
                                  <span>★★★★★</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial_content">
                              <p>
                                “This app is very helpful for getting rides
                                quickly. Excellent experience overall.”
                              </p>
                              <h5 className="name">Ahmed</h5>
                            </div>
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="testimonial_item_3">
                            <div className="testimonial_header">
                              <ul className="author_avatar_wrapper">
                                <li>
                                  <i className="tji-quote"></i>
                                </li>
                                <li className="author_avatar">
                                  <img
                                    src="assets/images/testimonial/client-4.webp"
                                    alt=""
                                  />
                                </li>
                              </ul>
                              <div className="star-ratings">
                                <div
                                  className="fill-ratings"
                                  style={{ width: "100%" }}
                                >
                                  <span>★★★★★</span>
                                </div>
                                <div className="empty-ratings">
                                  <span>★★★★★</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial_content">
                              <p>
                                “Masha Allah, it was an excellent experience.
                                The app is simple, fast, and convenient.”
                              </p>
                              <h5 className="name">Abu Naim Mahmoud Mustafa</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="swiper-pagination-area"></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="tj-blog-section section-gap" id="learn">
              <div className="container">
                <div className="sec-heading style-2 sec-heading-centered">
                  <span className="sub-title">
                    <span>//</span>Learn more
                  </span>
                  <h2 className="sec-title">Learn more about Web app</h2>
                </div>
                <div className="row rg-30">
                  <div className="col-lg-4">
                    <div className="blog-item tj-fade-anim">
                      <div className="blog-thumb">
                        <img
                          src="assets/images/project/project-Web-app.png"
                          alt="Web app solution overview"
                          className="rounded-4"
                        />
                      </div>
                      <div className="blog-content">
                        <h4 className="title">Web app solution overview</h4>
                        <p>
                          Discover how Web app can expand your customer base and
                          provide seamless booking experiences.
                        </p>
                        <Link
                          className="tj-text-btn"
                          href="#"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="btn-inner">
                            <span className="btn-text">
                              <span>Learn more</span>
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
                  <div className="col-lg-4">
                    <div className="blog-item tj-fade-anim" data-delay=".2">
                      <div className="blog-thumb">
                        <img
                          src="assets/images/project/project-Web-app.png"
                          alt="How to place Web app on your home screen"
                          className="rounded-4"
                        />
                      </div>
                      <div className="blog-content">
                        <h4 className="title">
                          How to place Web app on your home screen
                        </h4>
                        <p>
                          Learn how users can save Web app to their home screens
                          for quick access.
                        </p>
                        <Link
                          className="tj-text-btn"
                          href="#"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="btn-inner">
                            <span className="btn-text">
                              <span>Learn more</span>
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
                  <div className="col-lg-4">
                    <div className="blog-item tj-fade-anim" data-delay=".3">
                      <div className="blog-thumb">
                        <img
                          src="assets/images/project/project-Operator-app.png"
                          alt="How to place Web app on your site"
                          className="rounded-4"
                        />
                      </div>
                      <div className="blog-content">
                        <h4 className="title">
                          How to place Web app on your site
                        </h4>
                        <p>
                          Integrate Web app into your website using iframe or
                          embed options.
                        </p>
                        <Link
                          className="tj-text-btn"
                          href="#"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span className="btn-inner">
                            <span className="btn-text">
                              <span>Learn more</span>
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

            <section className="suite-showcase section-gap" id="suite">
              <div className="suite-glow"></div>
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-5">
                    <div className="sec-heading style-2">
                      <span className="sub-title">
                        <span>//</span>Emaa suite
                      </span>
                      <h2 className="sec-title">
                        Check other Emaa apps you get access to
                      </h2>
                      <p className="desc">
                        Every app is designed to optimize your ride-hailing
                        business with a full toolkit for passengers, drivers,
                        operators, and vendors. All apps work seamlessly
                        together to provide a complete solution.
                      </p>
                      <ul className="suite-card__features">
                        <li>
                          <i className="tji-check-3"></i>Consistent UI +
                          animations across apps
                        </li>
                        <li>
                          <i className="tji-check-3"></i>Single source of truth
                          in My Hub
                        </li>
                        <li>
                          <i className="tji-check-3"></i>Shared analytics,
                          payouts, and marketing
                        </li>
                      </ul>
                      <Link className="tj-primary-btn mt-3" href="/products">
                        <span className="btn-text">
                          <span>Explore platform overview</span>
                        </span>
                        <span className="btn-icon">
                          <i className="tji-arrow-right-2"></i>
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="col-lg-7">
                    <div className="suite-slider swiper">
                      <div className="swiper-wrapper">
                        {/* Customer App */}
                        <div className="swiper-slide">
                          <article className="suite-card">
                            <span className="suite-card__badge">
                              <i className="tji-mobile"></i> Customer app
                            </span>
                            <h3>
                              Become the leading local ride-hailing service
                            </h3>
                            <p>
                              Customer apps for iOS and Android with your own
                              branding. Detects users’ location and language,
                              and includes Uber-like features for a seamless
                              ride experience.
                            </p>
                            <ul className="suite-card__features">
                              <li>
                                <i className="tji-check-3"></i>Language &
                                location aware
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Instant &
                                scheduled rides
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Promo codes &
                                referrals
                              </li>
                            </ul>
                            <div className="suite-card__cta">
                              <Link
                                className="tj-text-btn"
                                href="/customer-app"
                              >
                                <span className="btn-inner">
                                  <span className="btn-text">
                                    <span>Learn more</span>
                                  </span>
                                  <span className="btn-icon">
                                    <span>
                                      <i className="tji-arrow-right-4"></i>
                                    </span>
                                  </span>
                                </span>
                              </Link>
                              <div className="suite-card__image">
                                <img
                                  src="assets/images/brand/Customer-app.png"
                                  alt="Customer app"
                                  className="w-100 h-100"
                                />
                              </div>
                            </div>
                          </article>
                        </div>
                        {/* Driver App */}
                        <div className="swiper-slide">
                          <article className="suite-card">
                            <span className="suite-card__badge">
                              <i className="tji-car"></i> Driver app
                            </span>
                            <h3>
                              Get more drivers with your branding Driver App
                            </h3>
                            <p>
                              Driver apps for iOS and Android to attract and
                              manage drivers efficiently with easy registration,
                              payments, with easy registration, payments, and
                              job assignment.
                            </p>
                            <ul className="suite-card__features">
                              <li>
                                <i className="tji-check-3"></i>Easy online
                                registration
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Cash & card
                                payments
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Contact & rate
                                passengers
                              </li>
                            </ul>
                            <div className="suite-card__cta">
                              <Link className="tj-text-btn" href="/driver-app">
                                <span className="btn-inner">
                                  <span className="btn-text">
                                    <span>Learn more</span>
                                  </span>
                                  <span className="btn-icon">
                                    <span>
                                      <i className="tji-arrow-right-4"></i>
                                    </span>
                                  </span>
                                </span>
                              </Link>
                              <div className="suite-card__image">
                                <img
                                  src="assets/images/brand/Driver-app.png"
                                  alt="Driver app"
                                  className="w-100 h-100"
                                />
                              </div>
                            </div>
                          </article>
                        </div>
                        {/* Operator App */}
                        <div className="swiper-slide">
                          <article className="suite-card">
                            <span className="suite-card__badge">
                              <i className="tji-headset"></i> Operator app
                            </span>
                            <h3>Dispatch app for efficient operations</h3>
                            <p>
                              The Operator App allows your team to efficiently
                              manage all ride requests from one centralized
                              dashboard. Handle phone calls.
                            </p>
                            <ul className="suite-card__features">
                              <li>
                                <i className="tji-check-3"></i>Queue & SLA
                                monitoring for timely service
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Messenger
                                integrations for multi-channel bookings
                              </li>
                              <li>
                                <i className="tji-check-3"></i>One-click job
                                assignment to drivers
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Real-time updates
                                and alerts
                              </li>
                            </ul>
                            <div className="suite-card__cta">
                              <Link
                                className="tj-text-btn"
                                href="/operator-app"
                              >
                                <span className="btn-inner">
                                  <span className="btn-text">
                                    <span>Learn more</span>
                                  </span>
                                  <span className="btn-icon">
                                    <span>
                                      <i className="tji-arrow-right-4"></i>
                                    </span>
                                  </span>
                                </span>
                              </Link>
                              <div className="suite-card__image">
                                <img
                                  src="assets/images/brand/Web-app.png"
                                  alt="Operator app"
                                  className="w-100 h-100"
                                />
                              </div>
                            </div>
                          </article>
                        </div>
                        {/* Web App */}
                        <div className="swiper-slide">
                          <article className="suite-card">
                            <span className="suite-card__badge">
                              <i className="tji-browser"></i> Web app
                            </span>
                            <h3>Order services from any browser</h3>
                            <p>
                              Web app allows customers to book rides directly
                              from their browsers without installing any app.
                              Perfect for hotels, restaurants, airports,
                              business centers, and more. Partners can use it
                              without installation.
                            </p>
                            <ul className="suite-card__features">
                              <li>
                                <i className="tji-check-3"></i>No installation
                                required
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Works on all
                                devices
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Seamless partner
                                experience
                              </li>
                            </ul>
                            <div className="suite-card__cta">
                              <Link className="tj-text-btn" href="/web-app">
                                <span className="btn-inner">
                                  <span className="btn-text">
                                    <span>Learn more</span>
                                  </span>
                                  <span className="btn-icon">
                                    <span>
                                      <i className="tji-arrow-right-4"></i>
                                    </span>
                                  </span>
                                </span>
                              </Link>
                              <div className="suite-card__image">
                                <img
                                  src="assets/images/brand/Web-app.png"
                                  alt="Web app"
                                  className="w-100 h-100"
                                />
                              </div>
                            </div>
                          </article>
                        </div>
                        {/* Super App */}
                        <div className="swiper-slide">
                          <article className="suite-card">
                            <span className="suite-card__badge">
                              <i className="tji-box"></i> Super app
                            </span>
                            <h3>All-in-one ride-hailing & food delivery</h3>
                            <p>
                              Add food delivery to create a complete all-in-one
                              solution. Vendors manage orders, configure
                              products, and handle availability from one app.
                            </p>
                            <ul className="suite-card__features">
                              <li>
                                <i className="tji-check-3"></i>Vendor web
                                dashboards
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Multi-cart
                                checkout
                              </li>
                              <li>
                                <i className="tji-check-3"></i>Courier-specific
                                workflows
                              </li>
                            </ul>
                            <div className="suite-card__cta">
                              <Link className="tj-text-btn" href="/super-app">
                                <span className="btn-inner">
                                  <span className="btn-text">
                                    <span>Learn more</span>
                                  </span>
                                  <span className="btn-icon">
                                    <span>
                                      <i className="tji-arrow-right-4"></i>
                                    </span>
                                  </span>
                                </span>
                              </Link>
                              <div className="suite-card__image">
                                <img
                                  src="assets/images/brand/Super-app.png"
                                  alt="Super app"
                                  className="w-100 h-100"
                                />
                              </div>
                            </div>
                          </article>
                        </div>
                      </div>
                      <div className="suite-slider-navigation d-none d-md-flex">
                        <button
                          className="suite-prev slider-prev"
                          type="button"
                          aria-label="Previous"
                        >
                          <span className="anim-icon">
                            <i className="tji-arrow-left-3"></i>
                            <i className="tji-arrow-left-3"></i>
                          </span>
                        </button>
                        <button
                          className="suite-next slider-next"
                          type="button"
                          aria-label="Next"
                        >
                          <span className="anim-icon">
                            <i className="tji-arrow-right-3"></i>
                            <i className="tji-arrow-right-3"></i>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="driver-app-bottom grid" id="contact">
              <div className="driver-app-bottom__container">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-7">
                      <div className="sec-heading style-2">
                        <span className="sub-title">
                          <span>//</span>Start today
                        </span>
                        <h2>
                          Discover if Emaa solution is right for your business
                        </h2>
                        <p>
                          Explore Web app with a 14-day free trial and see how
                          Emaa apps can streamline your operations. Or request a
                          personalized demo to get a guided walkthrough tailored
                          to your business needs.
                        </p>
                        <div className="driver-app-bottom__button-container">
                          <Link className="tj-primary-btn" href="sign-up">
                            <span className="btn-text">
                              <span>Sign up now</span>
                            </span>
                            <span className="btn-icon">
                              <i className="tji-arrow-right-2"></i>
                            </span>
                          </Link>
                          <Link
                            className="tj-text-btn"
                            href="#"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="btn-inner">
                              <span className="btn-text">
                                <span>Request a personal free demo</span>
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
                    <div className="col-lg-5">
                      <picture className="driver-app-bottom__image">
                        <img
                          src="assets/images/project/project-3.png"
                          alt="Emaa apps hero"
                          className="w-100"
                        />
                      </picture>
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
        </div>
      </div>
    </>
  );
}
