import React, { useState, CSSProperties } from "react";

type CheckboxProps = {
  label?: string;
  checkedColor?: string;
  uncheckedColor?: string;
  checkmarkColor?: string;
  size?: string;
  textColor?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

export const Checkbox: React.FC<CheckboxProps> = ({
  label = "Accept Terms",
  checkedColor = "#2563eb",
  uncheckedColor = "#d1d5db",
  checkmarkColor = "#ffffff",
  size = "22px",
  textColor = "#111827",
  defaultChecked = false,
  onChange = () => {},
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleToggle = () => {
    const newValue = !isChecked;
    setIsChecked(newValue);
    onChange(newValue);
  };

  const containerStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    userSelect: "none",
    fontFamily: "Arial, sans-serif",
    color: textColor,
  };

  const checkboxStyle: CSSProperties = {
    width: size,
    height: size,
    borderRadius: "6px",
    backgroundColor: isChecked ? checkedColor : uncheckedColor,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    fontSize: "14px",
    fontWeight: "bold",
    color: checkmarkColor,
  };

  const labelStyle: CSSProperties = {
    fontSize: "15px",
  };

  return (
    <div style={containerStyle} onClick={handleToggle}>
      <div style={checkboxStyle}>{isChecked ? "✓" : ""}</div>

      <span style={labelStyle}>{label}</span>
    </div>
  );
};

export default Checkbox;
