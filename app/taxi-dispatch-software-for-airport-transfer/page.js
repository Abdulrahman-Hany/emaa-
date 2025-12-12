"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function taxiDispatchSoftwareForAirportTransfer() {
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
                                <h1 className="switch-title">Become #1 Airport Taxi Transfer</h1>
                                <p>
                                    Grow your customer base by launching white-label Customer and Driver mobile apps,
                                    a web booking app, and a user-friendly dispatch system.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* hero area end */}

        {/* start: About Section */}
        <section className="tj-about-section tj-about-section-2 section-gap-x">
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
                                        <span className="count-plus">M+</span>
                                    </div>
                                    <span className="count-text">Processed orders daily</span>
                                </div>

                                <div className="countup-item">
                                    <div className="countup-icon">
                                        <i className="tji-trophy"></i>
                                    </div>
                                    <div className="inline-content">
                                        <span className="counter">99.98</span>
                                        <span className="count-plus">%</span>
                                    </div>
                                    <span className="count-text">System uptime</span>
                                </div>

                                <div className="countup-item">
                                    <div className="countup-icon">
                                        <i className="tji-team"></i>
                                    </div>
                                    <div className="inline-content">
                                        <span className="counter">400</span>
                                        <span className="count-plus">+</span>
                                    </div>
                                    <span className="count-text">Companies powered by Emaa</span>
                                </div>

                                <div className="countup-item">
                                    <div className="countup-icon">
                                        <i className=" tji-growth"></i>
                                    </div>
                                    <div className="inline-content">
                                        <span className="counter">20</span>
                                        <span className="count-plus">+</span>
                                    </div>
                                    <span className="count-text">Market leader partners</span>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* end: About Section */}


        {/* start: Service Section */}
        <section className="tj-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2 ">
                            <span className="sub-title tj-fade-anim"><span>//</span>Explore Services</span>
                            <div className="sec-heading-inner">
                                <h2 className="sec-title tj-split-text-5">Get a steady customer flow of airport <span>&
                                        travelers.</span></h2>
                                <div className="tj-fade-anim d-lg-inline-flex d-none" data-delay="0.1">
                                    <Link className="tj-primary-btn mt-20" href="case.html">
                                        <span className="btn-text"><span>Explore More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="row rg-30">

                    {/* 01 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-computer"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">Steady Customer Flow</Link></h4>
                                    <p className="desc">
                                        Get a continuous stream of airport travelers with automated user acquisition and
                                        branded Driver & Customer apps.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">01.</span>
                        </div>
                    </div>

                    {/* 02 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-cloud"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">Customer Loyalty Features</Link></h4>
                                    <p className="desc">
                                        Ensure repeat customers with pre-booking, multiple drop-offs, and favorite
                                        drivers—boost satisfaction and retention.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">02.</span>
                        </div>
                    </div>

                    {/* 03 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.5">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-cybersecurity"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">Smart Pricing & Discounts</Link></h4>
                                    <p className="desc">
                                        Set fixed-fare airport zones, flexible pricing, and referral programs to attract
                                        more customers and increase bookings.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">03.</span>
                        </div>
                    </div>

                    {/* 04 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-consulting"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">Automated Order Distribution</Link>
                                    </h4>
                                    <p className="desc">
                                        Reduce operator workload with an intelligent dispatch algorithm that assigns
                                        rides faster and more efficiently.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">04.</span>
                        </div>
                    </div>

                    {/* 05 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-development"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">App Store Growth</Link></h4>
                                    <p className="desc">
                                        Drive a steady increase of mobile users with app store promotion that boosts
                                        installs and user engagement.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">05.</span>
                        </div>
                    </div>

                    {/* 06 */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.5">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-network"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/cases-details">Full Airport Mobility System</Link>
                                    </h4>
                                    <p className="desc">
                                        A complete ecosystem for airport transport businesses: customer apps, driver
                                        apps, dispatch panel, and analytics.
                                    </p>
                                    <Link className="tj-text-btn" href="/cases-details">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                            <span className="btn-text"><span>Learn More</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">06.</span>
                        </div>
                    </div>

                </div>


            </div>
        </section>
        {/* end: Service Section */}

        {/* choose area start */}
        <section className="zq_h3_choose-area pt-95 pb-10">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <span className="zq_h3_section-subtitle mb-20">why choose emaa</span>
                            <h2 className="zq_h3_section-title mb-40">Choose #1 Airport Transfer Software</h2>
                        </div>
                        <div className="zq_h3_choose-content">

                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="28" height="33" viewBox="0 0 28 33" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_366)">
                                            <path
                                                d="M10.0031 32.5C10.0031 29.9813 10.0031 27.5613 10.0031 25.1413C10.0031 24.598 9.8538 24.3017 9.40601 24.0054C6.57002 22.0793 3.78378 20.1038 0.997542 18.1777C0.599508 17.8814 0.5 17.585 0.5 17.1405C0.549754 15.9552 0.5 14.7206 0.5 13.4859C0.84828 13.4859 1.09705 13.4365 1.39558 13.4365C1.6941 10.3745 3.33599 8.49774 6.42075 7.80632C4.03255 6.81857 2.98771 5.18878 3.4355 3.21328C3.83353 1.48472 5.42567 0.200649 7.26658 0.250036C9.05773 0.299424 10.6001 1.63288 10.8986 3.36145C11.1972 5.38633 10.1523 6.96673 7.86363 7.75693C10.9484 8.44835 12.64 10.3251 12.8888 13.3871C13.4859 13.3871 14.0829 13.3871 14.68 13.3871C14.9785 10.3251 16.6204 8.44835 19.7051 7.75693C17.3169 6.76918 16.3218 5.13939 16.7199 3.1639C17.1179 1.38595 18.7598 0.151261 20.6007 0.200649C22.3919 0.250036 23.9342 1.63288 24.183 3.36145C24.4815 5.38633 23.3869 6.96673 21.148 7.70754C24.2328 8.39896 25.9244 10.2757 26.2229 13.3377C26.5215 13.3377 26.7702 13.3871 27.1185 13.3871C27.1185 14.3748 27.019 15.3626 27.1185 16.3503C27.218 17.3381 26.8697 17.8814 26.0737 18.4246C23.3869 20.2026 20.75 22.1287 18.0632 23.956C17.715 24.2029 17.6155 24.4005 17.6155 24.845C17.6652 26.5242 17.6155 28.1539 17.6155 29.8825C15.1277 30.7715 12.5903 31.6111 10.0031 32.5ZM11.9435 29.8331C13.0878 29.438 14.1327 29.0923 15.2273 28.7466C15.6253 28.6478 15.7745 28.4503 15.7248 28.0552C15.675 26.6723 15.7248 25.3389 15.7248 23.956C15.7248 23.5115 15.8741 23.2646 16.2223 23.0176C18.9091 21.1903 21.5958 19.2642 24.382 17.4369C25.2279 16.8936 25.3771 16.2516 25.1781 15.3626C17.6155 15.3626 10.0528 15.3626 2.49017 15.3626C2.29115 16.2516 2.49017 16.8936 3.28624 17.4369C6.02272 19.2642 8.70945 21.1903 11.4459 23.067C11.7942 23.314 11.9435 23.5609 11.9435 24.0054C11.8937 25.9315 11.9435 27.8576 11.9435 29.8331ZM3.38575 13.4365C5.92321 13.4365 8.41092 13.4365 10.9484 13.4365C10.9484 12.0536 10.3016 11.0165 9.15724 10.2757C7.86363 9.48549 6.52026 9.48549 5.22665 10.2263C4.03255 10.9671 3.4355 12.0042 3.38575 13.4365ZM16.7199 13.4365C19.2573 13.4365 21.7451 13.4365 24.2825 13.4365C24.2825 12.0536 23.6357 10.9671 22.4914 10.2757C21.1978 9.48549 19.8046 9.48549 18.4613 10.2757C17.3169 10.9671 16.7199 12.0536 16.7199 13.4365ZM9.05773 4.00348C9.05773 2.96635 8.21191 2.12676 7.16707 2.12676C6.12223 2.12676 5.27641 2.96635 5.32616 4.05287C5.32616 5.09001 6.17198 5.92959 7.21682 5.92959C8.21191 5.8802 9.05773 5.04062 9.05773 4.00348ZM22.3919 4.05287C22.3919 3.01573 21.546 2.17615 20.5012 2.17615C19.4564 2.17615 18.6105 3.01573 18.6105 4.05287C18.6105 5.09001 19.4564 5.92959 20.5012 5.92959C21.4963 5.92959 22.3421 5.09001 22.3919 4.05287Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Driver & Customer Apps</h4>
                                    <p>User-friendly mobile apps with Uber-like features for fast, easy and convenient
                                        airport transfer bookings.</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="28" height="33" viewBox="0 0 28 33" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_366)">
                                            <path
                                                d="M10.0031 32.5C10.0031 29.9813 10.0031 27.5613 10.0031 25.1413C10.0031 24.598 9.8538 24.3017 9.40601 24.0054C6.57002 22.0793 3.78378 20.1038 0.997542 18.1777C0.599508 17.8814 0.5 17.585 0.5 17.1405C0.549754 15.9552 0.5 14.7206 0.5 13.4859C0.84828 13.4859 1.09705 13.4365 1.39558 13.4365C1.6941 10.3745 3.33599 8.49774 6.42075 7.80632C4.03255 6.81857 2.98771 5.18878 3.4355 3.21328C3.83353 1.48472 5.42567 0.200649 7.26658 0.250036C9.05773 0.299424 10.6001 1.63288 10.8986 3.36145C11.1972 5.38633 10.1523 6.96673 7.86363 7.75693C10.9484 8.44835 12.64 10.3251 12.8888 13.3871C13.4859 13.3871 14.0829 13.3871 14.68 13.3871C14.9785 10.3251 16.6204 8.44835 19.7051 7.75693C17.3169 6.76918 16.3218 5.13939 16.7199 3.1639C17.1179 1.38595 18.7598 0.151261 20.6007 0.200649C22.3919 0.250036 23.9342 1.63288 24.183 3.36145C24.4815 5.38633 23.3869 6.96673 21.148 7.70754C24.2328 8.39896 25.9244 10.2757 26.2229 13.3377C26.5215 13.3377 26.7702 13.3871 27.1185 13.3871C27.1185 14.3748 27.019 15.3626 27.1185 16.3503C27.218 17.3381 26.8697 17.8814 26.0737 18.4246C23.3869 20.2026 20.75 22.1287 18.0632 23.956C17.715 24.2029 17.6155 24.4005 17.6155 24.845C17.6652 26.5242 17.6155 28.1539 17.6155 29.8825C15.1277 30.7715 12.5903 31.6111 10.0031 32.5ZM11.9435 29.8331C13.0878 29.438 14.1327 29.0923 15.2273 28.7466C15.6253 28.6478 15.7745 28.4503 15.7248 28.0552C15.675 26.6723 15.7248 25.3389 15.7248 23.956C15.7248 23.5115 15.8741 23.2646 16.2223 23.0176C18.9091 21.1903 21.5958 19.2642 24.382 17.4369C25.2279 16.8936 25.3771 16.2516 25.1781 15.3626C17.6155 15.3626 10.0528 15.3626 2.49017 15.3626C2.29115 16.2516 2.49017 16.8936 3.28624 17.4369C6.02272 19.2642 8.70945 21.1903 11.4459 23.067C11.7942 23.314 11.9435 23.5609 11.9435 24.0054C11.8937 25.9315 11.9435 27.8576 11.9435 29.8331ZM3.38575 13.4365C5.92321 13.4365 8.41092 13.4365 10.9484 13.4365C10.9484 12.0536 10.3016 11.0165 9.15724 10.2757C7.86363 9.48549 6.52026 9.48549 5.22665 10.2263C4.03255 10.9671 3.4355 12.0042 3.38575 13.4365ZM16.7199 13.4365C19.2573 13.4365 21.7451 13.4365 24.2825 13.4365C24.2825 12.0536 23.6357 10.9671 22.4914 10.2757C21.1978 9.48549 19.8046 9.48549 18.4613 10.2757C17.3169 10.9671 16.7199 12.0536 16.7199 13.4365ZM9.05773 4.00348C9.05773 2.96635 8.21191 2.12676 7.16707 2.12676C6.12223 2.12676 5.27641 2.96635 5.32616 4.05287C5.32616 5.09001 6.17198 5.92959 7.21682 5.92959C8.21191 5.8802 9.05773 5.04062 9.05773 4.00348ZM22.3919 4.05287C22.3919 3.01573 21.546 2.17615 20.5012 2.17615C19.4564 2.17615 18.6105 3.01573 18.6105 4.05287C18.6105 5.09001 19.4564 5.92959 20.5012 5.92959C21.4963 5.92959 22.3421 5.09001 22.3919 4.05287Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Operator App (Dispatch System)</h4>
                                    <p>Manage all phone and messenger bookings in one place from any device for smoother
                                        operations.</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="28" height="33" viewBox="0 0 28 33" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_366)">
                                            <path
                                                d="M10.0031 32.5C10.0031 29.9813 10.0031 27.5613 10.0031 25.1413C10.0031 24.598 9.8538 24.3017 9.40601 24.0054C6.57002 22.0793 3.78378 20.1038 0.997542 18.1777C0.599508 17.8814 0.5 17.585 0.5 17.1405C0.549754 15.9552 0.5 14.7206 0.5 13.4859C0.84828 13.4859 1.09705 13.4365 1.39558 13.4365C1.6941 10.3745 3.33599 8.49774 6.42075 7.80632C4.03255 6.81857 2.98771 5.18878 3.4355 3.21328C3.83353 1.48472 5.42567 0.200649 7.26658 0.250036C9.05773 0.299424 10.6001 1.63288 10.8986 3.36145C11.1972 5.38633 10.1523 6.96673 7.86363 7.75693C10.9484 8.44835 12.64 10.3251 12.8888 13.3871C13.4859 13.3871 14.0829 13.3871 14.68 13.3871C14.9785 10.3251 16.6204 8.44835 19.7051 7.75693C17.3169 6.76918 16.3218 5.13939 16.7199 3.1639C17.1179 1.38595 18.7598 0.151261 20.6007 0.200649C22.3919 0.250036 23.9342 1.63288 24.183 3.36145C24.4815 5.38633 23.3869 6.96673 21.148 7.70754C24.2328 8.39896 25.9244 10.2757 26.2229 13.3377C26.5215 13.3377 26.7702 13.3871 27.1185 13.3871C27.1185 14.3748 27.019 15.3626 27.1185 16.3503C27.218 17.3381 26.8697 17.8814 26.0737 18.4246C23.3869 20.2026 20.75 22.1287 18.0632 23.956C17.715 24.2029 17.6155 24.4005 17.6155 24.845C17.6652 26.5242 17.6155 28.1539 17.6155 29.8825C15.1277 30.7715 12.5903 31.6111 10.0031 32.5ZM11.9435 29.8331C13.0878 29.438 14.1327 29.0923 15.2273 28.7466C15.6253 28.6478 15.7745 28.4503 15.7248 28.0552C15.675 26.6723 15.7248 25.3389 15.7248 23.956C15.7248 23.5115 15.8741 23.2646 16.2223 23.0176C18.9091 21.1903 21.5958 19.2642 24.382 17.4369C25.2279 16.8936 25.3771 16.2516 25.1781 15.3626C17.6155 15.3626 10.0528 15.3626 2.49017 15.3626C2.29115 16.2516 2.49017 16.8936 3.28624 17.4369C6.02272 19.2642 8.70945 21.1903 11.4459 23.067C11.7942 23.314 11.9435 23.5609 11.9435 24.0054C11.8937 25.9315 11.9435 27.8576 11.9435 29.8331ZM3.38575 13.4365C5.92321 13.4365 8.41092 13.4365 10.9484 13.4365C10.9484 12.0536 10.3016 11.0165 9.15724 10.2757C7.86363 9.48549 6.52026 9.48549 5.22665 10.2263C4.03255 10.9671 3.4355 12.0042 3.38575 13.4365ZM16.7199 13.4365C19.2573 13.4365 21.7451 13.4365 24.2825 13.4365C24.2825 12.0536 23.6357 10.9671 22.4914 10.2757C21.1978 9.48549 19.8046 9.48549 18.4613 10.2757C17.3169 10.9671 16.7199 12.0536 16.7199 13.4365ZM9.05773 4.00348C9.05773 2.96635 8.21191 2.12676 7.16707 2.12676C6.12223 2.12676 5.27641 2.96635 5.32616 4.05287C5.32616 5.09001 6.17198 5.92959 7.21682 5.92959C8.21191 5.8802 9.05773 5.04062 9.05773 4.00348ZM22.3919 4.05287C22.3919 3.01573 21.546 2.17615 20.5012 2.17615C19.4564 2.17615 18.6105 3.01573 18.6105 4.05287C18.6105 5.09001 19.4564 5.92959 20.5012 5.92959C21.4963 5.92959 22.3421 5.09001 22.3919 4.05287Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Web Booking App</h4>
                                    <p>Partner with kiosks, hotels, lounges, and businesses to expand your booking
                                        reach.</p>
                                </div>
                            </div>

                            <div className="zq_h3_choose-content-item mb-25">
                                <div className="zq_h3_choose-content-item-icon">
                                    <svg width="28" height="33" viewBox="0 0 28 33" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_268_366)">
                                            <path
                                                d="M10.0031 32.5C10.0031 29.9813 10.0031 27.5613 10.0031 25.1413C10.0031 24.598 9.8538 24.3017 9.40601 24.0054C6.57002 22.0793 3.78378 20.1038 0.997542 18.1777C0.599508 17.8814 0.5 17.585 0.5 17.1405C0.549754 15.9552 0.5 14.7206 0.5 13.4859C0.84828 13.4859 1.09705 13.4365 1.39558 13.4365C1.6941 10.3745 3.33599 8.49774 6.42075 7.80632C4.03255 6.81857 2.98771 5.18878 3.4355 3.21328C3.83353 1.48472 5.42567 0.200649 7.26658 0.250036C9.05773 0.299424 10.6001 1.63288 10.8986 3.36145C11.1972 5.38633 10.1523 6.96673 7.86363 7.75693C10.9484 8.44835 12.64 10.3251 12.8888 13.3871C13.4859 13.3871 14.0829 13.3871 14.68 13.3871C14.9785 10.3251 16.6204 8.44835 19.7051 7.75693C17.3169 6.76918 16.3218 5.13939 16.7199 3.1639C17.1179 1.38595 18.7598 0.151261 20.6007 0.200649C22.3919 0.250036 23.9342 1.63288 24.183 3.36145C24.4815 5.38633 23.3869 6.96673 21.148 7.70754C24.2328 8.39896 25.9244 10.2757 26.2229 13.3377C26.5215 13.3377 26.7702 13.3871 27.1185 13.3871C27.1185 14.3748 27.019 15.3626 27.1185 16.3503C27.218 17.3381 26.8697 17.8814 26.0737 18.4246C23.3869 20.2026 20.75 22.1287 18.0632 23.956C17.715 24.2029 17.6155 24.4005 17.6155 24.845C17.6652 26.5242 17.6155 28.1539 17.6155 29.8825C15.1277 30.7715 12.5903 31.6111 10.0031 32.5ZM11.9435 29.8331C13.0878 29.438 14.1327 29.0923 15.2273 28.7466C15.6253 28.6478 15.7745 28.4503 15.7248 28.0552C15.675 26.6723 15.7248 25.3389 15.7248 23.956C15.7248 23.5115 15.8741 23.2646 16.2223 23.0176C18.9091 21.1903 21.5958 19.2642 24.382 17.4369C25.2279 16.8936 25.3771 16.2516 25.1781 15.3626C17.6155 15.3626 10.0528 15.3626 2.49017 15.3626C2.29115 16.2516 2.49017 16.8936 3.28624 17.4369C6.02272 19.2642 8.70945 21.1903 11.4459 23.067C11.7942 23.314 11.9435 23.5609 11.9435 24.0054C11.8937 25.9315 11.9435 27.8576 11.9435 29.8331ZM3.38575 13.4365C5.92321 13.4365 8.41092 13.4365 10.9484 13.4365C10.9484 12.0536 10.3016 11.0165 9.15724 10.2757C7.86363 9.48549 6.52026 9.48549 5.22665 10.2263C4.03255 10.9671 3.4355 12.0042 3.38575 13.4365ZM16.7199 13.4365C19.2573 13.4365 21.7451 13.4365 24.2825 13.4365C24.2825 12.0536 23.6357 10.9671 22.4914 10.2757C21.1978 9.48549 19.8046 9.48549 18.4613 10.2757C17.3169 10.9671 16.7199 12.0536 16.7199 13.4365ZM9.05773 4.00348C9.05773 2.96635 8.21191 2.12676 7.16707 2.12676C6.12223 2.12676 5.27641 2.96635 5.32616 4.05287C5.32616 5.09001 6.17198 5.92959 7.21682 5.92959C8.21191 5.8802 9.05773 5.04062 9.05773 4.00348ZM22.3919 4.05287C22.3919 3.01573 21.546 2.17615 20.5012 2.17615C19.4564 2.17615 18.6105 3.01573 18.6105 4.05287C18.6105 5.09001 19.4564 5.92959 20.5012 5.92959C21.4963 5.92959 22.3421 5.09001 22.3919 4.05287Z"
                                                fill="currentColor" />
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>MyHub Management</h4>
                                    <p>Your central hub for stress-free airport transfer operations and full dispatching
                                        control.</p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Right side image/illustration remains unchanged */}
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/choose-5.png" alt="" className="w-100 zq_h3_choose-img-inner"/>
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
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Apps work in any language, in any location</h4>
                                    <p>Precise maps, Card, terminal, MTN, and cash payments, Order status notifications
                                        and real-time tracking, In-app chat for secure communication, Discount coupons &
                                        loyalty programs, API integrations for Calendar Sync or Flight Tracking,
                                        Ride-scheduling, Multiple drop-offs, 50+ service types to choose from.</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn all the benefits</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/Airport-transfer-1.png" alt=""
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
        <section className="zq_h3_choose-area pt-95 pb-10" dir="rtl">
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
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Apps work in any language, in any location</h4>
                                    <p>Keep your drivers busy and satisfied with their earnings with Driver apps for iOS
                                        and Android. Ensure fair order distribution and driver satisfaction with emaa’s
                                        smart order distribution algorithm.

                                        Advanced in-app navigation: traffic updates and route optimization
                                        Smart order distribution and flexible order acceptance
                                        Effortless document registration in any country
                                        Transparent and easy financial operations
                                        Secure in-app communication with customers
                                        Stable app performance</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn all the benefits</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/Airport-transfer-2.png" alt=""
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
                            <h2 className="zq_h3_section-title mb-40">Operator app</h2>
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
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Apps work in any language, in any location</h4>
                                    <p>Cloud-based dispatch system. Provide quick service by collecting all orders made
                                        by phone and via messengers on one dashboard.

                                        Accessible from your phone, tablet, laptop, or desktop computer
                                        PBX integration for automatically filling in customer's details when they are
                                        calling the VOIP
                                        Heat map and clusters to see all drivers in real-time and analyze their workload
                                        Manual control to handle issues directly</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn all the benefits</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/Airport-transfer-3.png" alt=""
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
        <section className="zq_h3_choose-area pt-95 pb-10" dir="rtl">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_h3_section-area">
                            <h2 className="zq_h3_section-title mb-40">Web app</h2>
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
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Apps work in any language, in any location</h4>
                                    <p>Let your taxi booking service be at hand regardless of Wi-Fi availability.
                                        Partner with other airport businesses, kiosks, and flight operators to allow
                                        booking a taxi with no app installation.

                                        Make your services available to Huawei, Windows Phone, and laptop users
                                        Include users with slow internet speeds
                                        Let customers view driver and vehicle details, track order status, and leave
                                        comments directly on the screen
                                        Allows cash and terminal payments, with cashless payments coming soon</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn all the benefits</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/Airport-transfer-4.png" alt=""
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
                            <h2 className="zq_h3_section-title mb-40">My hub (management panel)</h2>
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
                                        </g>
                                    </svg>
                                </div>
                                <div className="zq_h3_choose-content-item-info">
                                    <h4>Apps work in any language, in any location</h4>
                                    <p>Easily manage drivers and operators, set up referral and discount programs, and
                                        analyze the effectiveness of your airport transfer business.

                                        Analyze business performance, manage drivers, and delegate tasks to operators,
                                        accountants, and marketers
                                        Set up fixed zones to charge set prices for traveling between zones
                                        Create promotion campaigns with discount coupons and flexible referral programs
                                        Manage driver plans and account balances and create financial reports</p>
                                </div>
                            </div>
                            <div className="zq_h3_choose-content-bottom pt-20">
                                <Link href="#" className="zq_theme-btn">Learn all the benefits</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_h3_choose-img ml-45 mt-40 mt-lg-0">
                            <img src="assets/images/choose/Airport-transfer-5.png" alt=""
                                className="w-100 zq_h3_choose-img-inner"/>
                            <img src="assets/images/choose/h3_shape-1.png" alt="" className="zq_h3_choose-img-shape-1"/>
                            <img src="assets/images/choose/h3_shape-2.png" alt="" className="zq_h3_choose-img-shape-2"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* choose area end */}



