"use client";
import Link from "next/link";
import { useEffect } from "react";
export default function EmaaLight() {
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
   {/*end: Search Popup */}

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



    <main id="primary" className="site-main">

       {/*start: Hero Slider */}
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

                   {/*Slide 1 */}
                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-1.png"></div>
                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                EMAA — Taxi Software
                                            </span>

                                            <h1 className="title">
                                                Taxi software for small fleets
                                            </h1>

                                            <div className="desc">
                                                Take your taxi business online in just 1 day.<br/>
                                                Switch from WhatsApp or phone bookings to an app-based platform for
                                                free.<br/>
                                                1,000 free monthly rides — No risks, no investments.
                                            </div>

                                            <Link className="tj-primary-btn slider_btn" href="#">
                                                <span className="btn-text"><span>Try Demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>

                                            <div className="desc" style={{marginTop:"10px"}}>
                                                Trusted by 7,000+ taxi companies worldwide
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Slide 2 */}
                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-2.webp"></div>

                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                EMAA — Taxi Software
                                            </span>

                                            <h1 className="title">
                                                Take your taxi business online in 1 day
                                            </h1>

                                            <div className="desc">
                                                Switch from WhatsApp or phone bookings to an app-based platform for
                                                free.<br/>
                                                1,000 free monthly rides — No risks, no investments.
                                            </div>

                                            <Link className="tj-primary-btn slider_btn" href="#">
                                                <span className="btn-text"><span>Try Demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>

                                            <div className="desc" style={{marginTop:"10px"}}>
                                                Trusted by 7,000+ taxi companies worldwide
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Slide 3 */}
                    <div className="swiper-slide tj_slider_item">
                        <div className="slider-bg" data-bg-image="./assets/images/slider/h3-slider-img-3.png"></div>

                        <div className="container">
                            <div className="row">
                                <div className="col">
                                    <div className="slier_content_wrapper">
                                        <div className="slider_content">
                                            <span className="sub-title ">
                                                <i className="tji-subtitle-2"></i>
                                                EMAA — Taxi Software
                                            </span>

                                            <h1 className="title">
                                                No risks, no investments
                                            </h1>

                                            <div className="desc">
                                                Get your fleet online instantly with our free platform.<br/>
                                                Enjoy 1,000 free monthly rides with no setup costs.
                                            </div>

                                            <Link className="tj-primary-btn slider_btn" href="#">
                                                <span className="btn-text"><span>Try Demo</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                            </Link>

                                            <div className="desc" style={{marginTop:"10px"}}>
                                                Trusted by 7,000+ taxi companies worldwide
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

               {/*slider navigation */}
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


       {/*start: Hero Slider */}
        <section className="tj-features-section">
            <div className="container">
                <div className="row">
                    <div className="col d-flex justify-content-end">
                        <div className="tj_features_wrap">
                            <div className="feature_item">
                                <div className="feature_icon">
                                    <i className="tji-thumbs-up"></i>
                                </div>
                                <div className="feature_content">
                                    <h4 className="title">Proven Record</h4>
                                    <div className="desc">With a portfolio of successful projects and satisfied.</div>
                                </div>
                            </div>
                            <div className="feature_item">
                                <div className="feature_icon">
                                    <i className="tji-idea"></i>
                                </div>
                                <div className="feature_content">
                                    <h4 className="title">Tailored Solutions</h4>
                                    <div className="desc">Our services are customized to meet your business.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
       {/*end: Hero Slider */}

        <section className="tj-blog-section section-gap fix">
            <div className="container">

               {/*BLOCK 1 */}
                <div className="row">
                    <div className="col">
                        <div className="tj_blog_wrap tj_blog_wrap_2">
                            <div className="blog-item tj-fade-anim" data-delay="0.3">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="#"><img src="assets/images/blog/blog-1.png" alt=""/></Link>
                                </div>
                                <div className="blog-content">

                                    <div className="blog-meta">
                                        <span className="categories"><Link href="#">Smart start</Link></span>
                                        <span>By <Link href="#">EMAA</Link></span>
                                    </div>

                                    <h4 className="title">
                                        <Link href="#">
                                            Start a taxi company is hard. We make it easy.
                                        </Link>
                                    </h4>

                                    <div className="excerpt">
                                        Start a taxi company is hard. It’s risky, expensive, and takes lots of time and
                                        effort.
                                        Our solution will simplify your start. It is easy to use, easy to launch, and
                                        risk-free.
                                        EMAA is here for your bright ride-hailing future.
                                    </div>

                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Learn More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

               {/*BLOCK 2 */}
                <div className="row" style={{marginTop:"30px"}}>
                    <div className="col">
                        <div className="tj_blog_wrap tj_blog_wrap_2">
                            <div className="blog-item tj-fade-anim" data-delay="0.3" dir="rtl">
                                <div className="blog-thumb img-reveal-2">
                                    <Link href="#"><img src="assets/images/blog/blog-2.png" alt=""/></Link>
                                </div>
                                <div className="blog-content" dir="ltr">

                                    <div className="blog-meta">
                                        <span className="categories"><Link href="#">Best dispatch software</Link></span>
                                        <span>By <Link href="#">EMAA</Link></span>
                                    </div>

                                    <h4 className="title">
                                        <Link href="#">
                                            What is EMAA?
                                        </Link>
                                    </h4>

                                    <div className="excerpt">
                                        EMAA is a set of tools for launching flawless taxi or delivery services.
                                        It gives your business online orders without the need to install applications.
                                        EMAA is risk-free for you: you don’t need to pay for it.
                                        You can just start building your company. Yes, we mean it. Sign up and go.
                                    </div>

                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Learn More</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>


       {/*start: Working Process Section */}
        <section className="tj-working-process-section section-gap fix">
            <div className="process-area">
                <div className="process-border tj-fade-anim" data-delay="1" data-direction="left"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="process-wrap tj-slide-wrap">

                               {/*01 Driver app */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">01.</span>
                                    <div className="process-content">
                                        <h4 className="title">Driver app</h4>
                                        <p className="desc">
                                            An iOS and Android mobile application for drivers to stay connected
                                            anywhere, anytime,
                                            and accept orders. Automated driver billing and intelligent order assignment
                                            will
                                            make your work easier.
                                        </p>
                                    </div>
                                </div>

                               {/*02 Web booking app */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">02.</span>
                                    <div className="process-content">
                                        <h4 className="title">Web booking app</h4>
                                        <p className="desc">
                                            Your customers can make orders through a simple web application available on
                                            mobile
                                            and desktop browsers. A perfect quick start for you and an easy process for
                                            users.
                                        </p>
                                    </div>
                                </div>

                               {/*03 My hub */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">03.</span>
                                    <div className="process-content">
                                        <h4 className="title">My hub</h4>
                                        <p className="desc">
                                            Manage your new business with My hub: drivers, orders, rates, reports, and
                                            more.
                                            Everything you need for back-office operations in one place. Great for
                                            tracking
                                            performance!
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

           {/*SECOND ROW */}
            <div className="process-area">
                <div className="process-border tj-fade-anim" data-delay="1" data-direction="left"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="process-wrap tj-slide-wrap">

                               {/*04 Operator app */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">04.</span>
                                    <div className="process-content">
                                        <h4 className="title">Operator app</h4>
                                        <p className="desc">
                                            Do your customers order via phone? No problem! The Operator app lets you
                                            handle
                                            phone orders efficiently while keeping all order information organized.
                                        </p>
                                    </div>
                                </div>

                               {/*05 Community */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">05.</span>
                                    <div className="process-content">
                                        <h4 className="title">Community</h4>
                                        <p className="desc">
                                            Need help or want to share feedback? Community is a platform for asking
                                            questions,
                                            networking, finding partners, and exploring use cases.
                                        </p>
                                    </div>
                                </div>
                               {/*06 Support & Performance Tracking */}
                                <div className="process-item tj-slide-left">
                                    <span className="process-step">06.</span>
                                    <div className="process-content">
                                        <h4 className="title"> Performance Tracking</h4>
                                        <p className="desc">
                                            Stay confident with continuous support and advanced performance tracking
                                            tools.
                                            Monitor your operations, improve efficiency, and resolve issues quickly with
                                            EMAA’s
                                            integrated support system.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

       {/*end: Working Process Section */}

       {/*start: Testimonial Section */}
        <section className="tj-testimonial-section-3 section-gap overflow-hidden">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="sec-heading style-3 sec-heading-centered">
                            <span className="sub-title tj-fade-anim" data-delay="0.2" data-duration="0.5"><i
                                    className="tji-subtitle-2"></i>Success
                                Stories</span>
                            <h2 className="sec-title tj-split-text-3">Building Success with Client Feedback.</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid gx-0">
                <div className="row">
                    <div className="col">
                        <div className="h3_testimonial_slider swiper swiper-container tj-fade-anim" data-delay=".3">
                            <div className="swiper-wrapper">

                               {/*Portugal */}
                                <div className="swiper-slide">
                                    <div className="testimonial_item_2">
                                        <div className="testimonial_thumb">
                                            <img src="./assets/images/testimonial/h3-testimonial-1.webp" alt=""/>

                                            <Link className="video_btn video-popup" data-autoplay="true" data-vbtype="video"
                                                data-maxwidth="1200px"
                                                href="https://www.youtube.com/watch?v=MLpWrANjFbI">
                                                <i className="tji-play"></i>
                                            </Link>
                                        </div>

                                        <div className="testimonial_content">
                                            <div className="star-ratings">
                                                <div className="fill-ratings" style={{width: "95%"}}>
                                                    <span>★★★★★</span>
                                                </div>
                                                <div className="empty-ratings">
                                                    <span>★★★★★</span>
                                                </div>
                                            </div>

                                            <div className="desc">
                                                <p>
                                                    The platform's revolutionary approach to the mobility platforms
                                                    market
                                                    has been a game-changer and greatly contributed to the growth of
                                                    Pktransfer.
                                                    The ease of use simplified our operations, allowing us to deliver
                                                    seamless
                                                    mobility solutions. We are grateful for the platform’s contribution
                                                    and look
                                                    forward to continued innovation together.
                                                </p>
                                            </div>

                                            <div className="author_info">
                                                <h4 className="name">Pktransfer</h4>
                                                <span className="designation">Taxi in Portugal — Portugal</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                               {/*Kazakhstan */}
                                <div className="swiper-slide">
                                    <div className="testimonial_item_2">
                                        <div className="testimonial_thumb">
                                            <img src="./assets/images/testimonial/h3-testimonial-2.webp" alt=""/>

                                            <Link className="video_btn video-popup" data-autoplay="true" data-vbtype="video"
                                                data-maxwidth="1200px"
                                                href="https://www.youtube.com/watch?v=MLpWrANjFbI">
                                                <i className="tji-play"></i>
                                            </Link>
                                        </div>

                                        <div className="testimonial_content">
                                            <div className="star-ratings">
                                                <div className="fill-ratings" style={{width: "95%"}}>
                                                    <span>★★★★★</span>
                                                </div>
                                                <div className="empty-ratings">
                                                    <span>★★★★★</span>
                                                </div>
                                            </div>

                                            <div className="desc">
                                                <p>
                                                    I've been using Emaa.Light for about six months and I'm very happy
                                                    with
                                                    the results. I launched my taxi service in four cities. The platform
                                                    offers the
                                                    best market conditions, low commissions, and an intuitive Admin
                                                    Panel.
                                                    Reports are excellent, and 24/7 support is a huge advantage. I
                                                    highly
                                                    recommend Emaa.Light.
                                                </p>
                                            </div>

                                            <div className="author_info">
                                                <h4 className="name">ToychPro</h4>
                                                <span className="designation">Taxi in Kazakhstan — Kazakhstan</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                               {/*Sri Lanka */}
                                <div className="swiper-slide">
                                    <div className="testimonial_item_2">
                                        <div className="testimonial_thumb">
                                            <img src="./assets/images/testimonial/h3-testimonial-3.webp" alt=""/>

                                            <Link className="video_btn video-popup" data-autoplay="true" data-vbtype="video"
                                                data-maxwidth="1200px"
                                                href="https://www.youtube.com/watch?v=MLpWrANjFbI">
                                                <i className="tji-play"></i>
                                            </Link>
                                        </div>

                                        <div className="testimonial_content">
                                            <div className="star-ratings">
                                                <div className="fill-ratings" style={{width: "95%"}}>
                                                    <span>★★★★★</span>
                                                </div>
                                                <div className="empty-ratings">
                                                    <span>★★★★★</span>
                                                </div>
                                            </div>

                                            <div className="desc">
                                                <p>
                                                    I’m very happy with your company and the Dispatching Panel. Very
                                                    friendly
                                                    and easy to work with. I worked previously with Taxicallers — they
                                                    are ok,
                                                    but Emaa.Light gives more freedom and makes it easier to do
                                                    business.
                                                    We're setting up marketing in Sri Lanka and South India and
                                                    launching in
                                                    Canada as well. Alexandra and Michael were extremely helpful.
                                                </p>
                                            </div>

                                            <div className="author_info">
                                                <h4 className="name">LKA Emaa</h4>
                                                <span className="designation">Sri Lanka</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                               {/*South Africa */}
                                <div className="swiper-slide">
                                    <div className="testimonial_item_2">
                                        <div className="testimonial_thumb">
                                            <img src="./assets/images/testimonial/h3-testimonial-1.webp" alt=""/>

                                            <Link className="video_btn video-popup" data-autoplay="true" data-vbtype="video"
                                                data-maxwidth="1200px"
                                                href="https://www.youtube.com/watch?v=MLpWrANjFbI">
                                                <i className="tji-play"></i>
                                            </Link>
                                        </div>

                                        <div className="testimonial_content">
                                            <div className="star-ratings">
                                                <div className="fill-ratings" style={{width: "95%"}}>
                                                    <span>★★★★★</span>
                                                </div>
                                                <div className="empty-ratings">
                                                    <span>★★★★★</span>
                                                </div>
                                            </div>

                                            <div className="desc">
                                                <p>
                                                    Based on my personal experience, Emaa is the best. As a software
                                                    developer,
                                                    I tried many platforms before discovering Emaa — and this system is
                                                    truly
                                                    the best I’ve ever used.
                                                </p>
                                            </div>

                                            <div className="author_info">
                                                <h4 className="name">iCTV live</h4>
                                                <span className="designation">South Africa</span>
                                            </div>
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
       {/*end: Testimonial Section */}

       {/*start: Choose Section */}
        <section className="tj-choose-section fix section-gap">
            <div className="container">

                <div className="row rg-30">

                   {/*Use your own brand */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-thumbs-up"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Use your own brand</h4>
                                    <p className="desc">Advantage: Use your own brand to launch with full identity control.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Test business model */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-idea"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Test your business model</h4>
                                    <p className="desc">Advantage: Launch fast and validate your mobility startup idea.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Be independent */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-rocket"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Be independent</h4>
                                    <p className="desc">Advantage: Build a business where you fully control operations.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Show traction to investors */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-hand-2"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Show traction to investors</h4>
                                    <p className="desc">Advantage: Demonstrate real user activity and market demand.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

               {/*Row 2 */}
                <div className="row rg-30" style={{marginTop:"30px"}}>

                   {/*Use in any city */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-thumbs-up"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">For any city size</h4>
                                    <p className="desc">Advantage: Works perfectly in small, medium, and big cities.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Scale with QR codes */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-idea"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Scale with QR codes</h4>
                                    <p className="desc">Advantage: Grow fast using QR-based user acquisition.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*Work with partners */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="top">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-rocket"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Partner with restaurants & hotels</h4>
                                    <p className="desc">Advantage: Collaborate with hotels & restaurants for more rides.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                   {/*It’s free – risk-free experience */}
                    <div className="col-xl-3 col-md-6">
                        <div className="choose-box tj-fade-anim" data-delay=".3" data-duration="1" data-direction="bottom">
                            <div className="choose-inner">
                                <div className="choose-icon">
                                    <i className="tji-hand-2"></i>
                                </div>
                                <div className="choose-content">
                                    <h4 className="title">Still in doubt?</h4>
                                    <p className="desc">It’s free! The only thing you risk is gaining more experience.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>

       {/*end: Choose Section */}

       {/*start: FAQ Section */}
        <section className="tj-faq-section-2 section-gap section-gap-x fix">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="faq-left">
                            <div className="sec-heading style-2">
                                <span className="sub-title tj-fade-anim"><span>//</span>Answers to all questions</span>
                                <h2 className="sec-title tj-split-text-5">Still have <span>questions?</span></h2>
                                <div className="tj-fade-anim">
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Ask the Community</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>
                                </div>
                            </div>

                            <div className="faq-contact tj-fade-anim">
                                <h5 className="title">
                                    Need more help? Reach out anytime and we’ll assist you.
                                </h5>
                                <div className="faq-contact-item">
                                    <ul className="faq-contact-list">
                                        <li><img src="./assets/images/testimonial/client-1.webp" alt=""/></li>
                                        <li><i className="tji-phone-2"></i></li>
                                    </ul>
                                    <div className="faq-contact-number-wrapper">
                                        <p className="desc">Call us now</p>
                                        <h5 className="faq-contact-number"><Link href="tel:+1888333-8181">+1 (302) 466-5644</Link>
                                        </h5>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="tj_accordion tj_accordion_2" id="tjAccordion01">

                           {/*FAQ 1 */}
                            <div className="accordion_item active tj-fade-anim">
                                <button className="accordion_title" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-1" aria-expanded="true">
                                    What do I pay for using the Emaa.Light solution?
                                </button>
                                <div id="accordion-1" className="collapse show" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        You can make up to 1,000 trips per month for free — no hidden fees or retainers.
                                        When your business grows beyond 1,000 trips, you only pay a 1.9% commission per
                                        trip.
                                        It's a cost-effective way for new taxi companies to innovate on a budget.
                                    </div>
                                </div>
                            </div>

                           {/*FAQ 2 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-2" aria-expanded="false">
                                    How can I access the Emaa.Light products?
                                </button>
                                <div id="accordion-2" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Just click the “Launch Emaa.Light” button and sign up with your email.
                                        You’ll receive an email with a login link giving instant access to all products
                                        —
                                        the Driver app, My Hub (admin panel), Operator panel, and the passenger booking
                                        system.
                                    </div>
                                </div>
                            </div>

                           {/*FAQ 3 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-3" aria-expanded="false">
                                    For whom is this solution?
                                </button>
                                <div id="accordion-3" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Emaa.Light is ideal for entrepreneurs launching a new taxi or delivery business.
                                        It’s also suitable for existing taxi companies that want to modernize
                                        operations.
                                        Over 8,000 young mobility companies worldwide have used Emaa.Light to launch.
                                    </div>
                                </div>
                            </div>

                           {/*FAQ 4 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-4" aria-expanded="false">
                                    Where can I operate via your platform?
                                </button>
                                <div id="accordion-4" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        You can operate anywhere in the world.
                                        The system supports 50+ languages, with new ones continuously added.
                                    </div>
                                </div>
                            </div>

                           {/*FAQ 5 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-5" aria-expanded="false">
                                    I am a taxi driver. What can you offer me?
                                </button>
                                <div id="accordion-5" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Emaa.Light doesn’t hire drivers or provide taxi services.
                                        But if you're a driver and want to start your own taxi company, it’s the perfect
                                        tool:
                                        minimal investment, free to start, and ideal to reinvest profits into growth.
                                    </div>
                                </div>
                            </div>

                           {/*FAQ 6 */}
                            <div className="accordion_item tj-fade-anim">
                                <button className="accordion_title collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#accordion-6" aria-expanded="false">
                                    Why is your solution free-to-use?
                                </button>
                                <div id="accordion-6" className="collapse" data-bs-parent="#tjAccordion01">
                                    <div className="accordion-body accordion_content">
                                        Starting a company is hard, risky, and expensive.
                                        Emaa.Light was created to give entrepreneurs a strong, low-risk start.
                                        Use the full system for free and only pay when your business is ready to grow.
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>

       {/*end: FAQ Section */}

       {/*start: Blog Section */}
        <section className="tj-blog-section section-gap fix">
            <div className="container">

               {/*Section Header */}
                <div className="row">
                    <div className="col-12">
                        <div className="sec-heading sec-heading-centered">
                            <span className="sub-title tj-fade-anim">Trending now</span>
                            <h2 className="sec-title tj-split-text-1">See all articles</h2>
                            <p className="mt-2 tj-fade-anim">See how it works, step by step</p>
                        </div>
                    </div>
                </div>

               {/*Row 1 */}
                <div className="row rg-30">

                   {/*Article 1 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-1.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">2</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Sign up Emaa.Light</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">How to Get Started with Emaa.Light: A Step-by-Step Registration
                                        Guide</Link>
                                </h4>
                                <p className="desc">
                                    Welcome to Emaa.Light — the platform designed to help you launch and manage your
                                    taxi or delivery business effortlessly.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                   {/*Article 2 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-3.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">6</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Startup</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">Best Low-Cost Business Ideas Based on Market Trends in 2025</Link>
                                </h4>
                                <p className="desc">
                                    Explore the smartest low-cost business ideas like ride-hailing, delivery fleets,
                                    mobile car wash, courier services, and more.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                   {/*Article 3 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-4.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">8</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Startup · Strategy</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">How to Manage Your Taxi Business in 2025: WhatsApp, Call Center, or Taxi
                                        Software?</Link>
                                </h4>
                                <p className="desc">
                                    Learn the best-proven operational strategy for taxi businesses growing beyond 5–10
                                    cars.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

               {/*Row 2 */}
                <div className="row rg-30" style={{marginTop: "20px"}}>

                   {/*Article 4 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-5.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">5</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Startup</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">How Do You Start a Taxi Business with One Car in 2025?</Link>
                                </h4>
                                <p className="desc">
                                    Learn how to launch a full taxi business with only one vehicle using affordable
                                    tools like Emaa.Light.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                   {/*Article 5 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-2.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">9</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Case Study</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">How a Taxi Business in Kazakhstan Hit 4,000 Orders in a Month Using
                                        Emaa.Light</Link>
                                </h4>
                                <p className="desc">
                                    Discover how ToychPro expanded to 3 cities in 90 days with zero upfront software
                                    costs.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                   {/*Article 6 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.3">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/h1_4.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">12</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Startup · Strategy</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">Impressive Business Plan for Taxi Startups</Link>
                                </h4>
                                <p className="desc">
                                    Attract investors, validate your startup, and understand your business model in
                                    depth.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

               {/*Row 3 */}
                <div className="row rg-30" style={{marginTop: "20px"}}>

                   {/*Article 7 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.1">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/blog-6.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">8</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Startup</Link></span>
                                </div>
                                <h4 className="title"><Link href="#">Top Free Dispatch Software for African Startups 2025</Link>
                                </h4>
                                <p className="desc">
                                    Explore the most efficient and affordable dispatch solutions for emerging African
                                    markets.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                   {/*Article 8 */}
                    <div className="col-lg-4 col-md-6">
                        <div className="blog-item tj-fade-anim" data-delay="0.2">
                            <div className="blog-thumb img-reveal-2">
                                <Link href="#"><img src="assets/images/blog/h1_2.png" alt=""/></Link>
                                <div className="blog-date">
                                    <span className="date">4</span>
                                    <span className="month">Min</span>
                                </div>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta">
                                    <span className="categories"><Link href="#">Strategy</Link></span>
                                </div>
                                <h4 className="title">
                                    <Link href="#">Trends in Ride-Hailing and Taxi Businesses in 2025</Link>
                                </h4>
                                <p className="desc">
                                    Discover the rise of super apps, EV adoption, regulations, and future mobility
                                    trends.
                                </p>
                                <Link className="tj-text-btn" href="#">
                                    <span className="btn-inner">
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        <span className="btn-text"><span>Read More</span></span>
                                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>

       {/*end: Blog Section */}

        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>Start your journey</span>
                                <h2>Start your journey with Emaa.Light</h2>
                                <p>
                                    Join 7,000+ taxi startups that entered the ride-hailing industry
                                    with Emaa.Light.
                                    It’s fast, risk-free, and engineered to help you launch and grow smoothly.
                                </p>

                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>It's Free. Sign Up Now</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>

                                    <Link className="tj-text-btn" href="#" target="_blank" rel="noreferrer">
                                        <span className="btn-inner">
                                            <span className="btn-text"><span>Ask the community</span></span>
                                            <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <picture className="driver-app-bottom__image">
                                <img src="assets/images/blog/blog-2.png" alt="Emaa.Light apps hero" className="w-100"/>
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
