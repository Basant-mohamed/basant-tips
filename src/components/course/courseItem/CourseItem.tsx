import React from "react";
import { Course } from "../../../models/course";
import styles from "../courseList/CourseList.module.css";

interface Props {
  course: Course;
}

const CourseItem = ({ course }: Props) => {
  return (
    <div className="col-md-6 col-lg-3 mt-5">
      <div className="custom-card">
        <div className="icon-box">
          <div className="float-icon-box">
            {/* <i className={course.icon}></i> */}
            <i className={course.icon} aria-hidden="true"></i>
          </div>
        </div>
        <div className={styles.cardBody}>
          <h2 className="main-orange custom-h">{course.name}</h2>
          <p className="custom-p">{course.description}</p>
          {
            <div className="orange-line">
              <a
                className="d-block mt-5 text-decoration-none text-dark  fs-4 algin-item-left fw-bold"
                href="/courseDetails"
              >
                More Details
              </a>
            </div>
          }
        </div>
      </div>
    </div>
  );
};

export default CourseItem;
