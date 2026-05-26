import React, { useState } from "react";

export const Button = ({
  text = "Click Me",
  bgColor = "#2563eb",
  textColor = "#ffffff",
  hoverColor = "#1d4ed8",
  width = "140px",
  height = "45px",
  borderRadius = "10px",
  fontSize = "16px",
  disabled = false,
  onClick = () => {},
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyle = {
    width,
    height,
    backgroundColor: disabled ? "#9ca3af" : isHovered ? hoverColor : bgColor,
    color: textColor,
    border: "none",
    borderRadius,
    fontSize,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.2s ease",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: isHovered
      ? "0 4px 12px rgba(0,0,0,0.2)"
      : "0 2px 6px rgba(0,0,0,0.1)",
    transform: isHovered ? "scale(1.03)" : "scale(1)",
  };

  return (
    <button
      style={buttonStyle}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {text}
    </button>
  );
};

export default Button;
