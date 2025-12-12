"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function emaaVsMoovs() {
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
                    <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                        strokeLinejoin="round" />
                    <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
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
                <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                  strokeLinejoin="round" />
                <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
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
                                <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                                    strokeLinejoin="round" />
                                <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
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


    <main id="primary" className="site-main">

        {/* start: Banner Section */}
        <section className="tj-banner-section fix">
            <div className="hero-bg" data-bg-image="assets/images/hero/hero-bg.webp"></div>
            <div className="container">
                <div className="row">
                    <div className="col-xxl-6 col-xl-5 col-lg-6">
                        <div className="banner-content">
                            <span className="sub-title tj-fade-anim" data-duration="0.5">[ Transforming Ideas ]</span>
                            <h1 className="banner-title tj-split-text-4">Emaa
                                <span>vs.</span> Moovs
                            </h1>
                            <p>Emaa is a set of white-label apps required for ride-hailing businesses to scale fast and
                                become market leaders.</p>
                            <div className="btn-area tj-fade-anim" data-delay=".6">
                                <Link className="tj-primary-btn" href="/features">
                                    <span className="btn-text"><span>Explore Services</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                                <Link className="number" href="tel:1888333-8181"><i className="tji-phone-2"></i><span>++1 (302) 466-5644</span></Link>
                            </div>
                            <div className="list-area one tj-fade-anim" data-delay=".6" data-duration="1"
                                data-direction="left">
                                <ul className="list-style-1">
                                    <li><span><i className="tji-check"></i></span>Innovate Smarter</li>
                                    <li><span><i className="tji-check"></i></span>Technology Simplified</li>
                                </ul>
                            </div>

                            {/* Emaa vs Moovs Comparison */}
                            <div className="tj-fade-anim" data-delay="0.8" style={{marginTop: "30px"}}>
                                <h5>Emaa vs. Moovs</h5>
                                <p><strong>Emaa:</strong> A set of white-label apps required for ride-hailing businesses
                                    to scale fast and become market leaders.</p>
                                <p><strong>Try Emaa for free:</strong> Demo version of the apps. Play around and test
                                    features—you can’t break anything.</p>
                                <p><strong>Overall Rating:</strong> Emaa (11) 4.7 ★ | Moovs (3)</p>
                            </div>

                        </div>
                    </div>
                    <div className="col-xxl-6 col-xl-7 col-lg-6">
                        <div className="banner-img-area">
                            <div className="banner-img tj-fade-anim" data-delay="0.3" data-direction="right">
                                <img src="assets/images/hero/hero-img.png" alt="Image"/>
                            </div>
                            <div className="trusted tj-bounce tj-fade-anim" data-delay="1" data-direction="left">
                                <span className="icon"><i className="tji-shield"></i></span>
                                <span className="text">Trusted by 800+ Tech Giants.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="banner-scroll tj-fade-anim" data-delay="1.2" data-direction="top">
                <Link href="#client" className="scroll-down">
                    <span className="text">Scroll Down</span>
                    <span className="icon"><i className="tji-arrow-down-2"></i></span>
                </Link>
            </div>
        </section>
        {/* end: Banner Section */}

        {/* start: Service Section */}
        <section className="tj-service-section section-gap">
            <div className="container">
                <div className="row rg-30" style={{justifyContent: "center"}}>

                    {/* Emaa Platform Service */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-computer"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/features">Emaa Ride-Hailing Platform</Link></h4>
                                    <p className="desc">
                                        A white-label ride-hailing platform built to scale. Emaa handles millions of
                                        daily orders, supports unlimited drivers and fleets with no extra fees, and
                                        offers full global localization across 70+ languages and map providers.
                                    </p>
                                    <Link className="tj-text-btn" href="/features">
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

                    {/* Emaa Fleet & Operations Service */}
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-cloud"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="/features">Fleet & Operations Management</Link>
                                    </h4>
                                    <p className="desc">
                                        Emaa provides a comprehensive solution for managing drivers, fleets, and
                                        bookings. Simplify operations, reduce manual tasks, and efficiently assign
                                        trips, ensuring seamless ride-hailing experiences for your customers.
                                    </p>
                                    <Link className="tj-text-btn" href="/features">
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

                </div>
            </div>
        </section>
        {/* end: Service Section */}


        <div className="cmp-container">
            <div className="cmp-header">
                <h1 className="cmp-title">ServiceX vs. CompetitorY</h1>
                <p className="cmp-subtitle">Compare Main Features</p>
            </div>

            <div className="cmp-info-note">
                <strong>Note:</strong> Information is taken from official websites and app stores as of December 2025.
            </div>

            <div className="cmp-table-wrapper">
                <table className="cmp-table">
                    <thead>
                        <tr>
                            <th>Feature</th>
                            <th>ServiceX</th>
                            <th>CompetitorY</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Region Coverage
                                </div>
                            </td>
                            <td>All over the world</td>
                            <td>USA & Canada only</td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Demo Availability
                                </div>
                            </td>
                            <td><span className="cmp-check-icon">✓</span></td>
                            <td><span className="cmp-check-icon">✓</span></td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Free Version
                                </div>
                            </td>
                            <td>
                                <span className="cmp-badge">1000 trips/month</span>
                                <div style={{marginTop: "5px", fontSize: "0.9rem", color: "#999"}}>No limitations on
                                    companies</div>
                            </td>
                            <td>
                                <span className="cmp-badge">10 rides/month</span>
                                <div style={{marginTop: "5px", fontSize: "0.9rem", color: "#999"}}>1 user included</div>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Admin Panel
                                </div>
                            </td>
                            <td><span className="cmp-check-icon">✓</span></td>
                            <td><span className="cmp-check-icon">✓</span></td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Mobile Apps (iOS & Android)
                                </div>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li>Passenger App</li>
                                    <li>Driver App</li>
                                    <li>Delivery App</li>
                                </ul>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li style={{color: "#ff4444"}}>Passenger App (Coming Soon)</li>
                                    <li>Driver App</li>
                                </ul>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Custom Branding
                                </div>
                            </td>
                            <td>
                                <span className="cmp-check-icon">✓</span>
                                <div style={{marginTop: "5px", fontSize: "0.9rem", color: "#00ff88"}}>Free in all apps</div>
                            </td>
                            <td><span className="cmp-question-icon">?</span></td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Pricing Model
                                </div>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li>Dynamic pricing</li>
                                    <li>Surge pricing</li>
                                    <li>Fixed zone pricing</li>
                                </ul>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li>Fixed pricing</li>
                                    <li>Dynamic (paid plans only)</li>
                                </ul>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Analytics & Reports
                                </div>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li>AI-powered dashboard</li>
                                    <li>Real-time heat maps</li>
                                    <li>Google Analytics integration</li>
                                </ul>
                            </td>
                            <td>
                                <ul className="cmp-list">
                                    <li>Trend dashboards</li>
                                    <li>Built-in CRM</li>
                                </ul>
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    24/7 Support
                                </div>
                            </td>
                            <td><span className="cmp-check-icon">✓</span> All plans</td>
                            <td>Enterprise only</td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Payment Gateways
                                </div>
                            </td>
                            <td>
                                <strong style={{color: "#00ff88"}}>20+</strong>
                                <div style={{marginTop: "5px", fontSize: "0.9rem", color: "#999"}}>Custom integration
                                    available</div>
                            </td>
                            <td>1 gateway</td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    Localization
                                </div>
                            </td>
                            <td><strong style={{color: "#00ff88"}}>70+ languages</strong></td>
                            <td>English only</td>
                        </tr>

                        <tr>
                            <td>
                                <div className="cmp-feature-name">
                                    <span className="cmp-feature-icon"></span>
                                    System Stability
                                </div>
                            </td>
                            <td>
                                <strong style={{color: "#00ff88"}}>99.98% uptime</strong>
                                <div style={{marginTop: "5px", fontSize: "0.9rem", color: "#999"}}>Processes 2M+ orders daily
                                </div>
                            </td>
                            <td><span className="cmp-question-icon">?</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="cmp-cta-section">
                <div className="cmp-cta-content">
                    <h2 className="cmp-cta-title">Ready to Get Started?</h2>
                    <p className="cmp-cta-text">Discover if ServiceX is the right solution for your business needs</p>
                    <Link href="#" className="cmp-cta-button">Book a Free Demo</Link>
                </div>
            </div>
        </div>

        <div className="decision-container">
            <div className="decision-hero">
                <h1 className="decision-hero-title">Think Twice,<br/>Choose Wisely</h1>
                <p className="decision-hero-subtitle">Find the perfect solution that matches your business needs</p>
            </div>

            <div className="decision-grid">
                {/* Card 1: Featured Solution */}
                <div className="decision-card decision-card--featured">
                    <div className="decision-card-header">
                        <span className="decision-card-badge">✦ Recommended</span>
                        <h2 className="decision-card-title">ServiceX</h2>
                        <p className="decision-card-subtitle">Enterprise-grade mobility platform</p>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">1</span>
                            You are...
                        </div>
                        <div className="decision-section-content">
                            <p>A <span className="decision-highlight">ride-hailing or mobility company</span> aiming to
                                automate operations, scale to unlimited rides per month, and expand into services like
                                delivery.</p>
                        </div>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">2</span>
                            You need...
                        </div>
                        <div className="decision-section-content">
                            <p>A new customer stream to grow your ride-hailing business beyond calls and website
                                bookings.</p>
                            <p>Tools to <span className="decision-highlight">automate dispatch</span>, attract mobile-first
                                customers and drivers, and increase ride volume per user.</p>
                        </div>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">3</span>
                            You'd like to have...
                        </div>
                        <div className="decision-section-content">
                            <p>Branded apps launched on <span className="decision-highlight">Google Play and App
                                    Store</span> with strong visibility from day one.</p>
                            <p>Reliable, secure software that's updated and improved every month at no extra cost.</p>
                        </div>
                    </div>

                    <div className="decision-card-cta">
                        <Link href="#" className="decision-btn">Try ServiceX for Free</Link>
                        <div className="decision-btn-note">
                            It's a demo version of the apps.<br/>
                            Play around and test the features: you can't break anything.
                        </div>
                    </div>
                </div>

                {/* Card 2: Alternative Solution */}
                <div className="decision-card">
                    <div className="decision-card-header">
                        <h2 className="decision-card-title">CompetitorY</h2>
                        <p className="decision-card-subtitle">Fleet management solution</p>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">1</span>
                            You are...
                        </div>
                        <div className="decision-section-content">
                            <p>A <span className="decision-highlight">fleet-based chauffeur, limo, or bus company</span>
                                looking to simplify bookings, dispatch, and customer management, with limited in-house
                                tech or staff.</p>
                        </div>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">2</span>
                            You need...
                        </div>
                        <div className="decision-section-content">
                            <p>A user-friendly dispatch system with core features that reduce manual operator work,
                                automate workflows, and let you assign or "farm out" trips to affiliate partners when
                                your own fleet is unavailable.</p>
                        </div>
                    </div>

                    <div className="decision-section">
                        <div className="decision-section-label">
                            <span className="decision-section-icon">3</span>
                            You'd like to have...
                        </div>
                        <div className="decision-section-content">
                            <p>A no-friction start with a <span className="decision-highlight">basic free plan</span>,
                                subscription pricing, and optional add-ons.</p>
                            <p>Flexibility to handle overflow jobs, plus tools that help modernize operations — and a
                                system that works in English only is enough for you.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="decision-mobile-note">
                <strong>💡 Still not sure?</strong><br/>
                Compare detailed features in the table above to make an informed decision.
            </div>
        </div>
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

        {/* about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/vs-moovs-1.png" alt="Emaa Platform"/>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Our Story</span>
                                <h2 className="zq_section-title mb-30">Scale Your Business Indefinitely with Emaa</h2>
                                <p className="zq_section-text mb-15">
                                    Emaa processes over 2 million orders daily with 99% uptime. Unlike most platforms
                                    that limit daily operations to 10,000 trips, Emaa has no limits. Our intelligent
                                    systems automatically connect additional modules to handle sudden spikes in demand,
                                    ensuring your business runs smoothly under any situation.
                                </p>
                                <p className="zq_section-text mb-40">
                                    No matter how large your business grows or where you plan to expand, Emaa provides
                                    the technology, resources, maps, and languages to support global scaling, making it
                                    the ultimate solution for ambitious ride-hailing companies.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="/features" className="zq_theme-btn">Know More</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* about area end */}


        {/* about area start */}
        <section className="zq_inner_about-area pt-95 pb-100" dir="rtl">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/vs-moovs-2.png" alt="Emaa Updates"/>
                        </div>
                    </div>

                    <div className="col-lg-6" dir="ltr">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Stay Updated</span>
                                <h2 className="zq_section-title mb-30">Get Updates Every Month for Free</h2>
                                <p className="zq_section-text mb-15">
                                    At Emaa, we never stop improving our features and adding new ones. All apps are
                                    updated every month, ensuring you always have the latest tools and functionalities
                                    to grow your ride-hailing business.
                                </p>
                                <p className="zq_section-text mb-40">
                                    You receive these updates for free, keeping your operations smooth, secure, and
                                    competitive without any extra cost or effort.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="/features" className="zq_theme-btn">Learn More</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* about area end */}

        {/* about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/vs-moovs-4.png" alt="Emaa 24/7 Support"/>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Customer Support</span>
                                <h2 className="zq_section-title mb-30">Experience Superior 24/7 Support</h2>
                                <p className="zq_section-text mb-15">
                                    Our dedicated support team at Emaa is always ready to assist you with any issues and
                                    answer all your questions. We provide a rare, reliable level of support in the
                                    ride-hailing tech platform industry.
                                </p>
                                <p className="zq_section-text mb-40">
                                    Whether it’s troubleshooting, guidance, or best practices, our experts are available
                                    around the clock to ensure your operations run smoothly and efficiently.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="/contact" className="zq_theme-btn">Contact Support</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* about area end */}

        {/* about area start */}
        <section className="zq_inner_about-area pt-95 pb-100" dir="rtl">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/vs-moovs-5.png" alt="Emaa App Store Optimization"/>
                        </div>
                    </div>

                    <div className="col-lg-6" dir="ltr">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">App Launch & Marketing</span>
                                <h2 className="zq_section-title mb-30">Get Your Apps to the Top of App Stores</h2>
                                <p className="zq_section-text mb-15">
                                    With every Emaa purchase, you receive a starter pack of App Store Optimization (ASO)
                                    as part of our launch and growth support package.
                                </p>
                                <p className="zq_section-text mb-40">
                                    Our marketing experts are ready to help you with advanced ASO, ad creation,
                                    targeting, social media marketing, and any strategies you wish to implement. No time
                                    for marketing? No problem, we’ve got you covered.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="/contact" className="zq_theme-btn">Get Started</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* about area end */}

        {/* about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/vs-moovs-6.png" alt="Emaa Expertise"/>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Our Expertise</span>
                                <h2 className="zq_section-title mb-30">Benefit from Our Experience</h2>
                                <p className="zq_section-text mb-15">
                                    Emaa has been in the ride-hailing industry for over 12 years. We’ve witnessed taxi
                                    companies succeed and fail, learned alongside our clients, and passionately
                                    collected best practices over the years.
                                </p>
                                <p className="zq_section-text mb-40">
                                    When you use Emaa’s platform, you gain a dedicated and experienced partner. We are
                                    directly invested in your success, as our business model depends on your growth and
                                    achievements.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="/contact" className="zq_theme-btn">Learn More</Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        {/* about area end */}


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
                                <span className="sub-title"><span>//</span>Start Today</span>
                                <h2>Smarter tools, stronger brand, faster growth with Emaa.</h2>
                                <p>Try Emaa for free! It’s a demo version of the apps. Play around and test all features
                                    to see your business in action. Explore My Hub with a 14-day free trial or request a
                                    personalized demo for a guided walkthrough tailored to your business needs.</p>
                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="sign-up">
                                        <span className="btn-text"><span>Sign up now</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                    <Link className="tj-text-btn" href="#" target="_blank" rel="noreferrer">
                                        <span className="btn-inner">
                                            <span className="btn-text"><span>Request a personal free demo</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <picture className="driver-app-bottom__image">
                                <img src="assets/images/blog/blog-2.png" alt="Emaa apps hero" className="w-100"/>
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
