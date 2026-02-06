import Rating from '@mui/material/Rating';
import { FaRegHeart } from 'react-icons/fa';
import { IoGitCompareOutline } from 'react-icons/io5';
import { MdZoomOutMap } from 'react-icons/md';
import { Button } from '@mui/material';

const ProductCard = ({ product }) => {
  return (
    <div className="productItem border rounded-lg p-4 shadow hover:shadow-lg transition-all bg-white group">
      <div className="relative overflow-hidden">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-[230px] object-cover rounded-md transition duration-300 group-hover:opacity-0"
        />
        <img
          src={product.hoverImg}
          alt="hover"
          className="w-full h-[230px] object-cover rounded-md absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition duration-300"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <div className="p-2 bg-white rounded-full cursor-pointer">
            <FaRegHeart size={18} />
          </div>
          <div className="p-2 bg-white rounded-full cursor-pointer">
            <IoGitCompareOutline size={18} />
          </div>
          <div className="p-2 bg-white rounded-full cursor-pointer">
            <MdZoomOutMap size={18} />
          </div>
        </div>
      </div>

      <div className="pt-4">
        <h4 className="text-sm font-semibold text-gray-500">{product.brand}</h4>
        <p className="text-base font-medium text-gray-800 line-clamp-2">{product.title}</p>
        <Rating name="read-only" value={product.rating} size="small" readOnly className="mt-1" />
        <div className="flex items-center mt-2 gap-2">
          <span className="text-red-500 font-bold">Rs {product.newPrice}</span>
          <span className="line-through text-gray-400 text-sm">Rs {product.oldPrice}</span>
        </div>
        <Button
          variant="contained"
          size="small"
          fullWidth
          className="!mt-4 !bg-[#4a2888] hover:!bg-[#3a1f70]"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
