import React from "react";
// import './CourseList.module.css';
import styles from "./CourseList.module.css";

import CourseItem from "../courseItem/CourseItem";
import { Course } from "../../../models/course";

interface Props {
  courses: Course[];
}

export const CourseList = ({ courses }: Props) => {
  return (
    // <div className={styles.pBottom}>STyle for test</div>
    <div id="courses" className="main-grey-bg">
      <div className="container py-5">
        <h1 className="text-center main-orange custom-h1">Our Courses</h1>
        <div className={`${styles.pBottom}`}>
          {courses.map((course) => (
            <CourseItem key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseList;
