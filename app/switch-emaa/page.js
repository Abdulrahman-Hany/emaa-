"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function switchEmaa() {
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
  </div>   <div className="tj-offcanvas-area d-none d-lg-block">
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
                                <h1 className="switch-title">Switch Your Ride-Hailing Business to Emaa</h1>
                                <p>
                                    Whether you’re using WhatsApp or another taxi platform, switching to Emaa apps will
                                    only take 2 weeks.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* hero area end */}

        {/* start: Project Section */}
        <section className="tj-project-section-2 section-gap tj-sticky-container">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4">
                        <div className="sec-heading style-2 tj-sticky-item">
                            <span className="sub-title tj-fade-anim"><span>//</span>Migration Made Easy</span>
                            <h2 className="sec-title tj-split-text-5">Why It’s Easy to Switch to <span>Emaa</span></h2>
                            <div className="tj-fade-anim" data-delay="0.3">
                                <p className="desc">See our migration process in action and book a call with our experts to
                                    get started.</p>
                            </div>
                            <div className="tj-fade-anim" data-delay="0.5">
                                <Link className="tj-primary-btn" href="/contact">
                                    <span className="btn-text"><span>Book a Call</span></span>
                                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <div className="project-wrapper project-wrapper-2">
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="/cases-details"> <img src="assets/images/project/Switch-1.png"
                                            alt=""/></Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="/cases-details">Information</Link></span>
                                        <h3 className="title"><Link href="/cases-details">A Dedicated Account Manager</Link>
                                        </h3>
                                        <p className="desc">Supervises the transition and ensures everything runs smoothly.
                                        </p>
                                    </div>
                                    <Link className="tj-icon-btn" href="/cases-details">
                                        <i className="tji-arrow-right-3"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="/cases-details"> <img src="assets/images/project/Switch-2.png"
                                            alt=""/></Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="/cases-details">Solution</Link></span>
                                        <h3 className="title"><Link href="/cases-details">Tech Support Team</Link></h3>
                                        <p className="desc">Helps with account setup and technical issues during migration.
                                        </p>
                                    </div>
                                    <Link className="tj-icon-btn" href="/cases-details">
                                        <i className="tji-arrow-right-3"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="/cases-details">
                                        <img src="assets/images/project/Switch-3.png" alt=""/>
                                    </Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="/cases-details">Solution</Link></span>
                                        <h3 className="title"><Link href="/cases-details">Onboarding Calls</Link></h3>
                                        <p className="desc">Assists you with platform settings and guides you through the
                                            process.</p>
                                    </div>
                                    <Link className="tj-icon-btn" href="/cases-details">
                                        <i className="tji-arrow-right-3"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="/cases-details">
                                        <img src="assets/images/project/Switch-4.png" alt=""/>
                                    </Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="/cases-details">Solution</Link></span>
                                        <h3 className="title"><Link href="/cases-details">Online Educational
                                                Resources</Link></h3>
                                        <p className="desc">Videos, how-tos, guides, knowledge base, and presentations to
                                            help you master Emaa platform.</p>
                                    </div>
                                    <Link className="tj-icon-btn" href="/cases-details">
                                        <i className="tji-arrow-right-3"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="project-item tj-fade-anim">
                                <div className="project-img img-reveal-2">
                                    <Link href="/cases-details">
                                        <img src="assets/images/project/Switch-5.png" alt=""/>
                                    </Link>
                                </div>
                                <div className="project-content">
                                    <div className="content-inner">
                                        <span className="categories"><Link href="/cases-details">Solution</Link></span>
                                        <h3 className="title"><Link href="/cases-details">Data Analysis Reviews</Link></h3>
                                        <p className="desc">Monitors business dynamics and recommends corrective actions if
                                            needed.</p>
                                    </div>
                                    <Link className="tj-icon-btn" href="/cases-details">
                                        <i className="tji-arrow-right-3"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* end: Project Section */}

        {/* service area start */}
        <section className="zq_h3_service-area pt-100 pb-70">
            <div className="container">
                <div className="zq_h3_service-top zq_border-bottom pb-10 mb-40">
                    <div className="row justify-content-between align-items-end">
                        <div className="col-lg-6 col-md-8">
                            <div className="zq_h3_section-area mb-20">
                                <span className="zq_h3_section-subtitle">day-to-day operations</span>
                                <h2 className="zq_h3_section-title mb-0">Empowering Excellence</h2>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="zq_navigation justify-content-md-end mb-30">
                                <div className="h3_service-prev"><i className="fa-solid fa-angle-right"></i></div>
                                <div className="h3_service-next"><i className="fa-solid fa-angle-left"></i></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="swiper h3_service-active">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">01</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="47" height="47" viewBox="0 0 47 47" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_177)">
                                                <path
                                                    d="M12.3537 24.6735C10.3043 23.8439 8.35248 23.0632 6.40068 22.2581C4.08291 21.3066 3.64375 19.3304 5.37598 17.5738C7.03501 15.8903 8.71844 14.2557 10.3775 12.5723C11.1826 11.7428 12.0853 11.45 13.232 11.6208C14.6714 11.8403 16.1353 12.0111 17.5991 12.0843C18.0139 12.1087 18.5263 11.8891 18.819 11.5964C20.1853 10.2545 21.5271 8.91264 22.8202 7.49758C26.8702 3.00844 32.1157 1.15422 37.9467 0.544285C39.5081 0.373502 41.1184 0.324707 42.6798 0.324707C45.144 0.349105 46.681 1.76416 46.5346 4.17952C46.3638 7.27801 46.1199 10.4253 45.5099 13.475C44.7292 17.403 42.8018 20.843 39.8253 23.6244C38.3127 25.0394 36.8 26.4789 35.385 27.9671C35.0434 28.3331 34.8238 28.9918 34.8238 29.5042C34.8726 30.9192 35.2386 32.3343 35.2142 33.7493C35.1898 34.652 34.9214 35.7255 34.3603 36.3843C32.7256 38.2385 30.9202 39.9463 29.1392 41.6785C27.5777 43.1668 25.5527 42.7276 24.6988 40.727C23.9913 39.0436 23.2838 37.3602 22.6982 35.6279C22.3811 34.6764 21.8931 34.5057 20.9904 34.6764C18.8678 35.0912 16.7452 35.4084 14.6226 35.7743C12.0365 36.2379 10.6702 34.8472 11.1094 32.2367C11.5486 29.7481 11.9389 27.284 12.3537 24.6735ZM27.2362 39.9463C28.944 38.2141 30.4566 36.6282 32.0425 35.1156C32.628 34.5545 32.7256 34.0177 32.628 33.2858C32.4085 31.6024 32.1889 29.8945 32.0425 28.2111C32.0181 27.8207 32.2377 27.284 32.5304 26.9912C34.409 25.137 36.3365 23.3316 38.2395 21.5018C40.1669 19.672 41.5087 17.4762 42.387 14.9876C43.6069 11.4988 44.0217 7.88794 43.9485 4.20392C43.9241 3.25241 43.4849 2.88645 42.5822 2.93524C40.8744 3.03283 39.1666 3.00844 37.4831 3.22801C33.2136 3.76476 29.188 4.96024 26.0163 8.05873C23.9425 10.0349 22.0151 12.2063 19.9657 14.2557C19.6241 14.5973 19.0142 14.8656 18.5506 14.8168C16.8184 14.6949 15.0862 14.4265 13.354 14.2557C12.988 14.2313 12.4757 14.2557 12.2317 14.4753C10.4751 16.1343 8.74284 17.8665 6.91302 19.672C8.81603 20.4283 10.4995 21.1114 12.1829 21.7945C14.891 22.8924 15.2326 23.5512 14.7202 26.4301C14.3299 28.6503 13.9883 30.8948 13.5979 33.2126C14.0127 33.1882 14.2811 33.1882 14.5495 33.1638C16.672 32.7978 18.7946 32.4563 20.9172 32.0903C23.1618 31.6999 24.0401 32.1635 24.894 34.2617C25.6503 36.0427 26.3823 37.8969 27.2362 39.9463Z"
                                                    fill="currentColor" stroke="currentColor" strokeWidth="0.486667" />
                                                <path
                                                    d="M14.3546 46.5335C14.0374 46.2895 13.5494 46.0944 13.4274 45.7772C13.2811 45.3868 13.2567 44.7037 13.4762 44.4597C15.3792 42.4591 17.3067 40.5073 19.3316 38.6531C19.6 38.4091 20.6003 38.5311 20.8931 38.8483C21.1859 39.1655 21.2591 40.1414 20.9907 40.4341C19.1609 42.4347 17.2091 44.3133 15.2573 46.2164C15.0865 46.3383 14.7449 46.3627 14.3546 46.5335Z"
                                                    fill="currentColor" stroke="currentColor" strokeWidth="0.486667" />
                                                <path
                                                    d="M8.62068 26.6742C8.30351 27.1621 8.13273 27.5769 7.83996 27.8941C6.15653 29.6019 4.4731 31.2853 2.76527 32.9687C2.13094 33.6031 1.44781 33.8471 0.740278 33.1883C0.0327498 32.5296 0.22793 31.7977 0.862266 31.1633C2.61889 29.4067 4.32672 27.6257 6.13213 25.9423C6.4737 25.6251 7.18123 25.5275 7.64478 25.6251C8.01074 25.7227 8.25472 26.2838 8.62068 26.6742Z"
                                                    fill="currentColor" stroke="currentColor" strokeWidth="0.486667" />
                                                <path
                                                    d="M9.79155 35.5791C11.0358 35.6767 11.6214 36.8478 10.8894 37.6529C9.03523 39.6291 7.10782 41.5321 5.10723 43.3863C4.83885 43.6547 3.76536 43.5571 3.54578 43.2643C3.25301 42.874 3.17982 41.8981 3.44819 41.5809C5.25361 39.6047 7.18102 37.7505 9.08402 35.8963C9.3036 35.6767 9.66957 35.6279 9.79155 35.5791Z"
                                                    fill="currentColor" stroke="currentColor" strokeWidth="0.486667" />
                                                <path
                                                    d="M39.2637 12.8404C39.2393 15.6949 36.8971 18.0371 34.0426 18.0127C31.2125 17.9883 28.8459 15.6217 28.8459 12.7916C28.8459 9.91272 31.2613 7.52176 34.1402 7.57056C37.0191 7.64375 39.2881 9.98591 39.2637 12.8404ZM36.6532 12.816C36.6776 11.3766 35.6041 10.2543 34.1646 10.2299C32.7008 10.1811 31.5053 11.3278 31.4809 12.7672C31.4565 14.2067 32.6764 15.4022 34.1158 15.3778C35.5309 15.3534 36.6288 14.2555 36.6532 12.816Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M27.6749 30.1871C27.3822 30.5043 27.1138 31.0166 26.7478 31.1142C26.3087 31.2118 25.7231 31.041 25.3328 30.797C25.04 30.6018 24.918 30.1383 24.7472 29.7723C23.137 26.2835 20.5997 23.7217 17.0864 22.1359C16.8912 22.0139 16.6472 21.9407 16.4521 21.8187C15.7689 21.4284 15.403 20.8672 15.7445 20.1109C16.0861 19.3058 16.7204 19.135 17.55 19.4766C20.3313 20.6233 22.7954 22.2579 24.6252 24.6732C25.6499 26.0151 26.4063 27.5522 27.2846 29.016C27.431 29.3088 27.5042 29.6747 27.6749 30.1871Z"
                                                    fill="currentColor" stroke="currentColor" strokeWidth="0.486667" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">No More Bugs & Complaints</Link></h4>
                                        <p>No more bugs and complaints from drivers & customers. Keep your platform
                                            smooth and reliable.</p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">02</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="49" height="49" viewBox="0 0 49 49" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_226)">
                                                <path
                                                    d="M11.5509 22.6662C11.5509 21.5249 11.5509 20.5467 11.5509 19.4054C9.75746 19.4054 7.96405 19.4054 6.17064 19.4054C2.17622 19.4054 0.382812 17.612 0.382812 13.6176C0.382812 10.9275 0.382812 8.23734 0.382812 5.54723C0.382812 2.04192 2.33926 0.166992 5.76305 0.166992C10.7357 0.166992 15.7083 0.166992 20.681 0.166992C24.1048 0.166992 26.0612 2.12344 26.0612 5.62875C26.0612 8.4819 26.0612 11.2535 26.0612 14.1067C26.0612 17.5305 24.1048 19.4869 20.5994 19.4869C18.7245 19.4869 16.9311 19.4869 14.9747 19.4869C14.9747 20.5467 14.9747 21.6064 14.9747 22.7477C16.0344 22.7477 17.0126 22.7477 17.9909 22.7477C19.0506 22.7477 19.7027 23.2368 19.7843 24.2965C19.8658 25.2748 19.2136 26.0084 17.9909 26.0084C14.8116 26.0084 11.5509 26.0084 8.37164 26.0084C7.23038 26.0084 6.49671 25.2748 6.57823 24.2965C6.65975 23.2368 7.3119 22.7477 8.37164 22.7477C9.43139 22.6662 10.4911 22.6662 11.5509 22.6662ZM13.1812 16.1447C15.7898 16.1447 18.3169 16.1447 20.9255 16.1447C22.3113 16.1447 22.8005 15.6555 22.882 14.2697C22.882 11.3351 22.882 8.40038 22.882 5.38419C22.882 3.91685 22.3929 3.42774 20.9255 3.42774C15.7898 3.42774 10.7357 3.42774 5.68153 3.42774C4.21419 3.42774 3.64356 3.99837 3.64356 5.38419C3.64356 8.31886 3.64356 11.172 3.64356 14.1067C3.64356 15.6555 4.21419 16.1447 5.76305 16.1447C8.20861 16.2262 10.6542 16.1447 13.1812 16.1447Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M48.7231 39.3772C48.7231 40.8445 48.7231 42.3119 48.7231 43.7792C48.6416 46.8769 46.6851 48.7518 43.5874 48.7518C42.2016 48.7518 40.8158 48.7518 39.43 48.7518C36.7399 48.6703 34.7019 46.6324 34.7019 44.0238C34.6204 40.9261 34.6204 37.9099 34.7019 34.8121C34.7019 32.122 36.7399 30.0841 39.43 30.0025C40.9788 29.921 42.5277 29.921 44.0765 30.0025C46.5221 30.0841 48.4785 31.8775 48.7231 34.323C48.8046 36.0349 48.6416 37.6653 48.7231 39.3772ZM37.8811 39.2957C37.8811 40.763 37.8811 42.1488 37.8811 43.6162C37.8811 45.0835 38.3702 45.5726 39.9191 45.5726C41.1419 45.5726 42.3646 45.5726 43.5874 45.5726C44.8917 45.5726 45.4624 45.002 45.5439 43.7792C45.5439 40.8445 45.5439 37.9914 45.5439 35.0567C45.5439 33.997 44.9732 33.3448 43.832 33.2633C42.4462 33.2633 41.0603 33.2633 39.6745 33.2633C38.5333 33.2633 37.9626 33.9154 37.9626 34.9752C37.8811 36.4425 37.8811 37.8283 37.8811 39.2957Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M43.0986 20.3839C43.0986 21.9328 43.0986 23.4001 43.0986 24.949C43.0986 26.0902 42.4464 26.8239 41.4682 26.8239C40.327 26.7424 39.8378 26.0087 39.8378 24.949C39.8378 22.2588 39.8378 19.6502 39.8378 16.9601C39.8378 13.4548 37.9629 11.5799 34.4576 11.5799C33.3979 11.5799 32.2566 11.5799 31.1969 11.5799C30.0556 11.4984 29.4034 10.9277 29.4034 9.94951C29.4034 8.97129 30.0556 8.40066 31.2784 8.40066C33.1533 8.40066 35.0282 8.31914 36.8216 8.64521C40.49 9.37888 43.0171 12.5581 43.0986 16.308C43.0986 17.5308 43.0986 18.9981 43.0986 20.3839Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M24.1861 41.0082C22.5557 41.0082 20.9253 41.0897 19.295 41.0082C15.1375 40.8452 11.7137 37.4214 11.6322 33.2639C11.6322 32.4488 11.6322 31.5521 11.6322 30.7369C11.7137 29.7586 12.2844 29.2695 13.1811 29.2695C14.0778 29.2695 14.6484 29.6771 14.8114 30.5738C14.893 31.3075 14.8929 32.1227 14.8929 32.8564C14.9745 35.8725 16.8494 37.7475 19.9471 37.829C22.9633 37.9105 25.9795 37.829 29.0772 37.829C29.6478 37.829 30.3 37.829 30.6261 38.1551C31.0337 38.5627 31.4412 39.3778 31.3597 39.867C31.1967 40.3561 30.3815 41.0082 29.8924 41.0897C27.9359 41.0897 26.061 41.0082 24.1861 41.0082Z"
                                                    fill="currentColor" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">Stable Platform</Link></h4>
                                        <p>No more crashes & downtimes — stay confident in your platform at all times.
                                        </p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">03</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="46" height="49" viewBox="0 0 46 49" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_202)">
                                                <path
                                                    d="M24.6907 48.8332C23.7364 48.8332 22.7822 48.8332 21.8279 48.8332C21.8279 48.5151 21.8279 47.8789 21.8279 47.5608C21.8279 35.1556 21.8279 22.7504 21.8279 10.3452C21.8279 9.70899 21.8279 9.07282 20.8737 8.75474C18.9652 7.80049 18.0109 5.57391 18.6471 3.34733C19.2832 1.43884 21.1917 0.166504 23.1002 0.166504C25.3268 0.166504 27.2353 1.75692 27.5534 3.66541C28.1896 5.89199 27.2353 7.80049 25.3268 8.75474C24.6907 9.3909 24.6907 9.70899 24.6907 10.3452C24.6907 22.7504 24.6907 34.8375 24.6907 47.2428C24.6907 47.8789 24.6907 48.197 24.6907 48.8332ZM23.1002 3.02925C22.146 3.02925 21.1917 3.9835 21.1917 4.93775C21.1917 5.89199 22.146 6.52816 23.1002 6.52816C24.0545 6.52816 25.0087 5.89199 25.0087 4.61966C25.0087 3.9835 24.0545 3.02925 23.1002 3.02925Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M18.0112 48.8336C17.0569 48.8336 16.1027 48.8336 15.1484 48.8336C15.1484 48.5155 15.1484 48.1975 15.1484 47.8794C15.1484 41.1996 15.1484 34.5199 15.1484 27.8402C15.1484 27.5221 14.8303 26.8859 14.5123 26.5678C12.9218 24.3413 11.0133 22.4328 9.10485 20.5243C8.78677 20.2062 8.78677 19.8881 8.78677 19.57C8.78677 18.2977 8.78677 16.7073 8.78677 15.4349C8.78677 14.7988 8.46868 14.4807 7.83252 13.8445C5.92402 12.8903 4.96977 10.9818 5.60594 8.7552C5.92402 6.8467 7.51444 5.25629 9.42293 4.93821C11.6495 4.62012 13.2399 5.57437 14.1942 7.48287C15.1484 9.70945 14.8303 11.936 13.2399 13.2084L12.9218 13.5264C11.3314 13.8445 11.6495 15.1169 11.6495 16.0711C11.3314 18.2977 11.9676 19.57 13.558 21.1604C15.1484 22.4328 16.1027 23.7051 17.375 24.9774C17.6931 25.2955 18.0112 25.6136 18.0112 25.9317C18.0112 33.5657 18.0112 40.8816 18.0112 48.8336C18.0112 48.5155 18.0112 48.5155 18.0112 48.8336ZM10.0591 11.6179C11.0133 11.6179 11.9676 10.6637 11.9676 9.70945C11.9676 8.7552 11.0133 7.80095 10.0591 7.80095C9.10485 7.80095 8.1506 8.7552 8.1506 9.70945C8.1506 10.6637 9.10485 11.6179 10.0591 11.6179Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M31.0529 48.8334C30.0987 48.8334 29.1444 48.8334 28.1902 48.8334C28.1902 48.5154 28.1902 48.1973 28.1902 47.8792C28.1902 40.8814 28.1902 33.5655 28.1902 26.5676C28.1902 25.9315 28.5083 25.6134 28.8264 24.9772C30.7348 23.0687 32.3253 21.4783 34.2338 19.5698C34.5518 19.2517 34.8699 18.6156 34.8699 18.2975C34.8699 17.3432 34.8699 16.0709 34.8699 15.1167C34.8699 14.4805 34.5518 14.1624 34.2338 13.8443C32.0072 12.8901 31.0529 10.3454 32.0072 7.80077C32.9614 5.57419 35.5061 4.30185 37.7327 5.2561C39.3231 5.89227 40.5954 7.1646 40.9135 9.0731C41.2316 10.9816 40.2773 12.8901 38.6869 13.8443C38.0508 14.1624 37.7327 14.4805 37.7327 15.4348C37.7327 16.7071 37.7327 17.9794 37.7327 19.5698C37.7327 20.206 37.4146 20.5241 37.0965 21.1602C35.188 22.4326 33.5976 24.3411 31.6891 25.9315C31.371 26.5677 31.0529 26.8857 31.0529 27.5219C31.0529 34.2016 31.0529 40.8814 31.0529 47.5611C31.0529 47.8792 31.0529 48.1973 31.0529 48.8334ZM36.1423 11.6178C37.0965 11.6178 38.0508 10.6635 38.0508 9.70926C38.0508 8.75501 37.0965 7.80077 36.1423 8.11885C35.188 8.11885 34.2338 9.0731 34.2338 10.0273C34.2338 10.6635 35.188 11.6178 36.1423 11.6178Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M37.7326 48.8334C36.7784 48.8334 35.8241 48.8334 34.8699 48.8334C34.8699 46.6069 34.8699 44.3803 34.8699 42.1537C34.8699 41.8356 35.188 41.5175 35.506 41.5175C36.7784 40.2452 38.0507 38.9729 39.323 37.7005C39.6411 37.3825 39.6411 37.0644 39.9592 36.4282C39.9592 35.792 39.9592 35.474 39.9592 34.8378C39.9592 33.5655 39.9592 32.2931 38.3688 31.3389C36.4603 30.3846 36.1422 27.84 37.0965 25.9315C37.7326 24.023 39.6411 22.7506 41.8677 23.0687C43.7762 23.0687 45.6847 24.6591 46.0028 26.5676C46.3209 28.4761 45.6847 30.7027 43.7762 31.657C43.14 31.975 42.8219 32.2931 42.8219 33.2474C42.8219 34.8378 43.14 36.7463 42.5039 38.0186C41.8677 39.291 40.5954 40.2452 39.323 41.5175C38.0507 42.4718 37.7326 43.7441 37.7326 45.3345C37.7326 46.2888 37.7326 47.5611 37.7326 48.8334ZM42.8219 27.84C42.8219 26.8857 42.1858 25.9315 40.9134 25.9315C39.9592 25.9315 39.005 26.8857 39.005 27.84C39.005 28.7942 39.9592 29.7485 40.9134 29.7485C42.1858 29.4304 42.8219 28.7942 42.8219 27.84Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M11.6499 48.8336C10.6956 48.8336 9.74137 48.8336 8.78712 48.8336C8.78712 47.2431 8.78712 45.6527 8.78712 44.0623C8.78712 43.4261 8.46904 42.79 8.15095 42.4719C6.87862 41.1996 5.60629 40.2453 4.65204 38.973C4.01588 38.3368 3.6978 37.7007 3.6978 37.3826C3.6978 36.1102 3.6978 34.5198 3.6978 33.2475C3.6978 32.6113 3.6978 32.2932 3.06163 31.9752C0.516968 30.7028 -0.119198 27.8401 1.15313 25.6135C2.42546 23.0688 5.60629 22.4327 7.83287 23.705C10.0595 24.9773 10.6956 28.1582 9.1052 30.3848C8.46904 31.0209 7.83287 31.339 7.19671 31.9752C6.87862 32.2932 6.87862 32.6113 6.56054 32.9294C6.56054 32.9294 6.56054 32.9294 6.56054 33.2475C6.56054 34.5198 6.24246 36.1102 6.56054 37.0645C6.87862 38.0187 8.15095 38.973 9.1052 39.9272C11.0137 41.1996 11.6499 43.1081 11.3318 45.0166C11.3318 45.9708 11.6499 47.2431 11.6499 48.8336ZM5.28821 29.4305C6.24246 29.4305 7.19671 28.7943 6.87862 27.522C6.87862 26.5678 5.92438 25.6135 4.97013 25.9316C4.01588 25.9316 3.06163 26.8858 3.06163 27.8401C3.37971 28.7943 4.33396 29.4305 5.28821 29.4305Z"
                                                    fill="currentColor" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">Operational Efficiency</Link></h4>
                                        <p>Reduce manual efforts & costs while improving operational efficiency.</p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">04</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="46" height="49" viewBox="0 0 46 49" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_202)">
                                                <path
                                                    d="M24.6907 48.8332C23.7364 48.8332 22.7822 48.8332 21.8279 48.8332C21.8279 48.5151 21.8279 47.8789 21.8279 47.5608C21.8279 35.1556 21.8279 22.7504 21.8279 10.3452C21.8279 9.70899 21.8279 9.07282 20.8737 8.75474C18.9652 7.80049 18.0109 5.57391 18.6471 3.34733C19.2832 1.43884 21.1917 0.166504 23.1002 0.166504C25.3268 0.166504 27.2353 1.75692 27.5534 3.66541C28.1896 5.89199 27.2353 7.80049 25.3268 8.75474C24.6907 9.3909 24.6907 9.70899 24.6907 10.3452C24.6907 22.7504 24.6907 34.8375 24.6907 47.2428C24.6907 47.8789 24.6907 48.197 24.6907 48.8332ZM23.1002 3.02925C22.146 3.02925 21.1917 3.9835 21.1917 4.93775C21.1917 5.89199 22.146 6.52816 23.1002 6.52816C24.0545 6.52816 25.0087 5.89199 25.0087 4.61966C25.0087 3.9835 24.0545 3.02925 23.1002 3.02925Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M18.0112 48.8336C17.0569 48.8336 16.1027 48.8336 15.1484 48.8336C15.1484 48.5155 15.1484 48.1975 15.1484 47.8794C15.1484 41.1996 15.1484 34.5199 15.1484 27.8402C15.1484 27.5221 14.8303 26.8859 14.5123 26.5678C12.9218 24.3413 11.0133 22.4328 9.10485 20.5243C8.78677 20.2062 8.78677 19.8881 8.78677 19.57C8.78677 18.2977 8.78677 16.7073 8.78677 15.4349C8.78677 14.7988 8.46868 14.4807 7.83252 13.8445C5.92402 12.8903 4.96977 10.9818 5.60594 8.7552C5.92402 6.8467 7.51444 5.25629 9.42293 4.93821C11.6495 4.62012 13.2399 5.57437 14.1942 7.48287C15.1484 9.70945 14.8303 11.936 13.2399 13.2084L12.9218 13.5264C11.3314 13.8445 11.6495 15.1169 11.6495 16.0711C11.3314 18.2977 11.9676 19.57 13.558 21.1604C15.1484 22.4328 16.1027 23.7051 17.375 24.9774C17.6931 25.2955 18.0112 25.6136 18.0112 25.9317C18.0112 33.5657 18.0112 40.8816 18.0112 48.8336C18.0112 48.5155 18.0112 48.5155 18.0112 48.8336ZM10.0591 11.6179C11.0133 11.6179 11.9676 10.6637 11.9676 9.70945C11.9676 8.7552 11.0133 7.80095 10.0591 7.80095C9.10485 7.80095 8.1506 8.7552 8.1506 9.70945C8.1506 10.6637 9.10485 11.6179 10.0591 11.6179Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M31.0529 48.8334C30.0987 48.8334 29.1444 48.8334 28.1902 48.8334C28.1902 48.5154 28.1902 48.1973 28.1902 47.8792C28.1902 40.8814 28.1902 33.5655 28.1902 26.5676C28.1902 25.9315 28.5083 25.6134 28.8264 24.9772C30.7348 23.0687 32.3253 21.4783 34.2338 19.5698C34.5518 19.2517 34.8699 18.6156 34.8699 18.2975C34.8699 17.3432 34.8699 16.0709 34.8699 15.1167C34.8699 14.4805 34.5518 14.1624 34.2338 13.8443C32.0072 12.8901 31.0529 10.3454 32.0072 7.80077C32.9614 5.57419 35.5061 4.30185 37.7327 5.2561C39.3231 5.89227 40.5954 7.1646 40.9135 9.0731C41.2316 10.9816 40.2773 12.8901 38.6869 13.8443C38.0508 14.1624 37.7327 14.4805 37.7327 15.4348C37.7327 16.7071 37.7327 17.9794 37.7327 19.5698C37.7327 20.206 37.4146 20.5241 37.0965 21.1602C35.188 22.4326 33.5976 24.3411 31.6891 25.9315C31.371 26.5677 31.0529 26.8857 31.0529 27.5219C31.0529 34.2016 31.0529 40.8814 31.0529 47.5611C31.0529 47.8792 31.0529 48.1973 31.0529 48.8334ZM36.1423 11.6178C37.0965 11.6178 38.0508 10.6635 38.0508 9.70926C38.0508 8.75501 37.0965 7.80077 36.1423 8.11885C35.188 8.11885 34.2338 9.0731 34.2338 10.0273C34.2338 10.6635 35.188 11.6178 36.1423 11.6178Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M37.7326 48.8334C36.7784 48.8334 35.8241 48.8334 34.8699 48.8334C34.8699 46.6069 34.8699 44.3803 34.8699 42.1537C34.8699 41.8356 35.188 41.5175 35.506 41.5175C36.7784 40.2452 38.0507 38.9729 39.323 37.7005C39.6411 37.3825 39.6411 37.0644 39.9592 36.4282C39.9592 35.792 39.9592 35.474 39.9592 34.8378C39.9592 33.5655 39.9592 32.2931 38.3688 31.3389C36.4603 30.3846 36.1422 27.84 37.0965 25.9315C37.7326 24.023 39.6411 22.7506 41.8677 23.0687C43.7762 23.0687 45.6847 24.6591 46.0028 26.5676C46.3209 28.4761 45.6847 30.7027 43.7762 31.657C43.14 31.975 42.8219 32.2931 42.8219 33.2474C42.8219 34.8378 43.14 36.7463 42.5039 38.0186C41.8677 39.291 40.5954 40.2452 39.323 41.5175C38.0507 42.4718 37.7326 43.7441 37.7326 45.3345C37.7326 46.2888 37.7326 47.5611 37.7326 48.8334ZM42.8219 27.84C42.8219 26.8857 42.1858 25.9315 40.9134 25.9315C39.9592 25.9315 39.005 26.8857 39.005 27.84C39.005 28.7942 39.9592 29.7485 40.9134 29.7485C42.1858 29.4304 42.8219 28.7942 42.8219 27.84Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M11.6499 48.8336C10.6956 48.8336 9.74137 48.8336 8.78712 48.8336C8.78712 47.2431 8.78712 45.6527 8.78712 44.0623C8.78712 43.4261 8.46904 42.79 8.15095 42.4719C6.87862 41.1996 5.60629 40.2453 4.65204 38.973C4.01588 38.3368 3.6978 37.7007 3.6978 37.3826C3.6978 36.1102 3.6978 34.5198 3.6978 33.2475C3.6978 32.6113 3.6978 32.2932 3.06163 31.9752C0.516968 30.7028 -0.119198 27.8401 1.15313 25.6135C2.42546 23.0688 5.60629 22.4327 7.83287 23.705C10.0595 24.9773 10.6956 28.1582 9.1052 30.3848C8.46904 31.0209 7.83287 31.339 7.19671 31.9752C6.87862 32.2932 6.87862 32.6113 6.56054 32.9294C6.56054 32.9294 6.56054 32.9294 6.56054 33.2475C6.56054 34.5198 6.24246 36.1102 6.56054 37.0645C6.87862 38.0187 8.15095 38.973 9.1052 39.9272C11.0137 41.1996 11.6499 43.1081 11.3318 45.0166C11.3318 45.9708 11.6499 47.2431 11.6499 48.8336ZM5.28821 29.4305C6.24246 29.4305 7.19671 28.7943 6.87862 27.522C6.87862 26.5678 5.92438 25.6135 4.97013 25.9316C4.01588 25.9316 3.06163 26.8858 3.06163 27.8401C3.37971 28.7943 4.33396 29.4305 5.28821 29.4305Z"
                                                    fill="currentColor" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">Scale Easily</Link></h4>
                                        <p>Scale your business easily with no limits, stability issues, or extra costs.
                                        </p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">05</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="46" height="49" viewBox="0 0 46 49" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_202)">
                                                <path
                                                    d="M24.6907 48.8332C23.7364 48.8332 22.7822 48.8332 21.8279 48.8332C21.8279 48.5151 21.8279 47.8789 21.8279 47.5608C21.8279 35.1556 21.8279 22.7504 21.8279 10.3452C21.8279 9.70899 21.8279 9.07282 20.8737 8.75474C18.9652 7.80049 18.0109 5.57391 18.6471 3.34733C19.2832 1.43884 21.1917 0.166504 23.1002 0.166504C25.3268 0.166504 27.2353 1.75692 27.5534 3.66541C28.1896 5.89199 27.2353 7.80049 25.3268 8.75474C24.6907 9.3909 24.6907 9.70899 24.6907 10.3452C24.6907 22.7504 24.6907 34.8375 24.6907 47.2428C24.6907 47.8789 24.6907 48.197 24.6907 48.8332ZM23.1002 3.02925C22.146 3.02925 21.1917 3.9835 21.1917 4.93775C21.1917 5.89199 22.146 6.52816 23.1002 6.52816C24.0545 6.52816 25.0087 5.89199 25.0087 4.61966C25.0087 3.9835 24.0545 3.02925 23.1002 3.02925Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M18.0112 48.8336C17.0569 48.8336 16.1027 48.8336 15.1484 48.8336C15.1484 48.5155 15.1484 48.1975 15.1484 47.8794C15.1484 41.1996 15.1484 34.5199 15.1484 27.8402C15.1484 27.5221 14.8303 26.8859 14.5123 26.5678C12.9218 24.3413 11.0133 22.4328 9.10485 20.5243C8.78677 20.2062 8.78677 19.8881 8.78677 19.57C8.78677 18.2977 8.78677 16.7073 8.78677 15.4349C8.78677 14.7988 8.46868 14.4807 7.83252 13.8445C5.92402 12.8903 4.96977 10.9818 5.60594 8.7552C5.92402 6.8467 7.51444 5.25629 9.42293 4.93821C11.6495 4.62012 13.2399 5.57437 14.1942 7.48287C15.1484 9.70945 14.8303 11.936 13.2399 13.2084L12.9218 13.5264C11.3314 13.8445 11.6495 15.1169 11.6495 16.0711C11.3314 18.2977 11.9676 19.57 13.558 21.1604C15.1484 22.4328 16.1027 23.7051 17.375 24.9774C17.6931 25.2955 18.0112 25.6136 18.0112 25.9317C18.0112 33.5657 18.0112 40.8816 18.0112 48.8336C18.0112 48.5155 18.0112 48.5155 18.0112 48.8336ZM10.0591 11.6179C11.0133 11.6179 11.9676 10.6637 11.9676 9.70945C11.9676 8.7552 11.0133 7.80095 10.0591 7.80095C9.10485 7.80095 8.1506 8.7552 8.1506 9.70945C8.1506 10.6637 9.10485 11.6179 10.0591 11.6179Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M31.0529 48.8334C30.0987 48.8334 29.1444 48.8334 28.1902 48.8334C28.1902 48.5154 28.1902 48.1973 28.1902 47.8792C28.1902 40.8814 28.1902 33.5655 28.1902 26.5676C28.1902 25.9315 28.5083 25.6134 28.8264 24.9772C30.7348 23.0687 32.3253 21.4783 34.2338 19.5698C34.5518 19.2517 34.8699 18.6156 34.8699 18.2975C34.8699 17.3432 34.8699 16.0709 34.8699 15.1167C34.8699 14.4805 34.5518 14.1624 34.2338 13.8443C32.0072 12.8901 31.0529 10.3454 32.0072 7.80077C32.9614 5.57419 35.5061 4.30185 37.7327 5.2561C39.3231 5.89227 40.5954 7.1646 40.9135 9.0731C41.2316 10.9816 40.2773 12.8901 38.6869 13.8443C38.0508 14.1624 37.7327 14.4805 37.7327 15.4348C37.7327 16.7071 37.7327 17.9794 37.7327 19.5698C37.7327 20.206 37.4146 20.5241 37.0965 21.1602C35.188 22.4326 33.5976 24.3411 31.6891 25.9315C31.371 26.5677 31.0529 26.8857 31.0529 27.5219C31.0529 34.2016 31.0529 40.8814 31.0529 47.5611C31.0529 47.8792 31.0529 48.1973 31.0529 48.8334ZM36.1423 11.6178C37.0965 11.6178 38.0508 10.6635 38.0508 9.70926C38.0508 8.75501 37.0965 7.80077 36.1423 8.11885C35.188 8.11885 34.2338 9.0731 34.2338 10.0273C34.2338 10.6635 35.188 11.6178 36.1423 11.6178Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M37.7326 48.8334C36.7784 48.8334 35.8241 48.8334 34.8699 48.8334C34.8699 46.6069 34.8699 44.3803 34.8699 42.1537C34.8699 41.8356 35.188 41.5175 35.506 41.5175C36.7784 40.2452 38.0507 38.9729 39.323 37.7005C39.6411 37.3825 39.6411 37.0644 39.9592 36.4282C39.9592 35.792 39.9592 35.474 39.9592 34.8378C39.9592 33.5655 39.9592 32.2931 38.3688 31.3389C36.4603 30.3846 36.1422 27.84 37.0965 25.9315C37.7326 24.023 39.6411 22.7506 41.8677 23.0687C43.7762 23.0687 45.6847 24.6591 46.0028 26.5676C46.3209 28.4761 45.6847 30.7027 43.7762 31.657C43.14 31.975 42.8219 32.2931 42.8219 33.2474C42.8219 34.8378 43.14 36.7463 42.5039 38.0186C41.8677 39.291 40.5954 40.2452 39.323 41.5175C38.0507 42.4718 37.7326 43.7441 37.7326 45.3345C37.7326 46.2888 37.7326 47.5611 37.7326 48.8334ZM42.8219 27.84C42.8219 26.8857 42.1858 25.9315 40.9134 25.9315C39.9592 25.9315 39.005 26.8857 39.005 27.84C39.005 28.7942 39.9592 29.7485 40.9134 29.7485C42.1858 29.4304 42.8219 28.7942 42.8219 27.84Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M11.6499 48.8336C10.6956 48.8336 9.74137 48.8336 8.78712 48.8336C8.78712 47.2431 8.78712 45.6527 8.78712 44.0623C8.78712 43.4261 8.46904 42.79 8.15095 42.4719C6.87862 41.1996 5.60629 40.2453 4.65204 38.973C4.01588 38.3368 3.6978 37.7007 3.6978 37.3826C3.6978 36.1102 3.6978 34.5198 3.6978 33.2475C3.6978 32.6113 3.6978 32.2932 3.06163 31.9752C0.516968 30.7028 -0.119198 27.8401 1.15313 25.6135C2.42546 23.0688 5.60629 22.4327 7.83287 23.705C10.0595 24.9773 10.6956 28.1582 9.1052 30.3848C8.46904 31.0209 7.83287 31.339 7.19671 31.9752C6.87862 32.2932 6.87862 32.6113 6.56054 32.9294C6.56054 32.9294 6.56054 32.9294 6.56054 33.2475C6.56054 34.5198 6.24246 36.1102 6.56054 37.0645C6.87862 38.0187 8.15095 38.973 9.1052 39.9272C11.0137 41.1996 11.6499 43.1081 11.3318 45.0166C11.3318 45.9708 11.6499 47.2431 11.6499 48.8336ZM5.28821 29.4305C6.24246 29.4305 7.19671 28.7943 6.87862 27.522C6.87862 26.5678 5.92438 25.6135 4.97013 25.9316C4.01588 25.9316 3.06163 26.8858 3.06163 27.8401C3.37971 28.7943 4.33396 29.4305 5.28821 29.4305Z"
                                                    fill="currentColor" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">24/7 Support</Link></h4>
                                        <p>Experience 24/7 customer support and dedicated account management.</p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="zq_h3_service-item-main">
                                <div className="zq_h3_service-item ">
                                    <span className="zq_h3_service-item-number">06</span>
                                    <div className="zq_h3_service-item-icon">
                                        <svg width="46" height="49" viewBox="0 0 46 49" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <g clipPath="url(#clip0_268_202)">
                                                <path
                                                    d="M24.6907 48.8332C23.7364 48.8332 22.7822 48.8332 21.8279 48.8332C21.8279 48.5151 21.8279 47.8789 21.8279 47.5608C21.8279 35.1556 21.8279 22.7504 21.8279 10.3452C21.8279 9.70899 21.8279 9.07282 20.8737 8.75474C18.9652 7.80049 18.0109 5.57391 18.6471 3.34733C19.2832 1.43884 21.1917 0.166504 23.1002 0.166504C25.3268 0.166504 27.2353 1.75692 27.5534 3.66541C28.1896 5.89199 27.2353 7.80049 25.3268 8.75474C24.6907 9.3909 24.6907 9.70899 24.6907 10.3452C24.6907 22.7504 24.6907 34.8375 24.6907 47.2428C24.6907 47.8789 24.6907 48.197 24.6907 48.8332ZM23.1002 3.02925C22.146 3.02925 21.1917 3.9835 21.1917 4.93775C21.1917 5.89199 22.146 6.52816 23.1002 6.52816C24.0545 6.52816 25.0087 5.89199 25.0087 4.61966C25.0087 3.9835 24.0545 3.02925 23.1002 3.02925Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M18.0112 48.8336C17.0569 48.8336 16.1027 48.8336 15.1484 48.8336C15.1484 48.5155 15.1484 48.1975 15.1484 47.8794C15.1484 41.1996 15.1484 34.5199 15.1484 27.8402C15.1484 27.5221 14.8303 26.8859 14.5123 26.5678C12.9218 24.3413 11.0133 22.4328 9.10485 20.5243C8.78677 20.2062 8.78677 19.8881 8.78677 19.57C8.78677 18.2977 8.78677 16.7073 8.78677 15.4349C8.78677 14.7988 8.46868 14.4807 7.83252 13.8445C5.92402 12.8903 4.96977 10.9818 5.60594 8.7552C5.92402 6.8467 7.51444 5.25629 9.42293 4.93821C11.6495 4.62012 13.2399 5.57437 14.1942 7.48287C15.1484 9.70945 14.8303 11.936 13.2399 13.2084L12.9218 13.5264C11.3314 13.8445 11.6495 15.1169 11.6495 16.0711C11.3314 18.2977 11.9676 19.57 13.558 21.1604C15.1484 22.4328 16.1027 23.7051 17.375 24.9774C17.6931 25.2955 18.0112 25.6136 18.0112 25.9317C18.0112 33.5657 18.0112 40.8816 18.0112 48.8336C18.0112 48.5155 18.0112 48.5155 18.0112 48.8336ZM10.0591 11.6179C11.0133 11.6179 11.9676 10.6637 11.9676 9.70945C11.9676 8.7552 11.0133 7.80095 10.0591 7.80095C9.10485 7.80095 8.1506 8.7552 8.1506 9.70945C8.1506 10.6637 9.10485 11.6179 10.0591 11.6179Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M31.0529 48.8334C30.0987 48.8334 29.1444 48.8334 28.1902 48.8334C28.1902 48.5154 28.1902 48.1973 28.1902 47.8792C28.1902 40.8814 28.1902 33.5655 28.1902 26.5676C28.1902 25.9315 28.5083 25.6134 28.8264 24.9772C30.7348 23.0687 32.3253 21.4783 34.2338 19.5698C34.5518 19.2517 34.8699 18.6156 34.8699 18.2975C34.8699 17.3432 34.8699 16.0709 34.8699 15.1167C34.8699 14.4805 34.5518 14.1624 34.2338 13.8443C32.0072 12.8901 31.0529 10.3454 32.0072 7.80077C32.9614 5.57419 35.5061 4.30185 37.7327 5.2561C39.3231 5.89227 40.5954 7.1646 40.9135 9.0731C41.2316 10.9816 40.2773 12.8901 38.6869 13.8443C38.0508 14.1624 37.7327 14.4805 37.7327 15.4348C37.7327 16.7071 37.7327 17.9794 37.7327 19.5698C37.7327 20.206 37.4146 20.5241 37.0965 21.1602C35.188 22.4326 33.5976 24.3411 31.6891 25.9315C31.371 26.5677 31.0529 26.8857 31.0529 27.5219C31.0529 34.2016 31.0529 40.8814 31.0529 47.5611C31.0529 47.8792 31.0529 48.1973 31.0529 48.8334ZM36.1423 11.6178C37.0965 11.6178 38.0508 10.6635 38.0508 9.70926C38.0508 8.75501 37.0965 7.80077 36.1423 8.11885C35.188 8.11885 34.2338 9.0731 34.2338 10.0273C34.2338 10.6635 35.188 11.6178 36.1423 11.6178Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M37.7326 48.8334C36.7784 48.8334 35.8241 48.8334 34.8699 48.8334C34.8699 46.6069 34.8699 44.3803 34.8699 42.1537C34.8699 41.8356 35.188 41.5175 35.506 41.5175C36.7784 40.2452 38.0507 38.9729 39.323 37.7005C39.6411 37.3825 39.6411 37.0644 39.9592 36.4282C39.9592 35.792 39.9592 35.474 39.9592 34.8378C39.9592 33.5655 39.9592 32.2931 38.3688 31.3389C36.4603 30.3846 36.1422 27.84 37.0965 25.9315C37.7326 24.023 39.6411 22.7506 41.8677 23.0687C43.7762 23.0687 45.6847 24.6591 46.0028 26.5676C46.3209 28.4761 45.6847 30.7027 43.7762 31.657C43.14 31.975 42.8219 32.2931 42.8219 33.2474C42.8219 34.8378 43.14 36.7463 42.5039 38.0186C41.8677 39.291 40.5954 40.2452 39.323 41.5175C38.0507 42.4718 37.7326 43.7441 37.7326 45.3345C37.7326 46.2888 37.7326 47.5611 37.7326 48.8334ZM42.8219 27.84C42.8219 26.8857 42.1858 25.9315 40.9134 25.9315C39.9592 25.9315 39.005 26.8857 39.005 27.84C39.005 28.7942 39.9592 29.7485 40.9134 29.7485C42.1858 29.4304 42.8219 28.7942 42.8219 27.84Z"
                                                    fill="currentColor" />
                                                <path
                                                    d="M11.6499 48.8336C10.6956 48.8336 9.74137 48.8336 8.78712 48.8336C8.78712 47.2431 8.78712 45.6527 8.78712 44.0623C8.78712 43.4261 8.46904 42.79 8.15095 42.4719C6.87862 41.1996 5.60629 40.2453 4.65204 38.973C4.01588 38.3368 3.6978 37.7007 3.6978 37.3826C3.6978 36.1102 3.6978 34.5198 3.6978 33.2475C3.6978 32.6113 3.6978 32.2932 3.06163 31.9752C0.516968 30.7028 -0.119198 27.8401 1.15313 25.6135C2.42546 23.0688 5.60629 22.4327 7.83287 23.705C10.0595 24.9773 10.6956 28.1582 9.1052 30.3848C8.46904 31.0209 7.83287 31.339 7.19671 31.9752C6.87862 32.2932 6.87862 32.6113 6.56054 32.9294C6.56054 32.9294 6.56054 32.9294 6.56054 33.2475C6.56054 34.5198 6.24246 36.1102 6.56054 37.0645C6.87862 38.0187 8.15095 38.973 9.1052 39.9272C11.0137 41.1996 11.6499 43.1081 11.3318 45.0166C11.3318 45.9708 11.6499 47.2431 11.6499 48.8336ZM5.28821 29.4305C6.24246 29.4305 7.19671 28.7943 6.87862 27.522C6.87862 26.5678 5.92438 25.6135 4.97013 25.9316C4.01588 25.9316 3.06163 26.8858 3.06163 27.8401C3.37971 28.7943 4.33396 29.4305 5.28821 29.4305Z"
                                                    fill="currentColor" />
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="zq_h3_service-item-content">
                                        <h4><Link href="#">Become #1 App</Link></h4>
                                        <p>Become #1 app for drivers & customers with intuitive UI, correct maps, and
                                            convenient payment methods.</p>
                                        <Link href="#" className="zq_h3_service-item-content-btn">Look More
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M1.99666 15.4933C1.65423 15.8357 1.09913 15.8357 0.756701 15.4933C0.414269 15.1509 0.414269 14.5958 0.756701 14.2533L1.99666 15.4933ZM0.756701 14.2533L13.383 1.62695L14.623 2.86698L1.99666 15.4933L0.756701 14.2533Z"
                                                    fill="currentColor" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.5 1.62683C15.5 1.14257 15.1074 0.75 14.6232 0.75H4.10121C3.61695 0.75 3.22438 1.14257 3.22438 1.62683C3.22438 2.11109 3.61695 2.50366 4.10121 2.50366H13.7463V12.1488C13.7463 12.6331 14.1389 13.0256 14.6232 13.0256C15.1074 13.0256 15.5 12.6331 15.5 12.1488V1.62683Z"
                                                    fill="currentColor" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* service area end */}

        {/* start: Working Process Section */}
        <section className="working-process-section-2 section-gap-x">
            <div className="working-process-section-2-wrap section-gap fix">
                <div className="bg-img" data-bg-image="./assets/images/process/process-2-bg.webp"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-lg-6 col-xl-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title tj-fade-anim"><span>//</span>MIGRATION TO EMAA</span>
                                <h2 className="sec-title tj-split-text-5">Migrate Your Business Seamlessly to
                                    <span>Emaa Solution</span>
                                </h2>
                                <div className="tj-fade-anim" data-delay="0.3">
                                    <p className="desc">Follow these 5 easy steps to ensure a smooth migration for your
                                        ride-hailing business.</p>
                                </div>
                                <div className="tj-fade-anim" data-delay="0.5">
                                    <Link className="tj-primary-btn" href="/">
                                        <span className="btn-text"><span>Learn More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-lg-6 col-xl-5">
                            <div className="process-wrap-2 active-wrapper tj-fade-anim" data-delay="0.3">
                                <div className="process-border-2"></div>

                                <div className="process-item-2 active-item active">
                                    <h4 className="process-step">01</h4>
                                    <div className="process-content">
                                        <h5 className="title">Book a Call</h5>
                                        <p className="desc">Let’s discuss the migration process tailored to your business.
                                            <br/><small>*Available depending on OS version</small>
                                        </p>
                                    </div>
                                </div>

                                <div className="process-item-2 active-item">
                                    <h4 className="process-step">02</h4>
                                    <div className="process-content">
                                        <h5 className="title">Sign Up for a Personalized Demo</h5>
                                        <p className="desc">Share your business needs and software requirements, and go
                                            through the Emaa demo to see if it fits.</p>
                                    </div>
                                </div>

                                <div className="process-item-2 active-item">
                                    <h4 className="process-step">03</h4>
                                    <div className="process-content">
                                        <h5 className="title">Define Required Actions</h5>
                                        <p className="desc">Depending on your current ride-hailing solution, we’ll plan the
                                            migration process.</p>
                                    </div>
                                </div>

                                <div className="process-item-2 active-item">
                                    <h4 className="process-step">04</h4>
                                    <div className="process-content">
                                        <h5 className="title">Manage Data Import Together</h5>
                                        <p className="desc">We’ll import all drivers with their current earnings and send
                                            automatic invites to the new app.</p>
                                    </div>
                                </div>

                                <div className="process-item-2 active-item">
                                    <h4 className="process-step">05</h4>
                                    <div className="process-content">
                                        <h5 className="title">Release Build & Mobile App Updates</h5>
                                        <p className="desc">Performed by Emaa staff* – or replace the Customer app or
                                            provide a redirect to the new Customer app.</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* end: Working Process Section */}

        {/* start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">[ Success Stories & Migration ]</span>
                            <h2 className="sec-title tj-split-text-1">You’re in Good Company. 400+ Companies Use Emaa Apps
                                Worldwide</h2>
                            <p className="desc tj-fade-anim">See how other ride-hailing companies migrated to Emaa from
                                WhatsApp, call centers, and other taxi platforms.</p>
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
                                <h4 className="title"><Link href="#">Kaiian: Leading in Saudi Arabia alongside Uber and
                                        Careem</Link></h4>
                                <p className="desc">Discover how Kaiian became one of the top ride-hailing companies in
                                    Saudi Arabia by migrating to Emaa.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-2.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title"><Link href="#">How Loyal Transportation Succeeded Against Uber and Lyft
                                        in Canada</Link></h4>
                                <p className="desc">Learn the strategies Loyal Transportation used to compete with Uber and
                                    Lyft after switching to Emaa.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-3.png" alt=""/></Link>
                            </div>
                            <div className="blog-content">
                                <h4 className="title"><Link href="#">TaxiBit: Fastest-Growing Ride-Hailing Platform in Central
                                        America</Link></h4>
                                <p className="desc">See how TaxiBit leveraged Emaa to become the fastest-growing
                                    ride-hailing company in Central America.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* end: Blog Section */}

        {/* start: Service Section */}
        <section className="tj-service-section section-gap">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading style-2">
                            <span className="sub-title tj-fade-anim"><span>//</span>Why Emaa?</span>
                            <div className="sec-heading-inner">
                                <h2 className="sec-title tj-split-text-5">Reliable Ride-Hailing Solutions for Your
                                    <span>Business.</span>
                                </h2>
                                <div className="tj-fade-anim d-lg-inline-flex d-none" data-delay="0.1">
                                    <Link className="tj-primary-btn mt-20" href="/features">
                                        <span className="btn-text"><span>Explore More</span></span>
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
                                    <i className="tji-phone"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Superb Apps</Link></h4>
                                    <p className="desc">Fully brandable Customer and Driver apps for iOS and Android that
                                        are user-friendly, well-designed, and match the functionality of Uber, Lyft, and
                                        Bolt.</p>
                                </div>
                            </div>
                            <span className="item-count">01.</span>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-computer"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Highest Stability</Link></h4>
                                    <p className="desc">We process 2 million orders daily and have 99% uptime.



                                        Most solutions have a daily limit (often it’s no more than 10,000 trips per
                                        day!) - we don’t.</p>
                                </div>
                            </div>
                            <span className="item-count">02.</span>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.5">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-network"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Free Expertise</Link></h4>
                                    <p className="desc">With over 12 years of market data, Emaa provides free access to
                                        business and marketing resources, including webinars, guides, reports, and
                                        knowledge base.</p>
                                </div>
                            </div>
                            <span className="item-count">03.</span>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.1">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-consulting"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Superior Technical Support</Link></h4>
                                    <p className="desc">Dedicated support team ready to assist you with any issues, making
                                        Emaa’s customer support a rare standout in ride-hailing platforms.</p>
                                </div>
                            </div>
                            <span className="item-count">04.</span>
                        </div>
                    </div>

                    <div className="col-xl-4 col-md-6">
                        <div className="service-item service-item-2 tj-fade-anim" data-delay="0.3">
                            <div className="service-inner">
                                <div className="service-icon">
                                    <i className="tji-development"></i>
                                </div>
                                <div className="service-content">
                                    <h4 className="title"><Link href="#">Flexible Pricing</Link></h4>
                                    <p className="desc">Our pricing depends on the current stage of your business, as well
                                        as your business goals and requirements for a ride-hailing platform. Book a call
                                        to discuss your custom offer.</p>
                                </div>
                            </div>
                            <span className="item-count">05.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* end: Service Section */}

        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>Start today</span>
                                <h2>Not sure if you need a new ride‑hailing platform?</h2>
                                <p>Try Emaa for yourself to see what it can offer your business.</p>
                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="sign-up">
                                        <span className="btn-text"><span>Try Emaa for free</span></span>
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