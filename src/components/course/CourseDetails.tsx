import React from "react";

function CourseDetails() {
  return (
    <div className="container">
      <div className="course-header">
        <h1>Mastering Artificial Intelligence</h1>
        <p>Learn AI from basics to advanced with hands-on projects.</p>
      </div>

      <img
        className="course-image"
        src="https://source.unsplash.com/800x400/?technology,ai"
        alt="Course Image"
      />

      <div className="course-content">
        <h2>What You Will Learn:</h2>
        <ul>
          <li>Introduction to AI and Machine Learning</li>
          <li>Deep Learning and Neural Networks</li>
          <li>Natural Language Processing (NLP)</li>
          <li>Computer Vision Techniques</li>
          <li>AI in Real-World Applications</li>
        </ul>
        <a href="#" className="enroll-btn">
          Enroll Now
        </a>
      </div>
    </div>
  );
}

export default CourseDetails;
