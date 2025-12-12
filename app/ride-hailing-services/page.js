"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function rideHailingServices() {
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

        {/* start: Hero Slider */}
        <section className="tj-hero-slider-section fix">
            <div className="swiper swiper-container tj-hero-slider">
                <div className="slider_socials tj-fade-anim" data-delay="1" data-direction="left">
                    <span className="label">Follow us:</span>
                    <ul>
                        <li><Link href="https://www.facebook.com/" target="_blank"><i className="tji-facebook"></i></Link></li>
                        <li><Link href="https://www.instagram.com/" target="_blank"><i className="tji-instagram"></i></Link></li>
                        <li><Link href="https://www.linkedin.com/" target="_blank"><i className="tji-linkedin"></i></Link></li>
                        <li><Link href="https://www.linkedin.com/" target="_blank"><i className="tji-x-twitter"></i></Link></li>
                    </ul>
                </div>
                <div className="swiper-wrapper">
                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-1.png"></div>

                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                Automate Your Ride-Hailing
                                            </span>
                                            <h1 className="title">
                                                All-in-One Ride-Hailing Platform
                                            </h1>
                                            <div className="desc">
                                                Launch your taxi operator app, iOS & Android booking apps, and driver
                                                app. Support 40+ service types, from delivery to ambulance.
                                            </div>
                                            <Link className="tj-primary-btn slider_btn" href="/sign-up">
                                                <span className="btn-text"><span>Try Now</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-2.webp"></div>

                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                Expand Your Services
                                            </span>
                                            <h1 className="title">
                                                Work with Any On-Demand Service
                                            </h1>
                                            <div className="desc">
                                                Handle multiple service types easily and offer your customers seamless
                                                booking experiences with a fully integrated platform.
                                            </div>
                                            <Link className="tj-primary-btn slider_btn" href="/sign-up">
                                                <span className="btn-text"><span>Try Now</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-3.png"></div>

                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                Boost Your Business
                                            </span>
                                            <h1 className="title">
                                                Become the Best Car-Hailing Service
                                            </h1>
                                            <div className="desc">
                                                Get the tools to grow your user base, improve driver engagement, and
                                                manage your operations efficiently in one platform.
                                            </div>
                                            <Link className="tj-primary-btn slider_btn" href="/sign-up">
                                                <span className="btn-text"><span>Try Now</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* slider navigation */}
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <div className="slider_navigation tj-fade-anim" data-delay="1.2">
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
        </section>
        {/* end: Hero Slider */}

        {/* end: Hero Slider */}
        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Ride-Hailing Solutions
            </span>
            <h2 className="sec-title tj-split-text-3">
                Get the ride-hailing apps your business needs
            </h2>
            <p>
                At Emaa, we understand exactly what a daring startup—or an established taxi company ready to
                automate—needs to become a market leader.
                Explore the key features every modern ride-hailing service requires.
            </p>
        </div>

        {/* start: Services Section */}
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
                                        Reliable Android & iOS Apps
                                    </span>
                                </button>
                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-2"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>02</span>
                                        Supreme Geocoding
                                    </span>
                                </button>
                                <button className="service_tab_item" data-bs-toggle="tab" data-bs-target="#serviceTab-3"
                                    type="button" role="tab" aria-selected="false">
                                    <span className="button_inner">
                                        <span>03</span>
                                        Diverse Payment Options
                                    </span>
                                </button>

                                <div className="active-bg"></div>
                            </div>

                            <div className="tab-content services_content_wrap">
                                {/* Tab 1 */}
                                <div className="tab-pane fade show active" id="serviceTab-1" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-phone"></i></span>
                                            <h3 className="service_title">
                                                <Link href="/cases-details">Custom Customer & Driver Apps</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Full-cycle development of white-label iOS & Android apps. We handle
                                                testing, app store uploads, and regular updates to keep your clients
                                                happy.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="/cases-details">
                                                <span className="btn-text"><span>Learn More</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image img-reveal-2">
                                            <img src="assets/images/project/ride-hailing-1.png"
                                                alt="Customer & Driver Apps"/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 2 */}
                                <div className="tab-pane fade" id="serviceTab-2" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-cloud"></i></span>
                                            <h3 className="service_title">
                                                <Link href="/cases-details">Supreme Geocoding & Route
                                                    Optimization</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Accurate geocoding ensures optimal routes, precise pick-up points, and
                                                real-time tracking for drivers, customers, and operators.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="/cases-details">
                                                <span className="btn-text"><span>Learn More</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="assets/images/project/ride-hailing-2.png" alt="Geocoding"/>
                                        </div>
                                    </div>
                                </div>

                                {/* Tab 3 */}
                                <div className="tab-pane fade" id="serviceTab-3" role="tabpanel">
                                    <div className="service_content_wrap">
                                        <div className="service_content">
                                            <span className="service_icon"><i className="tji-computer"></i></span>
                                            <h3 className="service_title">
                                                <Link href="/cases-details">Accept Diverse Types of Payments</Link>
                                            </h3>
                                            <div className="service_excerpt">
                                                Enable card payments, cash, and mobile payments for a seamless
                                                experience. Secure, automated billing helps grow your business and
                                                attract investors.
                                            </div>
                                            <Link className="tj-text-btn style-3 service_btn" href="/cases-details">
                                                <span className="btn-text"><span>Learn More</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>
                                        </div>
                                        <div className="service_image">
                                            <img src="assets/images/project/ride-hailing-3.png" alt="Payments"/>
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
                            <Link className="tj-primary-btn" href="/cases">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* end: Services Section */}

        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Ready to Launch
            </span>
            <h2 className="sec-title tj-split-text-3">
                Launch Your Ride-Hailing App with Emaa
            </h2>
            <p>
                Whether you're a bold startup or a traditional taxi company ready to automate, Emaa gives you the tools
                to become a market leader. Explore our key features and see how our platform can drive your business
                forward.
            </p>
            <div className="text-center mt-30">
                <Link className="tj-primary-btn" href="#" target="_blank" rel="noreferrer">
                    <span className="btn-text"><span>Book a Free Demo</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                </Link>
            </div>
        </div>

        {/* start: Services Section */}
        <section className="h3-service-section section-gap-x">
            <div className="h3-service-section-wrap section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <div className="sec-heading style-3 ">
                                <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                                    <i className="tji-subtitle-2"></i>
                                    Explore Services
                                </span>

                                <div className="sec-heading-inner">
                                    <h2 className="sec-title tj-split-text-3">Discover How Emaa Empowers Your Ride-Hailing
                                        Business</h2>
                                    <div className="tj-fade-anim d-none d-md-inline-flex" data-delay=".3">
                                        <Link className="tj-primary-btn" href="/cases">
                                            <span className="btn-text"><span>Explore More</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="h3_services_wrap">
                                <div className="service_list_item is-active tj-fade-anim" data-delay=".2">
                                    <div className="item_count"><span>01</span></div>
                                    <div className="item_content">
                                        <div className="content_inner">
                                            <h3 className="title">
                                                <Link href="/cases-details">Multi-Service Platform</Link>
                                            </h3>
                                            <div className="desc">
                                                Offer diverse services like ride-sharing, delivery, bike-sharing, and
                                                even banking, all in one app to maximize your market reach.
                                            </div>
                                        </div>
                                        <Link className="tj-icon-btn" href="/cases-details">
                                            <i className="tji-arrow-long-right"></i>
                                        </Link>
                                    </div>
                                    <div className="service_reveal_img"
                                        data-bg-image="assets/images/project/ride-hailing-5.png"></div>
                                </div>

                                <div className="service_list_item is-active tj-fade-anim" data-delay=".2">
                                    <div className="item_count"><span>02</span></div>
                                    <div className="item_content">
                                        <div className="content_inner">
                                            <h3 className="title">
                                                <Link href="/cases-details">Smart Billing & Rates</Link>
                                            </h3>
                                            <div className="desc">
                                                Provide transparent ride fares with automated driver commissions and
                                                reliable payouts, keeping both drivers and customers happy.
                                            </div>
                                        </div>
                                        <Link className="tj-icon-btn" href="/cases-details">
                                            <i className="tji-arrow-long-right"></i>
                                        </Link>
                                    </div>
                                    <div className="service_reveal_img"
                                        data-bg-image="assets/images/project/ride-hailing-6.png"></div>
                                </div>

                                <div className="service_list_item is-active tj-fade-anim" data-delay=".2">
                                    <div className="item_count"><span>03</span></div>
                                    <div className="item_content">
                                        <div className="content_inner">
                                            <h3 className="title">
                                                <Link href="/cases-details">In-App Tipping</Link>
                                            </h3>
                                            <div className="desc">
                                                Increase driver satisfaction with one-click tipping options directly in
                                                the iOS and Android apps.
                                            </div>
                                        </div>
                                        <Link className="tj-icon-btn" href="/cases-details">
                                            <i className="tji-arrow-long-right"></i>
                                        </Link>
                                    </div>
                                    <div className="service_reveal_img"
                                        data-bg-image="assets/images/project/ride-hailing-7.png"></div>
                                </div>

                                <div className="service_list_item is-active tj-fade-anim" data-delay=".2">
                                    <div className="item_count"><span>04</span></div>
                                    <div className="item_content">
                                        <div className="content_inner">
                                            <h3 className="title">
                                                <Link href="/cases-details">Promo-Codes & Marketing</Link>
                                            </h3>
                                            <div className="desc">
                                                Boost your customer base with automated promo-codes and marketing
                                                assistance, including App Store optimization.
                                            </div>
                                        </div>
                                        <Link className="tj-icon-btn" href="/cases-details">
                                            <i className="tji-arrow-long-right"></i>
                                        </Link>
                                    </div>
                                    <div className="service_reveal_img"
                                        data-bg-image="assets/images/project/ride-hailing-8.png"></div>
                                </div>

                                <div className="service_list_item is-active tj-fade-anim" data-delay=".2">
                                    <div className="item_count"><span>05</span></div>
                                    <div className="item_content">
                                        <div className="content_inner">
                                            <h3 className="title">
                                                <Link href="/cases-details">Ride-Hailing App Customization</Link>
                                            </h3>
                                            <div className="desc">
                                                Tailor your apps with full fleet automation, multiple payment options,
                                                and a functional dashboard for effortless management.
                                            </div>
                                        </div>
                                        <Link className="tj-icon-btn" href="/cases-details">
                                            <i className="tji-arrow-long-right"></i>
                                        </Link>
                                    </div>
                                    <div className="service_reveal_img"
                                        data-bg-image="assets/images/project/ride-hailing-10.png"></div>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="row d-md-none mt-40">
                        <div className="col">
                            <div className="explore_more_btn text-center">
                                <Link className="tj-primary-btn" href="/cases">
                                    <span className="btn-text"><span>Explore More</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* end: Services Section */}

        <div className="sec-heading style-3 sec-heading-centered" style={{marginTop: "90px"}}>
            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5">
                <i className="tji-subtitle-2"></i>Cutting-Edge Tech
            </span>
            <h2 className="sec-title tj-split-text-3">
                Profit from the cutting-edge tech.
            </h2>
            <p>
                Leverage Emaa’s advanced ride-hailing platform to automate operations, optimize routes, and grow your
                business with smarter technology.
            </p>
            <div className="text-center mt-4">
                <Link className="tj-primary-btn" href="/sign-up">
                    <span className="btn-text"><span>Try Now</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                </Link>
            </div>
        </div>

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
