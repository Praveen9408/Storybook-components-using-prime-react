import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./PrimeInput.css";


interface PrimeInputProps {
  placeholder?: string;

  type?: "text" | "password" | "email" | "number";

  disabled?: boolean;

  buttonLabel?: string;

  severity?:
    | "secondary"
    | "success"
    | "info"
    | "warning"
    | "help"
    | "danger";

  onSubmit?: (value: string) => void;
}

const PrimeInput = ({
  placeholder,
  type = "text",
  disabled = false,
  buttonLabel,
  severity,
  onSubmit,
}: PrimeInputProps) => {

  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {

    if (onSubmit) {
      onSubmit(inputValue);
    }

    setInputValue("");
  };

  return (
    <div className="input-wrapper">

      <InputText
        placeholder={placeholder}
        type={type}
        disabled={disabled}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <Button
        label={buttonLabel}
        severity={severity}
        onClick={handleSubmit}
      />


    </div>
  );
};

export default PrimeInput;