import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#387ed1", color: "white" }}
    >
      <div className="container">

        <div className="d-flex justify-content-between mb-5">
          <h4>Support Portal</h4>

          <a
            href="#"
            style={{ color: "white" }}
          >
            Track tickets
          </a>
        </div>

        <div className="row">

          <div className="col-md-6">
            <h3 className="mb-4">
              Search for an answer or browse help topics
            </h3>

            <input
              type="text"
              className="form-control p-3"
              placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
            />

            <div className="mt-4">
              <a href="#" className="text-white me-3">
                Track account opening
              </a>

              <a href="#" className="text-white me-3">
                Track segment activation
              </a>

              <a href="#" className="text-white">
                Intraday margins
              </a>
            </div>
          </div>

          <div className="col-md-6">
            <h5>Featured</h5>

            <ol className="mt-3">
              <li className="mb-2">
                Current Takeovers and Delisting – January 2026
              </li>

              <li className="mb-2">
                Latest updates on account opening
              </li>

              <li>
                Important trading and settlement updates
              </li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;