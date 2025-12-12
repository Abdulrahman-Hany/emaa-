"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function eventDetails() {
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
    <header className="header-area header-2 header-absolute">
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
                                        <span className="btn-text"><span>Try for free</span></span>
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
    <header className="header-area header-2 header-duplicate header-sticky">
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

    <main id="primary" className="site-main" style={{overflow: "hidden"}}>
        <div className="top-space-125"></div>

        {/* breadcrumb area start */}
        <div className="zq_breadcrumb-area">
            <div className="zq_breadcrumb-wrap">
                <img src="assets/images/bg/breadcrumb.png" alt="" className="zq_breadcrumb-img"/>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="zq_breadcrumb-content text-center">
                                <h2 className="zq_breadcrumb-content-title">Portfolio Details</h2>
                                <div className="zq_breadcrumb-content-list">
                                    <Link href="/">Home</Link>
                                    <span>Portfolio Details</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* breadcrumb area start */}
        {/* service details area start */}
        <section className="zq_service_details-area pt-95 pb-80">
            <div className="container">
                <div className="row justify-content-between">
                    <div className="col-xxl-5 col-lg-6">
                        <div className="zq_section-area mb-50">
                            <span className="zq_section-subtitle mb-20">Q&A Session</span>
                            <h2 className="zq_section-title mb-0">The Transportation Alliance (USA) + Emaa</h2>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_section-area mb-50">
                            <p className="zq_section-text mb-20">Join a live webinar on Monday, February 2nd at 12:00 UTC
                                with Natalia Pirtskhalashvili, Head of Business Development at Emaa, hosted by The
                                Transportation Alliance (TTA), a leading non-profit community for mobility companies in
                                the USA.</p>
                            <p className="zq_section-text mb-0">Learn international best practices for solving key
                                transportation industry challenges, including driver shortages, service quality
                                improvement, legacy system modernization, cost reduction, and competition with global
                                mobility players.</p>
                        </div>
                    </div>
                </div>
                <div className="zq_portfolio_details-info mb-50">
                    <div className="zq_portfolio_details-info-item">
                        <span>Speakers:</span>
                        <p>Natalia Pirtskhalashvili, Head of Business.</p>
                    </div>
                    <div className="zq_portfolio_details-info-item">
                        <span>Organizer:</span>
                        <p>The Transportation Alliance (TTA), USA</p>
                    </div>
                    <div className="zq_portfolio_details-info-item">
                        <span>Date & Time:</span>
                        <p>Monday, February 2nd, 12:00 UTC</p>
                    </div>
                    <div className="zq_portfolio_details-info-item">
                        <span>Target Audience:</span>
                        <p>Taxi & ride-hailing business owners, fleet managers.</p>
                    </div>
                    <div className="zq_portfolio_details-info-item">
                        <span>Topics Covered:</span>
                        <p>Driver retention strategies, service quality.</p>
                    </div>
                    <div className="zq_portfolio_details-info-item">
                        <span>Registration:</span>
                        <p>Access details will be shared via email after registration.</p>
                    </div>
                </div>

                <div className="row">
                    <div className="col-12">
                        <div className="zq_service_details-img">
                            <img src="assets/images/blog/blog-3.png" alt="Q&A Session"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* service details area end */}

        {/* service details area start */}
        <section className="zq_service_details_2-area pb-60">
            <div className="container">
                <div className="row justify-content-between">
                    <div className="col-xxl-4 col-lg-5">
                        <div className="zq_section-area mb-40">
                            <span className="zq_section-subtitle mb-20">Discussion Points</span>
                            <h2 className="zq_section-title mb-0">Challenges & Insights</h2>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-7">
                        <div className="zq_section-area mb-25">
                            <p className="zq_section-text mb-20">The session will explore how companies worldwide are
                                addressing driver shortages, improving service consistency, and modernizing legacy
                                dispatch systems.</p>
                            <p className="zq_section-text mb-30">Attendees will also learn strategies for reducing
                                operational costs through software solutions and methods to compete effectively with
                                global mobility players.</p>
                        </div>
                        <div className="zq_service_details_2-list mb-50">
                            <ul>
                                <li><i className="fa-sharp fa-solid fa-check"></i>Understanding global driver retention
                                    strategies</li>
                                <li><i className="fa-sharp fa-solid fa-check"></i>Improving service quality across fleets
                                </li>
                                <li><i className="fa-sharp fa-solid fa-check"></i>Modernizing legacy dispatch and operations
                                </li>
                                <li><i className="fa-sharp fa-solid fa-check"></i>Reducing costs through tech and software
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="row mb-65">
                    <div className="col-md-6">
                        <div className="zq_service_details_2-img mb-30">
                            <img src="assets/images/project/ride-hailing-10.png" alt="Webinar Insight"/>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="zq_service_details_2-img mb-30">
                            <img src="assets/images/project/ride-hailing-5.png" alt="Webinar Video"/>
                            <Link href="#"><i className="fa-sharp fa-solid fa-play"></i></Link>
                        </div>
                    </div>
                </div>
                <div className="row justify-content-between">
                    <div className="col-lg-5">
                        <div className="zq_section-area mb-30">
                            <span className="zq_section-subtitle mb-20">Outcome</span>
                            <h2 className="zq_section-title mb-0">What You Will Gain</h2>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_section-area mb-30">
                            <p className="zq_section-text mb-20">Attendees will receive actionable insights, practical
                                strategies for growth, and access to global best practices in the ride-hailing and
                                mobility industry.</p>
                            <p className="zq_section-text mb-0">Top questions submitted in advance will be answered live,
                                providing a unique opportunity for interaction with Natalia Pirtskhalashvili and TTA
                                experts.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* service details area end */}


        <div className="zq_border-top"></div>

        {/* faq area start */}
        <div className="zq_inner_faq-area pt-100 pb-100">
            <div className="container">
                <div className="row justify-content-between">
                    <div className="col-lg-4">
                        <div className="zq_inner_faq-left mb-40 mb-lg-0">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">FAQ</span>
                                <h2 className="zq_section-title mb-20">Frequently asked
                                    questions</h2>
                                <p className="zq_section-text">Lorem ipsum dolor sit amet consectetur adipiscing vitae
                                    mattis tellus. Nullam quis mattis ligula consectetur.</p>
                            </div>
                            <div className="zq_inner_faq-btn">
                                <Link href="#" className="zq_theme-btn">Contact Now</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-7 col-lg-8">
                        <div className="zq_inner_faq-content">
                            <div className="accordion" id="accordionExample">
                                <div className="accordion-item mb-20">
                                    <h2 className="accordion-header" id="headingOne">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#collapseOne" aria-expanded="true"
                                            aria-controls="collapseOne">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> How can I launch my
                                            own taxi app?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" className="accordion-collapse collapse show"
                                        aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>To launch your taxi app with Emaa, follow our step-by-step guide and get
                                                your branded app running quickly with full support.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item mb-20">
                                    <h2 className="accordion-header" id="headingTwo">
                                        <button className="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseTwo"
                                            aria-expanded="false" aria-controls="collapseTwo">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> In which countries
                                            does Emaa operate?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" className="accordion-collapse collapse"
                                        aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>Emaa operates globally, with partners in 73 countries as of 2024,
                                                supporting local and international mobility businesses.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item mb-20">
                                    <h2 className="accordion-header" id="headingThree">
                                        <button className="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseThree"
                                            aria-expanded="false" aria-controls="collapseThree">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> What other services
                                            can be launched using Emaa?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" className="accordion-collapse collapse"
                                        aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>Emaa supports a variety of transportation services, not just taxis. You
                                                can launch ride-hailing, delivery, shuttle, and other mobility
                                                solutions.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item mb-20">
                                    <h2 className="accordion-header" id="headingFour">
                                        <button className="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseFour"
                                            aria-expanded="false" aria-controls="collapseFour">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> Will I have total
                                            ownership of my data on the Emaa platform?
                                        </button>
                                    </h2>
                                    <div id="collapseFour" className="accordion-collapse collapse"
                                        aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>Yes, all content and materials uploaded to the service remain your
                                                property. Emaa processes your data under strict compliance but does not
                                                claim ownership.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item mb-20">
                                    <h2 className="accordion-header" id="headingFive">
                                        <button className="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseFive"
                                            aria-expanded="false" aria-controls="collapseFive">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> How is my data
                                            protected?
                                        </button>
                                    </h2>
                                    <div id="collapseFive" className="accordion-collapse collapse"
                                        aria-labelledby="headingFive" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>Emaa is PCI DSS compliant and uses encryption, 3DS checks, and trusted
                                                payment gateways to ensure the highest security for user, driver, and
                                                payment data.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header" id="headingSix">
                                        <button className="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseSix"
                                            aria-expanded="false" aria-controls="collapseSix">
                                            <span><i className="fa-sharp fa-solid fa-plus"></i></span> What payment gateways
                                            are integrated with Emaa?
                                        </button>
                                    </h2>
                                    <div id="collapseSix" className="accordion-collapse collapse"
                                        aria-labelledby="headingSix" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p>Over 20 payment gateways are integrated, including Stripe, Checkout.com,
                                                and Bepaid, providing flexible and secure payment options for your
                                                business.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* faq area end */}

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
