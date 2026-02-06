import { useState } from 'react';
import { Button, Checkbox, FormControlLabel, Rating } from '@mui/material';
import { FaAngleDown, FaAngleRight } from 'react-icons/fa6';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import './Slidebar.css';

const SideBar = ({ categoryList = [], onSelect, setPriceRange }) => {
  const [submenuIndex, setSubmenuIndex] = useState(null);

  const toggleSubmenu = (index) => {
    setSubmenuIndex((prev) => (prev === index ? null : index));
  };

  return (
    <aside className="sidebar py-5 px-2">
      <div className="box">
        <h3 className="mb-3 text-[16px] font-[600]">Shop by Category</h3>
        <div className="scroll w-full">
          <ul className="list-none">
            <li className="flex items-center relative flex-col">
              <Button className="w-full !text-left !justify-start !py-3 !text-black">
                Outerwear
              </Button>
              {(submenuIndex !== 1) ? (
                <FaAngleDown className="absolute top-[15px] right-[15px] cursor-pointer" onClick={() => toggleSubmenu(1)} />
              ) : (
                <FaAngleRight className="absolute top-[15px] right-[15px] cursor-pointer" onClick={() => toggleSubmenu(1)} />
              )}
              {submenuIndex !== 1 && (
                <div className="list px-3 relative -left-[10px]">
                  {categoryList.map((category, index) => (
                    <FormControlLabel
                      key={category}
                      control={<Checkbox size="small" onChange={() => onSelect(index)} />}
                      label={category.charAt(0).toUpperCase() + category.slice(1)}
                      className="w-full"
                    />
                  ))}
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* ✅ Price Filter */}
      <div className="box mt-4">
        <h3 className="w-full mb-3 text-[16px] font-[600] flex items-center pr-5">
          Filter By Price
        </h3>
        <RangeSlider
          min={100}
          max={300}
          step={100}
          defaultValue={[100, 300]}
          onInput={(value) => setPriceRange(value)}
        />
        <div className="flex pt-4 pb-2 PriceRange text-[13px]">
          <span>From: <strong className="text-dark">Rs:{100}</strong></span>
          <span className="ml-auto">To: <strong className="text-dark">Rs:{300}</strong></span>
        </div>
      </div>

      <div className="box mt-4">
        <h3 className="w-full mb-3 text-[16px] font-[600] flex items-center pr-5">
          Filter By Rating
        </h3>
        <div className="w-full flex flex-col gap-1 cursor-pointer">
          {[5, 4, 3, 2, 1].map((rating) => (
            <Rating
              key={rating}
              name={`rating-${rating}`}
              defaultValue={rating}
              size="small"
              readOnly
              className="w-full"
            />
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
