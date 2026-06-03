import type { Meta, StoryObj } from "@storybook/react";
import ImageCarousel from "./ImageCarousel";

const meta: Meta<typeof ImageCarousel> = {
  title: "PrimeReact/ImageCarousel",
  component: ImageCarousel,

  argTypes: {
    numVisible: {
      control: "number",
    },

    circular: {
      control: "boolean",
    },

    autoplayInterval: {
      control: "number",
    },

    showIndicators: {
      control: "boolean",
    },

    showNavigators: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof ImageCarousel>;

export const Default: Story = {
  args: {
    numVisible: 3,
    circular: true,
    autoplayInterval: 3000,
    showIndicators: true,
    showNavigators: true,

    images: [
      {
        image: "https://picsum.photos/id/1011/600/400",
      },
      {
        image: "https://picsum.photos/id/1015/600/400",
      },
      {
        image: "https://picsum.photos/id/1016/600/400",
      },
      {
        image: "https://picsum.photos/id/1020/600/400",
      },
      {
        image: "https://picsum.photos/id/1024/600/400",
      },
      {
        image: "https://picsum.photos/id/1025/600/400",
      },
      {
        image: "https://picsum.photos/id/1031/600/400",
      },
      {
        image: "https://picsum.photos/id/1035/600/400",
      },
      {
        image: "https://picsum.photos/id/1038/600/400",
      },
      {
        image: "https://picsum.photos/id/1040/600/400",
      },
    ],
  },
};