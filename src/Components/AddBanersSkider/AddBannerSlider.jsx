import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom"; // ✅ Import Link
import "swiper/css";
import "swiper/css/navigation";

const AddBannerSlider = (props) => {
    return (
        <div className="py-5 w-full">
            <Swiper
                slidesPerView={props.items}
                spaceBetween={30}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper"
            >
                {/* ✅ Wrapped each image in <Link> */}
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://thumbs.dreamstime.com/b/supermarket-cart-filled-products-against-blurred-background-designed-as-banner-online-grocery-shopping-ample-copy-space-322600516.jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://api.spicezgold.com/download/file_1734532742018_NewProject(22).jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                {/* ✅ Repeat for the rest... */}
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://img.freepik.com/premium-vector/realistic-pouring-milk-ad-with-pack_755228-1500.jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://api.spicezgold.com/download/file_1734525634299_NewProject(2).jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://api.spicezgold.com/download/file_1734525653108_NewProject(20).jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://thumbs.dreamstime.com/b/supermarket-shopping-cart-groceries-store-aisle-copy-space-banner-concept-grocery-315608951.jpg" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide>
                    <Link to={'/'}>
                        <img src="https://img.freepik.com/free-vector/realistic-podium-sale-banner_23-2150993265.jpg?ga=GA1.1.1515198734.1739774008&semt=ais_hybrid&w=740" alt="banner" className="rounded-lg hover:scale-105 transition-transform duration-300" />
                    </Link>
                </SwiperSlide>
                {/* ⬇ You can copy-paste the rest similarly if needed ⬇ */}
            </Swiper>
        </div>
    );
};

export default AddBannerSlider;
