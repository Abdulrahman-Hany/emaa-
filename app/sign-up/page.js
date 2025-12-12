"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function SignUp() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // ======================== 1) PHONE INPUT ==========================
    const input = document.querySelector("#phone");
    if (input && window.intlTelInput) {
      window.intlTelInput(input, {
        initialCountry: "eg",
        preferredCountries: ["eg", "sa", "ae"],
        separateDialCode: true,
      });
    }

    // ======================== 2) PARTICLE ANIMATION ====================
    const particleCanvas = document.getElementById("emaaParticleCanvas");
    if (particleCanvas) {
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement("div");
        particle.className = "emaa-particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 15 + "s";
        particle.style.animationDuration = 10 + Math.random() * 10 + "s";
        particleCanvas.appendChild(particle);
      }
    }

    // ======================== 3) VEHICLE BUTTONS =======================
    const vehicleBtns = document.querySelectorAll(".emaa-vehicle-btn");
    vehicleBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        vehicleBtns.forEach((b) =>
          b.classList.remove("emaa-active-option")
        );
        this.classList.add("emaa-active-option");
      });
    });

    // ======================== 4) CUSTOM CHECKBOXES =====================
    const checkboxWrappers = document.querySelectorAll(".emaa-checkbox-wrapper");
    checkboxWrappers.forEach((wrapper) => {
      const checkbox = wrapper.querySelector(".emaa-custom-checkbox");
      wrapper.addEventListener("click", function (e) {
        if (e.target.tagName !== "A") {
          checkbox.classList.toggle("emaa-checked");
        }
      });
    });

    // ======================== 5) FORM SUBMISSION ========================
    const form = document.getElementById("emaaMainForm");

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const termsChecked = document
          .querySelector('[data-checkbox="terms"] .emaa-custom-checkbox')
          ?.classList.contains("emaa-checked");

        const privacyChecked = document
          .querySelector('[data-checkbox="privacy"] .emaa-custom-checkbox')
          ?.classList.contains("emaa-checked");

        if (!termsChecked || !privacyChecked) {
          alert("Please accept the Terms & Conditions and Privacy Policy");
          return;
        }

        const selectedVehicle = document.querySelector(
          ".emaa-vehicle-btn.emaa-active-option"
        );
        if (!selectedVehicle) {
          alert("Please select the number of vehicles");
          return;
        }

        const submitBtn = form.querySelector(".emaa-submit-btn");
        submitBtn.style.transform = "scale(0.95)";

        setTimeout(() => {
          submitBtn.style.transform = "scale(1)";
          window.location.href = "/thank-you";
        }, 300);
      });
    }

    // ======================== 6) FLOATING ICON =========================
    const floatingIcon = document.getElementById("emaaFloatingIcon");
    if (floatingIcon) {
      floatingIcon.addEventListener("click", function () {
        floatingIcon.style.transform = "scale(1.2) rotate(360deg)";
        setTimeout(() => {
          floatingIcon.style.transform = "scale(1) rotate(0deg)";
          floatingIcon.style.transition = "transform 0.5s ease";
        }, 500);
      });
    }

    // ======================== 7) INPUT FOCUS EFFECTS ===================
    const inputs = document.querySelectorAll(
      ".emaa-text-input, .emaa-select-input"
    );
    inputs.forEach((input) => {
      input.addEventListener("focus", function () {
        this.parentElement.style.transform = "translateY(-2px)";
        this.parentElement.style.transition = "transform 0.3s ease";
      });

      input.addEventListener("blur", function () {
        this.parentElement.style.transform = "translateY(0)";
      });
    });

    // ======================== 8) FEATURE CARDS =========================
    const featureCards = document.querySelectorAll(".emaa-feature-card");
    featureCards.forEach((card, index) => {
      card.style.animationDelay = 0.6 + index * 0.1 + "s";
      card.style.animation = "emaa-slide-fade-in 0.8s forwards";
    });
  }, []);

  return (
      <>
      <div className="emaa-animated-bg" id="emaaParticleCanvas"></div>

      <div className="emaa-hero-wrapper">
        <div className="emaa-main-container">
          <div className="emaa-content-section">
            <div className="emaa-brand-logo">EMAA</div>

            <h1 className="emaa-hero-title">
              See Your Business{" "}
              <span classNameName="emaa-highlight-text">in Motion</span>
            </h1>

            <p className="emaa-description-text">
              Get a tailored demo and experience the <strong>Customer</strong>,{" "}
              <strong>Driver</strong>,<strong>Hub</strong>, and{" "}
              <strong>Operator</strong> apps to see how your business will
              operate.
            </p>

            <div className="emaa-features-grid">
              <div className="emaa-feature-card">
                <div className="emaa-check-icon">✓</div>
                <div className="emaa-feature-text">
                  Launch apps across all stores in 4 weeks
                </div>
              </div>
              <div className="emaa-feature-card">
                <div className="emaa-check-icon">✓</div>
                <div className="emaa-feature-text">
                  Receive full technical support from start to launch and beyond
                </div>
              </div>
              <div className="emaa-feature-card">
                <div className="emaa-check-icon">✓</div>
                <div className="emaa-feature-text">
                  Increase your orders by up to 93%
                </div>
              </div>
            </div>

            <div className="emaa-success-story">
              <div className="emaa-story-header">Success Story</div>
              <div className="emaa-story-content">
                <div className="emaa-story-icon">🚗</div>
                <div className="emaa-story-text">
                  Kayan became one of the leading transport services in Saudi
                  Arabia with EMAA
                </div>
              </div>
            </div>
          </div>

          <div className="emaa-form-container">
            <div className="emaa-form-header">
              <h2 className="emaa-form-title">Request a Demo</h2>
              <p className="emaa-form-subtitle">Completely Free</p>
            </div>

            <form id="emaaMainForm">
              <div className="emaa-input-group">
                <label className="emaa-input-label">Email*</label>
                <input
                  type="email"
                  className="emaa-text-input"
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="emaa-row-grid">
                <div className="emaa-input-group">
                  <label className="emaa-input-label">First Name*</label>
                  <input type="text" className="emaa-text-input" required />
                </div>
                <div className="emaa-input-group">
                  <label className="emaa-input-label">Last Name*</label>
                  <input type="text" className="emaa-text-input" required />
                </div>
              </div>

              <div className="emaa-input-group">
                <label className="emaa-input-label">Phone Number*</label>
                <input id="phone" type="tel" className="emaa-text-input" required />
              </div>

              <div className="emaa-row-grid">
                <div className="emaa-input-group">
                  <label className="emaa-input-label">Business Type*</label>
                  <select className="emaa-select-input" required>
                    <option value="">Ride hailing</option>
                    <option value="taxi">Taxi</option>
                    <option value="Executive cars">Executive cars</option>
                    <option value="Airport shuttle">Airport shuttle</option>
                    <option value="Bikes or motorbikes">
                      Bikes or motorbikes
                    </option>
                    <option value="Delivery">Delivery</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="emaa-input-group">
                  <label className="emaa-input-label">Order Processing*</label>
                  <select className="emaa-select-input" required>
                    <option value="dispatch-system-operator-app">
                      Dispatch system
                    </option>
                    <option value="manually">
                      Manually (spreadsheets, notes)
                    </option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="another-solution">Another solution</option>
                    <option value="i-don-t-yet-have-orders-to-process">
                      No orders yet
                    </option>
                  </select>
                </div>
              </div>

              <div className="emaa-input-group">
                <label className="emaa-input-label">Number of Vehicles*</label>
                <div className="emaa-vehicle-options" id="emaaVehicleOptions">
                  <button type="button" className="emaa-vehicle-btn" data-value="0">
                    0
                  </button>
                  <button
                    type="button"
                    className="emaa-vehicle-btn"
                    data-value="1-10"
                  >
                    1-10
                  </button>
                  <button
                    type="button"
                    className="emaa-vehicle-btn"
                    data-value="11-100"
                  >
                    11-100
                  </button>
                  <button
                    type="button"
                    className="emaa-vehicle-btn"
                    data-value="101-1000"
                  >
                    101-1000
                  </button>
                  <button
                    type="button"
                    className="emaa-vehicle-btn"
                    data-value="1000+"
                  >
                    1000+
                  </button>
                </div>
              </div>

              <div className="emaa-input-group">
                <div className="emaa-checkbox-wrapper" data-checkbox="terms">
                  <div className="emaa-custom-checkbox"></div>
                  <label className="emaa-checkbox-label">
                    I agree to the <a href="#">EMAA Terms &amp; Conditions</a>*
                  </label>
                </div>

                <div className="emaa-checkbox-wrapper" data-checkbox="privacy">
                  <div className="emaa-custom-checkbox"></div>
                  <label className="emaa-checkbox-label">
                    I agree to the <a href="#">EMAA Privacy Policy</a>*
                  </label>
                </div>

                <div className="emaa-checkbox-wrapper" data-checkbox="marketing">
                  <div className="emaa-custom-checkbox"></div>
                  <label className="emaa-checkbox-label">
                    I agree to receive marketing calls (optional)
                  </label>
                </div>

                <div className="emaa-checkbox-wrapper" data-checkbox="ads">
                  <div className="emaa-custom-checkbox"></div>
                  <label className="emaa-checkbox-label">
                    I agree to receive personalized ads (optional)
                  </label>
                </div>
              </div>

              <button type="submit" className="emaa-submit-btn">
                Request Demo Now
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="emaa-floating-icon" id="emaaFloatingIcon">
        💬
      </div>
    </>
  );
}
