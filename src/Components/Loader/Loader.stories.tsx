import type { Meta, StoryObj } from "@storybook/react";
import Loader from "./Loader";

const meta: Meta<typeof Loader> = {
  title: "PrimeReact/Loader",
  component: Loader,

  argTypes: {
    size: {
      control: "text",
    },

    strokeWidth: {
      control: "text",
    },

    animationDuration: {
      control: "text",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Loader>;

export const Default: Story = {
  args: {
    size: "60px",
    strokeWidth: "4",
    animationDuration: "1s",
  },
};

export const Large: Story = {
  args: {
    size: "100px",
    strokeWidth: "6",
    animationDuration: "2s",
  },
};