"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function serviceTypes() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const filterBtns = document.querySelectorAll(
        ".filter-btn-services:not(.disabled)"
      );
      const categories = document.querySelectorAll(".service-category-services");

      filterBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          filterBtns.forEach((b) => b.classList.remove("active"));
          this.classList.add("active");

          const filter = this.getAttribute("data-filter");

          if (filter === "all") {
            categories.forEach((cat) => {
              cat.style.display = "block";
            });
          } else {
            categories.forEach((cat) => {
              cat.style.display = "none";
            });

            const targetCategory = document.getElementById(filter);

            if (targetCategory) {
              targetCategory.style.display = "block";

              setTimeout(() => {
                targetCategory.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }, 100);
            }
          }
        });
      });

      // ==========================
      //  تأثير hover للبطاقات
      // ==========================
      const serviceCards =
        document.querySelectorAll(".service-card-services");

      serviceCards.forEach((card) => {
        card.addEventListener("mouseenter", function () {
          this.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", function () {
          this.style.transform = "translateY(0)";
        });
      });

      // ==========================
      //  كود السلايدر
      // ==========================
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



    <main id="primary" className="site-main">
        <div className="top-space-125"></div>

        {/* start: Breadcrumb Section */}
        <section className="tj-page-header fix">
            <div className="hero-bg" data-bg-image="assets/images/hero/hero-bg.webp"></div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="tj-page-header-content text-center">
                            <h1 className="tj-page-title tj-split-text-2">Discover. Boost your business</h1>
                        </div>
                        <div className=" tj-fade-anim featuer d-none d-md-inline-flex" data-delay="0.5"
                            style={{marginTop: "30px"}}>
                            <Link className="tj-primary-btn" href="/blog">
                                <span className="btn-text"><span>I want to try it now</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </section>
        {/* end: Breadcrumb Section */}

        <div className="container-services">
            <aside className="sidebar-services">
                <nav className="filter-nav-services">
                    <button className="filter-btn-services active" data-filter="all">All types</button>
                    <button className="filter-btn-services" data-filter="cars">Cars</button>
                    <button className="filter-btn-services" data-filter="delivery">Delivery</button>
                    <button className="filter-btn-services" data-filter="electric">Electric</button>
                    <button className="filter-btn-services" data-filter="wheels">Wheels</button>
                    <button className="filter-btn-services" data-filter="vans">Vans</button>
                    <button className="filter-btn-services" data-filter="trucks">Trucks</button>
                    <button className="filter-btn-services" data-filter="services">Services</button>
                    <button className="filter-btn-services" data-filter="special">Wheelchair accessible</button>
                    <button className="filter-btn-services disabled" data-filter="air-sea">By air and sea</button>
                    <button className="filter-btn-services disabled" data-filter="professionals">Professionals</button>
                </nav>
            </aside>

            <main className="content-services">
                <section className="service-category-services" id="cars" data-category="cars">
                    <h2 className="service-category-services">Cars</h2>
                    <p className="category-description-services">Types of cars for every wallet and occasion.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/83dc2eee6f8ec5e8b4ce887591ba86a0/d9128/Economy.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Economy</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/83dc2eee6f8ec5e8b4ce887591ba86a0/d9128/Economy.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">classNameic</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/83044dda7d90df989ba71d87844639cc/d9128/Business.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Business</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/aedf9f72eef289f597884459dac11309/d9128/Luxury.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Luxury</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/c7a911f2745ee1a19359b6304af30d9e/565f0/mercedes-maybach.png"
                                    alt=""/></div>
                            <div className="service-name-services">Mercedes Maybach</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/bfd437c11655df089dd7e8ead01dfbf0/d9128/BlackCar.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Black car</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/db107e716f2b8f689729c559e0d1c441/d9128/BlackCab.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Black cab</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/edee626b44b92e081c0035fff295a9bd/d9128/SUV.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">SUV</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/ad03db201fec8bc65d3f5cb0e88634e3/d9128/GirlsDriveGirls.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Female driver</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/158656445ecbce3e83c40ae2ea5761d7/d9128/ExeptionalUniqueCars.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Exceptional (unique car)</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/b147c185d5d8cd0dd9f0c0f9baa48b7d/661d0/Limousine.png"
                                    alt=""/></div>
                            <div className="service-name-services">Limousine</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/9845755da3effdcfab66f5cc286a69d9/68645/Airport.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Airport transfer</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/1a28a5ac733925841dc082b24b02139f/68645/WithChildSeat.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">With child seat</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/cb78042bae12a71d59f4c7e14d5c6a5e/eea8c/pet-friendly.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Pet friendly</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="delivery" data-category="delivery">
                    <h2 className="service-category-services">Delivery service</h2>
                    <p className="category-description-services">New opportunities for the ride-hailing business.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/8025a2c1496eb2e11b9e5e60eceefe8a/68645/BICYCLE.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Bike courier</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/f8cb1d53c1805f78b70236ee14f728e3/d9128/Scooter.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Courier</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/83dc2eee6f8ec5e8b4ce887591ba86a0/d9128/Economy.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Car</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/34617a2a911a531d4c4da79dca62566b/68645/SMALL_CARGO_VAN.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Small cargo van</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/71dc21f934302cf9e27367fc18ceca2f/68645/MEDIUM_CARGO_VAN.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Medium cargo van</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/5d45bf748a1495e66535990b7cedd1e2/68645/CommercialMinibus.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Commercial minibus</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/4e4a523eafaa85a516dcb1eaa11715ea/661d0/COMMERCIAL_MINIBUS_LONG.png"
                                    alt=""/></div>
                            <div className="service-name-services">Commercial minibus long</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="electric" data-category="electric">
                    <h2 className="service-category-services">Electric</h2>
                    <p className="category-description-services">New option for ride-hailing business. Eco-friendly Tesla
                        options for innovative services.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/7a3d9ccdbabd576c50f40454df7f50a1/76035/ELECTRIC_VEHICLE.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Electric vehicle</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/a3b168a00c0eb7fbf6fefb06d8c6a7d1/d9128/Tesla.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tesla</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/e7ccee352b1d1f41e0310ed2cadb851a/d9128/TeslaModelX.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tesla model X</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/1c3c01ad689e1057ca9b479e0aa22906/d9128/TeslaModel3.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tesla model 3</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/90a3e22140e867f0821299b699a73f08/76035/BLACK_CAB_ELECTRIC.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Electric black cab</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="wheels" data-category="wheels">
                    <h2 className="service-category-services">Wheels</h2>
                    <p className="category-description-services">Four wheels are not always needed. Choose the most
                        maneuverable jam-killer option.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/d1c33c421de2bbf4ebefb3b6322a5d81/661d0/Rickshaw.png"
                                    alt=""/></div>
                            <div className="service-name-services">Rickshaw</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/5b6cf62648aaccbbe52e63879c608331/661d0/RickshawCargo.png"
                                    alt=""/></div>
                            <div className="service-name-services">Rickshaw cargo</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/7d0c227dd347913902c28dfbfedc83a6/661d0/RickshawDelivery.png"
                                    alt=""/></div>
                            <div className="service-name-services">Rickshaw delivery</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/a7a20abdc6dcebe04919a1ca0f5b8b0a/d9128/Rormork.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Rormork</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/6cbda53229eba51fb601db0c95dd38ad/d9128/Moto.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Moto</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/fdf96f02f53dd00af8ab13077c7626a4/d9128/MotoXL.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Moto XL</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/f8cb1d53c1805f78b70236ee14f728e3/d9128/Scooter.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Scooter</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/03d0fe7a8b1520ded76f1b23a670cc4b/d9128/Pedicab.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Pedicab</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/def7325b7da25e2258675777fcdceb0a/68645/TriporteurDocker.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Cargo motorcycle</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/1dfc132613e9b8fee694c27a96a7420c/d9128/GolfCart-bg.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Golf cart</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="vans" data-category="vans">
                    <h2 className="service-category-services">Vans</h2>
                    <p className="category-description-services">More space — more opportunities. Choose a size that meets
                        your needs.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/b23d8a282bcb88375488622bbf636533/d9128/Minivan.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Minivan</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/b1baab046e46691f9cac152588a5be5a/d9128/Van.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Van</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/6f6b7d649da0a05956f4c222e87384b2/d9128/MicroBus.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Microbus</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/52973d36621e1ca55fea70dd4947f1d3/d9128/Bus.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Bus</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/5d45bf748a1495e66535990b7cedd1e2/68645/CommercialMinibus.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Commercial minibus</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/34617a2a911a531d4c4da79dca62566b/68645/SMALL_CARGO_VAN.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Small cargo van</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/71dc21f934302cf9e27367fc18ceca2f/68645/MEDIUM_CARGO_VAN.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Medium cargo van</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/4e4a523eafaa85a516dcb1eaa11715ea/661d0/COMMERCIAL_MINIBUS_LONG.png"
                                    alt=""/></div>
                            <div className="service-name-services">Commercial minibus long</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/49126622c1cc61f93f99d8ef15ec3e5e/565f0/mercedes-v-className.png"
                                    alt=""/></div>
                            <div className="service-name-services">Mercedes V-className</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="trucks" data-category="trucks">
                    <h2 className="service-category-services">Trucks</h2>
                    <p className="category-description-services">Powerful vehicles with specialized equipment for every
                        service, from delivery to heavy loads.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/5ac3fdef438d99c51c3769b4fce64f85/d9128/DeliveryTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Delivery truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/f53de3c68b4c876e8f561f18fefe4178/d9128/VCTowTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">VC Tow Truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/28ddead53f61ddab17d166aa6e0afc83/d9128/TowTruckSmall.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tow truck small</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/cae75defb42ce464f5ee0a248548d444/d9128/TowTruckMiddle.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tow truck middle</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/0843d652f16b28f02fe5138d3b1425db/d9128/TowTruckIndustrial.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Tow truck industrial</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/1c4dc905ad5e52990f8bc4c60b3ba343/d9128/PickupTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Pickup truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/04c419e2242d97bd3c790bc10af09da1/68645/CargoTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Cargo truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/3b013a27f8ba4facf70755f5788e6c34/68645/FlatbedTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Flatbed truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/4c855783e4b0ebb6dd55a32343363350/68645/ContainerTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Container truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/a724856aeaa25572a387cd7cab7f2c94/68645/OpenSidedTruckTrailer.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Open-sided truck with trailer</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/832258c2b5d767112b08b0dcc062b417/68645/OpenSidedTruck.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Open-sided truck</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="services" data-category="services">
                    <h2 className="service-category-services">Services</h2>
                    <p className="category-description-services">On-demand services for customers that don't want to wait
                    </p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/59013b2832f667647dea3ebd7d77e340/68645/Refueling.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Refueling</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/3fb44e31f86dd8b3e7b3437945a19ef5/68645/GarbageCollection.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Garbage truck</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/0119cbcda9ec4723aefce5d3603d33cd/eea8c/SIM_CARD.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Sim Card</div>
                        </div>
                    </div>
                </section>

                <section className="service-category-services" id="special" data-category="special">
                    <h2 className="service-category-services">Wheelchair accessible</h2>
                    <p className="category-description-services">High accessibility, high speed.</p>
                    <div className="services-grid-services">
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/43280924bf4095f7476ab5dfafbac725/d9128/Ambulance.jpg" alt=""/></div>
                            <div className=" service-name-services">Ambulance</div>
                        </div>
                        <div className="service-card-services">
                            <div className="service-image-services"><img
                                    src="https://d3j83e26t2bu3f.cloudfront.net/site/service-types/6ba240b24e573ea324f53cfb2f725c17/d9128/Paratransit.jpg"
                                    alt=""/></div>
                            <div className="service-name-services">Paratransit</div>
                        </div>
                    </div>
                </section>
            </main>
        </div>


        {/* start: Contact Section */}
        <section className="tj-contact-section fix section-gap section-gap-x">
            <div className="bg-img" data-bg-image="assets/images/bg/common-bg-2.webp"></div>
            <div className="container">
                <div className="row">
                    <div className="col-xl-6 col-lg-5">
                        <div className="contact-left">
                            <div className="sec-heading">
                                <span className="sub-title tj-fade-anim">// Service Inquiry</span>
                                <h2 className="sec-title tj-split-text-1">Didn't find your service type?</h2>
                                <p className="tj-fade-anim" data-delay="0.2">
                                    Leave your email, and we'll take care of it.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-6 col-lg-7">
                        <div className="contact-form style-2 tj-fade-anim" data-delay="0.3" data-direction="right">
                            <h3 className="title">Stay <span>Connected.</span></h3>

                            <form id="contact-form-2">
                                <div className="row">

                                    {/* Email Only */}
                                    <div className="col-sm-12">
                                        <div className="form-input">
                                            <label className="cf-label">Email <span>*</span></label>
                                            <input type="email" name="cfEmail2" placeholder="Email"/>
                                            <small className="text-danger" style={{display:"block",marginTop:"5px"}}>
                                                Please, enter a valid email address.
                                            </small>
                                        </div>
                                    </div>

                                    {/* Agreements */}
                                    <div className="col-sm-12" style={{marginTop:"10px"}}>
                                        <div className="form-check" style={{marginBottom:"10px"}}>
                                            <input className="form-check-input" type="checkbox" id="policyAgree" required/>
                                            <label className="form-check-label" htmlFor="policyAgree">
                                                I agree to the terms set forth in Emaa's Privacy Policy
                                            </label>
                                        </div>

                                        <div className="form-check" style={{marginBottom:"10px"}}>
                                            <input className="form-check-input" type="checkbox" id="marketingAgree"/>
                                            <label className="form-check-label" htmlFor="marketingAgree">
                                                I agree to receive marketing communications (optional)
                                            </label>
                                        </div>

                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="adsAgree"/>
                                            <label className="form-check-label" htmlFor="adsAgree">
                                                I agree to receive personalized ads (optional)
                                            </label>
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="submit-btn" style={{marginTop:"20px;"}}>
                                        <button className="tj-primary-btn" type="submit">
                                            <span className="btn-text"><span>Submit</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-3"></i></span>
                                        </button>
                                    </div>

                                </div>
                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </section>

        {/* end: Contact Section */}

        <section className="driver-app-bottom grid" id="contact">
            <div className="driver-app-bottom__container">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sec-heading style-2">
                                <span className="sub-title"><span>//</span>All in one</span>
                                <h2>As many services as you want, in one app.</h2>
                                <p>Create your fully branded app and bring all your services together in one seamless
                                    experience.</p>

                                <div className="driver-app-bottom__button-container">
                                    <Link className="tj-primary-btn" href="#">
                                        <span className="btn-text"><span>Get my own branded app</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                                    </Link>

                                    <Link className="tj-text-btn" href="#" target="_blank" rel="noreferrer">
                                        <span className="btn-inner">
                                            <span className="btn-text"><span>Learn more</span></span>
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
                    <h2 className="zq_cta-title">Let’s Get Started with emaa <br/>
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
