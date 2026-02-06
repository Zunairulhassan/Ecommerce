// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import ProductItems from '../ProductItems/ProductItems';
// import { Navigation } from "swiper/modules";
// const ProductSlider = (props) => {
//     return(
//         <>
//             <div className="productSider py-5">
//                 <Swiper
//                     slidesPerView={props.items}
//                     spaceBetween={10}
//                     navigation={true}
//                     modules={[Navigation]}
//                     className="mySwiper"
//                 >
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                     <SwiperSlide>
//                         <ProductItems />
//                     </SwiperSlide>
//                 </Swiper>
//             </div>
//         </>
//     )
// }
// export default ProductSlider;
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import Button  from '@mui/material/Button';
import { FaRegHeart } from 'react-icons/fa';
import { IoGitCompareOutline } from 'react-icons/io5'
import { MdZoomOutMap } from "react-icons/md"

const ProductItems = ({ product }) =>{
    return(
        <>
            <div className="productItem rounded-lg shadow-lg overflow-hidden border-1 border-[rgba(0,0,0,0.1)]">
                <div className="group imgWrapper w-[100%] h-[220px] overflow-hidden rounded-lg relative">
                    <Link to={'/'}>
                        <div className="img h-full overflow-hidden">
                            {/* Main Image */}
                            <img
                                src={product.img}
                                alt="Main"
                                className="w-full h-cover object-cover"
                            />
                            {/* Hover Image */}
                            <img
                                src={product.hoverImg}
                                alt="Hover"
                                className="w-full h-cover object-cover transition-all duration-700 absolute top-0 left-0 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                            />
                        </div> 
                    </Link>
                    
                    <span className="discount flex items-center absolute top-[10px] left-[10px] z-50 bg-primary text-white rounded-lg p-1 text-[12px] font-[500]">10%</span>
                    <div className="actions absolute top-[-200px] right-[5px] z-50 flex items-center gap-2 flex-col w-[50px] transition-all duration-100 group-hover:top-[15px] opacity-0 group-hover:opacity-100">
                        <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-white !text-black hover:!bg-primary hover:text-white group">
                            <FaRegHeart className='text-[18px] !text-black group-hover:text-white hover:!text-white'/>
                        </Button>
                        <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-white !text-black hover:!bg-primary hover:text-white group">
                            <IoGitCompareOutline className='text-[18px] !text-black group-hover:text-white hover:!text-white'/>
                        </Button>
                        <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full !bg-white !text-black hover:!bg-primary hover:text-white group">
                            <MdZoomOutMap className='text-[18px] !text-black group-hover:text-white hover:text-white'/>
                        </Button>
                    </div>
                </div>

                <div className="info p-3 py-4 bg-p bg-[#f1f1f1] ">
                    <h6 className="text-[14px]"><Link to={'/'} className="link transition-all">{product.brand}</Link></h6>
                    <h3 className="tittle text-[16px] mt-2 mb-2 font-[500] text-[rgba(0,0,0,0.9)]"><Link to={'/'} className="link transition-all">{product.title}</Link></h3>
                    <Rating name="size-small" defaultValue={2} size="small" readOnly/>

                    <div className="flex items-center gap-4">
                        <span className="oldPrice line-through text-gray-500 text-[16px] font[500]">${product.oldPrice}</span>
                        <span className="newPrice text-primary font-[600]">${product.newPrice}</span>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ProductItems;
