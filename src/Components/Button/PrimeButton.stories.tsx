import type { Meta, StoryObj } from "@storybook/react";
import PrimeButtonComponent from "./PrimeButton";

const meta: Meta<typeof PrimeButtonComponent> = {
  title: "PrimeReact/Button",
  component: PrimeButtonComponent,

  argTypes: {
    label: {
      control: "text",
    },

    severity: {
      control: "select",
      options: [
        "secondary",
        "success",
        "info",
        "warning",
        "help",
        "danger",
      ],
    },

    rounded: {
      control: "boolean",
    },

    disabled: {
      control: "boolean",
    },

    onClick: {
      action: "button-clicked",
    },
  },
};

export default meta;

type Story = StoryObj<typeof PrimeButtonComponent>;

export const Default: Story = {
  args: {
    label: "Click Me",
    rounded: false,
    disabled: false,
  },
};