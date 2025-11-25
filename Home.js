import React from "react";
import VideoSlider from "./VideoSlider";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-background">
      <div className="home-container">
        {/* Task Bar */}
        <div className="task-bar">
          <input
            type="text"
            placeholder="Search a film here"
            className="search-input"
          />
          <button className="btn btn-faqs">FAQs</button>
          <button className="btn btn-enquire">Enquire →</button>
        </div>

        {/* Video Slider */}
        <div class