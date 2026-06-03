import React from "react";
import { Button } from "primereact/button";
import "./PrimeNavbar.css";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  logo: string;
  items: NavItem[];
  loginText: string;
  signupText: string;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const Navbar = ({
  logo,
  items,
  loginText,
  signupText,
  onLoginClick,
  onSignupClick,
}: NavbarProps) => {
  return (
    <nav className="navbar">
      <h2>{logo}</h2>

      <ul className="nav-links">
        {items.map((item, index) => (
          <li key={index}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav-buttons">
        <Button
          label={loginText}
          onClick={onLoginClick}
        />

        <Button
          label={signupText}
          severity="success"
          onClick={onSignupClick}
        />
      </div>
    </nav>
  );
};

export default Navbar;