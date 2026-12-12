import React from "react";
import "./Header.css";
function header() {
  return (
    <div>
      <div className="section-header pt-5">
        <div className="header-main">
          <div className="header-one">
            <div className="header-circele "></div>
          </div>
          <div className="header-two">
            <h1 className="headeing-primary">Bassant's Tips</h1>
            <p className="header-dec">
              All Knowledge in a Small Cup of Tips! Basant's Tips is a platform
              dedicated to sharing knowledge on software engineering topics.
              Enjoy learning with coffee sips!
            </p>
            {/*  <span className="header-link">
              Images from{" "}
              <a className="header-link2" href="#">
                Freepik
              </a>
            </span> */}
            <div className="header-btn">
              <a className="btn" href="#contactUs">
                CONTACT us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default header;
