import React, { useState, useEffect } from "react";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const ProductZoom = ({ images = [], img, hoberImg }) => {
  const fallbackImages = [...(images || []), img, hoberImg].filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(fallbackImages[0]);

  useEffect(() => {
    setSelectedImage(fallbackImages[activeIndex]);
  }, [activeIndex, fallbackImages]);

  return (
    <div className="flex gap-3">
      {/* Left: Vertical Thumbnail Slider */}
      <div className="slider w-[20%]">
        <Swiper
          direction="vertical"
          slidesPerView={3}
          spaceBetween={-10}
          navigation={true}
          modules={[Navigation]}
          className="zoomProductsSliderThumbs h-[400px]"
        >
          {fallbackImages.map((thumb, index) => (
            <SwiperSlide key={index}>
              <div
                onClick={() => setActiveIndex(index)}
                className={`item rounded-md overflow-hidden cursor-pointer group border transition-all duration-300 h-[120px] ${
                  activeIndex === index
                    ? "active-thumb border-gray-400 opacity-100"
                    : "opacity-60 hover:border-gray-300"
                }`}
              >
                <img
                  src={thumb}
                  alt={`product-thumb-${index}`}
                  className="w-full h-full object-cover transition-all group-hover:scale-105"
                  onError={(e) => (e.target.src = "/images/placeholder.jpg")}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Right: Zoomed Main Image */}
      <div className="zoomContainer w-[80%] h-[400px] overflow-hidden rounded-md">
        <InnerImageZoom
          zoomType="hover"
          zoomScale={1}
          src={selectedImage}
          alt="Selected Product Image"
          className="w-cover h-cover object-contain rounded-sm"
        />
      </div>
    </div>
  );
};

export default ProductZoom;
