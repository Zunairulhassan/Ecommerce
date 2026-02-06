import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import card1 from '../../images/30193.jpg'
import card2 from '../../images/10362.jpg'
import Button from "@mui/material/Button";
const HomeSliderV2 = () =>{
    return(
        <>
            <Swiper
            loop ={true}
            spaceBetween={30}
            effect={"fade"}
            navigation={true}
            pagination={{
                clickable:true
            }}
            autoplay={{
                delay:2500,
                disableOnInteraction: false
            }}
            modules={[EffectFade, Navigation, Pagination, Autoplay]}
            className="HomeSliderV2"
            >
                <SwiperSlide>
                    <div className="item w-full rounded-md overflow-hidden">
                        <img src={card2} alt="image" />
                        {/* <div className="info absolute top-0 -right-[100%] w-[50%] z-50 p-8 flex
                        items-center flex-col justify-center transition-all opacity-0 duration-700">
                            <h4 className="w-full text-[18px] font-[500] mb-3 -right-[100%] relative opacity-0">Big Saving Days Sale</h4>
                            <h2 className="text-[35px] font-[700] w-full -right-[100%] relative opacity-0">Women Solid Round Green T-Shirt</h2>
                            <h3 className="flex items-center gap-3 text-[18px] font-[500] w-full text-left mt-3 mb-3 -right-[100%] relative opacity-0">Starting At Only <span className="text-primary text-[30px] font-[700]">$59.00</span></h3>
                            <div className="w-full -bottom-[100%] relative opacity-0 btn_">
                                <Button className="btn-org">SHOP NOW</Button>
                            </div>
                        </div> */}
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="item w-full rounded-md overflow-hidden">
                        <img src={card1} alt="image" />
                        {/* <div className="info absolute top-0 -right-[100%] w-[50%] z-50 p-8 flex
                        items-center flex-col justify-center transition-all opacity-0 duration-500">
                            <h4 className="w-full text-[18px] font-[500] mb-3">Big Saving Days Sale</h4>
                            <h2 className="text-[35px] font-[700] w-full">Women Solid Round Green T-Shirt</h2>
                            <h3 className="flex items-center gap-3 text-[18px] font-[500] w-full text-left mt-3 mb-3">Starting At Only <span className="text-primary text-[30px] font-[700]">$59.00</span></h3>
                            <div className="w-full">
                                <Button className="btn-org">SHOP NOW</Button>
                            </div>
                        </div> */}
                    </div>
                </SwiperSlide>
            </Swiper>
        </>
    )
}
export default HomeSliderV2;