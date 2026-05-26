import React, { useState, CSSProperties } from "react";

type CalendarProps = {
  width?: string;
  backgroundColor?: string;
  primaryColor?: string;
  textColor?: string;
  borderRadius?: string;
};
const Calendar: React.FC<CalendarProps> = ({
  width = "320px",
  backgroundColor = "#ffffff",
  primaryColor = "#2563eb",
  textColor = "#111827",
  borderRadius = "16px",
}) => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  const containerStyle: CSSProperties = {
    width,
    backgroundColor,
    borderRadius,
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle: CSSProperties = {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: textColor,
  };

  const daysRowStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    marginBottom: "10px",
    textAlign: "center",
    fontWeight: "bold",
    color: textColor,
  };

  const datesGridStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "10px",
  };

  const getDateStyle = (date: number): CSSProperties => ({
    height: "40px",
    width: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    backgroundColor: selectedDate === date ? primaryColor : "transparent",
    color: selectedDate === date ? "#ffffff" : textColor,
    fontWeight: selectedDate === date ? "bold" : "normal",
  });

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>May 2026</div>

      <div style={daysRowStyle}>
        {days.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div style={datesGridStyle}>
        {dates.map((date) => (
          <div
            key={date}
            style={getDateStyle(date)}
            onClick={() => setSelectedDate(date)}
          >
            {date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
