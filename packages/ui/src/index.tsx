import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { label?: string };

export const Button: React.FC<ButtonProps> = ({ label = "Click", ...rest }) => (
  <button
    {...rest}
    style={{
      borderRadius: 12,
      padding: "10px 16px",
      border: "1px solid #e5e7eb",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      cursor: "pointer",
      fontWeight: 600
    }}
  >
    {label}
  </button>
);
