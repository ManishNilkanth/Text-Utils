import React from "react";
import PropTypes from "prop-types";

export default function Navbar({ navData }) {
  const { about, title } = navData;
  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          {title}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#navbarDrawer"
          aria-controls="navbarDrawer"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="navbarDrawer"
          aria-labelledby="navbarDrawerLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="navbarDrawerLabel">
              Menu
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          <div className="offcanvas-body">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="/about">
                  {about}
                </a>
              </li>
            </ul>

            <form className="d-flex gap-2" role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />

              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
    navData: PropTypes.shape({
        about: PropTypes.string,
        title: PropTypes.string
    }).isRequired
}; 

Navbar.defaultProps = {
    navData: {
        about: "About Us",
        title: "My Website"
    }
};
