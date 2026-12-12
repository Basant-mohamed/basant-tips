import React from "react";
import styles from "./WhatWeDo.module.css";

const WhatWeDo = () => {
  return (
    <div className="container">
      <section className={styles["whatwedo"]}>
        <div className={`${styles["whatwedo-orange"]} bg-orange`}></div>
        <div className={styles["whatwedo-over-layer"]}>
          <div className="row">
            <div className="col-lg-6">
              <div className="container">
                <div className="row">
                  <div className="col-md-6">
                    <div className="border-red">
                      <div className={`${styles["whatwedo1"]} pt-4`}>
                        <h2 className="h1 fw-bold mt-5">WHAT WE DO</h2>
                        <p className="fst-italic text-secondary fs-4 mt-5">
                          Here you will find what you need to start your
                          programing career
                        </p>
                        <p className="lead fs-3 mt-5">
                          {/*  Image from{" "} */}
                          <a href="#courses" className="text-black">
                            Take a LOOK &#129488;
                          </a>
                        </p>{" "}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border-red">
                      <div className={styles["whatwedo2"]}></div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border-red">
                      <div className={styles["whatwedo3"]}></div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border-red">
                      <div className={styles["whatwedo4"]}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="border-red h-100">
                <div className={`${styles["whatwedo5"]} h-100`}></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeDo;
