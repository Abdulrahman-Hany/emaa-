"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ThankYou() {
  useEffect(() => {
    /* ====== DYNAMIC PARTICLES ====== */
    const particleContainer = document.getElementById("particles");

    if (particleContainer) {
      for (let i = 0; i < 40; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");

        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.animationDelay = Math.random() * 10 + "s";
        p.style.animationDuration = 8 + Math.random() * 12 + "s";

        particleContainer.appendChild(p);
      }
    }
  }, []);

  return (
    <>
      <div id="particles"></div>
      <div className="container-thank">
        <div className="wrapper thank">
          <h1 className="thank">
            Looks like <span className="thank">you’ve already signed up</span>
            <br />
            with that email address!
          </h1>

          <p className="thank">
            Please check your inbox (including Spam and Promo) for our previous
            message.
            <br />
            In case you’ve forgotten anything or need help, feel free to book a
            call.
          </p>

          <div className="actions thank">
            <Link href="/sign-up" className="btn btn-primary thank">
              Try again
            </Link>

            <Link
              href="https://calendly.com/abdelrhmanacount1/30min"
              className="btn btn-outline thank"
              target="_blank"
            >
              Book a call
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
