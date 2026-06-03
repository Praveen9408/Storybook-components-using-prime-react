import type { Meta, StoryObj } from "@storybook/react";
import PrimeInput from "./PrimeInput";

const meta: Meta<typeof PrimeInput> = {
  title: "PrimeReact/Input",
  component: PrimeInput,

  argTypes: {
    placeholder: {
      control: "text",
    },

    type: {
      control: {
        type: "select",
      },

      options: [
        "text",
        "password",
        "email",
        "number",
      ],
    },

    disabled: {
      control: "boolean",
    },

    buttonLabel: {
      control: "text",
    },

    severity: {
      control: {
        type: "select",
      },

      options: [
        "secondary",
        "success",
        "info",
        "warning",
        "help",
        "danger",
      ],
    },

    onSubmit: {
      action: "submitted",
    },
  },
};

export default meta;

type Story = StoryObj<typeof PrimeInput>;

export const Default: Story = {
  args: {
    placeholder: "Enter text",
    type: "text",
    disabled: false,
    buttonLabel: "Submit",
    severity: "success",
  },
};