import React, { useState, CSSProperties } from "react";

export const Card = ({
  title = "Modern Card",
  description = "This is a reusable React card component with hover effect.",
  image = "https://via.placeholder.com/300x180",
  backgroundColor = "#ffffff",
  textColor = "#111827",
  width = "320px",
  borderRadius = "16px",
  buttonText = "Read More",
  onButtonClick = () => {},
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle: CSSProperties = {
    width: width,
    backgroundColor: backgroundColor,
    color: textColor,
    borderRadius: borderRadius,
    overflow: "hidden",
    boxShadow: isHovered
      ? "0 10px 25px rgba(0,0,0,0.2)"
      : "0 4px 10px rgba(0,0,0,0.1)",
    transform: isHovered ? "translateY(-5px)" : "translateY(0)",
    transition: "all 0.3s ease",
    fontFamily: "Arial, sans-serif",
  };

  const imageStyle: CSSProperties = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  };

  const contentStyle: CSSProperties = {
    padding: "20px",
  };

  const titleStyle: CSSProperties = {
    margin: "0 0 10px 0",
    fontSize: "22px",
    fontWeight: "bold",
  };

  const descriptionStyle: CSSProperties = {
    margin: "0 0 20px 0",
    fontSize: "15px",
    lineHeight: "1.5",
    color: "#4b5563",
  };

  const buttonStyle: CSSProperties = {
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "0.2s ease",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={image} alt="card" style={imageStyle} />

      <div style={contentStyle}>
        <h2 style={titleStyle}>{title}</h2>

        <p style={descriptionStyle}>{description}</p>

        <button style={buttonStyle} onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default Card;
