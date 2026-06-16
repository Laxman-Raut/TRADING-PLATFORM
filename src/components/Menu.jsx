import React, { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdown, setIsProfileDropdown] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdown(!isProfileDropdown);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img
        src="/kite-logo.svg"
        style={{ width: "50px" }}
        alt="logo"
      />

      <div className="menus">
        <ul>
          <li>
            <Link
              to="/"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(0)}
            >
              <p
                className={
                  selectedMenu === 0 ? activeMenuClass : menuClass
                }
              >
                Dashboard
              </p>
            </Link>
          </li>

          <li>
            <Link
              to="/orders"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(1)}
            >
              <p
                className={
                  selectedMenu === 1 ? activeMenuClass : menuClass
                }
              >
                Orders
              </p>
            </Link>
          </li>

          <li>
            <Link
              to="/holdings"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(2)}
            >
              <p
                className={
                  selectedMenu === 2 ? activeMenuClass : menuClass
                }
              >
                Holdings
              </p>
            </Link>
          </li>

          <li>
            <Link
              to="/positions"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(3)}
            >
              <p
                className={
                  selectedMenu === 3 ? activeMenuClass : menuClass
                }
              >
                Positions
              </p>
            </Link>
          </li>

          <li>
            <Link
              to="/funds"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(4)}
            >
              <p
                className={
                  selectedMenu === 4 ? activeMenuClass : menuClass
                }
              >
                Funds
              </p>
            </Link>
          </li>

          <li>
            <Link
              to="/Apps"
              style={{ textDecoration: "none", color: "black" }}
              onClick={() => handleMenuClick(5)}
            >
              <p
                className={
                  selectedMenu === 5 ? activeMenuClass : menuClass
                }
              >
                Apps
              </p>
            </Link>
          </li>
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>

        {isProfileDropdown && (
          <div className="profile-dropdown">
            <ul>
              <li>My Profile</li>
              <li>Settings</li>
              <li>Logout</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;