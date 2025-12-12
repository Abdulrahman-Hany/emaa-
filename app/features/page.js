"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function features() {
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
    <header className="header-area header-2 header-absolute">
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
                                        <span className="btn-text"><span>Try for free</span></span>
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
    <header className="header-area header-2 header-duplicate header-sticky">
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
                                        <li className="has-dropdown current-menu-ancestor"><Link href="#">Platform</Link>
                                            <ul className="sub-menu">

                                                <li className="sub-menu-column">
                                                    <p className="menu-title">Products</p>
                                                    <Link href="#">Platform overview</Link>
                                                    <Link href="/customer-app">Customer app</Link>
                                                    <Link href="#">Driver app</Link>
                                                    <Link href="#">Scooter App</Link>
                                                    <Link href="#">My hub</Link>
                                                    <Link href="#">Dispatch system</Link>
                                                    <Link href="#">Web app</Link>
                                                    <Link href="#">Delivery app</Link>
                                                    <p className="menu-title two">Products</p>
                                                    <Link href="#">Emaa.Light</Link>
                                                    <Link href="#">Marketing agency</Link>
                                                    <Link href="#">Migration to Emaa</Link>
                                                </li>

                                                <li className="sub-menu-column">
                                                    <p className="menu-title">Features</p>
                                                    <Link href="#">Features overview</Link>
                                                    <Link href="#">Service types</Link>
                                                    <p className="menu-title two">Security & compliance</p>
                                                    <Link href="#">Technology</Link>
                                                    <p className="menu-title two">API</p>
                                                    <Link href="#">Payment gateways</Link>
                                                </li>

                                            </ul>
                                        </li>
                                        <li className="has-dropdown"><Link href="#">Solutions</Link>
                                            <ul className="sub-menu">
                                                <li className="sub-menu-column">
                                                    <p className="menu-title">Business niche</p>
                                                    <Link href="#">Airport transfer</Link>
                                                    <Link href="#">Limousine & Chauffeur</Link>
                                                    <Link href="#">Ride-hailing</Link>
                                                    <Link href="#">Taxi service</Link>
                                                    <Link href="#">EV fleets</Link>
                                                </li>
                                            </ul>
                                        </li>
                                        <li className="has-dropdown"><Link href="#">Resources</Link>
                                            <ul className="sub-menu">
                                                <li className="sub-menu-column">
                                                    <Link href="#">FAQ</Link>
                                                    <Link href="#">Glossary</Link>
                                                    <Link href="#">Events</Link>
                                                    <Link href="#">Blog</Link>
                                                    <Link href="#">Contact uS</Link>
                                                    <Link href="#">Case Studies</Link>
                                                </li>
                                            </ul>
                                        </li>
                                        <li><Link href="#">Pricing</Link></li>
                                        <li><Link href="#">Help center</Link></li>
                                        <li><Link href="/contact">Contact</Link></li>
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



    <main id="primary" className="site-main">
        {/*hero area start */}
        <section className="zq_h3_hero-area">
            <div className="zq_h3_hero-single">
                <img className="hero-img" src="assets/images/hero/h3_2.png" alt="Emaa hero" />

                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xxl-8 col-xl-8 col-lg-10">
                            <div className="zq_h3_hero-content">
                                <h1 className="switch-title one">Solving Ride-Hailing Challenges with Emaa</h1>
                                <p>Discover how Emaa products automate ride-hailing operations and business development
                                    processes.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*hero area end */}

        {/*start: Choose Section */}
        <section className="tj-choose-section fix section-gap">
            <div className="container">
                <div className="row rg-30">
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-rocket"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Grow User Base</h4>
                                    <p className="desc">Expand your customer reach and attract new users to your platform
                                        with Emaa.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-thumbs-up"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Get More Loyal Drivers</h4>
                                    <p className="desc">Build a committed driver network with features that reward loyalty
                                        and performance.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-network"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Simplify Order Management</h4>
                                    <p className="desc">Streamline bookings, dispatch, and tracking to manage operations
                                        effortlessly.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-idea"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Find Growth Points to Scale</h4>
                                    <p className="desc">Identify opportunities to expand your business and scale efficiently
                                        with Emaa insights.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-user"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Expand Customer Base</h4>
                                    <p className="desc">Reach more clients and diversify your audience to increase revenue
                                        and engagement.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-idea"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Launch New Business Verticals</h4>
                                    <p className="desc">Introduce new services or features to diversify your offerings and
                                        grow your market presence.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="d-lg-none text-center mt-40">
                    <Link className="tj-primary-btn" href="/">
                        <span className="btn-text"><span>Learn More</span></span>
                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                    </Link>
                </div>
            </div>
        </section>

        {/*end: Choose Section */}

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div
                            className="sec-heading style-3 d-flex flex-wrap align-items-end justify-content-center justify-content-md-between gap-4">
                            <div className="sec_heading_wrap d-flex flex-column align-items-center align-items-md-start">
                                <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5"><i
                                        className="tji-subtitle-2"></i>
                                    Read Blogs</span>
                                <h2 className="sec-title tj-split-text-3">How will Emaa get you more passengers?</h2>
                            </div>
                            <div className=" tj-fade-anim d-none d-md-inline-flex" data-delay="0.5">
                                <Link className="tj-primary-btn" href="/blog">
                                    <span className="btn-text"><span>Explore More</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj-fade-anim">
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-top-1.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Grow user base with Customer app</Link>
                                    </h4>
                                    <div className="excerpt">
                                        Launch your branded Customer app for iOS and Android to attract and retain more
                                        passengers with an easy booking process, recognizable branding, and familiar
                                        features.
                                    </div>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-top-2.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Your own branding</Link>
                                    </h4>
                                    <p>everyone will recognize your ride-hailing service</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-top-3.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Discount and referral programs</Link>
                                    </h4>
                                    <p>share your brand among family, friends, and colleagues</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-14.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">ASO and marketing services</Link>
                                    </h4>
                                    <p>drive app store installs and convert them into orders</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row d-md-none mt-40">
                    <div className="col">
                        <div className="explore_more_btn text-center">
                            <Link className="tj-primary-btn" href="/blog">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}


        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">[ How will Emaa help retain passengers? ]</span>
                            <h2 className="sec-title tj-split-text-1">Enhance Passenger Experience & Boost Retention</h2>
                        </div>
                    </div>
                </div>
                <div className="row rg-30">
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-1.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">User-friendly design and usability</h4>
                                <div className="excerpt">
                                    Multiple drop-offs, favorite addresses, built-in in-app chat with drivers, and more!
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-2.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">All possible ordering options</h4>
                                <div className="excerpt">
                                    Instant ordering, pre-ordering, order for corporate clients, and more.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-3.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Safety features</h4>
                                <div className="excerpt">
                                    Real-time tracking, option to share your ride with friends, SOS button for
                                    emergencies.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row rg-30" style={{marginTop: "20px"}}>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-4.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">All payment methods available</h4>
                                <div className="excerpt">
                                    Cash, debit card, credit card, MTN method, terminal, dozens of payment gateways,
                                    Customer Wallet.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-5.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">App stability in any conditions</h4>
                                <div className="excerpt">
                                    Rush hours or high demand season, it doesn’t matter - we have 99.8% uptime!
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-6.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Regular updates</h4>
                                <div className="excerpt">
                                    Updates for Android and iOS at no extra fees to ensure smooth experience.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/*end: Blog Section */}

        <div className="tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5" style={{marginBottom: "100px"}}>
            <Link className="tj-primary-btn" href="/blog">
                <span className="btn-text"><span>Try Customer app for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2 sec-heading-centered">
                            <span className="sub-title tj-fade-anim"><span>//</span>Driver App Insights</span>
                            <h2 className="sec-title tj-split-text-5">
                                Get loyal drivers with <span>Emaa Driver App</span>
                            </h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj_blog_wrap_2">
                            <div className="blog-item tj-fade-anim" data-delay="0.3">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="#"><img src="assets/images/blog/features-top-4.png" alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="#">Driver Solutions</Link></span>
                                        <span>By <Link href="#">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="#">Let your drivers focus on the ride</Link>
                                    </h4>
                                    <div className="excerpt">
                                        Eliminate the need to communicate with operators, cut distractions, and motivate
                                        drivers to work more efficiently.
                                    </div>
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">[ Why will drivers choose your taxi service? ]</span>
                            <h2 className="sec-title tj-split-text-1">Attract & Retain Top Drivers with Emaa</h2>
                        </div>
                    </div>
                </div>
                <div className="row rg-30">
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-7.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Effortless document registration</h4>
                                <div className="excerpt">
                                    Register your documents easily in any country without hassle.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-8.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Intuitive and driver-friendly interface</h4>
                                <div className="excerpt">
                                    No learning required! Drivers can use the app immediately.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-9.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Smart algorithm</h4>
                                <div className="excerpt">
                                    Optimized to minimize driver’s idle time and maximize efficiency.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row rg-30" style={{marginTop: "20px"}}>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-10.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Familiar Uber-like features</h4>
                                <div className="excerpt">
                                    Real-time notifications, in-app chat, quick access buttons for frequent actions, and
                                    more.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-11.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">High app performance</h4>
                                <div className="excerpt">
                                    99.8% uptime, regular updates, and app maintenance ensure smooth operation.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-11.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Secure communication</h4>
                                <div className="excerpt">
                                    Safe and encrypted communication between drivers and customers.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">[ Why will you get improved driver performance with
                                Emaa’s Driver app? ]</span>
                            <h2 className="sec-title tj-split-text-1">Boost Driver Efficiency & Satisfaction</h2>
                        </div>
                    </div>
                </div>
                <div className="row rg-30">
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-12.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Easy and flexible order acceptance</h4>
                                <div className="excerpt">
                                    Accept back-to-back rides, preorders, and instant orders seamlessly.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-13.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Transparent earnings and easy payouts</h4>
                                <div className="excerpt">
                                    In-app Wallet and multiple payment methods, including local gateways, for
                                    hassle-free payouts.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-14.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Gamification features</h4>
                                <div className="excerpt">
                                    Motivational elements to keep drivers engaged and productive.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}
        {/*start: Blog Section */}

        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">[ How will Emaa attract more drivers? ]</span>
                            <h2 className="sec-title tj-split-text-1">Increase Driver Acquisition & Awareness</h2>
                        </div>
                    </div>
                </div>
                <div className="row rg-30">
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-1.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">ASO and marketing services</h4>
                                <div className="excerpt">
                                    Your Driver app will appear in relevant ads on social media and Google and get on
                                    top of app stores.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-15.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Branded Driver app</h4>
                                <div className="excerpt">
                                    Local drivers will know and recognize your service, building trust and loyalty.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/*end: Blog Section */}

        <div className="tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5" style={{marginBottom: "100px"}}>
            <Link className="tj-primary-btn" href="/blog">
                <span className="btn-text"><span>Try Driver app for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>

        <section className="tj-blog-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div
                            className="sec-heading style-3 d-flex flex-wrap align-items-end justify-content-center justify-content-md-between gap-4">
                            <div className="sec_heading_wrap d-flex flex-column align-items-center align-items-md-start">
                                <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5"><i
                                        className="tji-subtitle-2"></i>
                                    Read Blogs</span>
                                <h2 className="sec-title tj-split-text-3">Explore all Operator app features and capabilities
                                </h2>
                            </div>
                            <div className=" tj-fade-anim d-none d-md-inline-flex" data-delay="0.5">
                                <Link className="tj-primary-btn" href="/blog">
                                    <span className="btn-text"><span>Explore More</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj-fade-anim">
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-top-5.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Simplify management with Operator app</Link>
                                    </h4>
                                    <div className="excerpt">
                                        Stop losing incoming orders and improve order distribution among drivers.
                                        Increase operators’ performance and scale your business using Emaa taxi dispatch
                                        system.


                                    </div>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-16.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Manage them all in one place</Link>
                                    </h4>
                                    <p>accept orders via app, phone, website, and messengers</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-17.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Smart, Automatic Solution</Link>
                                    </h4>
                                    <p>automate order distribution and monitor drivers' workload</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-18.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Manual Mode</Link>
                                    </h4>
                                    <p>switch to manual control to handle issues directly</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row d-md-none mt-40">
                    <div className="col">
                        <div className="explore_more_btn text-center">
                            <Link className="tj-primary-btn" href="/blog">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div className="tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5" style={{marginBottom: "100px"}}>
            <Link className="tj-primary-btn" href="/blog">
                <span className="btn-text"><span>Try Operator app for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2 sec-heading-centered">
                            <span className="sub-title tj-fade-anim"><span>//</span>My Hub Insights</span>
                            <h2 className="sec-title tj-split-text-5">
                                Find Growth Points with <span>My Hub Admin Panel</span>
                            </h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj_blog_wrap_2">
                            <div className="blog-item tj-fade-anim" data-delay="0.3">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="#"><img src="assets/images/blog/features-top-6.png" alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="#">Admin Solutions</Link></span>
                                        <span>By <Link href="#">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="#">Find growth points with My hub</Link>
                                    </h4>
                                    <div className="excerpt">
                                        Use My hub admin panel to manage drivers, operators, and services, and dive into
                                        performance analytics to make data-driven decisions.
                                    </div>
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}

        {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row rg-30">
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-19.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Flexible admin panel</h4>
                                <div className="excerpt">
                                    Easily set up and customize driver plans and services to fit your business needs.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-20.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Business performance metrics</h4>
                                <div className="excerpt">
                                    Understand your business metrics and identify growth points to make informed
                                    decisions.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-21.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Marketing campaigns</h4>
                                <div className="excerpt">
                                    Launch flexible marketing campaigns to boost orders and driver engagement.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row rg-30" style={{marginTop: "20px"}}>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-22.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Set up fixed fare zones</h4>
                                <div className="excerpt">
                                    Fixed fare zones allow you to charge set prices for traveling between zones.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-23.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Partner with corporate clients</h4>
                                <div className="excerpt">
                                    Cooperate with companies willing to pay for trips of their employees or customers.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/features-24.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title">Work from any device</h4>
                                <div className="excerpt">
                                    Access My Hub from your phone, tablet, laptop, or desktop for full control on the
                                    go.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/*end: Blog Section */}


        <div className="tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5" style={{marginBottom: "100px"}}>
            <Link className="tj-primary-btn" href="/blog">
                <span className="btn-text"><span>Try My hub for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>


        <section className="tj-blog-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div
                            className="sec-heading style-3 d-flex flex-wrap align-items-end justify-content-center justify-content-md-between gap-4">
                            <div className="sec_heading_wrap d-flex flex-column align-items-center align-items-md-start">
                                <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5"><i
                                        className="tji-subtitle-2"></i>
                                    Read Blogs</span>
                                <h2 className="sec-title tj-split-text-3">See your business in action
                                </h2>
                            </div>
                            <div className=" tj-fade-anim d-none d-md-inline-flex" data-delay="0.5">
                                <Link className="tj-primary-btn" href="/blog">
                                    <span className="btn-text"><span>Explore More</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj-fade-anim">
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-25.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Expand customer base with Web app</Link>
                                    </h4>
                                    <div className="excerpt">
                                        Use the browser booking option to increase accessibility and partner with
                                        shopping malls, hotels, restaurants, hospitals, and airports.
                                    </div>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-26.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">No installs required</Link>
                                    </h4>
                                    <p>let your customers book taxis directly from their browsers</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-27.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Partner with other businesses</Link>
                                    </h4>
                                    <p>partner with restaurants, bars, hotels, agencies, etc., and offer rides to their
                                        clients</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="blog-item">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="/blog-details"><img src="assets/images/blog/features-14.png"
                                            alt=""/></Link>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className="categories"><Link href="/blog-details">Solutions</Link></span>
                                        <span>By <Link href="/blog-details">Emaa</Link></span>
                                    </div>
                                    <h4 className="title">
                                        <Link href="/blog-details">Accessible for everyone</Link>
                                    </h4>
                                    <p>make your services available to Huawei, Windows Phone, and laptop users</p>
                                    <Link className="tj-text-btn style-2" href="/blog-details">
                                        Read More
                                        <i className="tji-arrow-right-4"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row d-md-none mt-40">
                    <div className="col">
                        <div className="explore_more_btn text-center">
                            <Link className="tj-primary-btn" href="/blog">
                                <span className="btn-text"><span>Explore More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div className="tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5" style={{marginBottom: "100px"}}>
            <Link className="tj-primary-btn" href="/blog">
                <span className="btn-text"><span>Try Web app for free</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
            </Link>
        </div>




        {/*start: Service Section */}
        <section className="tj-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2">
                            <span className="sub-title tj-fade-anim"><span>//</span>Migration to Emaa</span>
                            <div className="sec-heading-inner">
                                <h2 className="sec-title tj-split-text-5">Migrate your taxi business to <span>Emaa</span>
                                </h2>
                                <div className="tj-fade-anim d-lg-inline-flex d-none" data-delay="0.1">
                                    <Link className="tj-primary-btn mt-20" href="#">
                                        <span className="btn-text"><span>Book a Demo</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row rg-30">
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-cloud"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Secure Data Migration</Link></h4>
                                    <p className="desc">Emaa Team secures your data, driver and customer base, ensuring
                                        continuity of your business.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                            <span className="btn-text"><span>Book a Demo</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">01.</span>
                        </div>
                    </div>
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-user"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Import Drivers</Link></h4>
                                    <p className="desc">Import all drivers with their current earnings and send them
                                        automatic invites to the new app.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                            <span className="btn-text"><span>Book a Demo</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">02.</span>
                        </div>
                    </div>
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.5">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-phone"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Customer & Driver Apps Release</Link></h4>
                                    <p className="desc">Release Customer and Driver apps in App Store and Google Play to
                                        ensure smooth transition.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                            <span className="btn-text"><span>Book a Demo</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">03.</span>
                        </div>
                    </div>
                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.7">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-cloud"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Replace or Redirect Customer App</Link></h4>
                                    <p className="desc">Replace the old Customer app or provide a redirect to the new Emaa
                                        Customer app.</p>
                                    <Link className="tj-text-btn" href="#">
                                        <span className="btn-inner">
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                            <span className="btn-text"><span>Book a Demo</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-4"></i></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <span className="item-count">04.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/*end: Service Section */}

        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>Take the Challenge</span>
                                <h2>We challenge you to find a better offer than Emaa</h2>
                                <p>Explore all features available in every plan. Take a full tour of the Emaa platform
                                    or enjoy a 14-day free trial to see how Emaa apps can streamline your taxi business.
                                </p>
                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Download Feature List</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                    <Link className="tj-text-btn" href="#" target="_blank" rel="noreferrer">
                                        <span className="btn-inner">
                                            <span className="btn-text"><span>Take a platform tour</span></span>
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
