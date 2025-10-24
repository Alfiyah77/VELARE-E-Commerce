import React from "react";
import "./DescriptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box active">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
          VELARE embodies the essence of timeless elegance — a footwear brand
          that blends classic sophistication with modern comfort. Each pair is
          crafted with refined materials and meticulous attention to detail,
          ensuring durability, style, and grace in every step.
        </p>
        <p>
          More than just shoes, VELARE represents confidence and enduring taste.
          Every design tells a story of elegance that never fades.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
