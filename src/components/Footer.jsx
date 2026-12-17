import React, { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [ryeOpen, setRyeOpen] = useState(false);

  return (
    <footer className="r-footer-updated r-footer-updated-coffee" role="contentinfo">
      <div className="footer-updated__inner">
        <div className="footer-updated__item footer-updated__item--left">
          <div className="footer-updated__logo">
            <img
              src="https://www.ryzesuperfoods.com/cdn/shop/files/RYZE-TM-Logo-_Cream.svg?v=1757516318&width=179"
              alt="GRWM"
              width="179"
              height="36"
            />
          </div>

          <div className="footer-updated__description">
            <p>
              Loaded with adaptogenic mushrooms, our blend supports everyday energy, focus and immune health for a
              balanced routine.
            </p>
          </div>

          <ul className="footer-updated__socials">
            <li>
              <a
                href="https://www.facebook.com/ryzesuperfoods"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GRWM on Facebook"
              >
                <svg width="24" height="24" viewBox="0 0 24 25" fill="none" aria-hidden="true">
                  <path
                    d="M24 12.8718C24 6.2444 18.6274 0.871826 12 0.871826C5.37258 0.871826 0 6.2444 0 12.8718C0 18.8613 4.3882 23.8258 10.125 24.726V16.3406H7.07812V12.8718H10.125V10.2281C10.125 7.22058 11.9166 5.55933 14.6576 5.55933C15.9701 5.55933 17.3438 5.7937 17.3438 5.7937V8.74683H15.8306C14.34 8.74683 13.875 9.6719 13.875 10.6218V12.8718H17.2031L16.6711 16.3406H13.875V24.726C19.6118 23.8258 24 18.8613 24 12.8718Z"
                    fill="#A8D5BA"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/ryzesuperfoods"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GRWM on Instagram"
              >
                <svg width="24" height="24" viewBox="0 0 64 64" fill="#A8D5BA" aria-hidden="true">
                  <path d="M31.998,3.021C24.126,3.021 23.138,3.056 20.045,3.196C16.958,3.338 14.85,3.826 13.006,4.543C11.099,5.283 9.481,6.273 7.869,7.884C6.256,9.495 5.265,11.112 4.522,13.017C3.803,14.86 3.314,16.967 3.175,20.05C3.036,23.142 3,24.13 3,32C3,39.87 3.035,40.855 3.175,43.946C3.317,47.031 3.806,49.137 4.523,50.979C5.264,52.885 6.255,54.502 7.867,56.113C9.479,57.725 11.097,58.717 13.003,59.457C14.848,60.174 16.956,60.662 20.043,60.804C23.136,60.944 24.124,60.979 31.999,60.979C39.876,60.979 40.861,60.944 43.954,60.804C47.042,60.662 49.152,60.174 50.997,59.457C52.903,58.717 54.519,57.725 56.13,56.113C57.744,54.502 58.734,52.885 59.477,50.98C60.19,49.137 60.68,47.03 60.825,43.947C60.964,40.855 61,39.87 61,32C61,24.13 60.964,23.142 60.825,20.051C60.68,16.966 60.19,14.86 59.477,13.018C58.734,11.112 57.744,9.495 56.13,7.884C54.517,6.272 52.904,5.282 50.995,4.543C49.146,3.826 47.038,3.338 43.95,3.196C40.857,3.056 39.872,3.021 31.998,3.021ZM32.002,17.118C23.778,17.118 17.11,23.781 17.11,32C17.11,40.219 23.778,46.879 32.003,46.879C40.227,46.879 46.893,40.219 46.893,32C46.893,23.781 40.227,17.118 32.002,17.118ZM32.003,22.34C37.341,22.34 41.669,26.665 41.669,32C41.669,37.335 37.341,41.66 32.003,41.66C26.664,41.66 22.336,37.335 22.336,32C22.336,26.665 26.664,22.34 32.003,22.34ZM47.483,13.055C45.562,13.055 44.003,14.611 44.003,16.531C44.003,18.451 45.562,20.009 47.483,20.009C49.404,20.009 50.963,18.451 50.963,16.531C50.963,14.612 49.404,13.054 47.483,13.054Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/channel/ryze-mushroom-coffee?lang=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GRWM on TikTok"
              >
                <svg width="24" height="24" viewBox="0 0 64 64" fill="#A8D5BA" aria-hidden="true">
                  <path d="M50.875,15.404C50.483,15.202 50.102,14.98 49.733,14.74C48.659,14.03 47.674,13.193 46.8,12.248C44.613,9.746 43.796,7.207 43.496,5.43L43.508,5.43C43.256,3.955 43.36,3 43.376,3L33.415,3L33.415,41.517C33.415,42.034 33.415,42.546 33.393,43.051C33.164,46.15 31.567,48.671 29.122,50.06C27.866,50.774 26.445,51.149 25.001,51.147C20.36,51.147 16.598,47.363 16.598,42.689C16.598,38.016 20.36,34.231 25.001,34.231C25.879,34.231 26.752,34.369 27.587,34.641L27.6,24.499C22.475,23.837 17.301,25.351 13.342,28.67C11.625,30.161 10.182,31.941 9.077,33.929C8.656,34.654 7.07,37.567 6.878,42.295C6.757,44.979 7.563,47.759 7.947,48.908C8.189,49.609 9.125,51.918 10.651,53.865C11.882,55.426 13.336,56.798 14.966,57.935C19.812,61.212 25.159,60.997 25.159,60.997C26.084,60.96 29.185,60.997 32.706,59.328C36.611,57.479 38.834,54.723 38.834,54.723C40.254,53.076 41.384,51.199 42.174,49.173C43.075,46.804 43.376,43.962 43.376,42.826L43.376,22.392C45.106,23.529 47.425,25.015 51.042,25.983C53.638,26.671 57.135,26.816 57.135,26.816L57.135,16.928C55.909,17.061 53.422,16.674 50.875,15.404Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@ryzesuperfoods"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GRWM on YouTube"
              >
                <svg width="24" height="24" viewBox="0 0 20 20" fill="#A8D5BA" aria-hidden="true">
                  <path d="M10 2.3C.172 2.3 0 3.174 0 10s.172 7.7 10 7.7 10-.874 10-7.7-.172-7.7-10-7.7zm3.205 8.034l-4.49 2.096c-.393.182-.715-.022-.715-.456V8.026c0-.433.322-.638.715-.456l4.49 2.096c.393.184.393.484 0 .668z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://www.pinterest.com/ryzesuperfoods/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GRWM on Pinterest"
              >
                <svg width="24" height="24" viewBox="0 0 20 20" fill="#A8D5BA" aria-hidden="true">
                  <path d="M9.958.811q1.903 0 3.635.744t2.988 2 2 2.988.744 3.635q0 2.537-1.256 4.696t-3.415 3.415-4.696 1.256q-1.39 0-2.659-.366.707-1.147.951-2.025l.659-2.561q.244.463.903.817t1.39.354q1.464 0 2.622-.842t1.793-2.305.634-3.293q0-2.171-1.671-3.769t-4.257-1.598q-1.586 0-2.903.537T5.298 5.897 4.066 7.775t-.427 2.037q0 1.268.476 2.22t1.427 1.342q.171.073.293.012t.171-.232q.171-.61.195-.756.098-.268-.122-.512-.634-.707-.634-1.83 0-1.854 1.281-3.183t3.354-1.329q1.83 0 2.854 1t1.025 2.61q0 1.342-.366 2.476t-1.049 1.817-1.561.683q-.732 0-1.195-.537t-.293-1.269q.098-.342.256-.878t.268-.915.207-.817.098-.732q0-.61-.317-1t-.927-.39q-.756 0-1.269.695t-.512 1.744q0 .39.061.756t.134.537l.073.171q-1 4.342-1.22 5.098-.195.927-.146 2.171-2.513-1.122-4.062-3.44T.59 10.177q0-3.879 2.744-6.623T9.957.81z" />
                </svg>
              </a>
            </li>
            <li
              className="rye-wrapper"
              onMouseEnter={() => setRyeOpen(true)}
              onMouseLeave={() => setRyeOpen(false)}
              onClick={() => setRyeOpen((prev) => !prev)}
            >
              <div className="rye">
                <img
                  src="https://cdn.shopify.com/s/files/1/0247/8597/7449/files/social-network-rye.png"
                  alt="Rye mascot"
                />
              </div>
              {ryeOpen && (
                <div className="rye-tooltip_container">
                  <div className="rye-tooltip_content">
                    <span className="rye-tooltip_title">Surprise! You discovered Rye.</span>
                    <span className="rye-tooltip_text">
                      Here to spread a little joy in your day.
                      <br />
                      Here&apos;s a <strong>15% off code</strong> for you.
                    </span>
                    <span className="rye-tooltip_discount_code">
                      <strong>GRWMSHINE!</strong>
                    </span>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </div>

        <div className="footer-updated__item footer-updated__item--center">
          <ul className="footer-updated__links">
            <li>
              <a href="https://www.ryzesuperfoods.com/pages/our-story" target="_blank" rel="noopener noreferrer">
                About The Brand
              </a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/pages/store-locator" target="_blank" rel="noopener noreferrer">
                Store Locator
              </a>
            </li>
            <li>
              <a
                href="https://www.ryzesuperfoods.com/tools/recurring/get-subscription-access?passwordless=true"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage Subscription
              </a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/pages/order-tracking" target="_blank" rel="noopener noreferrer">
                Track Your Order
              </a>
            </li>
            <li>
              <a
                href="https://ryzesuperfoods.wd108.myworkdayjobs.com/Ryze_External_Career_Site"
                target="_blank"
                rel="noopener noreferrer"
              >
                Careers
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-updated__item footer-updated__item--right">
          <ul className="footer-updated__policies">
            <li>
              <a href="https://www.ryzesuperfoods.com/policies/privacy-policy">Privacy policy</a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/policies/terms-of-service">Terms of sale</a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/policies/refund-policy">Refund policy</a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/pages/opt-out/">Do Not Share or Sell My Personal Information</a>
            </li>
            <li>
              <a href="https://www.ryzesuperfoods.com/pages/accessibility">Accessibility</a>
            </li>
          </ul>

          <p className="footer-updated__copyright-content">
            <span>&copy; 2026, <a href="#top">GRWM Superfoods</a></span>{' '}
            <span>All Rights Reserved</span>
          </p>

          <div className="footer-updated__message">
            &quot;These statements have not been evaluated by the Food and Drug Administration. This product is not
            intended to diagnose, treat, or prevent any disease.&quot;
          </div>
        </div>
      </div>
    </footer>
  );
}
