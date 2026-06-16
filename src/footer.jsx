import React from "react";

function Footer() {
  return (
    <footer className="bg-light border-top mt-5 pt-5 pb-3">
      <div className="container">

        <div className="row">

          {/* Logo Section */}
          <div className="col-md-3 mb-4">
            <img
              src="/logo.svg"
              alt="Zerodha Logo"
              style={{ width: "150px" }}
            />

            <p
              className="text-muted mt-3"
              style={{ fontSize: "14px" }}
            >
              © 2010 - 2026, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Company</h5>

            <ul className="list-unstyled">
              <li className="mb-2">About</li>
              <li className="mb-2">Products</li>
              <li className="mb-2">Pricing</li>
              <li className="mb-2">Referral programme</li>
              <li className="mb-2">Careers</li>
              <li className="mb-2">Zerodha.tech</li>
              <li className="mb-2">Press & media</li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Support</h5>

            <ul className="list-unstyled">
              <li className="mb-2">Contact us</li>
              <li className="mb-2">Support portal</li>
              <li className="mb-2">Z-Connect blog</li>
              <li className="mb-2">List of charges</li>
              <li className="mb-2">Downloads & resources</li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Account</h5>

            <ul className="list-unstyled">
              <li className="mb-2">Open an account</li>
              <li className="mb-2">Fund transfer</li>
              <li className="mb-2">60 day challenge</li>
            </ul>

            <h5 className="mt-4 mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">Brokerage calculator</li>
              <li className="mb-2">Margin calculator</li>
              <li className="mb-2">Holiday calendar</li>
            </ul>
          </div>

        </div>

        <hr />

        {/* Disclaimer */}
        <div className="text-muted" style={{ fontSize: "12px" }}>
          <p>
            Zerodha clone project created for learning and educational
            purposes. This website is not affiliated with Zerodha.
          </p>

          <p>
            Investments in securities market are subject to market risks.
            Read all related documents carefully before investing.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;