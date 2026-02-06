import React, { useState, useContext } from 'react';
import Button from "@mui/material/Button";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Breadcrumbs from "@mui/material/Breadcrumbs";
import { Link } from 'react-router-dom';

import SideBar from "../../Components/Slidebar/Slidebar";
import ProductItems from "../../Components/ProductItems/ProductItems";
import { categoryProducts } from '../../data/data';
import { IoGridSharp } from "react-icons/io5";
import { CiMenuFries } from "react-icons/ci";
import { FiShoppingCart } from 'react-icons/fi';

import { MyContext } from '../../App'; // ✅ Adjust path if needed

const tabCategoryMap = [
  "bags", "beauty", "electronics", "fashion", "footwear", "groceries",
  "jewellery", "outerwear", "wellness", "watches", "toys", "home"
];

const ProductListing = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [itemView, setItemView] = useState('grid');
  const [anchorEl, setAnchorEl] = useState(null);
  const [sortOption, setSortOption] = useState("salesDesc");
  const [priceRange, setPriceRange] = useState([100, 5000]);
  const { handleOpenProductDetailModel } = useContext(MyContext);

  const open = Boolean(anchorEl);

  const handleCategorySelect = (index) => {
    const category = tabCategoryMap[index];
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  let filteredProducts = selectedCategories.length === 0
    ? Object.values(categoryProducts).flat()
    : selectedCategories.flatMap(category => categoryProducts[category] || []);

  filteredProducts = filteredProducts.filter(
    (product) =>
      product.newPrice >= priceRange[0] && product.newPrice <= priceRange[1]
  );

  const sortFunctions = {
    salesDesc: (a, b) => b.rating - a.rating,
    priceLowHigh: (a, b) => a.newPrice - b.newPrice,
    priceHighLow: (a, b) => b.newPrice - a.newPrice,
    nameAZ: (a, b) => a.title.localeCompare(b.title),
    nameZA: (a, b) => b.title.localeCompare(a.title),
  };

  filteredProducts = filteredProducts.sort(sortFunctions[sortOption]);

  return (
    <section className="py-5">
      <div className="container">
        <Breadcrumbs aria-label="breadcrumb">
          <Link to="/" className="link transition">Home</Link>
          <Link to="/shop" className="link transition">Shop</Link>
        </Breadcrumbs>
      </div>

      <div className="bg-white p-2 mt-4">
        <div className="container flex gap-3">
          {/* Sidebar */}
          <div className="sidebarWrapper w-[20%]">
            <SideBar categoryList={tabCategoryMap} onSelect={handleCategorySelect} setPriceRange={setPriceRange} />
          </div>

          {/* Right Content */}
          <div className="rightContent w-[80%] py-3">
            {/* Top Controls */}
            <div className="p-2 bg-[#f1f1f1] w-full mb-4 rounded-md flex items-center justify-between">
              <div className="flex items-center">
                <Button onClick={() => setItemView('list')} className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full">
                  <CiMenuFries />
                </Button>
                <Button onClick={() => setItemView('grid')} className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full">
                  <IoGridSharp />
                </Button>
                <span className="pl-3 text-[14px] font-[500] text-[rgba(0,0,0,0.7)]">
                  There {filteredProducts.length === 1 ? 'is' : 'are'} {filteredProducts.length} Product{filteredProducts.length !== 1 && 's'}.
                </span>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-3 pr-4">
                <span className="text-[14px] font-[500]">Sort By:</span>
                <Button
                  id="basic-button"
                  aria-controls={open ? 'basic-menu' : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? 'true' : undefined}
                  onClick={handleClick}
                  className='!bg-white !text-[12px] !text-[#000] !capitalize !border-2 !border-[#000]'
                >
                  {sortOption.replace(/([A-Z])/g, ' $1')}
                </Button>
                <Menu
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                >
                  <MenuItem onClick={() => { setSortOption("salesDesc"); handleClose(); }}>Sales, highest to lowest</MenuItem>
                  <MenuItem onClick={() => { setSortOption("priceLowHigh"); handleClose(); }}>Price, low to high</MenuItem>
                  <MenuItem onClick={() => { setSortOption("priceHighLow"); handleClose(); }}>Price, high to low</MenuItem>
                  <MenuItem onClick={() => { setSortOption("nameAZ"); handleClose(); }}>Name A to Z</MenuItem>
                  <MenuItem onClick={() => { setSortOption("nameZA"); handleClose(); }}>Name Z to A</MenuItem>
                </Menu>
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length > 0 ? (
              itemView === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductItems
                      key={index}
                      product={product}
                      onClick={() => handleOpenProductDetailModel(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {filteredProducts.map((product, index) => (
                    <div key={index} className="border p-4 rounded-lg shadow flex gap-4 items-center">
                      <div className="w-[150px] h-[150px] relative group rounded-md overflow-hidden">
                        <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:opacity-0 transition" />
                        <img src={product.hoverImg} alt={product.title} className="w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{product.title}</h3>
                        <p className="text-sm text-gray-600 mb-1">{product.brand}</p>
                        <p className="text-primary font-bold">
                          ${product.newPrice}
                          <span className="line-through text-gray-400 text-sm ml-2">${product.oldPrice}</span>
                        </p>
                        <button className="mt-3 flex items-center gap-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-all">
                          <FiShoppingCart size={16} /> Buy Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-10 text-gray-500">No products found for selected filters.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductListing;