{/* ===== Professional Comparison Section Start ===== */}
<section
  className="landing-content grid margin-bottom"
  style={{
    padding: "100px 0",
    background: "linear-gradient(135deg, #050505 0%, #050505 100%)",
  }}
>
  <div className="container">
    <div className="row justify-content-center mb-60">
      <div className="col-lg-8">
        <div className="text-center mb-30">
          <span
            className="sub-title"
            style={{
              display: "inline-block",
              color: "#f55905",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
              marginBottom: "15px",
            }}
          >
            Feature Comparison
          </span>

          <h2
            style={{
              fontSize: "2.8rem",
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: "20px",
              lineHeight: 1.2,
            }}
          >
            Emaa vs Traditional Airport Transfer Software
          </h2>

          <p
            style={{
              fontSize: "1.05rem",
              color: "#ffffffb4",
              lineHeight: 1.8,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Experience the difference with Emaa's advanced features, reliability, and seamless
            integration designed for modern transportation businesses.
          </p>
        </div>
      </div>
    </div>

    {/* Comparison Table */}
    <div className="row justify-content-center">
      <div className="col-12">
        <div
          style={{
            background: "rgb(19, 19, 19)",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
            overflowX: "auto",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  background: "linear-gradient(135deg, #7f2e03 0%, #f55905 100%)",
                  color: "white",
                }}
              >
                <th
                  style={{
                    padding: "20px 24px",
                    textAlign: "left",
                    fontWeight: 600,
                    fontSize: "15px",
                  }}
                >
                  Features
                </th>
                <th
                  style={{
                    padding: "20px 24px",
                    textAlign: "center",
                    fontWeight: 600,
                    fontSize: "15px",
                  }}
                >
                  Traditional Airport Software
                </th>
                <th
                  style={{
                    padding: "20px 24px",
                    textAlign: "center",
                    fontWeight: 600,
                    fontSize: "15px",
                  }}
                >
                  Emaa Platform
                </th>
              </tr>
            </thead>

            <tbody>
              <tr style={{ borderBottom: "1px solid #09090a" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Time to Launch
                </td>
                <td style={{ padding: "18px 24px", textAlign: "center", color: "#ffffff" }}>
                  5-12 weeks
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  3-5 weeks ⚡
                </td>
              </tr>

              <tr
                style={{
                  borderBottom: "1px solid #e2e8f0",
                  background: "rgb(19, 19, 19)",
                }}
              >
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Developer Required
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#dc2626",
                    fontWeight: 600,
                  }}
                >
                  ✅ Yes
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  ❌ No
                </td>
              </tr>

              <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Free Trial Available
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#dc2626",
                    fontWeight: 600,
                  }}
                >
                  ❌ No
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  ✅ Yes
                </td>
              </tr>

              <tr
                style={{
                  borderBottom: "1px solid #e2e8f0",
                  background: "rgb(19, 19, 19)",
                }}
              >
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Payment Gateways
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#f59e0b",
                  }}
                >
                  Extra Cost
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  ✅ Built-in
                </td>
              </tr>

              <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  System Stability
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#dc2626",
                    fontWeight: 600,
                  }}
                >
                  Unstable
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  99.98% Uptime
                </td>
              </tr>

              <tr
                style={{
                  borderBottom: "1px solid #e2e8f0",
                  background: "rgb(19, 19, 19)",
                }}
              >
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  App Maintenance & Updates
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#f59e0b",
                  }}
                >
                  Extra Cost
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  ✅ Included
                </td>
              </tr>

              <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Maps & Location Services
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#f59e0b",
                  }}
                >
                  Extra Cost
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  Unlimited Free
                </td>
              </tr>

              <tr
                style={{
                  borderBottom: "1px solid #e2e8f0",
                  background: "rgb(19, 19, 19)",
                }}
              >
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  API Integrations
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#f59e0b",
                  }}
                >
                  Rarely Available
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  ✅ Full Support
                </td>
              </tr>

              <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Technical Support
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#f59e0b",
                  }}
                >
                  Limited Support
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  24/7 Available
                </td>
              </tr>

              <tr style={{ background: "#f559059a" }}>
                <td style={{ padding: "18px 24px", fontWeight: 600, color: "#ffffff" }}>
                  Cost Efficiency
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#ececec",
                    fontWeight: 600,
                  }}
                >
                  💰 Hidden Costs
                </td>
                <td
                  style={{
                    padding: "18px 24px",
                    textAlign: "center",
                    color: "#10b981",
                    fontWeight: 600,
                  }}
                >
                  💵 Transparent
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="row justify-content-center mt-60">
      <div className="col-lg-6">
        <div
          style={{
            background: "#F6F6F6",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 5px 20px rgba(0,0,0,0.653)",
            borderLeft: "4px solid #f55905",
          }}
        >
          <p style={{ color: "#718096", fontSize: "16px", marginBottom: "20px" }}>
            Ready to transform your transportation business?
          </p>

          <Link
            href="#"
            className="zq_theme-btn"
            style={{
              display: "inline-block",
              padding: "14px 40px",
              background: "linear-gradient(135deg, #b74000 0%, #f55905 100%)",
              color: "white",
              textDecoration: "none",
              borderRadius: "6px",
              fontWeight: 600,
              transition: "all 0.3s ease",
              border: "none",
              cursor: "pointer",
            }}
          >
            Start Your Free Trial Now
          </Link>
        </div>
      </div>
    </div>
  </div>
