"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function launchEvBasedRideService() {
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

    {/*back to top start */}
    <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn">
            <span className="back_to_top_icon"><i className="tji-arrow-up-4"></i></span>
            <span className="back_to_top_text">Scroll Top</span>
        </button>
    </div>
    {/*back to top end */}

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
    {/*end: Search Popup */}

    {/*start: Offcanvas Menu */}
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
    {/*end: Offcanvas Menu */}

    {/*start: Hamburger Menu */}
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
    {/*end: Hamburger Menu */}


    {/*start: Header Area */}
    <header className="header-area header-3 header-absolute">
        <div className="header-bottom">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="header-wrapper">
                            {/*site logo */}
                            <div className="site_logo">
                                <Link className="logo" href="/"><img src="assets/images/logo/logo.png" alt="Logo"/></Link>
                            </div>

                            {/*navigation */}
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

                            {/*header right info */}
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
                                {/*menu bar */}
                                <button className="menu_btn menu_offcanvas d-none d-lg-block">
                                    <span className="cubes">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                </button>
                            </div>

                            {/*menu bar */}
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
    {/*end: Header Area */}

    {/*start: Header Area */}
    <header className="header-area header-3 header-duplicate header-sticky">
        <div className="header-bottom">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="header-wrapper">
                            {/*site logo */}
                            <div className="site_logo">
                                <Link className="logo" href="/"><img src="assets/images/logo/logo.png" alt="Logo"/></Link>
                            </div>

                            {/*navigation */}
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

                            {/*header right info */}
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
                                {/*menu bar */}
                                <button className="menu_btn menu_offcanvas d-none d-lg-block">
                                    <span className="cubes">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                </button>
                            </div>

                            {/*menu bar */}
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
    {/*end: Header Area */}

    {/*end: Header Area */}
    <main id="primary" className="site-main">

        {/*hero area start */}
        <section className="zq_h3_hero-area">
            <div className="zq_h3_hero-single">
                <img className="hero-img" src="assets/images/hero/h3_1.png" alt="hero" />

                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xxl-6 col-xl-8 col-lg-10">
                            <div className="zq_h3_hero-content">
                                <h1 className="switch-title">#1 Taxi Software for EV Fleets</h1>
                                <p>Grow revenue with white-label taxi software for electric vehicles, featuring an
                                    advanced dispatch system and Uber-like apps — all under one roof.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*hero area end */}

        {/*start: About Section */}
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
        {/*end: About Section */}
        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>EV Taxi Efficiency
            </span>

            <h2 className="sec-title tj-split-text-3">
                Improve EV taxi efficiency with software that won’t glitch or let you down!
            </h2>

            <p>
                Boost your electric fleet performance with reliable, fast, and scalable EV taxi software designed to
                keep your operations running smoothly — no drops, no delays.
            </p>
        </div>


        <div className="container">
            <div className="row row-gap-5" style={{justifyContent: "center"}}>
                <div className="col-lg-8">
                    <div className="post-details-wrapper">
                        <div className="container">
                            <h2 className="title">Scale your EV ride-hailing service with Emaa</h2>
                            <div className="blog-text">
                                <p>Scale your electric ride-hailing operations with smart automation that reduces costs
                                    and improves efficiency.
                                    Manage all customer and driver activities in one place with powerful systems built
                                    to support high-volume demand.</p>

                                <p>Collect all trip orders from the Customer app, Driver app, call centers, and
                                    messaging channels in a unified dashboard.
                                    Track drivers in real-time, monitor availability, and access full fleet management
                                    from any device.</p>

                                <h3>Operational Excellence for EV Ride-Hailing</h3>
                                <p>Optimize daily operations with advanced algorithms and intelligent tools designed to
                                    boost performance and minimize idle time:</p>

                                <ul className="tj_list">
                                    <li><i className="tji-check-4"></i>Automated order delivery</li>
                                    <li><i className="tji-check-4"></i>Smart route optimization</li>
                                    <li><i className="tji-check-4"></i>Back-to-back driver order assignment</li>
                                    <li><i className="tji-check-4"></i>Priority scheduling based on conditions</li>
                                    <li><i className="tji-check-4"></i>Real-time driver activity tracking</li>
                                    <li><i className="tji-check-4"></i>Fleet accessibility from any device</li>
                                </ul>

                                <h3>Grow Your User & Driver Base</h3>
                                <p>Launch fully branded Customer and Driver apps for iOS and Android with optimized ASO
                                    services included.
                                    Support all payment methods including card, cash, terminals, and 25+ integrated
                                    gateways.
                                    Attract new customers with referral programs, promo codes, and discounts.</p>

                                <ul className="tj_list">
                                    <li><i className="tji-check-4"></i>Branded mobile apps</li>
                                    <li><i className="tji-check-4"></i>Referral & discount programs</li>
                                    <li><i className="tji-check-4"></i>Corporate partnerships (airports, hotels, malls,
                                        etc.)</li>
                                </ul>

                                <h3>High Reliability You Can Trust</h3>
                                <p>Ensure zero missed orders thanks to enterprise-level uptime and system stability.
                                    Emaa processes millions of orders daily with 99.98% uptime, ensuring smooth and
                                    uninterrupted ride-hailing operations.
                                    All apps are maintained and updated for free.</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Future-Ready Solution
            </span>
            <h2 className="sec-title tj-split-text-3">Taxi software designed for the future of transportation.</h2>
            <p>Experience next-generation ride-hailing technology built to help startups and established taxi companies
                scale fast, automate operations, and stay ahead of the market. Try Emaa for free and explore all the
                powerful features your business needs to grow.</p>
        </div>


        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/EV-fleets.png" alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Emaa for EV taxis</span>
                                <h2 className="zq_section-title mb-30">Discover all products built for the future of EV
                                    ride-hailing</h2>
                                <h4 className="mb-15">Customer app</h4>
                                <p className="zq_section-text mb-15">
                                    Become a leading EV taxi service with iOS and Android Customer apps. Use your own
                                    branding
                                    to promote your services and highlight your environmental defaultValues.
                                </p>

                                <ul className="zq_section-text mb-40" style={{listStyle: "none", paddingLeft: "0"}}>
                                    <li>• Card, terminal, Wallet, and cash payments in any location</li>
                                    <li>• Real-time tracking & order status notifications</li>
                                    <li>• In-app chat for secure communication</li>
                                    <li>• Referral & discount programs</li>
                                    <li>• Multiple drop-off points</li>
                                </ul>
                            </div>

                            <div className="zq_inner_about-btn">
                                <Link href="#" className="zq_theme-btn">Know More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Customer App
            </span>
            <h2 className="sec-title tj-split-text-3">
                Boost customer retention and grow your brand with Emaa’s Customer app.
            </h2>
            <p>
                Deliver a seamless booking experience designed to convert first-time riders into loyal customers.
                Emaa’s Customer app helps your EV ride-hailing service scale faster with smooth ordering,
                secure payments, real-time tracking, and in-app features that encourage customers to come back —
                and bring their friends with them.
            </p>
        </div>


        {/*about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/EV-fleets-2.png" alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Driver app</span>
                                <h2 className="zq_section-title mb-30">
                                    Grow your driver base and reduce idle time with Emaa’s Driver app
                                </h2>
                                <p className="zq_section-text mb-15">
                                    Empower your EV drivers with fast, reliable, and user-friendly iOS and Android apps
                                    designed
                                    to optimize ride-hailing operations. Emaa’s smart algorithms ensure drivers get more
                                    orders,
                                    waste less time, and earn more.
                                </p>
                                <p className="zq_section-text mb-40">
                                    Smart order distribution that accounts for EV charging needs, back-to-back orders,
                                    transparent
                                    earnings, effortless document registration, and secure communication — all in one
                                    stable and
                                    high-performance app built for growing fleets.
                                </p>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*about area end */}


        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Driver App
            </span>

            <h2 className="sec-title tj-split-text-3">
                Attract and keep drivers with custom-branded Driver apps for iOS and Android.
            </h2>

            <p>
                With Emaa, you get powerful and stable Driver apps designed to increase driver satisfaction,
                reduce idle time, and ensure smooth EV-friendly operations.
                Smart order distribution, back-to-back rides, transparent earnings, and seamless communication —
                all in one reliable app built to grow your fleet.
            </p>

            <Link className="tj-primary-btn" href="#">
                <span className="btn-text"><span>Try for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>


        {/*about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/EV-fleets-3.png" alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Operator app</span>

                                <h2 className="zq_section-title mb-30">
                                    Streamline order management with Emaa’s Operator app
                                </h2>

                                <p className="zq_section-text mb-15">
                                    Simplify daily operations and reduce processing time with a unified dashboard
                                    that gathers all incoming orders from every channel in one place.
                                    Emaa’s Operator app empowers your team to manage, process, and track orders
                                    with maximum accuracy and minimum effort.
                                </p>

                                <p className="zq_section-text mb-40">
                                    Automate workflows or switch to manual processing when needed, integrate PBX to
                                    auto-fill customer data during calls, monitor driver availability in real time
                                    with heat maps and clusters, and access the system from any device—anytime,
                                    anywhere.
                                </p>
                            </div>

                            <div className="zq_inner_about-btn">
                                <Link href="#" className="zq_theme-btn">Try for free</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*about area end */}


        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Operator App
            </span>

            <h2 className="sec-title tj-split-text-3">
                Stop losing orders & boost operator performance with Emaa.
            </h2>

            <p>
                Improve order accuracy, speed up processing, and distribute rides more efficiently with the Emaa
                Operator App.
                Manage all incoming requests from every channel in one place and give your operators the tools they need
                to
                perform faster and smarter—without missing a single order.
            </p>
        </div>

        {/*about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/EV-fleets-4.png" alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">Web App</span>
                                <h2 className="zq_section-title mb-30">Partner with other businesses effortlessly</h2>
                                <p className="zq_section-text mb-15">
                                    Partner up with other businesses with Web that allows customers to order a service
                                    using just web browsers.
                                </p>
                                <ul className="zq_section-text mb-40">
                                    <li>Allow easy service access with no installation</li>
                                    <li>Have information pre-booked on screen</li>
                                    <li>Stay independent from Google Play and App Store</li>
                                    <li>Make your services available to Huawei, Windows Phone, and laptop users</li>
                                </ul>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="#" className="zq_theme-btn">Know More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*about area end */}


        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Web App
            </span>

            <h2 className="sec-title tj-split-text-3">
                Expand customer base with Web app.
            </h2>

            <p>
                Allow customers to order your services directly through a web browser, with no installation required.
                Make your offerings accessible on any device—Huawei, Windows Phone, or laptop—and reach more users
                effortlessly.
                Try for free and see how your business can grow with the Web App.
            </p>
        </div>

        {/*about area start */}
        <section className="zq_inner_about-area pt-95 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="zq_inner_about-img mr-40 mb-40 mb-lg-0">
                            <img src="assets/images/choose/EV-fleets-5.png" alt=""/>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="zq_inner_about-content ml-45 mr-80">
                            <div className="zq_section-area">
                                <span className="zq_section-subtitle mb-20">My Hub</span>
                                <h2 className="zq_section-title mb-30">Manage your EV taxi business efficiently</h2>
                                <p className="zq_section-text mb-15">
                                    Monitor business performance, manage drivers, and delegate tasks to operators,
                                    accountants, and marketers.
                                </p>
                                <ul className="zq_section-text mb-40">
                                    <li>Set up fixed zones to charge set prices for traveling between zones</li>
                                    <li>Create promotion campaigns with discount coupons and flexible referral programs
                                    </li>
                                    <li>Manage driver plans, account balances, billing details, and financial reports
                                    </li>
                                    <li>Track effectiveness and optimize operations for growth</li>
                                </ul>
                            </div>
                            <div className="zq_inner_about-btn">
                                <Link href="#" className="zq_theme-btn">Know More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*about area end */}


        <div className="container">
            <section className="compare-section">
                <div className="compare-header">
                    <h2>Compare Emaa with other alternatives</h2>
                    <p>
                        Emaa is an all-in-one transportation software that allows you to compete
                        with global ride-hailing players through a complete suite of tools and apps.
                    </p>
                </div>

                <div className="compare-table-wrapper">
                    <table className="compare-table">
                        <thead>
                            <tr>
                                <th></th>
                                <th className="highlight">Emaa White-Label EV Taxi</th>
                                <th>Uber-clone Apps</th>
                                <th>Fleet Dispatch Software</th>
                                <th>Outsourced Dev Team</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="row-title">Time to launch</td>
                                <td className="highlight">4 weeks</td>
                                <td>3-5 weeks</td>
                                <td>4-9 weeks</td>
                                <td>9-12 months</td>
                            </tr>

                            <tr>
                                <td className="row-title">In-house developer required</td>
                                <td className="highlight icon-compare cross"></td>
                                <td className="icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare check"></td>
                            </tr>

                            <tr>
                                <td className="row-title">Hidden payments</td>
                                <td className="highlight icon-compare cross"></td>
                                <td className="icon-compare check"></td>
                                <td>depends on provider</td>
                                <td>ongoing extra payments</td>
                            </tr>

                            <tr>
                                <td className="row-title">Built-in payment gateways</td>
                                <td className="highlight icon-compare check"></td>
                                <td>extra cost</td>
                                <td>extra cost</td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">App updates & maintenance</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td>extra cost</td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">Stability</td>
                                <td className="highlight">99.98% uptime</td>
                                <td>unstable</td>
                                <td>no apps</td>
                                <td>unstable</td>
                            </tr>

                            <tr>
                                <td className="row-title">Your branding</td>
                                <td className="highlight icon-compare check"></td>
                                <td>extra cost</td>
                                <td>no apps</td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">Customer app</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">Driver app</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">Partner web app</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare check"></td>
                                <td>extra cost</td>
                            </tr>

                            <tr>
                                <td className="row-title">App Store launch support</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare cross"></td>
                            </tr>

                            <tr>
                                <td className="row-title">Marketing assistance</td>
                                <td className="highlight icon-compare check"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare cross"></td>
                                <td className="icon-compare cross"></td>
                            </tr>

                            <tr>
                                <td className="row-title">Technical support</td>
                                <td className="highlight icon-compare check"></td>
                                <td>extra cost</td>
                                <td>depends on provider</td>
                                <td>extra cost</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>


        {/*start: Testimonial Section */}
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
                                    {/*Slide 1 */}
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

                                    {/*Slide 2 */}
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

                                    {/*Slide 3 */}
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

                                    {/*Slide 4 */}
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

                                    {/*Slide 5 */}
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
        {/*end: Testimonial Section */}


        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>Start today</span>
                                <h2>Book a live demo to explore the capabilities of Emaa Limo Booking Solution.</h2>
                                <p>Then get access to a free product demo to see it in action. Deliver the VIP taxi
                                    service your customers expect.</p>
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

        {/*start: Cta Section */}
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
        {/*end: Cta Section */}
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
