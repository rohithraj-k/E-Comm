import React, { useState } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";

import img1 from "../images/img1.jpg";
import img2 from "../images/img2.jpg";
import img4 from "../images/img4.jpg";
import img5 from "../images/img5.png";

import img6 from "../Thumbnail/img6.png";
import img7 from "../Thumbnail/img7.png";
import img8 from "../Thumbnail/img8.png";
import img9 from "../Thumbnail/img9.png";

export default function Home() {
   


  const images = [img1, img2, img4, img5];
  const Thumbnail = [img6, img7, img8, img9];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <i><h1 style={h1Style}>WELCOME TO SHOPZY</h1></i>

      <div style={containerStyle}>

        {/* LEFT ARROW */}
        <ArrowForwardIosIcon
          onClick={prevImage}
          style={leftArrowStyle}
        />

        {/* MAIN IMAGE */}
        <div>
          <img
            src={images[currentIndex]}
            style={imageStyle}
            alt="slider"
          />
          <div id="ProductList">
            
          </div>


          {/* THUMBNAILS */}
          <div style={thumbContainer}>
            {Thumbnail.map((img, index) => (
              <img
                key={index}
                src={img}         
                style={{
                  ...thumbStyle,
                  border:
                    currentIndex === index
                      ? "3px solid red"
                      : "2px solid gray",
                }}
                onClick={() => setCurrentIndex(index)}
                alt="thumbnail"
              />
            ))}
          </div>
        </div>

        {/* RIGHT ARROW */}
        <ArrowForwardIosIcon
          onClick={nextImage}
          style={rightArrowStyle}
        />

      </div>
    </div>
  );
}


const containerStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px",
  marginTop: "20px",
};

const imageStyle = {
  width: "100%",
  height: "500px",
  objectFit: "cover",
};

const leftArrowStyle = {
    marginTop:"-50px",
  fontSize: "40px",
  cursor: "pointer",
  transform: "rotate(180deg)",
};

const rightArrowStyle = {
      marginTop:"-50px",
  fontSize: "40px",
  cursor: "pointer",
};

const h1Style = {
  textAlign: "center",
  color: "white",
  background: "black",
  margin: "-1px",
};

const thumbContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  marginTop: "-200px",
};

const thumbStyle = {
  width: "22%",
  height: "40%",
  cursor: "pointer",
  borderRadius: "5px",
  objectFit: "cover",
};
