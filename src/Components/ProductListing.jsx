import React from 'react';
import { useState } from "react";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import SideBar from "../../Components/Slidebar/Slidebar";
import ProductItems from "../../Components/ProductItems/ProductItems"; // ✅ Updated from Slider to Items
import { categoryProducts } from '../../data/data'; // ✅ Use your existing object
import { IoGridSharp } from "react-icons/io5";
import { CiMenuFries } from "react-icons/ci";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
const tabCategoryMap = [
  "bags",
  "beauty",
  "electronics",
  "fashion",
  "footwear",
  "groceries",
  "jewellery",
  "outerwear",
  "wellness",
  "watches",
  "toys",
  "home"
];

const ProductListing = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [itemView, setIsItemView] = useState('grid')
  const handleCategorySelect = (index) => {
    const category = tabCategoryMap[index];
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  // ✅ Gather filtered products from categoryProducts object
  const filteredProducts =
    selectedCategories.length === 0
      ? Object.values(categoryProducts).flat()
      : selectedCategories.flatMap((category) => categoryProducts[category] || []);

       const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <section className="py-5">
      <div className="container">
        <Breadcrumbs aria-label="breadcrumb">
          <Link underline="hover" color="inherit" to="/" className="link transition">
            Home
          </Link>
          <Link underline="hover" color="inherit" to="/shop" className="link transition">
            Shop
          </Link>
        </Breadcrumbs>
      </div>

      <div className="bg-white p-2 mt-4">
        <div className="container flex gap-3">
          {/* Sidebar */}
          <div className="sidebarWrapper w-[20%] h-full bg-white">
            <SideBar categoryList={tabCategoryMap} onSelect={handleCategorySelect} />
          </div>

          {/* Product Grid */}
          <div className="rightContent w-[80%]  py-3">
            <div className="p-2 bg-[#f1f1f1] w-full mb-4 rounded-md flex items-center justify-between">
              <div className="col2 flex items-center">
                <Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[#000]" onClick={()=>setIsItemView('list')}><CiMenuFries className="text-[rgba(0,0,0,0.7)]"/></Button>
                <Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-[#000]" onClick={()=>setIsItemView('grid')}><IoGridSharp className="text-[rgba(0,0,0,0.7)]"/></Button>

                <span className="pl-3 text-[14px] font-[500] text-[rgba(0,0,0,0.7)]"> There are 27 Products.</span>
              </div>

              <div className="col2 ml-auto flex items-center justify-end gap-3 pr-4">
                <span className="pl-3 text-[14px] font-[500] text-[rgba(0,0,0,0.7)]"> Sort By:</span>
                <Button
                  id="basic-button"
                  aria-controls={open ? 'basic-menu' : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? 'true' : undefined}
                  onClick={handleClick}
                  className='!bg-white !text-[12px] !text-[#000] !capitalize !border-2 !border-[#000]'
                >
                 Sales, highest to lowest
                </Button>
                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  slotProps={{
                    list: {
                      'aria-labelledby': 'basic-button',
                    },
                  }}
                >
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Relevence</MenuItem>
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Sales, highest to lowest</MenuItem>
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Name A to Z</MenuItem>
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Name Z to A</MenuItem>
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Price, low to high</MenuItem>
                  <MenuItem onClick={handleClose} className='!text-[13px] !text-[#000] !capitalize'>Price, high to low</MenuItem>
                </Menu>
              </div>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {
                  itemView === 'grid' ?
                  {filteredProducts.map((product, index) => (
                  <ProductItems key={index} product={product} />
                  ))} 
                }
                :
                {
                  
                }
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500">
                No products found for selected categories.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductListing;
