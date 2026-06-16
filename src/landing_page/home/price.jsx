import React from "react";

function Pricing() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">

        {/* Left Side */}
        <div className="col-lg-5">
          <h1 className="mb-4">Unbeatable pricing</h1>

          <p className="text-muted mb-4">
            We pioneered the concept of discount broking and price
            transparency in India. Flat fees and no hidden charges.
          </p>

          <a
            href="#"
            style={{
              textDecoration: "none",
              fontSize: "18px",
            }}
          >
            See pricing →
          </a>
        </div>

        {/* Right Side */}
        <div className="col-lg-7">
          <div className="row text-center g-3">

            <div className="col-md-4">
              <div
                className="border rounded h-100"
                style={{ padding: "25px" }}
              >
                <h2 className="fw-bold">₹0</h2>

                <p
                  className="text-muted mb-0"
                  style={{ fontSize: "14px" }}
                >
                  Free equity delivery and direct mutual funds
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                className="border rounded h-100"
                style={{ padding: "25px" }}
              >
                <h2 className="fw-bold">₹20</h2>

                <p
                  className="text-muted mb-0"
                  style={{ fontSize: "14px" }}
                >
                  Intraday and F&O trades
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                className="border rounded h-100"
                style={{ padding: "25px" }}
              >
                <h2 className="fw-bold">₹20</h2>

                <p
                  className="text-muted mb-0"
                  style={{ fontSize: "14px" }}
                >
                  Commodity and currency trades
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;