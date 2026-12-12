import React, { useEffect, useState } from "react";
import "./Navbar.css";
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="navbar-section">
      <nav
        className={`navbar navbar-expand-lg navbar-light fixed-top ${
          scrolled ? "bg-orange shadow" : "bg-transparent"
        }`}
      >
        <div className="container ">
          <a className="navbar-brand" href="#">
            <img
              src="./images/logo strock.png"
              width="125"
              height="80"
              alt="Basant's Tips"
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarScroll"
            aria-controls="navbarScroll"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarScroll">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active "
                  aria-current="page"
                  href="#home"
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#courses">
                  Our Courses
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#whoAmI">
                  Who Am I ?
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contactUs">
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
export default Navbar;
