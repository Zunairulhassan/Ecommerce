// ProductDetailComponent.jsx
import React, { useEffect, useState } from 'react';
import { categoryProducts } from '../../data/data'; // Adjust path if needed
import ProductZoom from '../ProductZoom/ProductZoom'; // Adjust path if needed
import Rating from '@mui/material/Rating';
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import { RiHeartLine } from "react-icons/ri";
import { VscGitCompare } from "react-icons/vsc";
// QtyBox as a separate component
const QtyBox = ({ qty, setQty, min = 1, max = 99 }) => {
  const decreaseQty = () => {
    if (qty > min) setQty(qty - 1);
  };

  const increaseQty = () => {
    if (qty < max) setQty(qty + 1);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center border border-gray-300 rounded overflow-hidden h-[40px] w-[50px]">
        <input
          type="text"
          readOnly
          value={qty}
          className="w-7 text-center border-l border-r border-gray-300 outline-none"
        />
        <div className="buttons flex-col">
          <button
          onClick={increaseQty}
          className="px-1 py-2.5 text-gray-700 hover:bg-gray-200 h-[25px] w-[23px]"
        >
          <FaAngleUp className=' !text-[13px]'/>
        </button>
        <button
          onClick={decreaseQty}
          className="px-1 py-[3] text-gray-700 hover:bg-gray-200 h-[25px] w-[23px]"
        >
          <FaAngleDown className='text-[13px]'/>
        </button>
        </div>
        
      </div>
    </div>
  );
};

const ProductDetailComponent = ({ productId }) => {
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const allProducts = Object.values(categoryProducts).flat();
    const foundProduct = allProducts.find((p) => String(p.id) === String(productId));
    setProduct(foundProduct);
  }, [productId]);

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="product-detail-modal-content p-4">
      <div className="flex gap-6">
        {/* Left: Zoom Image */}
        <div className="w-1/2">
          <ProductZoom
            images={product.images}
            img={product.img}
            hoberImg={product.hoverImg}
          />
        </div>

        {/* Right: Product Info */}
        <div className="w-1/2 space-y-3">
          <h2 className="text-2xl font-semibold">{product.title}</h2>

          <p className="text-gray-600">
            <span className="text-[15px] mr-2 text-black">Brand:</span>{product.brand}
            <span className="flex items-center ml-2">
              <Rating value={product.rating} readOnly size="small" />
            </span>
            <span className="text-lg">Review (5)</span>
          </p>

          <h1 className="text-[20px] italic text-gray-600">
            Join our email subscription now to get updates on promotions and coupons.
          </h1>

          <div className="text-lg font-bold text-green-600">
            Rs. {product.newPrice}
            <span className="text-sm text-gray-500 line-through ml-2">
              Rs. {product.oldPrice}
            </span>
            <span className="text-gray-500 text-sm ml-6">
              Available in Stock: {product.inStock || 10}
            </span>
          </div>

          <p className="text-gray-700 mb-2">
            Size:
            {['S', 'M', 'L', 'XL'].map((size) => (
              <span
                key={size}
                className="inline-flex items-center justify-center w-9 h-9 border hover:border-gray-500 text-xs mx-1 rounded cursor-pointer"
              >
                {size}
              </span>
            ))}
          </p>

          <p className="text-black">Free Shipping (Est. Delivery Time: 2–3 days)</p>
            <div className="info flex items-center gap-2">
              <QtyBox qty={qty} setQty={setQty} />
              <button className="bg-org text-white px-4 py-2 rounded hover:bg-black hover:text-white ">Add to Cart</button>
            </div>
          <div className="info gap-3 flex items-center">
            <p className='flex gap-1 items-center'><RiHeartLine className='text-[20px] hover:text-primary'/> <span>Add to Wishlist</span></p>
            <p className='flex gap-1 items-center'><VscGitCompare className='text-[20px] hover:text-primary'/> Add to Compare</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailComponent;
