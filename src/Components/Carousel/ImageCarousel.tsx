import React from "react";
import { Carousel } from "primereact/carousel";
import "./ImageCarousel.css";

interface ImageItem {
  image: string;
}

interface ImageCarouselProps {
  images: ImageItem[];

  numVisible?: number;

  circular?: boolean;

  autoplayInterval?: number;

  showIndicators?: boolean;

  showNavigators?: boolean;
}

const ImageCarousel = ({
  images,
  numVisible = 3,
  circular = true,
  autoplayInterval = 3000,
  showIndicators = true,
  showNavigators = true,
}: ImageCarouselProps) => {

  const itemTemplate = (item: ImageItem) => {
    return (
      <div className="carousel-image-card">
        <img
          src={item.image}
          alt="carousel"
          className="carousel-image"
        />
      </div>
    );
  };

  return (
    <Carousel
      value={images}
      numVisible={numVisible}
      numScroll={1}
      circular={circular}
      autoplayInterval={autoplayInterval}
      showIndicators={showIndicators}
      showNavigators={showNavigators}
      itemTemplate={itemTemplate}
    />
  );
};

export default ImageCarousel;