"use client";

import Script from "next/script";

export default function Providers() {
  return (
    <>
      {/* AOS */}
      <Script
        src="https://unpkg.com/aos@2.3.1/dist/aos.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (typeof AOS !== "undefined") {
            AOS.init();
          }
        }}
      />

      {/* jQuery لازم أول حاجة */}
      <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />

      {/* Plugins تعتمد على jQuery */}
      <Script src="/assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.meanmenu.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.nice-select.min.js" strategy="afterInteractive" />

      {/* GSAP + إضافاته */}
      <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/ScrollSmoother.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap-scroll-to-plugin.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap-animation.js" strategy="afterInteractive" />

      {/* Swiper */}
      <Script src="/assets/js/swiper.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/swiper-bundle.min.js" strategy="afterInteractive" />

      {/* Bootstrap */}
      <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />

      {/* باقي السكربتات */}
      <Script src="/assets/js/chroma.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/counterup.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/meanmenu.js" strategy="afterInteractive" />
      <Script src="/assets/js/matter.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/throwable.js" strategy="afterInteractive" />
      <Script src="/assets/js/venobox.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/waypoints.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/main-2.js" strategy="afterInteractive" />
    </>
  );
}