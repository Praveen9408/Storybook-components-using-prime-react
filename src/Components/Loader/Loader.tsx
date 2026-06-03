import React from "react";
import { ProgressSpinner } from "primereact/progressspinner";
import "./Loader.css";

interface LoaderProps {
  size?: string;
  strokeWidth?: string;
  animationDuration?: string;
}

const Loader: React.FC<LoaderProps> = ({
  size = "60px",
  strokeWidth = "4",
  animationDuration = "1s",
}) => {
  return (
    <div className="loader-container">
      <ProgressSpinner
        style={{ width: size, height: size }}
        strokeWidth={strokeWidth}
        animationDuration={animationDuration}
      />
    </div>
  );
};

export default Loader;