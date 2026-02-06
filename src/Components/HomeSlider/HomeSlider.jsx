import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";


const HomeSlider = () =>{
   return(
    <>
      <div className="homeSlider py-2">
          <div className="container">
            <Swiper loop={true} spaceBetween={30} navigation={true} autoplay={{ delay: 3000, disableOnInteraction: false }} modules={[Navigation, Autoplay]} className="SliderHome">
              <SwiperSlide><img src="https://api.spicezgold.com/download/file_1734525014348_NewProject(7).jpg" alt="image" className="w-full"/></SwiperSlide>
              <SwiperSlide><img src="https://api.spicezgold.com/download/file_1734524878924_1721277298204_banner.jpg" alt="image" className="w-full" /></SwiperSlide>
              <SwiperSlide><img src="https://api.spicezgold.com/download/file_1734524971122_NewProject(8).jpg" alt="image"  className="w-full"/></SwiperSlide>
              <SwiperSlide><img src="https://api.spicezgold.com/download/file_1734525002307_1723967638078_slideBanner1.6bbeed1a0c8ffb494f7c.jpg" alt="image" className="w-full" /></SwiperSlide>
              <SwiperSlide><img src="https://em-cdn.eatmubarak.pk/55554/web_splash/1725863168.png" alt="image" className="w-full" /></SwiperSlide>
              <SwiperSlide><img src="https://em-cdn.eatmubarak.pk/55554/web_splash/1725860918.png" alt="image" className="w-full"/></SwiperSlide>
            </Swiper>
          </div>
        </div>
    </>
   )
}
export default HomeSlider;