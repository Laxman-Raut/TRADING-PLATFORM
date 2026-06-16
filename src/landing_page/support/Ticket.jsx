import React from "react";

function Ticket() {
  return (
    <div className="container my-5">

      <h2 className="mb-5">
        To create a ticket, select a relevant topic
      </h2>

      <div className="row">

        <div className="col-md-4 mb-5">
          <h5>📈 Account Opening</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              Online account opening
            </li>

            <li className="mb-2">
              Offline account opening
            </li>

            <li>
              NRI account opening
            </li>
          </ul>
        </div>

        <div className="col-md-4 mb-5">
          <h5>👤 Your Zerodha Account</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              Profile update
            </li>

            <li className="mb-2">
              Account modification
            </li>

            <li>
              Bank account change
            </li>
          </ul>
        </div>

        <div className="col-md-4 mb-5">
          <h5>📊 Trading & Markets</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              Margin reporting
            </li>

            <li className="mb-2">
              Order types
            </li>

            <li>
              Market sessions
            </li>
          </ul>
        </div>

        <div className="col-md-4 mb-5">
          <h5>💰 Funds</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              Add money
            </li>

            <li className="mb-2">
              Withdraw funds
            </li>

            <li>
              Fund transfer status
            </li>
          </ul>
        </div>

        <div className="col-md-4 mb-5">
          <h5>📦 Console</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              Reports
            </li>

            <li className="mb-2">
              Tax P&L
            </li>

            <li>
              Holdings
            </li>
          </ul>
        </div>

        <div className="col-md-4 mb-5">
          <h5>🛡️ Security</h5>

          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              TOTP login
            </li>

            <li className="mb-2">
              Password reset
            </li>

            <li>
              Account security
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Ticket;