</section>
{/* ===== Professional Comparison Section End ====== */}


        {/* start: Testimonial Section */}
        <section className="tj-testimonial-section-2 section-gap overflow-hidden section-separator">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="sec-heading style-2 sec-heading-centered">
                            <span className="sub-title tj-fade-anim"><span>//</span>Success Stories</span>
                            <h2 className="sec-title tj-split-text-5">Used by 400+ businesses <span>all over the
                                    world</span></h2>
                            <p className="tj-fade-anim">Here’s what our partners say about why they chose emaa</p>
                            <Link href="#" className="zq_theme-btn mt-3">Book a call</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="testimonial-wrapper testimonial-wrapper-2 tj-fade-anim" data-delay="0.5">
                            <div className="testimonial_slider_2 swiper swiper-container">
                                <div className="swiper-wrapper">
                                    {/* Slide 1 */}
                                    <div className="swiper-slide">
                                        <div className="testimonial_item_3">
                                            <div className="testimonial_header">
                                                <ul className="author_avatar_wrapper">
                                                    <li><i className="tji-quote"></i></li>
                                                    <li className="author_avatar">
                                                        <img src="./assets/images/testimonial/client-1.webp" alt=""/>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="testimonial_content">
                                                <div className="desc">
                                                    <p>“8 years non-stop outstanding experience with emaa team/platform
                                                        , You can start the app with your localization in less than a
                                                        few days. I love how efficient the technology.”</p>
                                                </div>
                                                <div className="author_info">
                                                    <h5 className="name">Waleed F.</h5>
                                                    <span className="designation">Founder</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Slide 2 */}
                                    <div className="swiper-slide">
                                        <div className="testimonial_item_3">
                                            <div className="testimonial_header">
                                                <ul className="author_avatar_wrapper">
                                                    <li><i className="tji-quote"></i></li>
                                                    <li className="author_avatar">
                                                        <img src="./assets/images/testimonial/client-2.webp" alt=""/>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="testimonial_content">
                                                <div className="desc">
                                                    <p>“The game-changing technology that helped us give #1 service. The
                                                        amount of traffic the app can handle and organize allowed our
                                                        company to grow in a way we couldn't without the app!”</p>
                                                </div>
                                                <div className="author_info">
                                                    <h5 className="name">Brandy G.</h5>
                                                    <span className="designation">Vice President</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Slide 3 */}
                                    <div className="swiper-slide">
                                        <div className="testimonial_item_3">
                                            <div className="testimonial_header">
                                                <ul className="author_avatar_wrapper">
                                                    <li><i className="tji-quote"></i></li>
                                                    <li className="author_avatar">
                                                        <img src="./assets/images/testimonial/client-3.webp" alt=""/>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="testimonial_content">
                                                <div className="desc">
                                                    <p>“We have been in expansion thanks to emaa's capacities. I am very
                                                        satisfied with emaa, admin dashboard and user experience for
                                                        customers and drivers. emaa is always innovating and improving.”
                                                    </p>
                                                </div>
                                                <div className="author_info">
                                                    <h5 className="name">Abel A.</h5>
                                                    <span className="designation">Executive</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Slide 4 */}
                                    <div className="swiper-slide">
                                        <div className="testimonial_item_3">
                                            <div className="testimonial_header">
                                                <ul className="author_avatar_wrapper">
                                                    <li><i className="tji-quote"></i></li>
                                                    <li className="author_avatar">
                                                        <img src="./assets/images/testimonial/client-4.webp" alt=""/>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="testimonial_content">
                                                <div className="desc">
                                                    <p>“emaa enabled me to establish a very competent app for
                                                        ride-hailing. Very stable ride-hailing app with full
                                                        functionalities and brand customization to your local
                                                        requirements.”</p>
                                                </div>
                                                <div className="author_info">
                                                    <h5 className="name">Harith M.</h5>
                                                    <span className="designation">CEO</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Slide 5 */}
                                    <div className="swiper-slide">
                                        <div className="testimonial_item_3">
                                            <div className="testimonial_header">
                                                <ul className="author_avatar_wrapper">
                                                    <li><i className="tji-quote"></i></li>
                                                    <li className="author_avatar">
                                                        <img src="./assets/images/testimonial/client-5.webp" alt=""/>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="testimonial_content">
                                                <div className="desc">
                                                    <p>“I made a list of features I wanted and emaa had most of them -
                                                        and definitely had more than the others. I wanted to be able to
                                                        compete with other app-based car services such as Uber and have
                                                        an easy. ”</p>
                                                </div>
                                                <div className="author_info">
                                                    <h5 className="name">Cheri U.</h5>
                                                    <span className="designation">CEO</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="swiper-pagination-area"></div>
                            </div>
                            <div className="testimonial-navigation d-none d-md-inline-flex">
                                <div className="slider-prev" role="button">
                                    <span className="anim-icon">
                                        <i className="tji-arrow-left-3"></i>
                                        <i className="tji-arrow-left-3"></i>
                                    </span>
                                </div>
                                <div className="slider-next" role="button">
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
        </section>

        {/* end: Testimonial Section */}
        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>Start today</span>
                                <h2>Book a demo to see emaa for Airport Transfer in action.</h2>
                                <p>Get access to a free product demo. Explore the capabilities of emaa solution and see
                                    if it’s a good fit for your business.</p>
                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Book a demo</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <picture className="driver-app-bottom__image">
                                <img src="assets/images/blog/blog-2.png" alt="emaa demo hero" className="w-100"/>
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