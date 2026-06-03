
import React from "react";
import { Button } from "primereact/button";
import "./PrimeButton.css";

interface PrimeButtonProps {
  label: string;

  severity?:
    | "secondary"
    | "success"
    | "info"
    | "warning"
    | "help"
    | "danger";

  rounded?: boolean;

  disabled?: boolean;

  onClick?: () => void;
}

const PrimeButtonComponent = ({
  label,
  severity,
  rounded,
  disabled,
  onClick,
}: PrimeButtonProps) => {
  return (
    <div className="button-container">
      <Button
        label={label}
        severity={severity}
        rounded={rounded}
        disabled={disabled}
        onClick={onClick}
      />
    </div>
  );
};

export default PrimeButtonComponent;