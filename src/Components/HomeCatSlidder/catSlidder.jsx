import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";

const HomeCatSlidder = () =>{
    return(
        <>
            <div className="HomeCatSlider">
                <div className="container gap-[-3]">
                    <Swiper
                      slidesPerView={7}
                      spaceBetween={28}
                      navigation={true}
                      modules={[Navigation]}
                      className="mySwiper"
                    >
                      <SwiperSlide>
                      <Link to="/">
                      <div className="item p-0.5  bg-white border-[1px] border-cyan-500 rounded-sm text-center flex items-center justify-center flex-col">
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuaWmBpE8_tLyS60vG9e0ZivfqrIo6_06DVg&s" to="image"/>
                          <h3>Latest Mobile</h3>
                      </div>
                      </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-slate-400 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMqpJ6dalpgdfX4pWQ_ZPeimKySEbE5Yufd1XQuOXuZuRXkCGiW-48OV20wW6y5wpfj0g&usqp=CAU" to="image"/>
                            <h3>Lighting PC i7</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5 bg-white border-[1px] border-neutral-400 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjKmjE4cmQWFaRqyY7eBFXBrRvxr44Pnae7RNdirfrUiVfXzARddVsr5CY4QEnrhMGWjU&usqp=CAU" to="image"/>
                            <h3>Sumsung Tablet</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-orange-400 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-wJLsX7mpsIXIyWTX1R2RmJT2oyTTlG9x6Bu130771LlCuZbygjRLok8EXvFYLwMT3Ec&usqp=CAU" to="image"/>
                            <h3>Frock Design</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-orange-800 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGHFtRXV78FH_NmUOQgUEsKjqSxFF11jCUJ07sBCCrmF4bBFbgxc_smA4P1st9k62GRkQ&usqp=CAU" to="image"/>
                            <h3>Qurta Design</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-red-600 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3cxMXBKNnsOLg0RJIEsPENXm94dXMENdVNg&s" to="image"/>
                            <h3>Leature Bag</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-slate-700 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzfNj-u4q7KaECiN6ecbRwnRP0bPSt46IYD3tyVG3qZfhGjylYRCnvKC21zvF8Sc4SEB0&usqp=CAU" to="image"/>
                            <h3>Leature Jacket</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-black rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXEOXlEhBY79MJ0btyo5U4Tn8K6Nv2MKKZsx1CNxmPQCnR4jYVsUO-B9vmnZRT8zoZDe8&usqp=CAU" to="image"/>
                            <h3>T_Shirt Design</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-sky-700 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://s.alicdn.com/@sc04/kf/A989466c74b5e4d7bb42301a2f2c3f90cd.jpg_200x200.jpg" to="image"/>
                            <h3>Jeanz Pant</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                      <SwiperSlide>
                        <Link to="/">
                        <div className="item p-0.5  bg-white border-[1px] border-slate-500 rounded-sm text-center flex items-center justify-center flex-col">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zT3rFAnvgLHmMAjFBjAQgukRsGQM0Afc7KK6_HQvLKBT6QCSAJyhIxy9DF8GdQqrFWg&usqp=CAU" to="image"/>
                            <h3>Watch Design</h3>
                        </div>
                        </Link>
                      </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </>
    )
}
export default HomeCatSlidder;