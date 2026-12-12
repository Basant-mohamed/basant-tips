import React, { useState, useEffect } from "react";
import "./FeedBack.module.css"; // Assuming the CSS is the same as before
import AwesomeSlider from "react-awesome-slider";
// @ts-ignore
import withAutoplay from "react-awesome-slider/dist/autoplay";
import "react-awesome-slider/dist/styles.css";

export const FeedBack = () => {
  const images = [
    "./images/team1.jpg", // Replace with your image paths
    "./images/team2.jpg",
    "./images/team3.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const AutoplaySlider = withAutoplay(AwesomeSlider);
  return (
    <div className="container">
      <AutoplaySlider
        play={true}
        cancelOnInteraction={false} // should stop playing on user interaction
        interval={6000}
      >
        {images.map((image, index) => (
          <div key={index} data-src={image} />
        ))}
      </AutoplaySlider>
    </div>
  );
};

export default FeedBack;
