import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { FaRegHeart } from 'react-icons/fa';
import { IoGitCompareOutline } from 'react-icons/io5';
import QtyBox from '../../Components/QtyBox/QtyBox';
import { categoryProducts } from '../../data/data'; // Adjust path as needed
import ProductZoom from '../../Components/ProductZoom/ProductZoom';
import { Link } from 'react-router-dom'; // no issue here
import Breadcrumbs from "@mui/material/Breadcrumbs";
import ProductSlider from '../../Components/productSlider/ProductSlider';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const ProductDetail = (props) => {
  const fashionProducts = categoryProducts.fashion;
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [ProductActionIndex, setProductActionIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0)
  useEffect(() => {
    const allProducts = Object.values(categoryProducts).flat();
    const foundProduct = allProducts.find((p) => String(p.id) === String(id));
    setProduct(foundProduct);
  }, [id]);

  if (!product) return <div className="p-10 text-xl">Product not found.</div>;

  return (
    <>
    <section className='py-5 bg-white'>
      <div className="container">
        <Breadcrumbs aria-label="breadcrumb">
          <Link underline="hover" color="inherit" to="/" className="link transition">Home</Link>
          <Link underline="hover" color="inherit" to="/shop" className="link transition">Shop</Link>
        </Breadcrumbs>
      </div>
      <div className="productDetailWrapper mt-5 p-10 flex gap-10 bg-white mb-5">
      <div className="productImage w-[40%]">
        <ProductZoom
          img={product.img}
          hoberImg={product.hoverImg}
          images={product.images}
        />
      </div>
      <div className="productContent w-[60%] pl-10 flex flex-col justify-center">
        <h1 className="mb-2 text-[22px] font-[600]">{product.title}</h1>

        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-[13px]">
            Brand: <span className="text-black font-[500] opacity-75">{product.brand}</span>
          </span>
          <Rating name="size-small" defaultValue={product.rating || 4} size="small" readOnly />
          <span className="cursor-pointer text-[13px] text-[#666]">Review (5)</span>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <span className="oldPrice line-through text-gray-500 text-[18px] font-[500]">
            ${product.oldPrice}
          </span>
          <span className="text-primary text-[18px] font-[600]">
            ${product.newPrice}
          </span>
          <span className="text-[14px]">
            Available in stock:{' '}
            <span className="text-green-600 text-[14px] font-bold">147 Items</span>
          </span>
        </div>

        <p className="text-[16px] leading-[28px] text-[#666] mt-4">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>

        <div className="flex items-center gap-3 mt-5">
          <span className="text-[16px]">Size:</span>
          <div className="flex items-center gap-1 actions">
            {['S', 'M', 'L', 'XL'].map((size, idx) => (
              <Button
                key={size}
                className={`${ProductActionIndex === idx ? '!bg-primary !text-white' : ''}`}
                onClick={() => setProductActionIndex(idx)}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        <p className="text-[14px] mt-3">Free Shipping (Est. Delivery Time 2–3 Days)</p>

        <div className="flex items-center mt-4 gap-4">
          <div className="QtyBoxWrapper w-[70px]">
            <QtyBox />
          </div>
          <Button className="btn-org flex gap-2">
            <MdOutlineShoppingCart className="text-[22px]" />
            Add to Cart
          </Button>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <span className="flex items-center gap-2 text-[15px] link cursor-pointer font-[500]">
            <FaRegHeart className="text-[18px]" /> Add to Wishlist
          </span>
          <span className="flex items-center gap-2 text-[15px] link cursor-pointer font-[500]">
            <IoGitCompareOutline className="text-[18px]" /> Add to Compare
          </span>
        </div>
      </div>
      </div>
      <div className="container items-center gap-8 mb-5 bg-white">
      {/* <div className="flex items-center gap-8 mb-5">
        <span className={`link text-[17px] cursor-pointer font-[500] ${activeTab === 0 && 'border-b-2 border-black text-primary'}`} onClick={() => setActiveTab(0)}>Description</span>
        <span className={`link text-[17px] cursor-pointer font-[500] ${activeTab === 1 && 'border-b-2 border-black text-primary'}`} onClick={() => setActiveTab(1)}>Product</span>
        <span className={`link text-[17px] cursor-pointer font-[500] ${activeTab === 2 && 'border-b-2 border-black text-primary'}`} onClick={() => setActiveTab(2)}>Reviews (5)</span>
      </div> */}
       <div className="flex items-center gap-8 mb-5">
        {["Description", "Product", "Reviews (5)"].map((label, index) => (
          <span
            key={index}
            onClick={() => setActiveTab(index)}
            className={`text-[17px] cursor-pointer font-[500] pb-1 transition-all duration-200
              ${
                activeTab === index
                  ? "border-b-2 border-black text-primary"
                  : "hover:border-b-2 hover:border-black"
              }`}
          >
            {label}
          </span>
        ))}
      </div>
      {
        activeTab === 0 && 
        <div className="shadow-md w-full py-5 px-8 rounded-md bg-white">
        <p className='mb-3 text-[#666]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type ajnd scrambled it to make a type specimen book.</p>
        <h4 className='font-[600] text-[15px] mb-3'>LightWeight Design</h4>
        <p className='mb-3 text-[#666]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type ajnd scrambled it to make a type specimen book.</p>
        <h4 className='font-[600] text-[15px] mb-3'>Free Shipping and Return</h4>
        <p className='mb-3 text-[#666]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
        <h4 className='font-[600] text-[15px] mb-3'>Memory Back and Garenty</h4>
        <p className='mb-3 text-[#666]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been</p>
        <h4 className='font-[600] text-[15px] mb-3'>Online Support</h4>
        <p className='mb-3 text-[#666]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been</p>
      </div>
      }
      {
        activeTab === 1 && 
        <div className=" shadow-md flex flex-col">
          <div className="flex flex-col  px-3 py-2">
              <h4 className="font-[600] text-[15px]">Reference <span className="text-[#666] ml-3 text-[13px]">Products (5)</span></h4>
              <h4 className="font-[600] text-[15px]">Condition <span className="text-[#666] ml-3 text-[13px]">Refurbished</span></h4>
              <h4 className="font-[600] text-[15px]">In stock <span className="text-[#288f42] ml-3 text-[13px] font-[800] ">147 Items</span></h4>
              <h4 className="font-[600] text-[15px]">Data Sheet</h4>
          </div>
          <div class="relative overflow-x-auto shadow-md sm:rounded-lg p-2">
          <table class="w-full text-sm text-left text-gray-500 dark:text-gray-500">
            <thead class="text-xs text-gray-900 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-700">
              <tr>
                <th scope="col" class="px-6 py-3">Stand Up</th>
                <th scope="col" class="px-6 py-3">Folded (w/o wheels)</th>
                <th scope="col" class="px-6 py-3">Frame</th>
                <th scope="col" class="px-6 py-3">Door Pass Through</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  35″L x 24″W x 37-45″H(front to back wheel)
                </th>
                <td class="px-6 py-4">32.5″L x 18.5″W x 16.5″H</td>
                <td class="px-6 py-4">Aluminum</td>
                <td class="px-6 py-4">24</td>
              </tr>
              
              
            </tbody>
          </table>
          </div>
        </div>
      }
      {
        activeTab === 2 &&
        <div className=" shadow-md w-[70%] py-5 px-8 rounded-md">
          <div className="w-full ProductReviewsContainers">
            <h2 className="text-[18px]"> Customer Questions & Answers</h2>

            <div className="w-full max-h-[240px] overflow-y-auto overflow-x-hidden pr-2">
              <div className="review w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3 mt-5">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full"> 
                    <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnlrryIfsNZyhVfuiEy7KaD3m5W-OMIF242Q&s" alt="" />
                  </div>

                  <div className="w-[80%]">
                    <h4 className="text-[16px] font-[600]">Rinku Verma</h4>
                    <h5 className="text-[13px] font-[600]">2024-12-01</h5>
                    <p className='text-[#666] mt-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum...</p>
                  </div>
                </div>
                <Rating name="size-small" defaultValue={product.rating || 4} readOnly />

              </div>
              <div className="review w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3 mt-5">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full"> 
                    <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRztuvEdUJd3kHJqqLyAaBvycfSLo3XnXVNHwwgBvjy4odrOWvJ_CGdX5lFIXIWIHn8z1Y&usqp=CAU" alt="" />
                  </div>

                  <div className="w-[80%]">
                    <h4 className="text-[16px] font-[600]">Rinku Verma</h4>
                    <h5 className="text-[13px] font-[600]">2024-12-01</h5>
                    <p className='text-[#666] mt-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum...</p>
                  </div>
                </div>
                <Rating name="size-small" defaultValue={product.rating || 4} readOnly />

              </div>
              <div className="review w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3 mt-5">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full"> 
                    <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5XZUlG9jnnjLI7NP0bOp0ulLIJzB3c3Pzc50ZhAfW1GP59SeGoCCZN3il67B9lrsQ0Rs&usqp=CAU" alt="" />
                  </div>

                  <div className="w-[80%]">
                    <h4 className="text-[16px] font-[600]">Rinku Verma</h4>
                    <h5 className="text-[13px] font-[600]">2024-12-01</h5>
                    <p className='text-[#666] mt-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum...</p>
                  </div>
                </div>
                <Rating name="size-small" defaultValue={product.rating || 4} readOnly />

              </div>
              <div className="review w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3 mt-5">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full"> 
                    <img className="w-full" src="https://i.pinimg.com/236x/c5/a2/7b/c5a27b4ae0a96ea412115b0d019dcd02.jpg" alt="" />
                  </div>

                  <div className="w-[80%]">
                    <h4 className="text-[16px] font-[600]">Rinku Verma</h4>
                    <h5 className="text-[13px] font-[600]">2024-12-01</h5>
                    <p className='text-[#666] mt-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum...</p>
                  </div>
                </div>
                <Rating name="size-small" defaultValue={product.rating || 4} readOnly />

              </div>
              <div className="review w-full flex items-center justify-between">
                <div className="info w-[60%] flex items-center gap-3 mt-5">
                  <div className="img w-[80px] h-[80px] overflow-hidden rounded-full"> 
                    <img className="w-full" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfXKzxBrv-nr-V2w6n-Hf14w-Mw-p4tD_f6GPvjOCW4CoikavWniBoh4rNfKid-VyUwH4&usqp=CAU" alt="" />
                  </div>

                  <div className="w-[80%]">
                    <h4 className="text-[16px] font-[600]">Rinku Verma</h4>
                    <h5 className="text-[13px] font-[600]">2024-12-01</h5>
                    <p className='text-[#666] mt-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum...</p>
                  </div>
                </div>
                <Rating name="size-small" defaultValue={product.rating || 4} readOnly />

              </div>
            </div>

            <br/>

            <div className="reviewForm bg-[#fafafa] p-4 rounded-md">
              <h2 className="text-[18px]">Add a review</h2>

              <form className='w-full mt-5'>
                  <TextField
                    id="outline-multiline-flexible"
                    label="Write a review...."
                    multiline
                    rows={5}
                    className='w-full'
                  />
              </form>

              <br/>

             <Rating name="size-small" defaultValue={product.rating || 4}  />

              <div className="flex items-center mt-2">
                <Button className='btn-org'>Submit Reciews</Button>
              </div>
            </div>
            
          </div>
        </div>

      }
      </div>


      
    </section>
    <section>
      <div className="flex-col px-5 py-5">
        <h5 className='text-[25px] font-[600]'>Latest Products</h5>
        <ProductSlider
          items={5}
          productData={fashionProducts}
          linkToDetails={false}
          onProductClick={props.handleProductClick}
        />
      </div>
    </section>
    </>
    
  );
};

export default ProductDetail;
