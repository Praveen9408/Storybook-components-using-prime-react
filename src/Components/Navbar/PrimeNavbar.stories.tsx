import type { Meta, StoryObj } from "@storybook/react";
import Navbar from "./PrimeNavbar";

const meta: Meta<typeof Navbar> = {
  title: "PRIMEREACT/Navbar",
  component: Navbar,

  argTypes: {
    logo: {
      control: "text",
    },

    loginText: {
      control: "text",
    },

    signupText: {
      control: "text",
    },

    onLoginClick: {
      action: "Login Clicked",
    },

    onSignupClick: {
      action: "Signup Clicked",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  args: {
    logo: "PrimeReact",

    items: [
      { label: "Home", href: "#" },
      { label: "About", href: "#" },
      { label: "Services", href: "#" },
      { label: "Contact", href: "#" },
    ],

    loginText: "Login",
    signupText: "Signup",
  },
};