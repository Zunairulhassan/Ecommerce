import { useState } from 'react';
import { Link } from 'react-router-dom'; // no issue here
import { GoTriangleDown } from "react-icons/go";
import Rating from '@mui/material/Rating';
import { IoCloseSharp } from "react-icons/io5";
import Button from '@mui/material/Button';
const MyListItems = (props) => {
    
    return (
        <>
        <div className="cartItem pb-5 border-b border-[rgba(0,0,0,0.1)] w-full p-3 flex items-center gap-4">
            <div className="img w-[15%] rounded-md overflow-hidden">
                <Link to="/product/fashion-101" className='group'>
                <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="image"  className="w-full group-hover:scale-105 transition-all"/>
                </Link>
            </div>      
            <div className="info w-[85%] relative">
                <IoCloseSharp className="cursor-pointer absolute top-[0px] right-[0px] text-[22px] link transition-all"/>
                <span className='text-[13px]'>Sangria</span>
                <h3 className="text-[15px]"><Link className='link'>A-Line Kurti With Sgarara and Dupatta</Link></h3>
                <Rating name="size-small" defaultValue={3} size="small" readOnly />
                     
                <div className="flex items-center gap-2 mt-2 mb-2">
                    <span className="Price text-primary text-[15px] font-[600]">$58.00</span>
                    <span className="oldPrice line-through text-gray-500 text-[15px] font-[500]">$58.00</span>
                    <span className="Percentage text-primary text-[15px] font-[500]">55% OFF</span>
                </div>
                <Button className='btn-org btn-sm'>Add To Cart</Button>
            </div>

        </div>
        </>
    )
}
export default MyListItems;