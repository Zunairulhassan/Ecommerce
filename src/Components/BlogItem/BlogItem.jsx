import { MdOutlineImageSearch } from "react-icons/md";
import { IoCompassOutline } from "react-icons/io5";
import { IoIosTimer } from "react-icons/io";
import { Button } from '@mui/material';
const BlogItem = ({ image, date, title, desc }) => {
   return (
    <div className="blogItem group relative overflow-hidden rounded-lg border-2 bg-white border-transparent transition-all duration-500 hover:border-gray-300 hover:shadow-lg">
      <div className="imgWrapper w-full overflow-hidden rounded-md cursor-pointer relative">
        <img
          src={image}
          alt="blog"
          className="w-full transition-all duration-500 group-hover:scale-105 group-hover:rotate-1"
        />
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <MdOutlineImageSearch className="text-white border border-white p-1 text-[30px] cursor-pointer hover:scale-110 hover:text-primary hover:border-primary transition-transform" />
          <IoCompassOutline className="text-white border border-white p-1 text-[30px] cursor-pointer hover:scale-110 hover:text-primary hover:border-primary transition-transform" />
        </div>
      </div>
      <div className="py-4 ml-2">
        <span className="ml-2 flex items-center gap-1 text-[12px] text-gray-600 hover:text-primary transition-colors duration-200">
          <IoIosTimer className="text-[15px]" /> {date}
        </span>
        <h2 className="font-semibold text-sm ml-2">{title}</h2>
        <p className="text-xs text-gray-500 ml-2">{desc}</p>
        <Button className="flex items-center gap-1 font-medium text-[16px] mt-2 text-gray-600 hover:text-primary transition-colors duration-200 capitalize">
          <span className="underline">Read More</span>
        </Button>
      </div>
    </div>
  );
};

export default BlogItem;
