import './Home.css';
import HomeSliderV2 from '../../Components/HomeSliderV2/HomeSliderv2';
import BannerBoxV2 from '../../Components/BannerBoxV2/BannerBoxV2'
import HomeSlider from '../../Components/HomeSlider/HomeSlider'
import HomeCatSlidder from '../../Components/HomeCatSlidder/catSlidder';
import { LiaShippingFastSolid } from 'react-icons/lia';
import AddBannerSlider from '../../Components/AddBanersSkider/AddBannerSlider';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useState } from 'react';
import ProductSlider from '../../Components/productSlider/ProductSlider';
import { Link } from 'react-router-dom';
import { CiMail } from "react-icons/ci";
import felx1 from '../../images/30193.jpg';
import felx2 from '../../images/10362.jpg';
import BlogItem from '../../Components/BlogItem/BlogItem';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import { MdOutlineNavigateNext, MdOutlineNavigateBefore } from "react-icons/md";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Banner1 from '../../images/banner1.png'
import Banner2 from '../../images/Banner2.png'
import { categoryProducts } from '../../data/data';
import { MyContext } from '../../App';
import { useProductModal } from '../../Components/ProductModalContext/ProductModalContext'; // adjust path if needed


const Home = () => {
  const fashionProducts = categoryProducts.fashion;
const [value, setValue] = useState(0);
const { isModalOpen, selectedProduct, openModal, closeModal } = useProductModal();

const handleChange = (event, newValue) => {
  setValue(newValue);
};
const handleOpenModal = (id) => {
  console.log("Modal opened for product:", id);
  // your logic to open modal goes here
};

const handleProductClick = (product) => {
      handleOpenProductDetailModel(product.id);
};

  const [blogData] = useState([
        {
          image: "https://www.tastyrewards.com/sites/default/files/2025-02/Lays_Cheesy%20Garlic%20Bread_0.jpg",
          date: "5 April, 2024",
          title: "Lays Chips (Masala)",
          desc: "Crispy masala flavored potato chips, perfect for a quick snack."
        },
        {
          image: "https://p.globalsources.com/IMAGES/PDT/B5852675076/Soft-Drinks.png",
          date: "5 April, 2024",
          title: "Cold Drink (Coca-Cola)",
          desc: "Chilled Coca-Cola to refresh your taste buds instantly."
        },
        {
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK93lSrypIowp-RbLSBtWlJQTf3BtiwW2R0GJLQwlScHX5tYixkeh46ASF5u3y8NI7Iys&usqp=CAU",
          date: "5 April, 2024",
          title: "Cold Can (Pepsi 330ml)",
          desc: "Enjoy a cool, fizzy Pepsi in a 330ml convenient can."
        },
        {
          image: "https://order.jazaaglobal.com/cdn/shop/files/Mix-Nimco_900x.jpg?v=1750826188",
          date: "5 April, 2024",
          title: "Special Nimko",
          desc: "A traditional savory snack mix made from lentils and spices."
        },
        {
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwIaKH6r8jqeSQY-Wt5ekIbhGMmuW5gBUFeOIZvx8KV6vRy-nBfzB2mbGntVP4azBnvJY&usqp=CAU",
          date: "5 April, 2024",
          title: "Snack Packing Box",
          desc: "Premium multi-snack combo box for parties and picnics."
        },
        {
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjGQyxlMGWFdoxir7wOMAotOs6MNbl2d2_XA&s",
          date: "5 April, 2024",
          title: "Knees Chicken Noodles",
          desc: "Instant chicken noodles with real chicken bits and spices."
        },
        {
          image: "https://s.alicdn.com/@sc04/kf/Hfe5e9b4b874a4d7d85569c762cb40463K.png_300x300.jpg",
          date: "5 April, 2024",
          title: "Creamy Pasta Bowl",
          desc: "Delicious white sauce pasta with herbs and soft chicken chunks."
        },

        // Add more objects as needed
      ]);
  

// const handleCloseModal = () => {
//   setSelectedProduct(null);
//   setIsModalOpen(false);
// };

// category mapping must match tab order
const tabCategoryMap = [
  'bags',
  'beauty',
  'electronics',
  'fashion',
  'footwear',
  'groceries',
  'jewellery',
  'wellness'
];

  return (
    <>
      <HomeSlider />
      <section className='py-6'>
        <div className="container flex items-center gap-5 ">
          <div className="part1 w-[70%]">
            <HomeSliderV2/>
          </div>

          <div className="part2 w-[30%] flex items-center gap-5 justify-between flex-col">
            <BannerBoxV2 info="left" image={Banner1}/>
            <BannerBoxV2 info="right" image={Banner2}/>
          </div>
        </div>
      </section>
      <HomeCatSlidder />

      <section className="py-8 bg-white">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftsec">
              <h2 className="text-[20px] font-[600]">Popular Products</h2>
              <p className="text-[14px] font-[400]">Do not miss the current offers until the end of March</p>
            </div>
            <div className="rightSec w-[65%]">
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons
                aria-label="scrollable tabs with arrows"
                sx={{
                  [`& .${tabsClasses.scrollButtons}`]: {
                    '&.Mui-disabled': { opacity: 0.3 },
                  },
                }}
              >
                <Tab label="Bags" />
                <Tab label="Beauity" />
                <Tab label="Electronics" />
                <Tab label="Fashion" />
                <Tab label="FootWear" />
                <Tab label="Groceries" />
                <Tab label="Jewellery" />
                <Tab label="Wellness" />
              </Tabs>
            </div>
          </div>
              

          {/* 👇 Show products based on selected tab */}
         <ProductSlider
          items={5}
          productData={categoryProducts[tabCategoryMap[value]]}
          linkToDetails={false}
          onProductClick={handleOpenModal}
          onAddToWishlist={(item) => console.log('Wish:', item)}
          onAddToCompare={(item) => console.log('Compare:', item)}
          onQuickView={(item) => console.log('QuickView:', item)}
        />

        {isModalOpen && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={closeModal}
          />
        )}

        </div>
      </section>

      <section className="py-16  bg-white pt-2">
        <div className="container">
          <div className="freeShipping w-[80%] m-auto py-4 px-6 border-2 border-gray-800 flex items-center justify-between rounded-md mb-4">
            <div className="flex items-center gap-4">
              <LiaShippingFastSolid className="text-[40px]" />
              <span className="uppercase text-[16px] font-semibold">Free Shipping</span>
            </div>

            <div>
              <p className="mb-0 font-medium uppercase">Free Delivery Now on Your First Order over $200</p>
            </div>

            <p className="font-bold text-[23px]">- Only $200*</p>
          </div>

          <AddBannerSlider items={4} />
        </div>
      </section>

      <section className="py-5 bg-white pt-0">
        <div className="container">
          <h2 className="text-[20px] font-[600] mb-5">Latest Products</h2>
          <ProductSlider items={5} />
          <div className="flexSlider flex gap-3 transition-all duration-200 ease-out">
            <Link to={'/'}>
              <img
                className="rounded-lg hover:scale-95 transition-transform duration-200 opacity-100 hover:opacity-70"
                src={felx1}
                alt="banner"
              />
            </Link>
            <Link to={'/'}>
              <img
                className="rounded-lg hover:scale-95 transition-transform duration-200 opacity-100 hover:opacity-70"
                src={felx2}
                alt="banner"
              />
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-5 pb-8 blogSection bg-white">
      <div className="container">
        <div className="flex items-center justify-between mb-4 relative">
          <h2 className="text-[20px] font-[600]">Latest Items Designs</h2>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mb-2 relative">
          <div className="swiper-pagination-custom absolute z-50 justify-center flex gap-1" />
        </div>

        <ProductSlider
          items={5}
          productData={fashionProducts}
          linkToDetails={false}
          onProductClick={handleProductClick}
        />
                  
      </div>
    </section>

     <section className="py-5 pb-8 blogSection">
      <div className="container">
        <div className="flex items-center justify-between mb-4 relative">
          <h2 className="text-[20px] font-[600]">From The Blog</h2>
          <div className="flex gap-2 items-center">
            <button className="swiper-button-prev-custom w-[30px] h-[30px] flex items-center justify-center rounded-full text-[30px] bg-white text-gray-600 hover:text-white hover:bg-primary transition-colors text-xl">
              <MdOutlineNavigateBefore />
            </button>
            <button className="swiper-button-next-custom w-[30px] h-[30px] flex items-center justify-center rounded-full text-[30px] bg-white text-gray-600 hover:text-white hover:bg-primary transition-colors text-xl">
              <MdOutlineNavigateNext />
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mb-2 relative">
          <div className="swiper-pagination-custom absolute z-50 justify-center flex gap-1" />
        </div>

        <Swiper
          slidesPerView={5}
          spaceBetween={10}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          pagination={{
            el: ".swiper-pagination-custom",
            clickable: true,
          }}
          modules={[Navigation, Pagination]}
          className="BlogSlider"
        >
          {Array.isArray(blogData) && blogData.length > 0 ? (
            blogData.map((item, index) => (
              <SwiperSlide key={index}>
                <BlogItem {...item} />
              </SwiperSlide>
            ))
          ) : (
            <p>No blog data available.</p>
          )}
        </Swiper>
      </div>
    </section>
      <section className="newsLetterSection flex items-center bg-[linear-gradient(to_bottom_right,#4a2888,#7a55c1)] overflow-hidden relative w-full h-[350px]">
        <div className="container w-full px-4 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">

            {/* Left Content */}
            <div className="w-full md:w-1/2">
              <p className="text-white text-[18px] my-2">20% discount for your first order</p>
              <h3 className="text-white text-[40px] font-bold">Join our newsletter and get....</h3>
              <p className="text-white text-[15px] opacity-70 leading-6 mt-2">
                Join our email subscription now to get updates on<br />
                promotions and coupons
              </p>

              {/* Form */}
              <form className="flex items-center mt-6 h-[60px] w-[80%] bg-white rounded-[5px] px-4">
                <CiMail className="text-[17px] text-gray-600 mr-2" />
                <input type="email" placeholder="Your email" className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400" />
                <button
                  type="submit"
                  className="ml-2 p-3 rounded-md text-white text-[15px] bg-[linear-gradient(to_bottom_right,#4a2888,#7a55c1)]"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 mt-6 md:mt-0 static bg-red-400">
              <img
                src="https://fullstack-ecommerce.netlify.app/static/media/newsletter.5931358dd220a40019fc.png"
                alt="Newsletter"
                className="w-[450px] h-[330px] object-contain mr-4 absolute right-0 top-0"
              />
            </div>
          </div>
        </div>
      </section>

    </>
  );

};


export default Home;
